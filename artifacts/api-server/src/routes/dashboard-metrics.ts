export type OrderAmount = number | string;

export interface OrderAmountRow {
  amount: OrderAmount;
}

type CustomerRelation =
  | { name?: string | null }
  | Array<{ name?: string | null }>
  | null
  | undefined;

export interface RecentOrderRow {
  amount: OrderAmount;
  customers?: CustomerRelation;
  [key: string]: unknown;
}

/** Convert a PostgreSQL numeric(10, 2) value into exact integer cents. */
export function orderAmountToCents(value: OrderAmount): number {
  const amount = Number(value);
  if (!Number.isFinite(amount)) {
    throw new TypeError("Order amount must be a finite number");
  }
  return Math.round(amount * 100);
}

/** Sum a page of order amounts without accumulating floating-point fractions. */
export function sumOrderAmountsInCents(rows: readonly OrderAmountRow[]): number {
  return rows.reduce((total, row) => total + orderAmountToCents(row.amount), 0);
}

/** Return the stable API shape regardless of PostgREST's relation cardinality shape. */
export function normalizeRecentOrder<T extends RecentOrderRow>(row: T) {
  const { customers, ...order } = row;
  const customer = Array.isArray(customers) ? customers[0] : customers;
  const amount = Number(row.amount);

  if (!Number.isFinite(amount)) {
    throw new TypeError("Order amount must be a finite number");
  }

  return {
    ...order,
    amount,
    customer_name: customer?.name ?? null,
  };
}
