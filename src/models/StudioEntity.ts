// Base class so every domain entity exposes a stable identity and plain DTO for Next.js serialization.
export abstract class StudioEntity<TDTO> {
  readonly id: string;
  readonly slug: string;

  protected constructor(id: string, slug: string) {
    if (!id.trim() || !slug.trim()) {
      throw new Error("Entity id and slug must be non-empty.");
    }
    this.id = id;
    this.slug = slug;
  }

  abstract toPlain(): TDTO;
}
