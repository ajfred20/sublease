"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Wordmark } from "@/components/ui/Wordmark";
import GradientASCII from "@/components/GradientASCII";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/cn";

type AuthMode = "login" | "signup";
type PendingAction = "credentials" | "google" | null;
type StatusTone = "error" | "success" | "info";

interface AuthStatus {
  tone: StatusTone;
  message: string;
}

interface SubleaseAuthViewProps {
  initialMode?: AuthMode;
  onSubmitForm?: (payload: {
    mode: AuthMode;
    email: string;
    fullName: string;
    password: string;
  }) => void | Promise<void>;
}

const DEFAULT_NEXT_PATH = "/dashboard";

function getNextPath(): string {
  if (typeof window === "undefined") {
    return DEFAULT_NEXT_PATH;
  }

  const next = new URLSearchParams(window.location.search).get("next");

  if (
    !next ||
    !next.startsWith("/") ||
    next.startsWith("//") ||
    next.startsWith("/api") ||
    next.startsWith("/_next") ||
    next.includes("\\")
  ) {
    return DEFAULT_NEXT_PATH;
  }

  return next;
}

async function readApiError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: unknown };

    if (typeof body.error === "string" && body.error.trim()) {
      return body.error;
    }
  } catch {
    // Fall through to the generic message.
  }

  return "Something went wrong. Please try again.";
}

export function SubleaseAuthView({
  initialMode = "login",
  onSubmitForm,
}: SubleaseAuthViewProps) {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [pending, setPending] = useState<PendingAction>(null);

  const isLogin = mode === "login";
  const isBusy = pending !== null;

  // Surface OAuth / callback failures forwarded by /api/auth/callback.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");

    if (error) {
      // Reading the URL once on mount is the intended behaviour here; the
      // callback route forwards OAuth failures as a query parameter.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus({ tone: "error", message: error });
    }
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus(null);

    if (onSubmitForm) {
      try {
        await onSubmitForm({
          mode,
          email: email.trim(),
          fullName: fullName.trim(),
          password,
        });
      } catch {
        setStatus({
          tone: "error",
          message: "Something went wrong. Please try again.",
        });
      }
      return;
    }

    setPending("credentials");

    try {
      const response = await fetch(
        isLogin ? "/api/auth/login" : "/api/auth/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            isLogin
              ? { email: email.trim(), password }
              : {
                  email: email.trim(),
                  password,
                  fullName: fullName.trim(),
                  next: getNextPath(),
                },
          ),
        },
      );

      if (!response.ok) {
        setStatus({ tone: "error", message: await readApiError(response) });
        return;
      }

      const data = (await response.json()) as {
        requiresEmailConfirmation?: boolean;
      };

      if (!isLogin && data.requiresEmailConfirmation) {
        setStatus({
          tone: "success",
          message:
            "Account created. Check your inbox for a confirmation link, then sign in.",
        });
        setMode("login");
        setPassword("");
        return;
      }

      router.push(getNextPath());
      router.refresh();
    } catch {
      setStatus({
        tone: "error",
        message:
          "We could not reach the server. Check your connection and try again.",
      });
    } finally {
      setPending(null);
    }
  }

  function handleGoogleSignIn() {
    if (isBusy) {
      return;
    }

    setStatus(null);
    setPending("google");

    const next = encodeURIComponent(getNextPath());

    // This is an API route, not a page: a full-page navigation is required so
    // the server can set the PKCE cookie and redirect to Google.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign(`/api/auth/google?next=${next}`);
  }

  function changeMode(nextMode: AuthMode) {
    setStatus(null);
    setPassword("");
    setMode(nextMode);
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
            onClick={handleGoogleSignIn}
            disabled={isBusy}
            className="mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#15803d] px-5 text-[13.5px] font-medium text-white ring-4 ring-[#22c55e]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_22px_-10px_rgba(20,83,45,0.85)] transition-colors hover:bg-[#14532d] active:bg-[#07140d] disabled:cursor-wait disabled:opacity-70"
          >
            <BrandLogo
              domain="google.com"
              name="Google"
              size={18}
              className="rounded-full bg-white p-0.5"
            />
            <span>
              {pending === "google"
                ? "Connecting to Google…"
                : isLogin
                  ? "Continue with Google"
                  : "Sign up with Google"}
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
              name="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              disabled={isBusy}
              className="h-11 w-full rounded-xl border border-transparent bg-[#f3f7f4] px-3.5 text-[12.5px] text-[#122118] placeholder:text-[#788a80] transition-colors focus:border-[#15803d] focus:bg-white focus:outline-none disabled:opacity-70"
            />

            {!isLogin && (
              <input
                type="text"
                name="fullName"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full name"
                disabled={isBusy}
                className="h-11 w-full rounded-xl border border-transparent bg-[#f3f7f4] px-3.5 text-[12.5px] text-[#122118] placeholder:text-[#788a80] transition-colors focus:border-[#15803d] focus:bg-white focus:outline-none disabled:opacity-70"
              />
            )}

            <input
              type="password"
              name="password"
              required
              minLength={isLogin ? undefined : 8}
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isLogin ? "Password" : "Password (8+ characters)"}
              disabled={isBusy}
              className="h-11 w-full rounded-xl border border-transparent bg-[#f3f7f4] px-3.5 text-[12.5px] text-[#122118] placeholder:text-[#788a80] transition-colors focus:border-[#15803d] focus:bg-white focus:outline-none disabled:opacity-70"
            />

            <button
              type="submit"
              disabled={isBusy}
              className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#cfe0d5] bg-white px-4 text-[12.5px] font-medium text-[#122118] transition-colors hover:border-[#14532d] hover:bg-[#f3f7f4] disabled:cursor-wait disabled:opacity-70"
            >
              <span>
                {pending === "credentials"
                  ? isLogin
                    ? "Signing in…"
                    : "Creating account…"
                  : isLogin
                    ? "Continue to slots"
                    : "Create account"}
              </span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={14}
                strokeWidth={1.8}
              />
            </button>
          </form>

          {status && (
            <p
              role={status.tone === "error" ? "alert" : "status"}
              aria-live="polite"
              className={cn(
                "mt-3 rounded-lg border px-3 py-2 text-[11.5px]",
                status.tone === "error" &&
                  "border-[#fecaca] bg-[#fef2f2] text-[#991b1b]",
                status.tone === "success" &&
                  "border-[#bbf7d0] bg-[#f0fdf4] text-[#14532d]",
                status.tone === "info" &&
                  "border-[#cfe0d5] bg-[#f3f7f4] text-[#14532d]",
              )}
            >
              {status.message}
            </p>
          )}

          <div className="mt-5 space-y-1 text-[11px] leading-[1.5] text-[#6b7c72]">
            {isLogin ? (
              <p>
                New to SubLease?{" "}
                <button
                  type="button"
                  onClick={() => changeMode("signup")}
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
                  onClick={() => changeMode("login")}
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
