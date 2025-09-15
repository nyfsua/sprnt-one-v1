// minimal utils.js
export function createPageUrl(title) {
  // simple slugify for a page name -> path
  if (!title) return "/";
  const slug = String(title)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");
  return `/${slug}`;
}
