const CURRENCY_FORMATTER = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
});

export function formatCurrency(value: number): string {
    return CURRENCY_FORMATTER.format(value);
}