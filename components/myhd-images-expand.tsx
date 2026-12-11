"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  ContainerAnimated,
  ContainerInset,
  ContainerScroll,
  ContainerSticky,
  HeroButton,
  HeroVideo,
} from "@/components/ui/animated-video-on-scroll";

type Demo = {
  id: string;
  title: string;
  description: string;
  label?: string;
  scenes: [string, string[], unknown][];
};

const BACKGROUNDS = {
  catalogue:
    "radial-gradient(40% 40% at 50% 20%, #0e19ae 0%, #0b1387 22.92%, #080f67 42.71%, #030526 88.54%)",
  campagne:
    "radial-gradient(42% 44% at 50% 18%, #0f766e 0%, #115e59 24%, #134e4a 48%, #042f2e 88.54%)",
};

function ScrollVideo({
  demo,
  index,
}: {
  demo: Demo;
  index: number;
}) {
  const headingId = `myhd-images-title-${demo.id}`;
  const sectionId = index === 0 ? "demonstrations" : `demonstration-${demo.id}`;
  const heading = index === 0 ? "MyHD en images" : demo.title;
  const background = demo.id === "campagne" ? BACKGROUNDS.campagne : BACKGROUNDS.catalogue;
  const reduceMotion = useReducedMotion();
  const [still, setStill] = useState(false);

  useEffect(() => {
    const sync = () => setStill(document.documentElement.classList.contains("still"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const sectionClass =
    demo.id === "campagne" ? "myhd-video-scroll myhd-video-scroll-campagne" : "myhd-video-scroll";

  if (reduceMotion || still) {
    return (
      <section id={sectionId} className={sectionClass} aria-labelledby={headingId}>
        <div
          className="myhd-video-scroll-static flex min-h-svh w-full flex-col items-center justify-center px-6 py-10 pt-24 text-center text-slate-50"
          style={{ background }}
        >
          <p className="myhd-videos-kicker">HD NEXT PRINT / MyHD</p>
          <h2 id={headingId}>{heading}</h2>
          <p className="myhd-video-scroll-lead">{index === 0 ? demo.title : "Démonstration"}</p>
          <p className="myhd-video-scroll-copy">{demo.description}</p>
          <video
            className="relative z-10 mx-auto mt-6 h-auto max-h-[450px] w-auto max-w-full rounded-2xl"
            src={`/myhd/${demo.id}.mp4`}
            poster={`/myhd/${demo.id}.jpg`}
            autoPlay
            muted
            loop
            playsInline
            aria-label={demo.title}
          />
          <a className="myhd-video-scroll-file" href={`/myhd/${demo.id}.mp4`}>
            Voir le fichier vidéo
          </a>
        </div>
      </section>
    );
  }

  return (
    <section id={sectionId} className={sectionClass} aria-labelledby={headingId}>
      <ContainerScroll className="myhd-video-scroll-track h-[350vh]">
        <ContainerSticky
          className="flex flex-col items-center justify-center bg-stone-900 px-6 py-10 pt-24 text-center text-slate-50"
          style={{ background }}
        >
          <ContainerAnimated className="space-y-4 text-center">
            <p className="myhd-videos-kicker">HD NEXT PRINT / MyHD</p>
            <h2 id={headingId}>{heading}</h2>
            <p className="myhd-video-scroll-lead">{index === 0 ? demo.title : "Démonstration"}</p>
            <p className="myhd-video-scroll-copy">{demo.description}</p>
          </ContainerAnimated>

          <ContainerInset className="flex max-h-[450px] w-full max-w-5xl items-center justify-center py-6">
            <HeroVideo
              className="mx-auto h-auto max-h-[min(450px,46svh)] w-auto max-w-full"
              src={`/myhd/${demo.id}.mp4`}
              poster={`/myhd/${demo.id}.jpg`}
              aria-label={demo.title}
            />
          </ContainerInset>
          <ContainerAnimated
            transition={{ delay: 0.4 }}
            outputRange={[-120, 0]}
            inputRange={[0, 0.7]}
            className="mx-auto mt-2 w-fit"
          >
            <HeroButton
              type="button"
              className="text-slate-50"
              onClick={() => {
                window.location.href = `/myhd/${demo.id}.mp4`;
              }}
            >
              Voir le fichier vidéo
            </HeroButton>
          </ContainerAnimated>
        </ContainerSticky>
      </ContainerScroll>
    </section>
  );
}

export function MyHDImagesExpand({ demos }: { demos: Demo[] }) {
  return (
    <>
      {demos.map((demo, index) => (
        <ScrollVideo key={demo.id} demo={demo} index={index} />
      ))}
    </>
  );
}
