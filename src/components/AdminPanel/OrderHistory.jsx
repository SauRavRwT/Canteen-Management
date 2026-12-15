import { useMemo, useState } from "react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import { sortOrders, useOrders } from "../../hooks/useOrders";
import { formatDateTime, formatPrice } from "../../utils/format";

const SortHeader = ({ id, sort, onSort, children }) => {
  const active = sort.key === id;
  const ascending = sort.direction === "asc";
  return (
    <th
      scope="col"
      aria-sort={active ? (ascending ? "ascending" : "descending") : "none"}
    >
      <button type="button" onClick={() => onSort(id)}>
        {children}
        {active && (ascending ? <FaArrowUp /> : <FaArrowDown />)}
      </button>
    </th>
  );
};

const OrderHistory = ({ products, sales }) => {
  const orders = useOrders(products, sales);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ key: "date", direction: "desc" });

  const handleSort = (key) =>
    setSort((previous) => ({
      key,
      direction:
        previous.key === key && previous.direction === "desc" ? "asc" : "desc",
    }));

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    const matches = term
      ? orders.filter((order) =>
          [
            order.id,
            order.userEmail,
            formatDateTime(order.date),
            ...order.items.map((item) => item.name),
          ].some((text) => text.toLowerCase().includes(term)),
        )
      : orders;
    return sortOrders(matches, sort.key, sort.direction);
  }, [orders, search, sort]);

  return (
    <section className="card panel">
      <div className="panel-head">
        <h2>All orders</h2>
        <input
          type="search"
          className="input"
          placeholder="Search dish, email, date or ID"
          aria-label="Search all orders"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {visible.length === 0 ? (
        <p className="panel-none">
          {orders.length === 0
            ? "No orders yet."
            : `No orders match “${search.trim()}”.`}
        </p>
      ) : (
        <div className="table-scroll orders-scroll" data-lenis-prevent>
          <table className="table order-table">
            <thead>
              <tr>
                <SortHeader id="date" sort={sort} onSort={handleSort}>
                  Date
                </SortHeader>
                <th scope="col">Customer</th>
                <th scope="col">Dishes</th>
                <SortHeader id="total" sort={sort} onSort={handleSort}>
                  Total
                </SortHeader>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((order) => (
                <tr key={order.id}>
                  <td>
                    {formatDateTime(order.date)}
                    <small>{order.id}</small>
                  </td>
                  <td className="order-email">{order.userEmail}</td>
                  <td>
                    {order.items.map((item, index) => (
                      <div key={index}>
                        {item.quantity} × {item.name}
                      </div>
                    ))}
                  </td>
                  <td className="order-amount">{formatPrice(order.total)}</td>
                  <td>
                    <span className="badge">{order.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default OrderHistory;
