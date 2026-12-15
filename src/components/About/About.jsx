import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { FaBox, FaChartBar, FaGithub, FaShoppingBag } from "react-icons/fa";
import Thali from "../ui/Thali";
import "./About.css";

const features = [
  {
    icon: FaShoppingBag,
    title: "Simple ordering",
    description: "Browse what’s available and order it all from one menu.",
  },
  {
    icon: FaBox,
    title: "Live stock",
    description:
      "Dishes sell out in real time, so you only order what’s there.",
  },
  {
    icon: FaChartBar,
    title: "One place to run it",
    description:
      "Administrators manage dishes, stock, orders and sales together.",
  },
];

const steps = [
  {
    title: "Browse the menu",
    description: "Log in and choose from the dishes on the counter.",
  },
  {
    title: "Place your order",
    description: "Add dishes to your cart, check the bill and confirm.",
  },
  {
    title: "Keep the receipt",
    description:
      "A PDF receipt downloads, and the order is saved to your history.",
  },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

const About = () => (
  <div className="container about">
    <section className="about-intro">
      <div>
        <h1>The canteen, without the queue</h1>
        <p>
          Canteen is a web app for browsing the menu, placing orders and running
          the counter behind it.
        </p>
        <Link to="/" className="btn btn-primary">
          Start an order
        </Link>
      </div>
      <motion.div
        initial={{ rotate: -40, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 60, damping: 14 }}
      >
        <Thali />
      </motion.div>
    </section>

    <section>
      <h2>What you can do</h2>
      <ul className="about-features">
        {features.map(({ icon: Icon, title, description }, index) => (
          <motion.li
            key={title}
            {...reveal}
            transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
          >
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.li>
        ))}
      </ul>
    </section>

    <section>
      <h2>How it works</h2>
      <ol className="about-steps">
        {steps.map(({ title, description }, index) => (
          <motion.li
            key={title}
            {...reveal}
            transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
          >
            <span aria-hidden="true">{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>

    <a
      href="https://github.com/SauRavRwT/Canteen-Management"
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-quiet"
    >
      <FaGithub aria-hidden="true" /> View the code on GitHub
    </a>
  </div>
);

export default About;
