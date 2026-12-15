import { FaHeart } from "react-icons/fa";
import "./Footer.css";

const Footer = () => (
  <footer className="footer">
    <div className="container footer-row">
      <p>© {new Date().getFullYear()} Canteen </p>
      <p>
        Made with <FaHeart role="img" aria-label="love" /> by{" "}
        <a
          href="https://github.com/SauRavRwT"
          target="_blank"
          rel="noopener noreferrer"
        >
          Saurav Rawat
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
