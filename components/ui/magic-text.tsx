"use client";

import * as React from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export interface MagicTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
}

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: number[];
  className?: string;
  reduceMotion: boolean | null;
}

const Word: React.FC<WordProps> = ({ children, progress, range, className, reduceMotion }) => {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className={cn("relative mt-[12px] mr-1 text-3xl font-semibold", className)}>
      <span className="absolute opacity-20">{children}</span>
      <motion.span style={{ opacity: reduceMotion ? 1 : opacity }}>{children}</motion.span>
    </span>
  );
};

export const MagicText: React.FC<MagicTextProps> = ({ text, className, wordClassName }) => {
  const container = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "start 0.25"],
  });

  const words = text.split(" ");

  return (
    <p ref={container} className={cn("flex flex-wrap leading-[0.5] p-4", className)}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;

        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            className={wordClassName}
            reduceMotion={reduceMotion}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
};
