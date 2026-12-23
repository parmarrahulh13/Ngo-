import { useState, useEffect } from "react";
import "./Navbar.css";

import { useLanguage } from "./LanguageContext";

export default function Navbar() {

  const { language, changeLanguage, t } = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { key: "home", link: "#home" },
    { key: "about", link: "#about" },
    { key: "gallery", link: "#gallery" },
    { key: "contact", link: "#contact" },
  ];

  // DETECT ACTIVE SECTION WHILE SCROLLING
  useEffect(() => {

    const handleScroll = () => {

      let currentSection = "home";

      navItems.forEach((item) => {

        const section = document.getElementById(item.key);

        if (section) {
          const sectionTop = section.getBoundingClientRect().top;

          if (sectionTop <= 150) {
            currentSection = item.key;
          }
        }

      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  return (
    <header className="navbar">

      {/* LOGO */}
      <a href="#home" className="navbar-logo">

        <span className="logo-icon"><i classname="fa-solid fa-cow"></i></span>

        <div className="logo-text">
          <h2>Navnirman </h2>
          <span>— Seva Trust —</span>
        </div>

      </a>

      {/* MOBILE MENU */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* NAVIGATION */}
      <nav className={`nav-links ${menuOpen ? "show-menu" : ""}`}>

        {navItems.map((item) => (

          <a
            key={item.key}
            href={item.link}
            className={activeSection === item.key ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            {t(item.key)}
          </a>

        ))}

      </nav>

      {/* RIGHT SIDE */}
      <div className="nav-right">

        <select
          value={language}
          onChange={(e) => changeLanguage(e.target.value)}
          className="language-select"
        >

          <option value="en">English</option>
          <option value="gu">ગુજરાતી</option>

        </select>

        <a
          href="#donate"
          className="donate-btn"
        >
          {t("donate")}
        </a>

      </div>

    </header>
  );
}