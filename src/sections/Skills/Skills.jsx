import { motion } from "framer-motion";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import SkillLogo from "../../components/SkillLogo/SkillLogo";
import { skills } from "../../data/skills";
import "./Skills.css";

function Skills() {
  const skillList = [...skills, ...skills];

  return (
    <section id="skills" className="section section--skills">
      <SectionTitle title="Keterampilan" />

      <div className="skills-marquee">
        <motion.div
          className="skills-track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 24,
            ease: "linear",
            repeat: Infinity
          }}
        >
          {skillList.map((skill, index) => (
            <SkillLogo
              key={`${skill.name}-${index}`}
              skill={skill}
            />
          ))}
        </motion.div>
      </div>

      <p className="skills-note">
        7 logo berjalan terus dari kanan ke kiri dan muncul kembali dari kanan.
      </p>
    </section>
  );
}

export default Skills;
