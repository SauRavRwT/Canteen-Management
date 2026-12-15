import { useState } from "react";
import Thali from "./Thali";

/** Dish photo, with an empty plate when the link is missing or broken. */
const DishImage = ({ src, alt = "", eager = false }) => {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <span className="dish-image dish-image-fallback">
        <Thali empty />
      </span>
    );
  }
  return (
    <img
      className="dish-image"
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  );
};

export default DishImage;
