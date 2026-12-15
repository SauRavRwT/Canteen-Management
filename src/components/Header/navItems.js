import {
  FaChartBar,
  FaInfoCircle,
  FaReceipt,
  FaUtensils,
} from "react-icons/fa";

export const navItems = (isAdmin) => [
  { to: "/", label: "Menu", icon: FaUtensils },
  { to: "/orders", label: "Orders", icon: FaReceipt },
  { to: "/about", label: "About", icon: FaInfoCircle },
  ...(isAdmin ? [{ to: "/admin", label: "Admin", icon: FaChartBar }] : []),
];
