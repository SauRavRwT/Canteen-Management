// database.rules.json checks order totals with the same rate: change both.
export const TAX_RATE = 0.05;

/** 50 -> "₹50", 52.5 -> "₹52.50" */
export const formatPrice = (value) => {
  const amount = Number(value) || 0;
  return `${amount < 0 ? "−" : ""}₹${Math.abs(amount).toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatDateTime = (date) =>
  date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

export const roundMoney = (value) => Math.round(value * 100) / 100;

export const pluralize = (count, one, many = `${one}s`) =>
  `${count} ${count === 1 ? one : many}`;
