import * as THREE from "three";

const root = document.documentElement;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const still = () => root.classList.contains("still");

let work = $("#work");
if (work) initWork();
window.vrBootWork = function () {
  const next = $("#work");
  if (!next || next.dataset.ready === "1") return;
  work = next;
  initWork();
};

function initWork() {
  work.dataset.ready = "1";
  const stage = $(".w-stage", work), canvas = $("#workGl"), frame = $("#wFrame"), copy = $(".w-copy", work), hint = $(".w-hint", work);
  const titleEl = $("#wTitle"), metaEl = $("#wMeta"), lineEl = $("#wLine"), ctaEl = $("#wCta"), numEl = $("#wNum"), live = $("#wLive");
  const idxBtns = $$("#wIndex button", work);
  const cards = $$(".w-card", work);
  const items = cards.map((c) => {
    const role = $(".w-role", c), status = $(".w-status", c), link = $(".w-link", c);
    return {
      name: c.dataset.name,
      href: $(".w-head", c).getAttribute("href"),
      role: role ? role.textContent.trim() : "",
      status: status ? status.textContent.trim() : "",
      line: $(".w-desc", c).innerHTML,
      cta: link ? link.textContent.replace("→", "").trim() : "View case study",
      src: $(".w-media img", c).getAttribute("src"),
    };
  });
  const N = items.length;
  const tot = $("#wTot");
  if (tot) tot.textContent = String(N).padStart(2, "0");

  let renderer = null;
  try {
    THREE.ColorManagement.enabled = false;
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.debug.onShaderError = () => { broken = true; setTimeout(mode, 0); };
  } catch (e) { renderer = null; }
  const local = location.protocol === "file:";
  if (local) console.info('Selected work: the three.js version needs the page served over http. Showing the plain stack for now.');
  const hasGL = !!renderer && !local && renderer.capabilities.isWebGL2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 10, 10000);
  let D = 1000;

  const paper = new THREE.Color(), ink = new THREE.Color();
  const night = () => root.classList.contains("dark");
  function readColors() {
    const cs = getComputedStyle(work);
    try { paper.set(cs.getPropertyValue("--bg").trim() || "#E9E9E6"); } catch (e) { paper.set(night() ? "#0F0F11" : "#E9E9E6"); }
    try { ink.set(cs.getPropertyValue("--ink").trim() || "#111"); } catch (e) { ink.set(night() ? "#EDEDE8" : "#111111"); }
  }
  readColors();

  const blank = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1);
  blank.needsUpdate = true;
  const tex = items.map(() => null), asp = items.map(() => new THREE.Vector2(16, 10));
  if (hasGL) {
    const tl = new THREE.TextureLoader();
    items.forEach((it, i) => tl.load(it.src, (t) => {
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.generateMipmaps = true;
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      tex[i] = t;
      asp[i].set(t.image.width, t.image.height);
    }));
  }

  const NOISE = `
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
    vec2 curl(vec2 p){float e=.05;
      float a=vnoise(p+vec2(0,e)),b=vnoise(p-vec2(0,e)),c=vnoise(p+vec2(e,0)),d=vnoise(p-vec2(e,0));
      return vec2(a-b,d-c)/(2.*e);}
    float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*vnoise(p);p=p*2.03+17.1;a*=.5;}return v;}`;

  const PAD = .16;
  const pu = {
    tA: { value: blank }, tB: { value: blank },
    aA: { value: new THREE.Vector2(16, 10) }, aB: { value: new THREE.Vector2(16, 10) },
    uSize: { value: new THREE.Vector2(800, 500) }, uPadPx: { value: 80 }, uMouse: { value: new THREE.Vector2(.5, .5) },
    uMix: { value: 0 }, uEA: { value: 1 }, uEB: { value: 0 }, uT: { value: 0 }, uTime: { value: 0 },
    uHover: { value: 0 }, uNight: { value: 0 }, uSeed: { value: 1 },
    uPaper: { value: paper }, uInk: { value: ink },
  };
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 96, 60), new THREE.ShaderMaterial({
    uniforms: pu, transparent: true, depthWrite: false,
    vertexShader: `
      uniform vec2 uSize,uMouse; uniform float uT,uTime,uHover,uPadPx;
      varying vec2 vUv;
      void main(){
        vUv=uv; vec3 p=position;
        vec2 full=uSize+2.*uPadPx, pu=((uv-.5)*full)/uSize+.5;
        float b=sin(clamp(pu.x,0.,1.)*3.14159)*sin(clamp(pu.y,0.,1.)*3.14159);
        p.z-=b*uT*uSize.y*.12;
        p.z+=sin(pu.x*5.+uTime*.9)*sin(pu.y*4.-uTime*.7)*uT*uSize.y*.035;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader: `
      uniform sampler2D tA,tB;
      uniform vec2 aA,aB,uSize,uMouse;
      uniform float uMix,uEA,uEB,uTime,uHover,uNight,uSeed,uPadPx;
      uniform vec3 uPaper,uInk;
      varying vec2 vUv;
      ${NOISE}
      float rbox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
      vec2 cover(vec2 uv,vec2 a){float fa=uSize.x/uSize.y,r=a.x/a.y;vec2 s=vec2(1.);if(r>fa)s.x=fa/r;else s.y=r/fa;return (uv-.5)*s+.5;}
      vec3 pic(sampler2D t,vec2 a,vec2 uv,float e){ if(e>.5) return uPaper; return texture2D(t,cover(clamp(uv,0.,1.),a)).rgb; }
      const vec3 LW=vec3(.299,.587,.114);
      const vec3 LH=vec3(-.247,.329,.911);
      float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float glit(vec2 fc,float seed,float dens,vec3 n){
        vec2 gp=fc/2.4; vec2 c=floor(gp)+seed; vec2 f=fract(gp)-.5;
        float r1=h1(c),r2=h1(c+17.31),r3=h1(c+43.7);
        if(r1>dens) return 0.;
        vec2 o=(vec2(r2,r3)-.5)*.4;
        float dm=1.-smoothstep(.1,.42,length(f-o));
        float tw=pow(.5+.5*sin(uTime*(1.1+r3*4.)+r1*90.),12.);
        vec3 fN=normalize(n+vec3((r2-.5)*2.2,(r3-.5)*2.2,0.));
        float hit=pow(max(dot(fN,LH),0.),140.);
        return dm*(.3+.55*r2+tw*1.5+hit*2.6);
      }
      void main(){
        vec2 full=uSize+2.*uPadPx;
        vec2 px=(vUv-.5)*full;
        vec2 uv=px/uSize+.5;
        float sd=rbox(px,uSize*.5,8.);
        float inside=1.-smoothstep(-1.,.5,sd);

        vec2 dm=(uv-uMouse)*uSize; float d=length(dm), rr=uSize.y*.22;
        float rip=sin(d*.075-uTime*3.2)*exp(-d*d/(2.*rr*rr))*uHover;
        vec2 uvr=uv+dm/max(d,1.)*rip*.009;

        float ar=uSize.x/uSize.y;
        vec2 q=uv*vec2(ar,1.);
        vec2 w=vec2(fbm(q*1.5+uSeed),fbm(q*1.5+uSeed+5.2));
        vec2 qw=q+(w-.5)*1.1+vec2(uMix*.18,-uMix*.12);
        float dd=1e3;
        for(int i=0;i<3;i++){
          vec2 c=vec2(hash(vec2(uSeed,float(i)*1.7)),hash(vec2(float(i)*2.3,uSeed+3.)));
          c=(c*.7+.15)*vec2(ar,1.);
          dd=min(dd,length(qw-c)/ar*1.4);
        }
        float W=1.1, s=clamp(uMix*(1.+W)-clamp(dd,0.,1.)*W,0.,1.);
        float bell=sin(s*3.14159);
        float f1=fbm(qw*2.6+vec2(uMix*1.1,uTime*.02));
        float ridge=1.-abs(fbm(qw*4.5-uMix*.7)*2.-1.);
        float wash=smoothstep(.28,.62,f1+bell*.18)*.42;
        float core=smoothstep(.55,.82,f1+bell*.12)*.38;
        float thread=pow(ridge,6.)*.32;
        float ink=clamp(bell*(wash+core+thread),0.,.9);

        vec3 a=pic(tA,aA,uvr,uEA), b=pic(tB,aB,uvr,uEB);
        float soak=smoothstep(0.,.5,s)*(1.-uEA);
        vec3 ca=mix(a,mix(vec3(dot(a,LW)),uPaper,.2),soak*.6);
        float dev=smoothstep(.45,1.,s);
        vec3 cb=mix(mix(uPaper,vec3(dot(b,LW)),.5),b,dev*dev*(3.-2.*dev));
        vec3 col=mix(ca,cb,smoothstep(.38,.62,s));
        vec3 tint=vec3(.96,.85,.64);
        vec3 inkC=uNight>.5?uPaper+tint*.09:uInk;
        float hand=smoothstep(.38,.62,s);
        float picA=inside*mix(1.-uEA,1.-uEB,hand);
        float sdp=max(sd,0.), tend=smoothstep(.5,.8,f1+ridge*.2);
        float spill=ink*(1.-smoothstep(0.,uPadPx*.85,sdp))*mix(1.,tend*.75,smoothstep(0.,uPadPx*.35,sdp));
        float inkA=mix(spill,ink,inside);
        float outA=inkA+picA*(1.-inkA);
        vec3 rgb=(inkC*inkA+col*picA*(1.-inkA))/max(outA,1e-4);
        if(uNight>.5){
          vec3 n=normalize(vec3(curl(qw*3.+uTime*.05)*.35,.4));
          vec2 vel=curl(qw*1.6)*14.;
          float T=.7, ph=uTime/T, pa=fract(ph), pb=fract(ph+.5);
          float wa=1.-abs(2.*pa-1.), wb=1.-wa;
          float sa=mod(floor(ph),61.)*7.13, sb=mod(floor(ph+.5),61.)*7.13+311.7;
          float dens=clamp(inkA*1.15,0.,.85);
          float g=glit(gl_FragCoord.xy-vel*pa*T,sa,dens,n)*wa+glit(gl_FragCoord.xy-vel*pb*T,sb,dens,n)*wb;
          vec3 E=tint*g;
          float a2=clamp(outA+dot(E,LW),0.,1.);
          rgb=(rgb*outA+E)/max(a2,1e-4); outA=a2;
        }
        gl_FragColor=vec4(rgb,outA);
      }`,
  }));

  const group = new THREE.Group();
  group.add(plane);
  scene.add(group);

  let tok = 0, shown = -1;
  function fill(it) {
    metaEl.innerHTML = "<span>" + it.role + "</span>" + (it.status ? '<span class="live"><i aria-hidden="true"></i>' + it.status + "</span>" : "");
    lineEl.innerHTML = it.line;
    ctaEl.innerHTML = it.cta + ' <i aria-hidden="true">→</i>';
    ctaEl.href = it.href;
  }
  function buildTitle(name) {
    titleEl.textContent = "";
    titleEl.style.fontSize = "";
    titleEl.setAttribute("aria-label", name);
    const L = [];
    name.split(" ").forEach((w, wi) => {
      if (wi) titleEl.appendChild(document.createTextNode(" "));
      const wd = document.createElement("span");
      wd.className = "wd";
      wd.setAttribute("aria-hidden", "true");
      for (const ch of w) {
        const s = document.createElement("span");
        s.className = "ch";
        s.textContent = ch;
        wd.appendChild(s);
        L.push(s);
      }
      titleEl.appendChild(wd);
    });
    const cw = copy.clientWidth, widest = Math.max(...$$(".wd", titleEl).map((w) => w.offsetWidth));
    if (widest > cw) titleEl.style.fontSize = (parseFloat(getComputedStyle(titleEl).fontSize) * cw / widest * .98) + "px";
    return L;
  }
  const rnd = (a, b) => a + Math.random() * (b - a);
  const rest = [metaEl, lineEl, ctaEl];
  function setCopy(k, instant) {
    if (k === shown) return;
    shown = k;
    const it = items[k], t = ++tok;
    numEl.textContent = String(k + 1).padStart(2, "0");
    live.textContent = it.name + ", " + (k + 1) + " sur " + N;
    frame.href = it.href;
    frame.setAttribute("aria-label", "Ouvrir " + it.name);
    idxBtns.forEach((b, i) => { b.classList.toggle("on", i === k); if (i === k) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    if (instant || still()) { buildTitle(it.name); fill(it); rest.forEach((el) => el.getAnimations().forEach((a) => a.cancel())); return; }
    $$(".ch", titleEl).forEach((l) => l.animate([{ filter: "blur(0px)", opacity: 1, transform: "none" }, { filter: "blur(18px)", opacity: 0, transform: "translateY(" + rnd(-16, 16) + "px) scale(1.25)" }],
      { duration: 520, delay: rnd(0, 160), easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }));
    rest.forEach((el, i) => el.animate([{ opacity: 1, transform: "none", filter: "blur(0px)" }, { opacity: 0, transform: "translateY(-8px)", filter: "blur(8px)" }],
      { duration: 420, delay: i * 40, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }));
    setTimeout(() => {
      if (t !== tok) return;
      buildTitle(it.name).forEach((l) => l.animate([{ filter: "blur(18px)", opacity: 0, transform: "scale(1.25)" }, { filter: "blur(0px)", opacity: 1, transform: "none" }],
        { duration: 900, delay: rnd(0, 320), easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
      fill(it);
      rest.forEach((el, i) => el.animate([{ opacity: 0, transform: "translateY(10px)", filter: "blur(8px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }],
        { duration: 900, delay: 260 + i * 110, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" }));
    }, 560);
  }

  const IN = 2.2, PER = 2.4, OUT = 1.4;
  const LEAD = .5;
  let W = 1, H = 1, L = 1, on = false, broken = false, sized = "";
  function layout() {
    W = innerWidth;
    H = innerHeight;
    if (!on) { work.style.height = ""; sized = ""; return; }
    const key = W + "x" + H + ":" + N;
    if (key === sized) return;
    sized = key;
    L = H * (IN + (N - 1) * PER + OUT);
    work.style.height = (L + H - LEAD * H) + "px";
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    D = (H / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.position.set(0, 0, D);
    camera.updateProjectionMatrix();
    if (shown > -1) { const k = shown; shown = -1; setCopy(k, true); }
  }
  function yFor(k) {
    const top = work.getBoundingClientRect().top + scrollY;
    return top + H * (IN - LEAD + PER * Math.min(N - 1, k + (k < N - 1 ? .12 : 0)));
  }
  window.vrWork = { yFor };
  function go(k) {
    const y = yFor(k);
    if (window.vrLenis) window.vrLenis.scrollTo(y, { duration: 1.4 + Math.abs(k - shown) * .25 });
    else scrollTo({ top: y, behavior: still() ? "auto" : "smooth" });
  }
  idxBtns.forEach((b, i) => b.addEventListener("click", () => go(i)));

  let hovT = 0, hov = 0, mx = .5, my = .5;
  frame.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") { hovT = 1; hint.classList.add("used"); } });
  frame.addEventListener("pointerleave", () => { hovT = 0; });
  frame.addEventListener("pointermove", (e) => {
    const b = frame.getBoundingClientRect();
    mx = (e.clientX - b.left) / b.width;
    my = (e.clientY - b.top) / b.height;
  });
  frame.addEventListener("dragstart", (e) => e.preventDefault());

  let tS = 0, last = performance.now(), first = true, rx = 0, ry = 0;
  const outCubic = (x) => 1 - Math.pow(1 - x, 3);
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    if (!on) return;
    const r = work.getBoundingClientRect();
    if (r.bottom < -40 || r.top > H + 40) { first = true; return; }
    const t = clamp(LEAD * H - r.top, 0, L);
    if (first || Math.abs(t - tS) > H * 1.5) tS = t;
    else tS += (t - tS) * (1 - Math.exp(-dt * 3.5));
    first = false;
    const enter = clamp(tS / (IN * H), 0, 1);
    const leave = clamp((tS - (IN + (N - 1) * PER) * H) / (OUT * H), 0, 1);
    const posS = clamp((tS - IN * H) / (PER * H), 0, N - 1);

    let k = Math.min(N - 1, Math.floor(posS + 1e-4)), f = posS - k;
    let A = k, B = Math.min(N - 1, k + 1), eA = 0, eB = 0, mix = k >= N - 1 ? 0 : sm(.25, 1, f), act;
    if (enter < 1) { A = 0; B = 0; eA = 1; mix = sm(.12, .92, enter); act = 0; }
    else if (leave > 0) { A = N - 1; B = N - 1; eB = 1; mix = sm(.05, .9, leave); act = N - 1; }
    else act = mix > .5 ? B : A;
    pu.uSeed.value = 1.3 + A * 4.7 + B * 2.9 + eA * 11. + eB * 17.;
    const dir = (A + B) % 2 ? -1 : 1;
    setCopy(act);
    copy.style.opacity = (sm(.7, 1, enter) * (1 - sm(.05, .5, leave))).toFixed(3);
    stage.style.setProperty("--in", (sm(.15, .6, enter) * (1 - sm(.6, 1, leave))).toFixed(3));

    pu.tA.value = eA ? blank : (tex[A] || blank); pu.aA.value.copy(asp[A]); pu.uEA.value = eA || !tex[A] ? 1 : 0;
    pu.tB.value = eB ? blank : (tex[B] || blank); pu.aB.value.copy(asp[B]); pu.uEB.value = eB || !tex[B] ? 1 : 0;
    pu.uMix.value = mix;
    const midv = Math.sin(Math.PI * mix);
    pu.uT.value = midv;
    pu.uTime.value = now / 1000;
    pu.uNight.value = night() ? 1 : 0;

    idxBtns.forEach((b, i) => b.style.setProperty("--f", clamp(posS - i + .5, 0, 1).toFixed(3)));

    const b = frame.getBoundingClientRect();
    const pad = Math.round(b.height * PAD);
    plane.scale.set(b.width + pad * 2, b.height + pad * 2, 1);
    pu.uSize.value.set(b.width, b.height);
    pu.uPadPx.value = pad;
    hov += (hovT - hov) * (1 - Math.exp(-dt * 8));
    pu.uHover.value = hov;
    pu.uMouse.value.set(mx, 1 - my);
    rx += ((hovT ? (my - .5) * .05 : 0) - rx) * (1 - Math.exp(-dt * 4));
    ry += ((hovT ? (mx - .5) * .07 : 0) - ry) * (1 - Math.exp(-dt * 4));
    const far = 1 - outCubic(sm(0, .95, enter)), sink = sm(0, 1, leave);
    const depth = far * 1900 + sink * sink * 900;
    group.position.set(b.left + b.width / 2 - W / 2 - far * W * .06, H / 2 - (b.top + b.height / 2) - far * H * .1 + sink * H * .05, -midv * 120 - depth);
    group.rotation.set(rx + midv * .05 + far * .55 - sink * .25, ry + midv * .14 * dir - far * .35 + sink * .2, far * .06);
    try { renderer.render(scene, camera); } catch (e) { broken = true; mode(); }
  }

  function mode() {
    const was = on;
    on = hasGL && !broken && !still() && innerWidth > 960 && innerHeight > 560;
    work.classList.toggle("gl", on);
    work.classList.toggle("static", !on);
    if (on && !was) {
      if (cards.some((c) => c.hidden)) { const all = $('.w-filter[data-role="all"]', work); if (all) all.click(); }
      first = true;
      shown = -1;
      setCopy(0, true);
    }
    layout();
  }
  mode();
  addEventListener("resize", mode);
  const relayout = () => { sized = ""; layout(); };
  addEventListener("load", relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  let wasDark = night(), wasStill = still();
  new MutationObserver(() => {
    const d = night(), st = still();
    if (d !== wasDark) { wasDark = d; readColors(); }
    if (st !== wasStill) { wasStill = st; mode(); }
  }).observe(root, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("vr:workfilter", layout);
  requestAnimationFrame(tick);
}

const track = $("#bandTrack");
if (track) {
  track.innerHTML += track.innerHTML;
  let x = 0, lastY = scrollY, boost = 0, dir = 1;
  (function band() {
    requestAnimationFrame(band);
    const y = scrollY, dy = y - lastY;
    lastY = y;
    if (still()) { track.style.transform = ""; return; }
    if (Math.abs(dy) > 0.5) dir = dy > 0 ? 1 : -1;
    boost += (Math.min(Math.abs(dy), 80) * 0.25 - boost) * 0.1;
    x -= (0.5 + boost) * dir;
    const half = track.scrollWidth / 2;
    if (half > 0) { if (-x > half) x += half; if (x > 0) x -= half; }
    track.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
  })();
}

addEventListener("load", function () {
  setTimeout(function () {
    var w = document.getElementById("work");
    if (w && !w.dataset.ready) w.classList.add("static");
  }, 2500);
});
