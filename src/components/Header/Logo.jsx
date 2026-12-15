import { Link } from "react-router-dom";

const Logo = () => (
  <Link to="/" className="logo">
    <img
      src={`${import.meta.env.BASE_URL}favicon.svg`}
      alt=""
      width="38"
      height="38"
    />
    Canteen
  </Link>
);

export default Logo;
