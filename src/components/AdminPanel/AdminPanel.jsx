import { useState } from "react";
import { Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { useStore } from "../../StoreContext";
import useAdmin from "../../hooks/useAdmin";
import { useSales } from "../../hooks/useOrders";
import { AdminSkeleton } from "../Skeleton/Skeleton";
import AddProductForm from "./AddProductForm";
import LinkOldOrders from "./LinkOldOrders";
import OrderHistory from "./OrderHistory";
import Overview from "./Overview";
import UpdateQuantityForm from "./UpdateQuantityForm";
import "./AdminPanel.css";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "products", label: "Products" },
  { id: "orders", label: "Orders" },
];

const Dashboard = () => {
  const { menu } = useStore();
  const { sales, loading, error } = useSales();
  const [tab, setTab] = useState("overview");

  return (
    <>
      <div
        className="segmented admin-tabs"
        role="group"
        aria-label="Admin sections"
      >
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
          >
            {tab === id && (
              <motion.span
                className="segmented-thumb"
                layoutId="admin-tab"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            {label}
          </button>
        ))}
      </div>

      {(error || menu.error) && (
        <p className="notice notice-danger admin-error" role="alert">
          Some data couldn’t be loaded. Check your connection, then refresh the
          page.
        </p>
      )}

      {sales && <LinkOldOrders sales={sales} />}

      {loading || menu.loading ? (
        <AdminSkeleton />
      ) : (
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {tab === "overview" && (
            <Overview products={menu.products} sales={sales} />
          )}
          {tab === "products" && (
            <div className="admin-forms">
              <AddProductForm />
              <UpdateQuantityForm products={menu.products} />
            </div>
          )}
          {tab === "orders" && (
            <OrderHistory products={menu.products} sales={sales} />
          )}
        </motion.div>
      )}
    </>
  );
};

const AdminPanel = () => {
  const { isAdmin, loading } = useAdmin();

  if (!loading && !isAdmin) return <Navigate to="/" replace />;

  return (
    <div className="container">
      <header className="page-heading">
        <h1>Admin</h1>
        <p>Sales, stock and orders for the whole canteen.</p>
      </header>
      {loading ? <AdminSkeleton /> : <Dashboard />}
    </div>
  );
};

export default AdminPanel;
