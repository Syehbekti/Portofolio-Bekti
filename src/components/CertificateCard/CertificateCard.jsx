import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import "./CertificateCard.css";

function CertificateCard({ certificate }) {
  return (
    <motion.article
      className="certificate-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45 }}
    >
      <div className="certificate-card__image">
        <img src={certificate.image} alt={certificate.title} />
      </div>

      <div className="certificate-card__content">
        <h3>{certificate.title}</h3>
        <p>{certificate.issuer}</p>
        <span>{certificate.year}</span>

        <a
          href={certificate.link}
          target="_blank"
          rel="noreferrer"
          className="btn btn--small"
        >
          Lihat Sertifikat
          <ExternalLink size={13} />
        </a>
      </div>
    </motion.article>
  );
}

export default CertificateCard;
