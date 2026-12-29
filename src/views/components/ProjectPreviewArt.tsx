import Image from "next/image";
import type { ProjectDTO } from "@/models/types";

interface ProjectPreviewArtProps {
  project: ProjectDTO;
  compact?: boolean;
}

export function ProjectPreviewArt({
  project,
  compact = false,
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
    </div>
  );
}
