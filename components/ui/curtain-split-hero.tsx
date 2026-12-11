"use client";

import {
  motion,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type CurtainImage = { src: string; alt: string };

const DEFAULT_IMAGES: CurtainImage[] = [
  { src: "/site/catalogue-ouvert.jpg", alt: "Catalogue MyHD" },
  { src: "/site/brochures.jpg", alt: "Parcours catalogue" },
  { src: "/site/abribus.jpg", alt: "Campagne multisite" },
  { src: "/site/tente-salon.jpg", alt: "Stand de salon" },
  { src: "/site/livres-empiles.jpg", alt: "Livres imprimés" },
  { src: "/site/cartes-visite.jpg", alt: "Cartes de visite" },
  { src: "/site/etui-suspendu.jpg", alt: "Packaging" },
  { src: "/site/stand-plv.jpg", alt: "Signalétique" },
];

const SPRING_CONFIG = { stiffness: 65, damping: 22, mass: 0.5 };

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

interface CurtainCardProps {
  item: CurtainImage;
  index: number;
  total: number;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  isSpreadActive: boolean;
  stage: StageDimensions;
}

function CurtainCard({
  item,
  index,
  total,
  progress,
  pointer,
  isSpreadActive,
  stage,
}: CurtainCardProps) {
  const half = total / 2;
  const isLeft = index % 2 === 0;
  const wingIndex = Math.floor(index / 2);
  const norm = wingIndex / (half - 1) - 0.5;
  const sideMult = isLeft ? -1 : 1;

  const cardWidth = stage.isMobile ? 70 : 92;
  const cardHeight = stage.isMobile ? 95 : 124;

  const archCurve = Math.cos(norm * Math.PI) * (stage.width * 0.025);
  const targetX = sideMult * (stage.width * (stage.isMobile ? 0.32 : 0.34) + archCurve);
  const targetY = norm * (stage.height * 0.58);
  const targetRotate = sideMult * (norm * 18);

  const initialX = sideMult * (wingIndex * 4);
  const initialY = norm * 10;
  const initialRotate = sideMult * (wingIndex * 2);

  const translate = useTransform(
    [progress, pointer.x, pointer.y],
    ([p, px, py]: number[]) => {
      const easeP = 1 - Math.pow(1 - p, 3);
      const tx = initialX + (targetX - initialX) * easeP;
      const ty = initialY + (targetY - initialY) * easeP;
      const maxParallaxX = stage.isMobile ? 8 : 16;
      const maxParallaxY = stage.isMobile ? 6 : 14;
      const dx = tx + px * (isLeft ? -maxParallaxX : maxParallaxX) * easeP;
      const dy = ty + py * maxParallaxY * easeP;
      return `calc(-50% + ${dx}px) calc(-50% + ${dy}px)`;
    },
  );

  const rotate = useTransform(progress, [0, 0.45, 1], [initialRotate, isLeft ? -14 : 14, targetRotate]);
  const scale = useTransform(progress, [0, 0.5, 1], [1, 0.96, 0.92]);

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 cursor-pointer select-none will-change-transform"
      style={{
        width: cardWidth,
        height: cardHeight,
        zIndex: isLeft ? index + 1 : total - index,
        translate,
        rotate,
        scale,
      }}
      whileHover={
        isSpreadActive
          ? { scale: 1.08, zIndex: 50, rotate: 0, transition: SPRING_CONFIG }
          : { scale: 0.98 }
      }
      whileTap={{ scale: 1.04, zIndex: 50 }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#1a3352] shadow-xl shadow-black/40 ring-1 ring-white/15 transition-shadow duration-300 hover:shadow-2xl hover:ring-[#97e9ff]/50">
        <img
          src={item.src}
          alt={item.alt}
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-110"
        />
      </div>
    </motion.div>
  );
}

export interface CurtainSplitHeroProps {
  images?: CurtainImage[];
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  closedHint?: string;
  openHint?: string;
  className?: string;
}

export default function CurtainSplitHero({
  images = DEFAULT_IMAGES,
  eyebrow = "MyHD · Votre espace Web-to-Print",
  title = (
    <>
      Du devis au réassort,
      <br />
      un seul espace.
    </>
  ),
  description = "Préparez une demande, retrouvez le fichier de la dernière commande et suivez vos productions.",
  closedHint = "Défiler ou cliquer pour ouvrir",
  openHint = "Défiler vers le haut ou cliquer pour fermer",
  className,
}: CurtainSplitHeroProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const cards = images.slice(0, 8);

  const [stage, setStage] = useState<StageDimensions>({
    width: 1000,
    height: 640,
    isMobile: false,
  });

  const rawProgress = useMotionValue(0);
  const progress = useSpring(rawProgress, SPRING_CONFIG);
  const [isSpreadActive, setIsSpreadActive] = useState(false);
  useMotionValueEvent(progress, "change", (p) => setIsSpreadActive(p > 0.65));

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, SPRING_CONFIG);
  const pointerY = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateDimensions = () => {
      const rect = el.getBoundingClientRect();
      setStage({
        width: rect.width,
        height: rect.height,
        isMobile: rect.width < 768,
      });
    };
    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const current = rawProgress.get();
      const delta = e.deltaY * 0.002;
      const next = Math.min(1, Math.max(0, current + delta));
      if ((e.deltaY > 0 && current < 1) || (e.deltaY < 0 && current > 0)) {
        e.preventDefault();
        rawProgress.set(next);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [rawProgress]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const toggleCurtain = () => {
    rawProgress.set(rawProgress.get() > 0.5 ? 0 : 1);
  };

  const textY = useTransform(progress, [0.25, 0.85], [30, 0]);
  const textOpacity = useTransform(progress, [0.3, 0.8], [0, 1]);
  const lineScale = useTransform(progress, [0.35, 0.85], [0, 1]);

  return (
    <section className={["relative flex w-full flex-col items-center justify-center", className].filter(Boolean).join(" ")}>
      <div
        ref={stageRef}
        onClick={toggleCurtain}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex h-[430px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#08182f] text-[#f4f7fb] shadow-sm transition-colors duration-300 sm:h-[480px] sm:rounded-3xl md:h-[510px]"
        role="button"
        tabIndex={0}
        aria-label={isSpreadActive ? openHint : closedHint}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleCurtain();
          }
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_54%,#17586c_0%,transparent_60%)] opacity-90" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#2a4666_1px,transparent_1px)] opacity-70 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_50%,transparent_100%)] [background-size:24px_24px]" />

        <motion.div
          className="pointer-events-none z-[5] flex max-w-xs flex-col items-center px-4 text-center sm:max-w-sm"
          style={{ y: textY, opacity: textOpacity }}
        >
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#97e9ff] uppercase">
            {eyebrow}
          </span>
          <h2 className="mt-2 text-2xl leading-[0.95] font-normal tracking-tight text-white sm:text-3xl md:text-4xl">
            {title}
          </h2>
          <motion.div
            style={{ scaleX: lineScale }}
            className="my-3 h-px w-14 origin-center bg-[#97e9ff]/70 sm:my-4 sm:w-16"
          />
          <p className="max-w-[36ch] text-[11px] leading-relaxed font-light text-[#d9e6f5] sm:text-xs">
            {description}
          </p>
        </motion.div>

        <div className="pointer-events-auto absolute inset-0 z-10">
          {cards.map((item, i) => (
            <CurtainCard
              key={`${item.src}-${i}`}
              item={item}
              index={i}
              total={cards.length}
              progress={progress}
              pointer={{ x: pointerX, y: pointerY }}
              isSpreadActive={isSpreadActive}
              stage={stage}
            />
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-4 z-30 flex items-center gap-2 rounded-full border border-white/15 bg-[#102b48]/85 px-3.5 py-1.5 text-[10px] font-medium tracking-wide text-[#d9e6f5] backdrop-blur-md">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
              isSpreadActive ? "bg-emerald-400" : "bg-[#97e9ff]"
            }`}
          />
          <span>{isSpreadActive ? openHint : closedHint}</span>
        </div>
      </div>
    </section>
  );
}
