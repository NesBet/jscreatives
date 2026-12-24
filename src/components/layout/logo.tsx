"use client";

import Image from "next/image";
import Link from "next/link";
import { useSiteLogo } from "@/components/layout/site-logo-provider";
import { brandLogo } from "@/content/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  invert?: boolean;
  className?: string;
  source?: "site" | "brand";
}

export function Logo({ invert = false, className, source = "site" }: LogoProps) {
  const siteLogo = useSiteLogo();
  const logo = source === "brand" ? brandLogo : siteLogo;

  return (
    <Link
      href="/"
      aria-label="JS CREATIVES home"
      className={cn(
        "group inline-flex items-center gap-2.5 outline-none transition-opacity hover:opacity-80",
        className
      )}
    >
      <Image
        src={logo.url}
        alt=""
        width={150}
        height={150}
        priority
        unoptimized
        className={cn(
          "h-11 w-11 shrink-0 object-contain",
          invert ? "grayscale invert mix-blend-screen" : "mix-blend-multiply"
        )}
      />
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-[16px] font-semibold leading-none tracking-[0.13em]",
            invert ? "text-paper" : "text-ink"
          )}
        >
          JS CREATIVES
        </span>
        <span
          className={cn(
            "mt-[5px] block text-[8px] font-medium uppercase leading-none tracking-[0.22em]",
            invert ? "text-paper/50" : "text-stone"
          )}
        >
          Creativity. Quality. Impact.
        </span>
      </span>
    </Link>
  );
}
