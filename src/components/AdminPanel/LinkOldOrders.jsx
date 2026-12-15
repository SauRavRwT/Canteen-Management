import { useEffect, useState } from "react";
import { useToast } from "../../ToastContext";
import { findUnlinkedOrders, linkOrders } from "../../hooks/useOrders";
import { pluralize } from "../../utils/format";

/**
 * Offers to add older orders to their customers' order history. Shows nothing
 * once every order is linked.
 */
const LinkOldOrders = ({ sales }) => {
  const toast = useToast();
  const [changes, setChanges] = useState({});
  const [saving, setSaving] = useState(false);
  const count = Object.keys(changes).length;

  useEffect(() => {
    let isCurrent = true;
    findUnlinkedOrders(sales)
      .then((found) => isCurrent && setChanges(found))
      .catch((error) => console.error("Error checking old orders:", error));
    return () => {
      isCurrent = false;
    };
  }, [sales]);

  if (count === 0) return null;

  const handleLink = async () => {
    setSaving(true);
    try {
      await linkOrders(changes);
      setChanges({});
      toast(`${pluralize(count, "order")} added to customers’ order history.`);
    } catch (error) {
      console.error("Error linking old orders:", error);
      toast("Couldn’t add the old orders. Please try again.", "danger");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="notice notice-warning link-orders">
      <p>
        {pluralize(count, "older order")} {count === 1 ? "doesn’t" : "don’t"}{" "}
        show in the customer’s own order history yet.
      </p>
      <button
        type="button"
        className="btn btn-primary"
        onClick={handleLink}
        disabled={saving}
      >
        {saving ? "Adding…" : "Add to history"}
      </button>
    </div>
  );
};

export default LinkOldOrders;
