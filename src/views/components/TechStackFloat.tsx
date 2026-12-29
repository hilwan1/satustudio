import type { CSSProperties } from "react";
import { renderTechIcon, type TechKey } from "./techIcons";

interface TechItem {
  key: TechKey;
  name: string;
  baseOffset: string;
  duration: string;
  delay: string;
}

const TECH_ITEMS: TechItem[] = [
  { key: "python", name: "Python", baseOffset: "6px", duration: "4.4s", delay: "0s" },
  { key: "php", name: "PHP", baseOffset: "-8px", duration: "4.1s", delay: "0.4s" },
  { key: "laravel", name: "Laravel", baseOffset: "10px", duration: "4.7s", delay: "0.8s" },
  { key: "nextjs", name: "Next.js", baseOffset: "-8px", duration: "4.3s", delay: "0.25s" },
  { key: "figma", name: "Figma", baseOffset: "4px", duration: "4.6s", delay: "0.6s" },
];

// Requested by the owner to display the studio's five core tools floating under the hero CTAs.
export function TechStackFloat() {
  return (
    <ul
      aria-label="Teknologi utama yang digunakan"
      className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-12 sm:gap-5"
    >
      {TECH_ITEMS.map((item) => {
        const style = {
          "--float-base": item.baseOffset,
          "--float-duration": item.duration,
          "--float-delay": item.delay,
        } as CSSProperties;

        return (
          <li
            key={item.name}
            title={item.name}
            style={style}
            className="tech-float flex h-12 w-12 items-center justify-center rounded-2xl border border-divider/90 bg-canvas shadow-[0_8px_22px_rgba(20,25,23,0.06)] sm:h-[52px] sm:w-[52px]"
          >
            {renderTechIcon(item.key, "hero")}
            <span className="sr-only">{item.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
