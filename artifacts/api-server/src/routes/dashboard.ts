import { Router, type IRouter } from "express";
import { getClient } from "../lib/supabase";
import { sumOrderAmountsInCents, normalizeRecentOrder } from "./dashboard-metrics";

const router: IRouter = Router();
const SUMMARY_PAGE_SIZE = 500;
const ORDER_STATUSES = ["pending", "paid", "shipped"] as const;

router.get("/dashboard/summary", async (req, res) => {
  const db = getClient(req);
  const now = new Date();
  const startOfMonth = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1),
  ).toISOString();

  // Use exact, head-only counts so the dashboard is not capped by PostgREST's
  // default row limit and does not transfer customer/order rows just to count.
  const [customersCount, ordersCount, newCustomersCount] = await Promise.all([
    db.from("customers").select("id", { count: "exact", head: true }),
    db.from("orders").select("id", { count: "exact", head: true }),
    db
      .from("customers")
      .select("id", { count: "exact", head: true })
      .gte("created_at", startOfMonth),
  ]);

  const countError =
    customersCount.error ?? ordersCount.error ?? newCustomersCount.error;
  if (countError) {
    req.log.error({ error: countError }, "Failed to fetch dashboard summary counts");
    return res.status(500).json({ error: "Unable to load dashboard summary" });
  }

  // PostgREST applies a configurable maximum row count. Page through order
  // amounts so revenue remains correct even when the CRM grows beyond 1,000 rows.
  // Amounts are stored as numeric(10, 2), so summing integer cents avoids
  // floating-point drift.
  let totalRevenueCents = 0;
  for (let from = 0; ; from += SUMMARY_PAGE_SIZE) {
    const { data, error } = await db
      .from("orders")
      .select("amount")
      .order("id", { ascending: true })
      .range(from, from + SUMMARY_PAGE_SIZE - 1);

    if (error) {
      req.log.error({ error }, "Failed to fetch order amounts for dashboard summary");
      return res.status(500).json({ error: "Unable to load dashboard summary" });
    }

    const page = data ?? [];
    try {
      totalRevenueCents += sumOrderAmountsInCents(page);
    } catch (amountError) {
      req.log.error({ error: amountError }, "Encountered an invalid order amount");
      return res.status(500).json({ error: "Unable to calculate dashboard revenue" });
    }

    if (page.length < SUMMARY_PAGE_SIZE) break;
  }

  return res.json({
    total_customers: customersCount.count ?? 0,
    total_orders: ordersCount.count ?? 0,
    total_revenue: totalRevenueCents / 100,
    new_customers_this_month: newCustomersCount.count ?? 0,
  });
});

router.get("/dashboard/recent-orders", async (req, res) => {
  const db = getClient(req);
  const { data, error } = await db
    .from("orders")
    .select(
      "id, customer_id, product_name, amount, status, created_at, customers:customers!orders_customer_id_fkey(name)",
    )
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(10);

  if (error) {
    req.log.error({ error }, "Failed to fetch recent orders");
    return res.status(500).json({ error: "Unable to load recent orders" });
  }

  return res.json((data ?? []).map((row) => normalizeRecentOrder(row)));
});

router.get("/dashboard/order-status-breakdown", async (req, res) => {
  const db = getClient(req);

  // Exact counts avoid fetching every status row and remain correct above the
  // PostgREST row limit. The database's order status constraint defines these
  // three supported values.
  const [pending, paid, shipped] = await Promise.all(
    ORDER_STATUSES.map((status) =>
      db.from("orders").select("id", { count: "exact", head: true }).eq("status", status),
    ),
  );

  const failed = [pending, paid, shipped].find((result) => result.error);
  if (failed?.error) {
    req.log.error({ error: failed.error }, "Failed to fetch order status breakdown");
    return res.status(500).json({ error: "Unable to load order status breakdown" });
  }

  return res.json({
    pending: pending.count ?? 0,
    paid: paid.count ?? 0,
    shipped: shipped.count ?? 0,
  });
});

export default router;
