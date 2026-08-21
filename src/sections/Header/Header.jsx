import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import "./Header.css";

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Education", id: "education" },
  { label: "Certificates", id: "certificates" },
  { label: "Contact", id: "contact" }
];

function Header({ theme, onThemeChange }) {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });

    setOpen(false);
  };

  const toggleMenu = () => {
    setOpen((currentValue) => !currentValue);
  };

  return (
    <header className="header">
      <a
        href="#home"
        className="brand"
        onClick={(event) => {
          event.preventDefault();
          scrollToSection("home");
        }}
      >
        <span>BEKTI</span>
      </a>

      <nav className={open ? "nav nav--open" : "nav"}>
        {links.map((link) => (
          <button
            key={link.id}
            type="button"
            onClick={() => scrollToSection(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <button
          className="icon-btn"
          type="button"
          onClick={onThemeChange}
          aria-label="Ganti tema"
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <a
          className="btn btn--header"
          href="/documents/cv-bekti.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Unduh CV
          <Download size={14} />
        </a>

        <button
          className="icon-btn menu-btn"
          type="button"
          onClick={toggleMenu}
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}

export default Header;
