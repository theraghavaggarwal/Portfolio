import "./about.css";
import { motion } from "motion/react";
import { HIGHLIGHTS, PROFILE } from "../../data/portfolioData";

const About = () => {
  return (
    <section id="about" className="section-block about-section">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">About Me</span>
            <h2 className="section-title">
              Engineering practical <span>AI &amp; software</span> systems.
            </h2>
            <p className="about-summary">{PROFILE.summary}</p>

            <div className="about-stats">
              {HIGHLIGHTS.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-sub">{stat.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
