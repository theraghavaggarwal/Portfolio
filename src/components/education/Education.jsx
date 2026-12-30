import "./education.css";
import { motion } from "motion/react";
import { EDUCATION } from "../../data/portfolioData";
import { GraduationCapIcon } from "../Icons";

const Education = () => {
  return (
    <section id="education" className="section-block education-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Academic Background</span>
          <h2 className="section-title">
            <span>Education</span>
          </h2>
        </div>

        <div className="education-grid">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              className="education-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <div className="edu-top">
                <span className="edu-icon" aria-hidden="true">
                  <GraduationCapIcon size={19} />
                </span>
                <span className="edu-score">{edu.score}</span>
              </div>
              <h3>{edu.degree}</h3>
              <p className="edu-institution">{edu.institution}</p>
              <span className="edu-period">{edu.period}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
