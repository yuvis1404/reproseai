import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

type Props = { userId: string; onUpgrade?: () => void };

export function UsageCard({ userId, onUpgrade }: Props) {
  const { data } = useQuery({
    queryKey: ["usage", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("repurposes_used, repurposes_limit, subscription_tier")
        .eq("id", userId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const used = data?.repurposes_used ?? 0;
  const limit = data?.repurposes_limit ?? 5;
  const tier = (data?.subscription_tier ?? "free").toUpperCase();
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;

  const state = pct >= 100 ? "full" : pct >= 80 ? "high" : pct >= 50 ? "mid" : "ok";

  const fill =
    state === "full" || state === "high" ? "var(--color-coral)" : "var(--color-brand)";

  return (
    <div className="m-2 rounded-2xl border border-paper/10 bg-paper/[0.06] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-lime px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink">
          {tier}
        </span>
        <span className="font-mono text-[12px] font-medium text-paper">
          {used}/{limit} used
        </span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-paper/15">
        <div
          className="h-full rounded-full transition-[width] duration-300"
          style={{ width: `${pct}%`, background: fill }}
        />
      </div>
      <p className="mt-2 text-[11px] font-medium text-paper/60">Repurposes this month</p>
      {state === "mid" ? (
        <span className="mt-2 inline-block rounded-full bg-lime px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink">
          Running low
        </span>
      ) : null}
      {state === "high" ? (
        <p className="mt-2 text-[11px] font-semibold text-coral">Almost at limit</p>
      ) : null}
      {state === "full" ? (
        <button
          type="button"
          onClick={onUpgrade}
          className="mt-2 w-full rounded-full border border-coral/50 bg-coral/15 px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-paper"
        >
          Upgrade to continue
        </button>
      ) : null}
      {tier === "FREE" ? (
        onUpgrade ? (
          <button
            type="button"
            onClick={onUpgrade}
            className="mt-3 text-[12px] font-semibold text-brand-glow transition-opacity hover:opacity-80"
          >
            Upgrade for more →
          </button>
        ) : (
          <Link
            to="/account"
            className="mt-3 block text-[12px] font-semibold text-brand-glow transition-opacity hover:opacity-80"
          >
            Upgrade for more →
          </Link>
        )
      ) : null}
    </div>
  );
}
