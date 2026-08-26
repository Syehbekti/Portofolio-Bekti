import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import "./Education.css";

function Education() {
  return (
    <section id="education" className="section">
      <SectionTitle title="Pendidikan" />

      <motion.article
        className="education-card"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="education-icon">
          <GraduationCap size={25} />
        </div>

        <div className="education-year">2025 — Sekarang</div>

        <div>
          <h3>SMK PLUS PELITA NUSANTARA</h3>
          <b>Rekayasa Perangkat Lunak (RPL)</b>
          <p>
            Belajar pemrograman, pengembangan aplikasi, database, dan membuat
            berbagai project.
          </p>
        </div>
      </motion.article>
    </section>
  );
}

export default Education;
