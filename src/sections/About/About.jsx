import {
  BadgeCheck,
  Code2,
  Flag,
  GraduationCap,
  MapPin,
  UserRound
} from "lucide-react";
import { motion } from "framer-motion";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import "./About.css";

const items = [
  {
    icon: UserRound,
    label: "Nama",
    value: "Syehbekti Putro Utomo"
  },
  {
    icon: GraduationCap,
    label: "Sekolah",
    value: "SMK Plus Pelita Nusantara"
  },
  {
    icon: Code2,
    label: "Jurusan",
    value: "Rekayasa Perangkat Lunak"
  },
  {
    icon: BadgeCheck,
    label: "Status",
    value: "Pelajar"
  },
  {
    icon: MapPin,
    label: "Lokasi",
    value: "Depok, Jawa Barat, Indonesia"
  },
  {
    icon: Flag,
    label: "Motto",
    value: "Jangan mudah nyerah dong"
  }
];

function About() {
  return (
    <section id="about" className="section">
      <SectionTitle title="Tentang Saya" />

      <div className="about-grid">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.article
              key={item.label}
              className="about-card"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Icon size={25} />

              <div>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default About;
