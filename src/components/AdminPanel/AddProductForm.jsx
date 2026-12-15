import { useState } from "react";
import { push, ref } from "firebase/database";
import { database } from "../../firebase";
import { useToast } from "../../ToastContext";
import DishImage from "../ui/DishImage";

const EMPTY = {
  name: "",
  initialPrice: "",
  price: "",
  description: "",
  image: "",
};

const AddProductForm = () => {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const bind = (name) => ({
    id: `add-${name}`,
    className: "input",
    value: form[name],
    onChange: (event) =>
      setForm((previous) => ({ ...previous, [name]: event.target.value })),
    required: true,
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await push(ref(database, "products"), {
        name: form.name.trim(),
        initialPrice: parseFloat(form.initialPrice),
        price: parseFloat(form.price),
        description: form.description.trim(),
        image: form.image.trim(),
        quantity: 0,
      });
      setForm(EMPTY);
      toast(`${form.name.trim()} added. Set its stock to start selling it.`);
    } catch (error) {
      console.error("Error adding product:", error);
      toast("Couldn’t add the dish. Please try again.", "danger");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="card panel">
      <h2>Add a dish</h2>
      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="add-name">Name</label>
          <input type="text" {...bind("name")} />
        </div>
        <div className="admin-form-pair">
          <div className="field">
            <label htmlFor="add-initialPrice">Cost to make (₹)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              {...bind("initialPrice")}
            />
          </div>
          <div className="field">
            <label htmlFor="add-price">Selling price (₹)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              {...bind("price")}
            />
          </div>
        </div>
        <div className="field">
          <label htmlFor="add-description">Description</label>
          <textarea rows={3} {...bind("description")} />
        </div>
        <div className="field">
          <label htmlFor="add-image">Photo link</label>
          <div className="photo-field">
            <span>
              <DishImage src={form.image.trim()} alt="Photo preview" eager />
            </span>
            <input type="url" placeholder="https://" {...bind("image")} />
          </div>
        </div>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Adding…" : "Add dish"}
        </button>
      </form>
    </section>
  );
};

export default AddProductForm;
