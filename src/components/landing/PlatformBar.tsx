import { Reveal } from "./Reveal";
import { BookOpen, FileText, Globe2, Ghost, Mail } from "lucide-react";

const platforms = [
  { name: "Substack", icon: Mail },
  { name: "Beehiiv", icon: BookOpen },
  { name: "Ghost", icon: Ghost },
  { name: "Medium", icon: FileText },
  { name: "WordPress", icon: Globe2 },
];

export function PlatformBar() {
  return (
    <section className="bg-ink px-5 pb-24">
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="text-[14px] text-gray-muted">Trusted by writers publishing on</p>
        <div className="marquee-fade mt-6 overflow-hidden">
          <ul className="animate-marquee flex w-max items-center gap-x-8 will-change-transform hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...platforms, ...platforms].map((p, i) => (
              <li
                key={`${p.name}-${i}`}
                aria-hidden={i >= platforms.length}
                className="flex items-center gap-2 text-[16px] font-semibold text-ink opacity-70 transition-opacity duration-300 hover:opacity-100"
              >
                <p.icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                {p.name}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
