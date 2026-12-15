import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { useOrders } from "../../hooks/useOrders";
import { formatPrice } from "../../utils/format";
import ProfitChart from "./ProfitChart";

const PERIODS = [
  { id: "week", label: "Week", title: "last 7 days" },
  { id: "month", label: "Month", title: "last month" },
  { id: "year", label: "Year", title: "last year" },
];

const periodStart = (period) => {
  const start = new Date();
  if (period === "week") start.setDate(start.getDate() - 7);
  if (period === "month") start.setMonth(start.getMonth() - 1);
  if (period === "year") start.setFullYear(start.getFullYear() - 1);
  return start;
};

const summarize = (orders, products, period) => {
  const start = periodStart(period);
  const costs = new Map(
    products.map((product) => [product.id, product.initialPrice]),
  );
  const byDish = new Map();
  let orderCount = 0;

  orders.forEach((order) => {
    if (order.date < start) return;
    orderCount += 1;
    order.items.forEach((item) => {
      const dish = byDish.get(item.id) ?? {
        id: item.id,
        name: item.name,
        sold: 0,
        sales: 0,
        profit: 0,
      };
      dish.sold += item.quantity;
      dish.sales += item.price * item.quantity;
      dish.profit += (item.price - (costs.get(item.id) ?? 0)) * item.quantity;
      byDish.set(item.id, dish);
    });
  });

  const dishes = [...byDish.values()];
  const sum = (key) => dishes.reduce((total, dish) => total + dish[key], 0);
  return {
    dishes,
    orderCount,
    sold: sum("sold"),
    sales: sum("sales"),
    profit: sum("profit"),
  };
};

const Overview = ({ products, sales }) => {
  const [period, setPeriod] = useState("week");
  const orders = useOrders(products, sales);
  const summary = useMemo(
    () => summarize(orders, products, period),
    [orders, products, period],
  );
  const { title } = PERIODS.find(({ id }) => id === period);

  const byProfit = [...summary.dishes].sort((a, b) => b.profit - a.profit);
  const bestSellers = [...summary.dishes]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);
  const maxSold = bestSellers[0]?.sold || 1;

  const tiles = [
    { label: "Profit", value: formatPrice(summary.profit) },
    { label: "Sales before tax", value: formatPrice(summary.sales) },
    { label: "Orders", value: summary.orderCount.toLocaleString("en-IN") },
    { label: "Dishes sold", value: summary.sold.toLocaleString("en-IN") },
  ];

  return (
    <div className="overview">
      <div
        className="segmented overview-period"
        role="group"
        aria-label="Period"
      >
        {PERIODS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={period === id}
            onClick={() => setPeriod(id)}
          >
            {period === id && (
              <motion.span
                className="segmented-thumb"
                layoutId="overview-period"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            {label}
          </button>
        ))}
      </div>

      <dl className="tiles">
        {tiles.map(({ label, value }) => (
          <div className="card tile" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      {summary.dishes.length === 0 ? (
        <p className="card overview-none">No sales in the {title}.</p>
      ) : (
        <div className="overview-charts">
          <section className="card panel">
            <h2>Profit by dish, {title}</h2>
            <ProfitChart dishes={byProfit} />
          </section>

          <section className="card panel">
            <h2>Best sellers, {title}</h2>
            <ol className="sellers">
              {bestSellers.map((dish, index) => (
                <li key={dish.id}>
                  <span className="seller-name">{dish.name}</span>
                  <span className="seller-sold">{dish.sold} sold</span>
                  <span className="seller-track">
                    <motion.span
                      initial={{ width: 0 }}
                      animate={{ width: `${(dish.sold / maxSold) * 100}%` }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.06,
                        ease: "easeOut",
                      }}
                    />
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section className="card panel overview-table">
            <h2>All dishes sold, {title}</h2>
            <div className="table-scroll">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Dish</th>
                    <th scope="col">Sold</th>
                    <th scope="col">Sales</th>
                    <th scope="col">Profit</th>
                  </tr>
                </thead>
                <tbody>
                  {byProfit.map((dish) => (
                    <tr key={dish.id}>
                      <td>{dish.name}</td>
                      <td>{dish.sold}</td>
                      <td>{formatPrice(dish.sales)}</td>
                      <td>{formatPrice(dish.profit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default Overview;
