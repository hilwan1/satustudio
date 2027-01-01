import Image from "next/image";
import type { ProjectDTO } from "@/models/types";

interface ProjectPreviewArtProps {
  project: ProjectDTO;
  compact?: boolean;
  showHoverEye?: boolean;
}

export function ProjectPreviewArt({
  project,
  compact = false,
  showHoverEye = false,
}: ProjectPreviewArtProps) {
  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-divider bg-surface">
      <Image
        src={project.coverImage}
        alt={project.coverAlt}
        fill
        sizes={
          compact
            ? "(max-width: 768px) 100vw, 640px"
            : "(max-width: 768px) 100vw, 520px"
        }
        className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
      />
      {showHoverEye ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/25 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-within:opacity-100"
        >
          <span className="flex h-12 w-12 scale-95 items-center justify-center rounded-full bg-canvas text-ink shadow-[0_8px_24px_rgba(20,25,23,0.2)] transition-transform duration-200 ease-out group-hover:scale-100 group-focus-within:scale-100">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M2.2 12S5.8 5.5 12 5.5 21.8 12 21.8 12 18.2 18.5 12 18.5 2.2 12 2.2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </span>
        </span>
      ) : null}
    </div>
  );
}
