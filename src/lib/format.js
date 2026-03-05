export function formatPrice(price) {
  if (price == null || Number.isNaN(Number(price))) return "0 ₮";
  const num = Number(price);
  return `${num.toLocaleString("en-US")} ₮`;
}
