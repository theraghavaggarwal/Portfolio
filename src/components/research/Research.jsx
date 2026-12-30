import "./research.css";
import { motion } from "motion/react";
import { CERTIFICATIONS, PATENTS, PUBLICATIONS } from "../../data/portfolioData";
import { AwardIcon, BookOpenIcon, ExternalLinkIcon, ShieldIcon } from "../Icons";

const Research = () => {
  return (
    <section id="research" className="section-block research-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Publications &amp; Credentials</span>
          <h2 className="section-title">
            Research, <span>Patents</span> &amp; Certifications
          </h2>
          <p className="section-subtitle">
            Peer-reviewed publications, published patents in IoT and
            cybersecurity, and verified technical certifications.
          </p>
        </div>

        <div className="research-group">
          <h3 className="certs-heading">Publications</h3>
          <div className="research-grid">
            {PUBLICATIONS.map((pub, idx) => (
              <motion.article
                key={pub.id}
                className="research-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div className="research-card-top">
                  <span className="research-icon" aria-hidden="true">
                    <BookOpenIcon size={18} />
                  </span>
                  <span className="research-venue">{pub.venue}</span>
                </div>
                <span className="research-kind">{pub.kind}</span>
                <h3>{pub.title}</h3>
                <p>{pub.desc}</p>
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="research-link"
                >
                  <span>View Publication</span>
                  <ExternalLinkIcon size={14} />
                </a>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="certs-block">
          <h3 className="certs-heading">Published Patents</h3>
          <div className="research-grid">
            {PATENTS.map((patent, idx) => (
              <motion.article
                key={patent.id}
                className="research-card patent-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <div className="research-card-top">
                  <span className="research-icon" aria-hidden="true">
                    <ShieldIcon size={18} />
                  </span>
                  <span className="research-venue">Published</span>
                </div>
                <span className="research-kind">Intellectual Property</span>
                <h3>{patent.title}</h3>
                <p>{patent.desc}</p>
                <span className="patent-area">{patent.area}</span>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="certs-block">
          <h3 className="certs-heading">Certifications</h3>
          <div className="certs-grid">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.a
                key={cert.id}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <div className="cert-icon" aria-hidden="true">
                  <AwardIcon size={20} />
                </div>
                <div className="cert-info">
                  <strong>{cert.title}</strong>
                  <span>
                    {cert.issuer} · {cert.date}
                  </span>
                </div>
                <ExternalLinkIcon size={15} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;
