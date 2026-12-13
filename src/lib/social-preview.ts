const siteUrl = "https://otopolish.com";
const imageUrl = `${siteUrl}/oto-social-preview.jpg`;
const imageAlt = "OTO Spiral Polishers in Fine and Medium";

export function socialPreview(path: "/" | "/products", title: string, description: string) {
  return [
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "OTO Polish" },
    { property: "og:url", content: `${siteUrl}${path}` },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: imageUrl },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: imageAlt },
  ];
}
