import { ArrowDown, Star } from "lucide-react";

import { HeroMockup } from "./HeroMockup";
import { RollText } from "./RollText";
import { ShimmerBorderCta } from "./ShimmerBorderCta";

const avatars = [
  { initial: "A", tone: "bg-brand" },
  { initial: "S", tone: "bg-lime" },
  { initial: "M", tone: "bg-brand-deep" },
  { initial: "J", tone: "bg-badge" },
  { initial: "R", tone: "bg-brand" },
];

export function Hero() {
  return (
    <section className="hero-bloom relative overflow-hidden px-5 pb-24 pt-32">
      <div className="relative mx-auto max-w-5xl text-center">
        <span className="hero-badge relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-brand/15 bg-white px-4 py-1.5 text-[13px] font-medium text-brand">
          <Star className="size-4" strokeWidth={1.75} aria-hidden="true" /> AI-Powered Content Repurposing for Writers
          <span
            aria-hidden="true"
            className="animate-shimmer absolute inset-y-0 left-0 w-1/3 [animation-delay:600ms]"
          />
        </span>

        <h1 className="mt-8 text-[38px] font-semibold leading-[1.05] tracking-tight text-ink sm:text-[48px] md:text-[72px] md:leading-[80px]">
          <span className="mask-line">
            <span className="whitespace-nowrap" style={{ animationDelay: "280ms" }}>
              One Post.
            </span>
          </span>
          <span className="mask-line">
            <span className="whitespace-nowrap" style={{ animationDelay: "420ms" }}>
              <span className="hero-gradient-text block text-brand">
                Every Platform.
              </span>
            </span>
          </span>
        </h1>

        <p className="hero-subtext mx-auto mt-6 max-w-2xl text-[18px] leading-7 text-gray-muted md:text-[20px] md:leading-8">
          Reprose turns your newsletter or blog post into LinkedIn posts, X threads, and Instagram
          carousels — written in YOUR voice, in 60 seconds.
        </p>

        <div className="hero-cta mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ShimmerBorderCta
            variant="hero-primary"
            className="w-full sm:w-auto"
            ariaLabel="Try Reprose free, no credit card required"
          >
            Try Free — No Credit Card
          </ShimmerBorderCta>
          <a
            href="#how-it-works"
            aria-label="See how Reprose works"
            className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper px-8 text-base font-semibold text-ink transition-transform duration-150 hover:bg-soft-stone active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
          >
            <RollText text="See How It Works" />
            <ArrowDown className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-social-proof mt-8 flex flex-wrap items-center justify-center gap-3">
          <div className="flex -space-x-2" aria-hidden="true">
            {avatars.map((a, i) => (
              <span
                key={i}
                className={`grid size-8 place-items-center rounded-full border-2 border-ink text-[12px] font-bold text-paper ${a.tone}`}
              >
                {a.initial}
              </span>
            ))}
          </div>
          <p className="flex items-center gap-2 text-[14px] text-gray-muted"><Star className="size-4 fill-lime text-brand" strokeWidth={1.75} aria-hidden="true" />Loved by 500+ newsletter writers</p>
        </div>

        <div className="mt-16">
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}
