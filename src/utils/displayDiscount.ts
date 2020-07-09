export const displayDiscount = (
  sale_price: number,
  original_price: number
): string =>
  (original_price ? Math.round((1 - sale_price / original_price) * 100) : 100) +
  '%'
