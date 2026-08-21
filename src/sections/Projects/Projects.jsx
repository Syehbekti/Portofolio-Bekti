import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { projects } from "../../data/projects";
import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="section">
      <SectionTitle title="Projek" />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="project-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  className="btn btn--small"
                  href={project.lihat}
                  target="_blank"
                  rel="noreferrer"
                >
                  Lihat
                  <ExternalLink size={12} />
                </a>

                <a
                  className="btn btn--small btn--outline"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={12} />
                  GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
