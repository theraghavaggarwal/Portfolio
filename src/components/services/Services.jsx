import "./services.css";
import { motion } from "motion/react";
import { SKILL_CATEGORIES } from "../../data/portfolioData";

const Services = () => {
  return (
    <section id="skills" className="section-block skills-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Stack</span>
          <h2 className="section-title">
            Skills &amp; <span>Capabilities</span>
          </h2>
          <p className="section-subtitle">
            Core technologies and frameworks across Generative AI, NLP, data
            analytics, computer science fundamentals, and full-stack software
            development.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              className="skill-card"
              style={{ "--card-accent": category.accent }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
            >
              <div className="skill-card-head">
                <span className="skill-accent-dot" aria-hidden="true" />
                <h3>{category.title}</h3>
              </div>

              <div className="skill-tags">
                {category.items.map((item) => (
                  <span key={item} className="skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
