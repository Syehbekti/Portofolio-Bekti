import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import CertificateCard from "../../components/CertificateCard/CertificateCard";
import { certificates } from "../../data/certificates";
import "./Certificates.css";

function Certificates() {
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? certificates
    : certificates.slice(0, 5);

  const toggleCertificates = () => {
    setShowAll((currentValue) => !currentValue);
  };

  return (
    <section id="certificates" className="section">
      <SectionTitle title="Sertifikat" />

      <div className="certificates-grid">
        {visibleCertificates.map((certificate) => (
          <CertificateCard
            key={certificate.title}
            certificate={certificate}
          />
        ))}
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.96 }}
        className="btn btn--outline certificates-toggle"
        onClick={toggleCertificates}
      >
        {showAll ? "Sembunyikan Sertifikat" : "Lihat Semua Sertifikat"}
      </motion.button>
    </section>
  );
}

export default Certificates;
