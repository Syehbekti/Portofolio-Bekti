import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import { site } from "../../data/site";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import "./Contact.css";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert(
      "Pesan siap dikirim. Hubungkan form ini ke backend/email service untuk pengiriman nyata."
    );
  };

  const phoneLink = `tel:${site.phone.replaceAll(" ", "")}`;

  return (
    <section id="contact" className="section">
      <SectionTitle title="Kontak" />

      <div className="contact-grid">
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="contact-kicker">
            LET&apos;S BUILD
            <br />
            SOMETHING TOGETHER
          </p>

          <p className="contact-text">
            Jika kamu tertarik untuk bekerja sama atau ingin berdiskusi tentang
            project, jangan ragu untuk menghubungi saya!
          </p>

          <a href={`mailto:${site.email}`}>
            <Mail size={15} />
            {site.email}
          </a>

          <a href={phoneLink}>
            <Phone size={15} />
            {site.phone}
          </a>

          <a href={site.github} target="_blank" rel="noreferrer">
            <Github size={15} />
            GitHub
          </a>

          <a href={site.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={15} />
            LinkedIn
          </a>
        </motion.div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input required placeholder="Nama" />
            <input required type="email" placeholder="Email" />
          </div>

          <textarea required rows="6" placeholder="Pesan" />

          <button className="btn" type="submit">
            Kirim Pesan
            <Send size={13} />
          </button>
        </form>

        <div className="freelance">
          <span>Semangat</span>
          <strong>
            Jangan Mudah Menyerah
            <br />
            &amp; Teruslah berkarya
          </strong>

          <div className="freelance-bars">///// ///// /////</div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
