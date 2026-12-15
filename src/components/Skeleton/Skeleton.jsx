import Hero from "../Menu/Hero";
import "./Skeleton.css";
// Page styles the placeholders borrow, so nothing shifts when the page arrives.
import "../Home/Home.css";
import "../Orders/Orders.css";

export const Skeleton = ({ className = "", style }) => (
  <div className={`skeleton ${className}`} style={style} aria-hidden="true" />
);

const range = (length) => Array.from({ length }, (_, index) => index);

const Loading = ({ label, className, children }) => (
  <div className={className} role="status">
    <span className="visually-hidden">{label}</span>
    {children}
  </div>
);

export const MenuGridSkeleton = () => (
  <Loading label="Loading the menu" className="menu-grid">
    {range(8).map((index) => (
      <div className="dish" key={index} aria-hidden="true">
        <div className="dish-media">
          <Skeleton className="dish-photo" />
        </div>
        <div className="dish-body">
          <Skeleton
            className="sk-title"
            style={{ width: `${[62, 48, 56, 42][index % 4]}%` }}
          />
          <Skeleton className="sk-line" style={{ width: "24%" }} />
          <Skeleton className="sk-line" style={{ width: "88%" }} />
        </div>
      </div>
    ))}
  </Loading>
);

export const OrderListSkeleton = () => (
  <Loading label="Loading your orders" className="order-list">
    {range(3).map((index) => (
      <div className="card order" key={index} aria-hidden="true">
        <Skeleton className="sk-title" style={{ width: "46%" }} />
        <Skeleton className="sk-line" style={{ width: "30%" }} />
        <div className="order-items">
          <Skeleton className="sk-line" style={{ width: "70%" }} />
          <Skeleton className="sk-line" style={{ width: "58%" }} />
        </div>
        <Skeleton className="sk-line" style={{ width: "34%" }} />
      </div>
    ))}
  </Loading>
);

export const AdminSkeleton = () => (
  <Loading label="Loading the dashboard">
    <div className="sk-tiles">
      {range(4).map((index) => (
        <Skeleton className="sk-tile" key={index} />
      ))}
    </div>
    <Skeleton className="sk-panel" />
  </Loading>
);

const HEADINGS = {
  "/orders": ["Your orders", "Everything you’ve ordered from the canteen."],
  "/admin": ["Admin", "Sales, stock and orders for the whole canteen."],
};

/** One place decides which placeholder a path gets, so the auth gate and the
    lazy-route fallback always show the same thing. */
export const RouteSkeleton = ({ pathname }) => {
  const heading = HEADINGS[pathname];

  return (
    <main className="app-main">
      <div className={`container ${pathname === "/orders" ? "orders" : ""}`}>
        {heading && (
          <header className="page-heading">
            <h1>{heading[0]}</h1>
            <p>{heading[1]}</p>
          </header>
        )}
        {pathname === "/orders" && <OrderListSkeleton />}
        {pathname === "/admin" && <AdminSkeleton />}
        {pathname === "/about" && (
          <Loading label="Loading">
            <Skeleton className="sk-panel" />
          </Loading>
        )}
        {pathname === "/" && (
          <>
            <Hero status="Checking today’s menu…" search="" disabled />
            <div className="menu-toolbar">
              <h2>Today’s menu</h2>
            </div>
            <MenuGridSkeleton />
          </>
        )}
      </div>
    </main>
  );
};
