import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { useStore } from "../../StoreContext";
import { pluralize } from "../../utils/format";
import DishCard from "../Menu/DishCard";
import DishSheet from "../Menu/DishSheet";
import Hero from "../Menu/Hero";
import { MenuGridSkeleton } from "../Skeleton/Skeleton";
import Thali from "../ui/Thali";
import "./Home.css";

const SORTS = {
  menu: { label: "Menu order" },
  low: { label: "Price: low to high", compare: (a, b) => a.price - b.price },
  high: { label: "Price: high to low", compare: (a, b) => b.price - a.price },
  name: {
    label: "Name: A to Z",
    compare: (a, b) => a.name.localeCompare(b.name),
  },
};

const heroStatus = ({ loading, error, products }) => {
  if (loading) return "Checking today’s menu…";
  if (error) return "The menu is taking a break.";
  const available = products.filter((product) => product.quantity > 0).length;
  return available > 0
    ? `${pluralize(available, "dish", "dishes")} on the counter right now.`
    : "The counter is empty right now.";
};

const Home = () => {
  const { menu, cart } = useStore();
  const { products, loading, error } = menu;
  const [search, setSearch] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("menu");
  const [openDishId, setOpenDishId] = useState(null);
  const [dishOpen, setDishOpen] = useState(false);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    const matches = products.filter(
      (product) =>
        product.name.toLowerCase().includes(term) &&
        (!inStockOnly || product.quantity > 0),
    );
    const { compare } = SORTS[sort];
    return compare ? matches.sort(compare) : matches;
  }, [products, search, inStockOnly, sort]);

  return (
    <div className="container">
      <Hero status={heroStatus(menu)} search={search} onSearch={setSearch} />

      {loading && (
        <>
          <div className="menu-toolbar">
            <h2>Today’s menu</h2>
          </div>
          <MenuGridSkeleton />
        </>
      )}

      {error && (
        <div className="empty" role="alert">
          <Thali empty />
          <h2>We couldn’t load the menu</h2>
          <p>Check your connection, then try again.</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="empty">
          <Thali empty />
          <h2>Nothing is being served yet</h2>
          <p>Dishes appear here as soon as the canteen adds them.</p>
        </div>
      )}

      {products.length > 0 && (
        <>
          <div className="menu-toolbar">
            <h2>Today’s menu</h2>
            <button
              type="button"
              className="chip"
              aria-pressed={inStockOnly}
              onClick={() => setInStockOnly((value) => !value)}
            >
              In stock
            </button>
            <label className="visually-hidden" htmlFor="menu-sort">
              Sort dishes
            </label>
            <select
              id="menu-sort"
              className="input menu-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              {Object.entries(SORTS).map(([id, { label }]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {visible.length === 0 ? (
            <div className="empty">
              <Thali empty />
              <h2>No dishes match</h2>
              <p>
                {search.trim()
                  ? `We couldn’t find “${search.trim()}” on today’s menu.`
                  : "Everything is sold out right now."}
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setSearch("");
                  setInStockOnly(false);
                }}
              >
                Show the full menu
              </button>
            </div>
          ) : (
            <ul className="menu-grid">
              <AnimatePresence mode="popLayout">
                {visible.map((product, index) => (
                  <DishCard
                    key={product.id}
                    product={product}
                    index={index}
                    quantity={cart.quantityOf(product.id)}
                    onAdd={() => cart.add(product)}
                    onSubtract={() => cart.subtract(product)}
                    onOpen={() => {
                      setOpenDishId(product.id);
                      setDishOpen(true);
                    }}
                  />
                ))}
              </AnimatePresence>
            </ul>
          )}
        </>
      )}

      <DishSheet
        product={products.find((product) => product.id === openDishId)}
        open={dishOpen}
        onClose={() => setDishOpen(false)}
      />
    </div>
  );
};

export default Home;
