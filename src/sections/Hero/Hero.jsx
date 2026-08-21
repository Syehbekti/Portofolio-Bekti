import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { site } from "../../data/site";
import "./Hero.css";

function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <section id="home" className="hero section">
      <motion.div
        className="hero__content"
        initial={{ opacity: 0, x: -25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="hero__eyebrow">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I’m
          <br />
          <span>BEKTI</span>
        </h1>

        <div className="hero__role">
          Student &amp; Aspiring
          <br />
          <b>Software Developer</b>
        </div>

        <p className="hero__desc">
          Saya adalah siswa SMK jurusan Rekayasa Perangkat Lunak yang memiliki
          minat dalam programming, web development, dan game development. Saya
          senang membuat project untuk mengembangkan kemampuan dan terus
          mempelajari teknologi baru.
        </p>

        <div className="hero__buttons">
          <button className="btn" type="button" onClick={scrollToProjects}>
            Lihat Project
            <ArrowRight size={14} />
          </button>

          <a
            className="btn btn--outline"
            href="/documents/cv-bekti.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Unduh CV
            <Download size={14} />
          </a>
        </div>

        <div className="socials">
          <a href={site.github} target="_blank" rel="noreferrer">
            <Github size={17} />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={17} />
          </a>
          <a href={`mailto:${site.email}`}>
            <Mail size={17} />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero__visual"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img src="/images/profile/Foto.png" alt="Foto profil Bekti" />
      </motion.div>
    </section>
  );
}

export default Hero;
