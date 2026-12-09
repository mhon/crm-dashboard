import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeRecentOrder,
  orderAmountToCents,
  sumOrderAmountsInCents,
} from "./dashboard-metrics.ts";

test("converts PostgreSQL numeric strings to integer cents", () => {
  assert.equal(orderAmountToCents("1250.45"), 125045);
  assert.equal(orderAmountToCents(0), 0);
});

test("sums money values without floating-point accumulation drift", () => {
  assert.equal(
    sumOrderAmountsInCents([
      { amount: "0.10" },
      { amount: "0.20" },
      { amount: "3000.00" },
    ]),
    300030,
  );
});

test("rejects non-finite database amounts instead of silently reporting zero", () => {
  assert.throws(() => orderAmountToCents("not-a-number"), /finite number/);
});

test("normalizes a many-to-one customer relation object", () => {
  assert.deepEqual(
    normalizeRecentOrder({
      id: "order-1",
      amount: "120.50",
      customers: { name: "Ada Lovelace" },
    }),
    { id: "order-1", amount: 120.5, customer_name: "Ada Lovelace" },
  );
});

test("normalizes an array-shaped or missing customer relation", () => {
  assert.equal(
    normalizeRecentOrder({
      id: "order-2",
      amount: 10,
      customers: [{ name: "Grace Hopper" }],
    }).customer_name,
    "Grace Hopper",
  );
  assert.equal(
    normalizeRecentOrder({ id: "order-3", amount: "0", customers: null }).customer_name,
    null,
  );
});
