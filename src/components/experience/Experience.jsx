import "./experience.css";
import { motion } from "motion/react";
import { EXPERIENCE } from "../../data/portfolioData";
import { BriefcaseIcon } from "../Icons";

const Experience = () => {
  return (
    <section id="experience" className="section-block experience-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Career Timeline</span>
          <h2 className="section-title">
            Work <span>Experience</span>
          </h2>
          <p className="section-subtitle">
            Hands-on AI/RAG engineering R&amp;D and technical mentoring in
            programming and core computer science.
          </p>
        </div>

        <div className="timeline">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="timeline-marker" aria-hidden="true">
                <BriefcaseIcon size={16} />
              </div>

              <div className="timeline-card">
                <div className="timeline-top">
                  <div>
                    <span className="timeline-badge">{item.badge}</span>
                    <h3>{item.role}</h3>
                    <p className="timeline-company">
                      {item.company}
                      {item.location && (
                        <span className="timeline-location"> · {item.location}</span>
                      )}
                    </p>
                  </div>
                  <span className="timeline-period">{item.period}</span>
                </div>

                {item.bullets.length > 0 && (
                  <ul className="timeline-bullets">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
