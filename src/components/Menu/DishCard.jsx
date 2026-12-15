import { motion } from "motion/react";
import { formatPrice } from "../../utils/format";
import DishImage from "../ui/DishImage";
import Stepper from "../ui/Stepper";

const LOW_STOCK = 3;

const DishCard = ({ product, index, quantity, onAdd, onSubtract, onOpen }) => {
  const soldOut = product.quantity === 0;

  return (
    <motion.li
      layout="position"
      className={`dish ${soldOut ? "is-sold-out" : ""}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={{
        duration: 0.32,
        ease: "easeOut",
        delay: Math.min(index, 8) * 0.035,
        layout: { type: "spring", stiffness: 380, damping: 36 },
      }}
    >
      <div className="dish-media">
        <div className="dish-photo">
          <DishImage src={product.image} eager={index < 4} />
        </div>
        <Stepper
          name={product.name}
          quantity={quantity}
          stock={product.quantity}
          onAdd={onAdd}
          onSubtract={onSubtract}
        />
      </div>
      <div className="dish-body">
        <h3>
          {/* Stretched over the card, so the whole dish opens its details. */}
          <button type="button" className="dish-open" onClick={onOpen}>
            {product.name}
          </button>
        </h3>
        <p className="dish-price">{formatPrice(product.price)}</p>
        {product.description && (
          <p className="dish-description">{product.description}</p>
        )}
        {!soldOut && product.quantity <= LOW_STOCK && (
          <p className="dish-low">Only {product.quantity} left</p>
        )}
      </div>
    </motion.li>
  );
};

export default DishCard;
