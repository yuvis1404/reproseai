import { Check, LockKeyhole, X } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type Plan = {
  key: "creator" | "pro";
  name: string;
  price: string;
  annual: string;
  features: string[];
  cta: string;
  highlight: boolean;
};

const plans: Plan[] = [
  {
    key: "creator",
    name: "Creator",
    price: "$19",
    annual: "or $15/mo annually",
    features: [
      "30 repurposes per month",
      "Voice training (sounds like you)",
      "All 4 output types",
      "Full content history",
      "Priority AI generation",
    ],
    cta: "Upgrade to Creator →",
    highlight: false,
  },
  {
    key: "pro",
    name: "Pro",
    price: "$39",
    annual: "or $31/mo annually",
    features: [
      "Unlimited repurposes",
      "Everything in Creator",
      "Fastest AI generation",
      "Priority support",
      "Early feature access",
    ],
    cta: "Upgrade to Pro →",
    highlight: true,
  },
];

export function UpgradeModal({
  open,
  onClose,
  used,
  limit,
  atLimit = false,
  onUpgrade,
}: {
  open: boolean;
  onClose: () => void;
  used?: number;
  limit?: number;
  atLimit?: boolean;
  onUpgrade?: (plan: "creator" | "pro") => void;
}) {
  const [isClosing, setIsClosing] = useState(false);

  // Reset the closing state whenever the modal reopens.
  useEffect(() => {
    if (open) setIsClosing(false);
  }, [open]);

  function handleClose() {
    if (isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => onClose(), 250);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto p-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-10 sm:items-center">
      <button
        type="button"
        aria-label="Close upgrade dialog"
        onClick={handleClose}
        className={cn(
          "fixed inset-0 bg-ink/45 backdrop-blur-sm",
          isClosing ? "backdrop-exiting" : "backdrop-entering",
        )}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Upgrade your plan"
        className={cn(
          "relative w-full max-w-[600px] rounded-2xl border border-ink/[0.06] bg-paper p-6 sm:p-10",
          isClosing ? "modal-exiting" : "modal-entering",
        )}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-gray-muted transition-colors hover:bg-[oklch(0.96_0.01_265)] hover:text-ink"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* Header */}
        <div className="text-center">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-lime text-brand"><Check size={24} strokeWidth={1.75} /></div>
          <h2 className="mt-3 text-[22px] font-bold leading-tight tracking-[-0.5px] text-ink sm:text-[26px]">
            {atLimit ? "You've used all your free repurposes!" : "Unlock more repurposes"}
          </h2>
          <p className="mx-auto mt-2 max-w-[440px] text-[15px] text-gray-muted sm:text-[16px]">
            You're clearly getting value from Reprose. Let's unlock more.
          </p>

          {typeof used === "number" && typeof limit === "number" ? (
            <div className="mt-4 inline-flex items-center rounded-full border border-coral/20 bg-coral/10 px-3.5 py-1.5 font-mono text-[13px] font-medium text-ink">
              {used}/{limit} repurposes used this month
            </div>
          ) : null}
        </div>

        {/* Plans */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.key}
              className={cn(
                "relative rounded-2xl p-6",
                plan.highlight
                  ? "border border-brand bg-soft-stone"
                  : "border border-ink/[0.06] bg-paper",
              )}
            >
              {plan.highlight ? (
                <span className="absolute -top-2.5 right-4 rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-paper">
                  Best value
                </span>
              ) : null}

              <p
                  className="text-[18px] font-semibold text-ink"
              >
                {plan.name}
              </p>
              <p className="mt-1 flex items-baseline gap-1">
                <span
                  className={cn(
                    "font-mono text-[40px] font-semibold leading-none",
                    "text-ink",
                  )}
                >
                  {plan.price}
                </span>
                <span
                  className={cn(
                    "text-[14px] font-medium",
                    plan.highlight ? "text-brand/70" : "text-gray-muted",
                  )}
                >
                  /month
                </span>
              </p>
              <p className="mt-1 text-[13px] text-gray-muted">{plan.annual}</p>

              <div
                className="my-4 h-px w-full bg-ink/[0.06]"
              />

              <ul className="space-y-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-[14px] text-ink">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      strokeWidth={1.75}
                    />
                    <span className="min-w-0">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onUpgrade?.(plan.key)}
                className={cn(
                  "mt-6 flex h-12 w-full items-center justify-center rounded-full text-[15px] font-semibold transition-transform duration-150 active:scale-[0.98]",
                  plan.highlight
                    ? "bg-brand text-paper hover:bg-brand-deep"
                    : "border border-brand text-brand hover:bg-soft-stone",
                )}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <p className="mt-6 text-center text-[12.5px] text-gray-muted">
          <span className="inline-flex items-center justify-center gap-1.5"><LockKeyhole size={14} strokeWidth={1.75} />Secure payments · Cancel anytime · Instant activation</span>
        </p>

        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={handleClose}
            className="text-[13px] text-gray-muted underline-offset-2 transition-colors hover:text-ink hover:underline"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
