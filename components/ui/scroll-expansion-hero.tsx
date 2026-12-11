"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc: string;
  posterSrc?: string;
  videos?: { src: string; poster?: string; label?: string }[];
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  children?: ReactNode;
  className?: string;
  id?: string;
}

const ScrollExpandMedia = ({
  mediaType = "video",
  mediaSrc,
  posterSrc,
  videos,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend,
  children,
  className = "",
  id,
}: ScrollExpandMediaProps) => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showContent, setShowContent] = useState<boolean>(false);
  const [mediaFullyExpanded, setMediaFullyExpanded] = useState<boolean>(false);
  const [isMobileState, setIsMobileState] = useState<boolean>(false);
  const [reduceMotion, setReduceMotion] = useState<boolean>(false);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setScrollProgress(0);
    setShowContent(false);
    setMediaFullyExpanded(false);
  }, [mediaType]);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const updateProgress = () => {
      if (reduceMotion) {
        setScrollProgress(1);
        setMediaFullyExpanded(true);
        setShowContent(true);
        return;
      }
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const travel = Math.max(track.offsetHeight - window.innerHeight, 1);
      const next = Math.min(Math.max(-rect.top / travel, 0), 1);
      setScrollProgress(next);
      setMediaFullyExpanded(next >= 1);
      setShowContent(next >= 0.72);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [reduceMotion, mediaType]);

  useEffect(() => {
    const checkIfMobile = (): void => {
      setIsMobileState(window.innerWidth < 768);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const pair = Boolean(videos && videos.length > 1);
  const mediaWidth = pair
    ? (isMobileState ? 300 : 540) + scrollProgress * (isMobileState ? 72 : 860)
    : 300 + scrollProgress * (isMobileState ? 650 : 1250);
  const mediaHeight = pair
    ? (isMobileState ? 380 : 210) + scrollProgress * (isMobileState ? 250 : 280)
    : 400 + scrollProgress * (isMobileState ? 200 : 400);
  const textTranslateX = scrollProgress * (isMobileState ? 180 : 150);

  const firstWord = title ? title.split(" ")[0] : "";
  const restOfTitle = title ? title.split(" ").slice(1).join(" ") : "";

  return (
    <div
      ref={sectionRef}
      id={id}
      className={`scroll-expand myhd-expand transition-colors duration-700 ease-in-out ${className}`}
    >
      <div ref={trackRef} className="relative" style={{ height: reduceMotion ? "100dvh" : "240vh" }}>
        <section className="sticky top-0 flex flex-col items-center justify-start h-[100dvh] overflow-hidden">
          <div className="relative w-full flex flex-col items-center h-[100dvh]">
            <motion.div
              className="absolute inset-0 z-0 h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 - scrollProgress * 0.85 }}
              transition={{ duration: 0.1 }}
            >
              <Image
                src={bgImageSrc}
                alt=""
                width={1920}
                height={1080}
                className="h-screen w-screen object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-[#08182f]/55" />
            </motion.div>

            <div className="container mx-auto flex flex-col items-center justify-start relative z-10">
              <div className="flex flex-col items-center justify-center w-full h-[100dvh] relative">
                <div
                  className="absolute z-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-none rounded-2xl"
                  style={{
                    width: `${mediaWidth}px`,
                    height: `${mediaHeight}px`,
                    maxWidth: "95vw",
                    maxHeight: "85vh",
                    boxShadow: "0px 0px 50px rgba(0, 0, 0, 0.3)",
                  }}
                >
                  {pair && videos ? (
                  <div className={`relative h-full w-full ${mediaFullyExpanded ? "" : "pointer-events-none"}`}>
                    <div className="myhd-expand-pair">
                      {videos.map((video) => (
                        <video
                          key={video.src}
                          src={video.src}
                          poster={video.poster}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="auto"
                          controls={mediaFullyExpanded}
                          aria-label={video.label}
                          disablePictureInPicture
                          disableRemotePlayback
                        />
                      ))}
                    </div>
                    <motion.div
                      className="pointer-events-none absolute inset-0 rounded-xl bg-black/30"
                      initial={{ opacity: 0.7 }}
                      animate={{ opacity: mediaFullyExpanded ? 0 : 0.5 - scrollProgress * 0.3 }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>
                ) : mediaType === "video" ? (
                    mediaSrc.includes("youtube.com") ? (
                      <div className="relative w-full h-full pointer-events-none">
                        <iframe
                          width="100%"
                          height="100%"
                          src={
                            mediaSrc.includes("embed")
                              ? mediaSrc +
                                (mediaSrc.includes("?") ? "&" : "?") +
                                "autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1"
                              : mediaSrc.replace("watch?v=", "embed/") +
                                "?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1&playlist=" +
                                mediaSrc.split("v=")[1]
                          }
                          className="w-full h-full rounded-xl"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                        <div
                          className="absolute inset-0 z-10"
                          style={{ pointerEvents: "none" }}
                        ></div>

                        <motion.div
                          className="absolute inset-0 bg-black/30 rounded-xl"
                          initial={{ opacity: 0.7 }}
                          animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                          transition={{ duration: 0.2 }}
                        />
                      </div>
                    ) : (
                      <div className="relative w-full h-full pointer-events-none">
                        <video
                          src={mediaSrc}
                          poster={posterSrc}
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="auto"
                          className="w-full h-full object-cover rounded-xl"
                          controls={false}
                          disablePictureInPicture
                          disableRemotePlayback
                        />
                        <div
                          className="absolute inset-0 z-10"
                          style={{ pointerEvents: "none" }}
                        ></div>

                        <motion.div
                          className="absolute inset-0 bg-black/30 rounded-xl"
                          initial={{ opacity: 0.7 }}
                          animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                          transition={{ duration: 0.2 }}
                        />
                      </div>
                    )
                  ) : (
                    <div className="relative w-full h-full">
                      <Image
                        src={mediaSrc}
                        alt={title || "Media content"}
                        width={1280}
                        height={720}
                        className="w-full h-full object-cover rounded-xl"
                      />

                      <motion.div
                        className="absolute inset-0 bg-black/50 rounded-xl"
                        initial={{ opacity: 0.7 }}
                        animate={{ opacity: 0.7 - scrollProgress * 0.3 }}
                        transition={{ duration: 0.2 }}
                      />
                    </div>
                  )}

                  <div className="flex flex-col items-center text-center relative z-10 mt-4 transition-none">
                    {date && (
                      <p
                        className="text-2xl text-blue-200"
                        style={{ transform: `translateX(-${textTranslateX}vw)` }}
                      >
                        {date}
                      </p>
                    )}
                    {scrollToExpand && (
                      <p
                        className="text-blue-200 font-medium text-center"
                        style={{ transform: `translateX(${textTranslateX}vw)` }}
                      >
                        {scrollToExpand}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className={`flex items-center justify-center text-center gap-4 w-full relative z-10 transition-none flex-col ${
                    textBlend ? "mix-blend-difference" : "mix-blend-normal"
                  }`}
                >
                  <motion.h2
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-200 transition-none"
                    style={{ transform: `translateX(-${textTranslateX}vw)` }}
                  >
                    {firstWord}
                  </motion.h2>
                  <motion.h2
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-blue-200 transition-none"
                    style={{ transform: `translateX(${textTranslateX}vw)` }}
                  >
                    {restOfTitle}
                  </motion.h2>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <motion.section
        className="flex flex-col w-full px-8 py-10 md:px-16 lg:py-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: showContent || mediaFullyExpanded ? 1 : 0.35 }}
        transition={{ duration: 0.7 }}
      >
        {children}
      </motion.section>
    </div>
  );
};

export default ScrollExpandMedia;
export { ScrollExpandMedia };
