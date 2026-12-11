"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "inverse";
type Size = "sm" | "md";

type CommonProps = {
  text?: string;
  href?: string;
  variant?: Variant;
  size?: Size;
  block?: boolean;
  className?: string;
  children?: React.ReactNode;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  style?: React.CSSProperties;
};

type ButtonProps = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onClick"> & {
    href?: undefined;
  };

type AnchorProps = CommonProps & {
  href: string;
};

function isInternal(href: string) {
  return href.startsWith("/") || href.startsWith("#") || href.startsWith("?");
}

function labelOf(text: string | undefined, children: React.ReactNode) {
  if (text) return text;
  if (typeof children === "string" || typeof children === "number") return String(children);
  return children;
}

const InteractiveHoverButton = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps | AnchorProps>(
  (
    {
      text,
      href,
      variant = "solid",
      size = "md",
      block = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const label = labelOf(text, children);
    const classes = cn(
      "ihb group",
      variant === "outline" && "ihb-outline",
      variant === "inverse" && "ihb-inverse",
      variant === "solid" && "ihb-solid",
      size === "sm" && "ihb-sm",
      block && "ihb-block",
      className,
    );

    const content = (
      <>
        <span className="ihb-label">{label}</span>
        <span className="ihb-hover" aria-hidden="true">
          <span>{label}</span>
          <ArrowRight className="ihb-arrow" />
        </span>
        <span className="ihb-dot" aria-hidden="true" />
      </>
    );

    if (href) {
      const anchorProps = props as Omit<AnchorProps, keyof CommonProps> & CommonProps;
      if (isInternal(href)) {
        return (
          <Link
            href={href}
            className={classes}
            ref={ref as React.Ref<HTMLAnchorElement>}
            onClick={anchorProps.onClick}
            target={anchorProps.target}
            rel={anchorProps.rel}
            style={anchorProps.style}
          >
            {content}
          </Link>
        );
      }
      return (
        <a
          href={href}
          className={classes}
          ref={ref as React.Ref<HTMLAnchorElement>}
          onClick={anchorProps.onClick}
          target={anchorProps.target}
          rel={anchorProps.rel}
          style={anchorProps.style}
        >
          {content}
        </a>
      );
    }

    const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        {...buttonProps}
      >
        {content}
      </button>
    );
  },
);

InteractiveHoverButton.displayName = "InteractiveHoverButton";

export { InteractiveHoverButton };
export default InteractiveHoverButton;
