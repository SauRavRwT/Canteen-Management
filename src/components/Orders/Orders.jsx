import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useAuth } from "../../AuthContext";
import { useStore } from "../../StoreContext";
import { sortOrders, useMySales, useOrders } from "../../hooks/useOrders";
import { formatDateTime, formatPrice } from "../../utils/format";
import { OrderListSkeleton } from "../Skeleton/Skeleton";
import Thali from "../ui/Thali";
import "./Orders.css";

const SORTS = {
  "date-desc": "Newest first",
  "date-asc": "Oldest first",
  "total-desc": "Highest total",
  "total-asc": "Lowest total",
};

const Orders = () => {
  const { currentUser } = useAuth();
  const { menu } = useStore();
  const { sales, loading, error } = useMySales(currentUser.uid);
  const orders = useOrders(menu.products, sales);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("date-desc");

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    const matches = term
      ? orders.filter((order) =>
          order.items.some((item) => item.name.toLowerCase().includes(term)),
        )
      : orders;
    return sortOrders(matches, ...sort.split("-"));
  }, [orders, search, sort]);

  return (
    <div className="container orders">
      <header className="page-heading">
        <h1>Your orders</h1>
        <p>Everything you’ve ordered from the canteen.</p>
      </header>

      {loading || menu.loading ? (
        <OrderListSkeleton />
      ) : error ? (
        <div className="empty" role="alert">
          <Thali empty />
          <h2>We couldn’t load your orders</h2>
          <p>Check your connection, then refresh the page.</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty">
          <Thali empty />
          <h2>No orders yet</h2>
          <p>Your first one will show up here as soon as you place it.</p>
          <Link to="/" className="btn btn-primary">
            Browse the menu
          </Link>
        </div>
      ) : (
        <>
          <div className="orders-toolbar">
            <input
              type="search"
              className="input"
              placeholder="Search by dish"
              aria-label="Search orders by dish"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select
              className="input"
              aria-label="Sort orders"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              {Object.entries(SORTS).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {visible.length === 0 && (
            <p className="orders-none">No orders include “{search.trim()}”.</p>
          )}

          <ul className="order-list">
            {visible.map((order, index) => (
              <motion.li
                key={order.id}
                layout="position"
                className="card order"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(index, 6) * 0.04 }}
              >
                <div className="order-top">
                  <div>
                    <h2>{formatDateTime(order.date)}</h2>
                    <p>Order {order.id}</p>
                  </div>
                  <span className="badge">{order.status}</span>
                </div>
                <ul className="order-items">
                  {order.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <span className="order-qty">{item.quantity} ×</span>
                      <span>{item.name}</span>
                      <span className="order-price">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="order-total">
                  Total <strong>{formatPrice(order.total)}</strong>
                </p>
              </motion.li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default Orders;
