"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface BrandLogoProps {
  domain: string;
  name: string;
  size?: number;
  className?: string;
  imgClassName?: string;
}

export function BrandLogo({
  domain,
  name,
  size = 24,
  className,
  imgClassName,
}: BrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const token = process.env.NEXT_PUBLIC_LOGO_DEV_PK;

  const src = token
    ? `https://img.logo.dev/${encodeURIComponent(domain)}?token=${encodeURIComponent(token)}&size=${size * 2}&format=png`
    : `https://img.logo.dev/${encodeURIComponent(domain)}?size=${size * 2}&format=png`;

  return (
    <span
      style={{ width: size, height: size }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#f3f7f4]",
        className,
      )}
    >
      {!failed ? (
        <img
          src={src}
          alt={`${name} logo`}
          width={size}
          height={size}
          loading="lazy"
          onError={() => setFailed(true)}
          className={cn("h-full w-full object-contain", imgClassName)}
        />
      ) : (
        <span className="text-[10px] font-semibold uppercase text-[#14532d]">
          {name.slice(0, 2)}
        </span>
      )}
    </span>
  );
}