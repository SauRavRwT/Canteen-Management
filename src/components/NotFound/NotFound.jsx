import { Link } from "react-router-dom";
import Logo from "../Header/Logo";
import ThemePicker from "../ThemePicker/ThemePicker";
import Thali from "../ui/Thali";
import "../Header/Header.css";

const NotFound = () => (
  <>
    <header className="header">
      <div className="container header-row">
        <Logo />
        <div className="header-actions">
          <ThemePicker />
        </div>
      </div>
    </header>
    <main className="empty">
      <Thali empty />
      <h1>Nothing on this plate</h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <Link to="/" className="btn btn-primary">
        Back to the menu
      </Link>
    </main>
  </>
);

export default NotFound;
