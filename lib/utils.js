export function formatDate(date) {
  if (!(date instanceof Date)) {
    throw new Error("formatDate expects a Date object");
  }
  return date.toISOString().split("T")[0];
}
