// Server-rendered structured data. A plain <script> (not next/script) so the JSON-LD
// is present in the initial HTML that search engines fetch.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
