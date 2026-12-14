/**
 * Slug generation for single-language (Unicode-friendly) content.
 * Converts a title into a URL-friendly slug while preserving
 * non-ASCII letters (e.g. Devanagari) and collapsing whitespace/punctuation.
 */

const slugify = (text) => {
  if (!text) return "";
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^\w\s\u0900-\u097f-]/g, "") // keep word chars, spaces, hyphens, Devanagari
    .replace(/[\s_-]+/g, "-") // collapse spaces/underscores/hyphens into a single hyphen
    .replace(/^-+|-+$/g, "") // trim leading/trailing hyphens
    .substring(0, 120);
};

export const generateSlug = (text) => slugify(text);

export const makeUniqueSlug = async (Model, slug, { excludeId } = {}) => {
  let uniqueSlug = slug;
  let counter = 1;
  const query = { slug: uniqueSlug };
  if (excludeId) query._id = { $ne: excludeId };

  while (await Model.exists(query)) {
    uniqueSlug = `${slug}-${counter}`;
    counter += 1;
    if (excludeId) query._id = { $ne: excludeId };
    query.slug = uniqueSlug;
  }
  return uniqueSlug;
};
