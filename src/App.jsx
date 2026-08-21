import { useEffect, useState } from "react";
import Header from "./sections/Header/Header";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Certificates from "./sections/Certificates/Certificates";
import Education from "./sections/Education/Education";
import Contact from "./sections/Contact/Contact";
import "./styles/base.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      return currentTheme === "dark" ? "light" : "dark";
    });
  };

  return (
    <>
      <Header theme={theme} onThemeChange={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Education />
        <Contact />
      </main>

      <footer className="footer">
        <span>© 2026 Bekti. All Rights Reserved.</span>
        <span>Built with ♥ by Bekti</span>
      </footer>
    </>
  );
}

export default App;
