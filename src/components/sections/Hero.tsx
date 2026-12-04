import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import GradientASCII from "@/components/GradientASCII";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#07140d] pb-12 pt-12 text-white sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-24">
      {/* Full-hero GradientASCII background */}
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
      </div>

      {/* Huly-inspired upper hero: left-aligned headline, copy & CTA */}
      <div className="shell relative z-10">
        <div className="max-w-[760px] text-left">
          <h1 className="rise rise-delay mt-4 text-[clamp(2.55rem,1.8rem+2.85vw,4.05rem)] leading-[1.02] tracking-[-0.045em] text-white max-[359px]:text-[2rem]">
            Share subscriptions without paying full price
            <span className="text-[#22c55e]">.</span>
          </h1>

          <p className="rise rise-delay mt-6 max-w-[580px] text-[15.5px] leading-[1.5] text-white/80 sm:text-[17px]">
            Lease a slot on Spotify, YouTube Premium, Apple One, Canva Pro, or Netflix. We own and manage the accounts directly, so you get your invite link or PIN-locked profile right after payment. No password sharing.
          </p>

          <div className="rise rise-delay-2 mt-8 flex flex-wrap items-center justify-start gap-3">
            <ButtonLink
              href="/sign-up"
              size="lg"
              className="w-full sm:w-auto"
              icon={
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={16}
                  strokeWidth={1.7}
                />
              }
            >
              Explore Plans
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Framed dashboard screenshot below hero text */}
      <div
        id="demo"
        className="relative z-10 mx-auto mt-12 max-w-[1080px] scroll-mt-28 px-4 sm:mt-14 sm:px-6"
      >
        <div className="overflow-hidden rounded-[24px] border border-white/15 bg-[#0d2417]/90 p-2 shadow-[0_40px_100px_-35px_rgba(7,20,13,0.85)] backdrop-blur-sm sm:rounded-[32px] sm:p-3">
          <img
            src="/og-image.jpg"
            alt="SubLease operator-managed subscription dashboard preview"
            className="block h-auto w-full rounded-[18px] object-cover sm:rounded-[24px]"
          />
        </div>
      </div>
    </section>
  );
}