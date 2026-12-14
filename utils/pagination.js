/**
 * Pagination helper.
 * Returns { page, limit, skip, meta }.
 */

export const paginate = ({ page = 1, limit = 10, total = 0 }) => {
  const currentPage = Math.max(parseInt(page, 10) || 1, 1);
  const currentLimit = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);
  const skip = (currentPage - 1) * currentLimit;
  const totalPages = Math.ceil(total / currentLimit);

  return {
    page: currentPage,
    limit: currentLimit,
    skip,
    meta: {
      page: currentPage,
      limit: currentLimit,
      total,
      totalPages,
    },
  };
};
