"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Wordmark } from "@/components/ui/Wordmark";
import GradientASCII from "@/components/GradientASCII";
import { BrandLogo } from "../ui/BrandLogo";
import { cn } from "@/lib/cn";

type AuthMode = "login" | "signup";

interface SubleaseAuthViewProps {
  initialMode?: AuthMode;
  onSubmitForm?: (payload: {
    mode: AuthMode;
    email: string;
    fullName: string;
    password: string;
  }) => void | Promise<void>;
}

export function SubleaseAuthView({
  initialMode = "login",
  onSubmitForm,
}: SubleaseAuthViewProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const isLogin = mode === "login";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatusMessage(null);

    if (onSubmitForm) {
      await onSubmitForm({
        mode,
        email: email.trim(),
        fullName: fullName.trim(),
        password,
      });
      return;
    }

    setStatusMessage(
      isLogin
        ? `Ready for backend sign-in wiring (${email.trim()}).`
        : `Ready for backend account creation wiring (${email.trim()}).`,
    );
  }

  return (
    <div className="min-h-dvh bg-white text-[#122118] lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
      {/* Left Column: Brand, Form, Bottom Copyright */}
      <div className="flex min-h-dvh flex-col justify-between px-6 py-6 sm:px-10 lg:px-14 lg:py-8">
        <div>
          <Link
            href="/"
            aria-label="SubLease home"
            className="inline-flex cursor-pointer items-center gap-2 rounded-md focus-visible:outline-offset-4"
          >
            <Wordmark
              markClassName="text-[#15803d]"
              textClassName="text-[#122118]"
            />
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-[340px] py-12">
          <h1 className="text-[28px] font-medium tracking-[-0.035em] text-[#122118]">
            {isLogin ? "Sign in" : "Create account"}
          </h1>
          <p className="mt-1.5 text-[12px] leading-[1.55] text-[#526359]">
            {isLogin
              ? "Sign in to view your active slots, invite links, and renewal dates."
              : "Set up your account to lease slots, track renewals, and claim replacements."}
          </p>

          <button
  type="button"
  onClick={() =>
    setStatusMessage(
      "Quick sign-in button ready for your backend auth handler.",
    )
  }
  className="mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#15803d] px-5 text-[13.5px] font-medium text-white ring-4 ring-[#22c55e]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_22px_-10px_rgba(20,83,45,0.85)] transition-colors hover:bg-[#14532d] active:bg-[#07140d]"
>
  <BrandLogo
    domain="google.com"
    name="Google"
    size={18}
    className="rounded-full bg-white p-0.5"
  />
  <span>
    {isLogin ? "Continue with Google" : "Sign up with Google"}
  </span>
</button>

          <div className="my-4 text-center text-[11px] text-[#788a80]">
            {isLogin
              ? "or sign in with your email"
              : "or create an account with your email"}
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5">
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="h-11 w-full rounded-xl border border-transparent bg-[#f3f7f4] px-3.5 text-[12.5px] text-[#122118] placeholder:text-[#788a80] transition-colors focus:border-[#15803d] focus:bg-white focus:outline-none"
            />

            <input
              type="text"
              required={!isLogin}
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={
                isLogin ? "Full name (first time only)" : "Full name"
              }
              className="h-11 w-full rounded-xl border border-transparent bg-[#f3f7f4] px-3.5 text-[12.5px] text-[#122118] placeholder:text-[#788a80] transition-colors focus:border-[#15803d] focus:bg-white focus:outline-none"
            />

            <input
              type="password"
              required
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="h-11 w-full rounded-xl border border-transparent bg-[#f3f7f4] px-3.5 text-[12.5px] text-[#122118] placeholder:text-[#788a80] transition-colors focus:border-[#15803d] focus:bg-white focus:outline-none"
            />

            <button
              type="submit"
              className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#cfe0d5] bg-white px-4 text-[12.5px] font-medium text-[#122118] transition-colors hover:border-[#14532d] hover:bg-[#f3f7f4]"
            >
              <span>{isLogin ? "Continue to slots" : "Create account"}</span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={14}
                strokeWidth={1.8}
              />
            </button>
          </form>

          {statusMessage && (
            <p className="mt-3 rounded-lg border border-[#cfe0d5] bg-[#f3f7f4] px-3 py-2 text-[11.5px] text-[#14532d]">
              {statusMessage}
            </p>
          )}

          <div className="mt-5 space-y-1 text-[11px] leading-[1.5] text-[#6b7c72]">
            {isLogin ? (
              <p>
                New to SubLease?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setStatusMessage(null);
                    setMode("signup");
                  }}
                  className={cn(
                    "cursor-pointer font-medium text-[#15803d] underline-offset-4 hover:underline",
                  )}
                >
                  Create an account
                </button>{" "}
                to lease verified seats.
              </p>
            ) : (
              <p>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setStatusMessage(null);
                    setMode("login");
                  }}
                  className="cursor-pointer font-medium text-[#15803d] underline-offset-4 hover:underline"
                >
                  Sign in here.
                </button>
              </p>
            )}
          </div>
        </div>

        <footer className="text-[11px] text-[#788a80]">
          © 2026 SubLease. All rights reserved.
        </footer>
      </div>

      {/* Right Column: Hero GradientASCII Card with Bottom Statement */}
      <div className="p-3 sm:p-4 lg:p-5">
        <div className="relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#07140d] p-7 text-white sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <GradientASCII
              colors={["#07140d", "#15803d", "#14532d", "#dcfce7"]}
              shape="horizon"
              characters=" =+xX0S8#@"
              cellSize={18}
              density={0.8}
              glyphOpacity={0.85}
              gradientOpacity={0.9}
              glow={0.25}
              mouseInteraction={true}
              clickEffect="wave"
              lightMode={false}
              fontFamily='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
              dpr={undefined}
              style={undefined}
            />
            <div className="absolute inset-0 bg-[#07140d]/50" />
            <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#07140d]/90 via-[#07140d]/45 to-transparent" />
          </div>

          <div className="relative z-10 max-w-[460px]">
            <h2 className="text-[clamp(1.75rem,1.4rem+1.3vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.035em] text-white">
              {isLogin
                ? "Own your slot. Keep your account."
                : "Instant invites. Zero password sharing."}
            </h2>
            <p className="mt-3 max-w-[42ch] text-[13px] leading-[1.55] text-white/80">
              {isLogin
                ? "Official family invites and PIN-locked profiles across Spotify, YouTube Premium, Apple One, Canva Pro, and Netflix."
                : "Lease slots for 1, 3, or 6 months in Naira via Paystack or in USDT and USDC with fast replacement coverage."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}