import { useState } from "react";
import { increment, ref, update } from "firebase/database";
import { database } from "../../firebase";
import { useToast } from "../../ToastContext";

const UpdateQuantityForm = ({ products }) => {
  const toast = useToast();
  const [productId, setProductId] = useState("");
  const [change, setChange] = useState("");
  const [saving, setSaving] = useState(false);

  const product = products.find(({ id }) => id === productId);
  const amount = Number.parseInt(change, 10) || 0;
  const result = product ? product.quantity + amount : 0;

  let hint = "Use a negative number to remove stock.";
  if (product && result < 0) {
    hint = `Only ${product.quantity} in stock, so you can’t remove ${-amount}.`;
  } else if (product && amount !== 0) {
    hint = `${product.name} will have ${result} in stock.`;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!product || amount === 0 || result < 0) return;

    setSaving(true);
    try {
      // increment() keeps the count right even if someone orders meanwhile.
      await update(ref(database, `products/${productId}`), {
        quantity: increment(amount),
      });
      setProductId("");
      setChange("");
      toast(`${product.name} now has ${result} in stock.`);
    } catch (error) {
      console.error("Error updating quantity:", error);
      toast("Couldn’t update the stock. Please try again.", "danger");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="card panel">
      <h2>Update stock</h2>
      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="stock-product">Dish</label>
          <select
            id="stock-product"
            className="input"
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
            required
          >
            <option value="">Choose a dish</option>
            {products.map(({ id, name, quantity }) => (
              <option key={id} value={id}>
                {name} ({quantity} in stock)
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="stock-change">Change</label>
          <input
            id="stock-change"
            className="input"
            type="number"
            step="1"
            placeholder="10 to add, -10 to remove"
            value={change}
            onChange={(event) => setChange(event.target.value)}
            aria-describedby="stock-result"
            required
          />
          <p
            id="stock-result"
            className={`field-hint ${result < 0 ? "is-invalid" : ""}`}
            aria-live="polite"
          >
            {hint}
          </p>
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={saving || !product || amount === 0 || result < 0}
        >
          {saving ? "Updating…" : "Update stock"}
        </button>
      </form>
    </section>
  );
};

export default UpdateQuantityForm;
