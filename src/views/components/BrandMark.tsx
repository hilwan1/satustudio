import Image from "next/image";

interface BrandMarkProps {
  brandName: string;
  size?: number;
  showText?: boolean;
}

export function BrandMark({
  brandName,
  size = 28,
  showText = true,
}: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/brand/logo-128.png"
        alt={`Logo ${brandName}`}
        width={size}
        height={size}
        className="shrink-0 object-contain"
        priority={size >= 28}
      />
      {showText ? (
        <span className="text-[1.0625rem] font-semibold tracking-[-0.03em] text-ink">
          {brandName}
        </span>
      ) : null}
    </span>
  );
}
