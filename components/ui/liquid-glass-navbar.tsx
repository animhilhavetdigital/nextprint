"use client";

/**
 * Styled after okaydev.co `.core-header` (REA capture).
 * White floating pill, uppercase links with text-roll, black CTA + arrow.
 */

import { useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");
const SPRING_SOFT = { type: "spring", stiffness: 240, damping: 30 } as const;
const SPRING_SETTLE = { type: "spring", stiffness: 380, damping: 32 } as const;

export interface NavItem {
  label: string;
  href: string;
}

export interface NavCta {
  label: string;
  href: string;
}

export interface LiquidGlassNavbarProps {
  logo: ReactNode;
  items: NavItem[];
  cta?: NavCta;
  secondaryCta?: NavCta;
  className?: string;
}

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  const line = "absolute left-0 h-0.5 w-full rounded-full bg-current";
  return (
    <span className="relative block h-3 w-[18px]" aria-hidden>
      <motion.span
        className={line}
        initial={false}
        transition={SPRING_SETTLE}
        animate={isOpen ? { top: "50%", y: "-50%", rotate: 45 } : { top: "0%", y: "0%", rotate: 0 }}
      />
      <motion.span
        className={line}
        initial={false}
        transition={SPRING_SETTLE}
        animate={isOpen ? { top: "50%", y: "-50%", rotate: -45 } : { top: "100%", y: "-100%", rotate: 0 }}
      />
    </span>
  );
}

/** Fixed clip box so the roll animation cannot throw vertical alignment off. */
function RollLabel({ children }: { children: string }) {
  return (
    <span className="relative inline-block h-[14px] overflow-hidden align-middle leading-[14px]">
      <span className="block h-[14px] leading-[14px] transition-transform duration-[240ms] ease-[cubic-bezier(.23,1,.32,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 block h-[14px] w-full translate-y-full leading-[14px] transition-transform duration-[240ms] ease-[cubic-bezier(.23,1,.32,1)] delay-[40ms] group-hover:translate-y-0 group-focus-visible:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

const linkClass =
  "group inline-flex h-9 items-center justify-center px-3 text-[13px] font-medium tracking-[0.04em] text-[#0c0c0c] uppercase outline-none";

export function LiquidGlassNavbar({ logo, items, cta, secondaryCta, className }: LiquidGlassNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <header className={cn("pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-5 md:pt-4", className)}>
        <motion.nav
          aria-label="Navigation principale"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_SOFT}
          className={cn(
            "pointer-events-auto w-full max-w-[1280px] bg-white shadow-[0_10px_6px_0_rgba(0,0,0,0.06)]",
            isOpen ? "overflow-hidden rounded-[1.75rem]" : "rounded-full",
          )}
        >
          <div className="relative flex h-14 items-center justify-between gap-3 px-4 md:px-5">
            <a href="/" aria-label="HD Next Print, accueil" className="relative z-10 flex shrink-0 items-center">
              {logo}
            </a>

            <ul className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex">
              {items.map((item) => (
                <li key={item.label} className="pointer-events-auto flex items-center">
                  <a href={item.href} className={linkClass}>
                    <RollLabel>{item.label}</RollLabel>
                  </a>
                </li>
              ))}
            </ul>

            <div className="relative z-10 flex shrink-0 items-center gap-1 md:gap-2">
              {secondaryCta && (
                <a href={secondaryCta.href} className={cn(linkClass, "hidden md:inline-flex")}>
                  <RollLabel>{secondaryCta.label}</RollLabel>
                </a>
              )}
              {cta && (
                <InteractiveHoverButton href={cta.href} size="sm" className="hidden shrink-0 md:inline-flex">
                  {cta.label}
                </InteractiveHoverButton>
              )}
              <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={isOpen}
                className="inline-flex size-10 items-center justify-center rounded-full text-[#0c0c0c] outline-none focus-visible:ring-2 focus-visible:ring-[#005bea]/50 md:hidden"
              >
                <MenuIcon isOpen={isOpen} />
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={SPRING_SOFT}
                className="overflow-hidden border-t border-black/5 md:hidden"
              >
                <ul className="flex flex-col gap-0.5 px-3 py-3">
                  {items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="flex h-11 items-center rounded-full px-4 text-sm font-medium tracking-[0.04em] text-[#0c0c0c] uppercase transition-colors hover:bg-black/5"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  {secondaryCta && (
                    <li>
                      <a
                        href={secondaryCta.href}
                        onClick={() => setIsOpen(false)}
                        className="flex h-11 items-center rounded-full px-4 text-sm font-medium tracking-[0.04em] text-[#0c0c0c] uppercase transition-colors hover:bg-black/5"
                      >
                        {secondaryCta.label}
                      </a>
                    </li>
                  )}
                  {cta && (
                    <li className="pt-1">
                      <InteractiveHoverButton
                        href={cta.href}
                        block
                        onClick={() => setIsOpen(false)}
                      >
                        {cta.label}
                      </InteractiveHoverButton>
                    </li>
                  )}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      </header>
    </MotionConfig>
  );
}

export default LiquidGlassNavbar;
