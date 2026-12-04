import { Kicker } from "@/components/ui/Kicker";

export interface PainPoint {
  value: string;
  label: string;
  detail: string;
}

export const SUBLEASE_PAIN_POINTS: PainPoint[] = [
  {
    value: "100%",
    label: "Solo plan markup",
    detail:
      "Paying full individual rates every month when spare family or team seats sit unused.",
  },
  {
    value: "Slow",
    label: "Manual invite waits",
    detail:
      "Group chats and unverified sellers leaving you waiting hours just to get added.",
  },
  {
    value: "Sudden",
    label: "Password & seat drops",
    detail:
      "Random host changes or kicked profiles breaking your access right mid-cycle.",
  },
  {
    value: "0 replies",
    label: "Refund chases",
    detail:
      "Chasing flaky resellers for replacements or refunds when a shared plan goes down.",
  },
];

export function Problem() {
  return (
    <section className="relative overflow-hidden bg-[#07140d] py-band text-[#f3f7f4]">
      <div className="shell">
        <Kicker index="03" tone="light">
          The problem
        </Kicker>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-12">
          <h2 className="text-[clamp(2rem,1.55rem+1.65vw,2.9rem)] leading-[1.03] tracking-[-0.045em] text-white">
            Group subscriptions shouldn&apos;t mean flaky hosts or refund stress.
          </h2>
          <p className="text-[14.5px] leading-[1.7] text-[#f3f7f4]/65">
            WhatsApp splits and unverified sellers leave buyers waiting on
            invites, dealing with sudden password changes, or chasing refunds
            when a plan drops mid-month. Getting access to the apps you use
            every day should be straightforward.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {SUBLEASE_PAIN_POINTS.map((point, index) => (
            <div
              key={point.label}
              className="bg-[#07140d] px-5 py-7 lg:px-6 lg:py-8"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="num text-[9px] leading-none text-[#86efac]/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="num mt-10 text-[clamp(1.7rem,1.25rem+1.4vw,2.5rem)] leading-none tracking-[-0.04em] text-white">
                {point.value}
              </p>
              <p className="mt-3 text-[10px] leading-none text-[#86efac]">
                {point.label}
              </p>
              <p className="mt-4 max-w-[26ch] text-[11.5px] leading-[1.55] text-[#f3f7f4]/60">
                {point.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}