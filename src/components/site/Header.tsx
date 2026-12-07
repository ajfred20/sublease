"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Cancel01Icon,
  Menu01Icon,
} from "@hugeicons/core-free-icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Wordmark } from "@/components/ui/Wordmark";
import { NAV_LINKS } from "@/data/site";
import { cn } from "@/lib/cn";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/auth/session", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        setIsSignedIn(Boolean(data?.user ?? data?.session?.user));
      })
      .catch(() => {
        if (active) setIsSignedIn(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const buttonLabel = isSignedIn ? "Go to dashboard" : "Browse Slots";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "pt-3 sm:pt-4" : "pt-2.5 sm:pt-3.5",
      )}
    >
      <div className="shell">
        <div
          className={cn(
            "mx-auto flex items-center justify-between gap-4 border transition-all duration-300",
            open ? "rounded-[28px]" : "rounded-full",
            scrolled
              ? "h-[58px] max-w-[720px] border-[#cfe0d5]/80 bg-[#f3f7f4]/72 px-4 shadow-[0_14px_34px_-22px_rgba(7,20,13,0.28)] backdrop-blur-md backdrop-saturate-150 sm:px-5"
              : "h-[64px] max-w-[940px] border-[#cfe0d5]/65 bg-[#f3f7f4]/88 px-4 shadow-[0_10px_28px_-24px_rgba(7,20,13,0.18)] backdrop-blur-[8px] sm:px-6",
          )}
        >
          <a
            href="#top"
            aria-label="SubLease — back to top"
            className="shrink-0 rounded-full px-1.5 py-1 focus-visible:outline-offset-4"
          >
            <Wordmark
              markClassName="text-[#15803d]"
              textClassName="text-[#122118]"
            />
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[13px] leading-none text-[#3b4d42] transition-colors duration-200 hover:text-[#14532d]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 md:block">
            <ButtonLink
              href="/dashboard"
              size="sm"
              icon={
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={15}
                  strokeWidth={1.7}
                />
              }
            >
              {buttonLabel}
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="-mr-1 inline-flex size-10 items-center justify-center rounded-full text-[#122118] transition-colors hover:bg-[#e3ede6] md:hidden"
          >
            <HugeiconsIcon
              icon={open ? Cancel01Icon : Menu01Icon}
              size={20}
              strokeWidth={1.6}
            />
            <span className="sr-only">
              {open ? "Close menu" : "Open menu"}
            </span>
          </button>
        </div>

        {open ? (
          <div
            id="mobile-navigation"
            className={cn(
              "mx-auto mt-2 rounded-[24px] border border-[#cfe0d5]/85 bg-[#f3f7f4]/92 p-4 shadow-[0_18px_40px_-24px_rgba(7,20,13,0.3)] backdrop-blur-md md:hidden",
              scrolled ? "max-w-[720px]" : "max-w-[840px]",
            )}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-[#cfe0d5]/70 py-3.5 text-[14.5px] leading-none text-[#122118] last:border-b-0"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <ButtonLink
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="mt-4 w-full"
              icon={
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={1.7}
                />
              }
            >
              {buttonLabel}
            </ButtonLink>
          </div>
        ) : null}
      </div>
    </header>
  );
}