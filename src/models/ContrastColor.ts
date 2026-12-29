import type { ContrastAuditDTO } from "./types.ts";

// Computes WCAG 2.x luminance and contrast ratio so UI previews report real values.
export class ContrastColor {
  readonly hex: string;

  constructor(hex: string) {
    const normalized = hex.trim().toUpperCase();
    if (!/^#[0-9A-F]{6}$/.test(normalized)) {
      throw new Error(`Invalid 6-digit hex color: ${hex}`);
    }
    this.hex = normalized;
  }

  relativeLuminance(): number {
    const linear = (channel: number): number => {
      const srgb = channel / 255;
      return srgb <= 0.03928
        ? srgb / 12.92
        : Math.pow((srgb + 0.055) / 1.055, 2.4);
    };

    const r = parseInt(this.hex.slice(1, 3), 16);
    const g = parseInt(this.hex.slice(3, 5), 16);
    const b = parseInt(this.hex.slice(5, 7), 16);
    return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
  }

  ratioAgainst(other: ContrastColor): number {
    const a = this.relativeLuminance();
    const b = other.relativeLuminance();
    const lighter = Math.max(a, b);
    const darker = Math.min(a, b);
    return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
  }

  auditAgainst(background: ContrastColor, label: string): ContrastAuditDTO {
    const ratio = this.ratioAgainst(background);
    return {
      label,
      foreground: this.hex,
      background: background.hex,
      ratio,
      passesNormal: ratio >= 4.5,
      passesLarge: ratio >= 3.0,
    };
  }
}
