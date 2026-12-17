import type { ReactNode } from "react";

import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export function AuthCenterPanel({ children }: { children: ReactNode }) {
  const cardRef = useScrollAnimation<HTMLDivElement>();

  return (
    <main className="font-display flex min-h-screen items-center justify-center bg-alabaster px-5 py-16">
      <div
        ref={cardRef}
        className="scroll-animate-scale w-full max-w-[480px] rounded-2xl border border-ink/[0.06] bg-paper p-8 text-center sm:p-10"
      >
        {children}
      </div>
    </main>
  );
}
