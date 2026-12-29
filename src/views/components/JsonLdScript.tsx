export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  // Escape '<' so serialized content can never close the enclosing script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
