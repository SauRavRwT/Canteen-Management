import { useStore } from "../../StoreContext";
import { formatPrice } from "../../utils/format";
import DishImage from "../ui/DishImage";
import Sheet from "../ui/Sheet";
import Stepper from "../ui/Stepper";

const DishSheet = ({ product, open, onClose }) => {
  const { cart } = useStore();
  if (!product) return null;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={product.name}
      hideTitle
      footer={
        <div className="dish-sheet-footer">
          <div>
            <strong>{formatPrice(product.price)}</strong>
            <span>
              {product.quantity > 0
                ? `${product.quantity} in stock`
                : "Sold out today"}
            </span>
          </div>
          <Stepper
            large
            name={product.name}
            quantity={cart.quantityOf(product.id)}
            stock={product.quantity}
            onAdd={() => cart.add(product)}
            onSubtract={() => cart.subtract(product)}
          />
        </div>
      }
    >
      <div className="dish-sheet-photo">
        <DishImage src={product.image} alt={product.name} eager />
      </div>
      <h2 className="dish-sheet-name">{product.name}</h2>
      <p className="dish-sheet-description">
        {product.description || "No description for this dish yet."}
      </p>
    </Sheet>
  );
};

export default DishSheet;
