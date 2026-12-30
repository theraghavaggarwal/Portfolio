import "./portfolio.css";
import { motion } from "motion/react";
import { PROJECTS } from "../../data/portfolioData";
import { ExternalLinkIcon, GitHubIcon, GlobeIcon, LockIcon } from "../Icons";

const SdnGraphic = () => (
  <div className="project-graphic graphic-sdn" aria-hidden="true">
    <svg viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sdnLine" x1="0" y1="0" x2="480" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fcd34d" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <circle cx="90" cy="145" r="7" fill="#fcd34d" />
      <circle cx="190" cy="70" r="6" fill="#fb923c" />
      <circle cx="215" cy="195" r="6" fill="#38bdf8" />
      <circle cx="310" cy="115" r="7" fill="#f59e0b" />
      <circle cx="395" cy="165" r="8" fill="#fcd34d" />
      <circle cx="305" cy="220" r="5" fill="#949088" />
      <path d="M90 145 L190 70 L310 115 L395 165" stroke="url(#sdnLine)" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M90 145 L215 195 L310 115" stroke="rgba(252,211,77,0.28)" strokeWidth="1.5" strokeDasharray="5 5" />
      <path d="M215 195 L305 220 L395 165" stroke="rgba(56,189,248,0.32)" strokeWidth="1.5" strokeDasharray="5 5" />
      <path d="M190 70 L215 195" stroke="rgba(251,146,60,0.25)" strokeWidth="1.5" />
      <rect x="24" y="24" width="154" height="30" rx="15" fill="rgba(14,14,17,0.78)" stroke="rgba(252,211,77,0.35)" />
      <text x="40" y="43" fill="#fcd34d" fontSize="11" fontWeight="600" fontFamily="ui-monospace, monospace">
        GA + OpenFlow + SDN
      </text>
      <rect x="292" y="216" width="164" height="30" rx="10" fill="rgba(245,158,11,0.2)" stroke="rgba(245,158,11,0.55)" />
      <text x="309" y="235" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily="system-ui, sans-serif">
        +12.1% Throughput
      </text>
    </svg>
  </div>
);

const RagGraphic = () => (
  <div className="project-graphic graphic-rag" aria-hidden="true">
    <svg viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="68" width="102" height="44" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(252,211,77,0.34)" />
      <text x="46" y="95" fill="#fafaf9" fontSize="12" fontWeight="600" fontFamily="ui-monospace, monospace">
        TF-IDF
      </text>
      <rect x="26" y="126" width="102" height="44" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(251,146,60,0.42)" />
      <text x="56" y="153" fill="#fafaf9" fontSize="12" fontWeight="600" fontFamily="ui-monospace, monospace">
        BM25
      </text>
      <rect x="26" y="184" width="102" height="44" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(56,189,248,0.4)" />
      <text x="42" y="211" fill="#fafaf9" fontSize="11.5" fontWeight="600" fontFamily="ui-monospace, monospace">
        Embeddings
      </text>

      <path d="M128 90 L190 148 M128 148 L190 148 M128 206 L190 148" stroke="rgba(252,211,77,0.48)" strokeWidth="2" />

      <rect x="190" y="108" width="108" height="80" rx="14" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="218" y="143" fill="#fcd34d" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
        RRF +
      </text>
      <text x="205" y="163" fill="#fafaf9" fontSize="11.5" fontWeight="600" fontFamily="system-ui, sans-serif">
        Cross-Encoder
      </text>

      <path d="M298 148 L350 148" stroke="#fcd34d" strokeWidth="2.5" strokeLinecap="round" />

      <rect x="350" y="108" width="104" height="80" rx="14" fill="rgba(251,146,60,0.16)" stroke="#fb923c" strokeWidth="1.5" />
      <text x="374" y="143" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
        Ollama
      </text>
      <text x="369" y="163" fill="#c9c6bf" fontSize="11" fontWeight="500" fontFamily="system-ui, sans-serif">
        CRAG Eval
      </text>

      <rect x="26" y="22" width="194" height="28" rx="14" fill="rgba(14,14,17,0.78)" stroke="rgba(252,211,77,0.3)" />
      <text x="41" y="40" fill="#fcd34d" fontSize="10.5" fontWeight="600" fontFamily="ui-monospace, monospace">
        11 Retrievers · 20 Domains
      </text>
    </svg>
  </div>
);

const SynconGraphic = () => (
  <div className="project-graphic graphic-syncon" aria-hidden="true">
    <svg viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="22" width="176" height="28" rx="14" fill="rgba(14,14,17,0.8)" stroke="rgba(252,211,77,0.32)" />
      <text x="38" y="40" fill="#fcd34d" fontSize="10.5" fontWeight="600" fontFamily="ui-monospace, monospace">
        OAuth PKCE · AES-256
      </text>

      <rect x="40" y="92" width="150" height="106" rx="16" fill="rgba(255,255,255,0.05)" stroke="rgba(252,211,77,0.34)" strokeWidth="1.5" />
      <circle cx="80" cy="136" r="20" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeWidth="1.5" />
      <path d="M74 128 L90 136 L74 144 Z" fill="#fcd34d" />
      <rect x="112" y="124" width="60" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
      <rect x="112" y="140" width="42" height="6" rx="3" fill="rgba(201,198,191,0.3)" />
      <rect x="58" y="172" width="114" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
      <rect x="58" y="172" width="68" height="6" rx="3" fill="#f59e0b" />

      <rect x="290" y="92" width="150" height="106" rx="16" fill="rgba(255,255,255,0.05)" stroke="rgba(52,211,153,0.34)" strokeWidth="1.5" />
      <circle cx="330" cy="136" r="20" fill="rgba(52,211,153,0.18)" stroke="#34d399" strokeWidth="1.5" />
      <path d="M324 128 L340 136 L324 144 Z" fill="#6ee7b7" />
      <rect x="362" y="124" width="60" height="8" rx="4" fill="rgba(255,255,255,0.25)" />
      <rect x="362" y="140" width="42" height="6" rx="3" fill="rgba(201,198,191,0.3)" />
      <rect x="308" y="172" width="114" height="6" rx="3" fill="rgba(255,255,255,0.1)" />
      <rect x="308" y="172" width="68" height="6" rx="3" fill="#34d399" />

      <path d="M196 145 C220 120, 260 170, 284 145" stroke="#fcd34d" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
      <circle cx="240" cy="145" r="14" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" strokeWidth="1.5" />
      <text x="226" y="149" fill="#fde68a" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace">
        SYNC
      </text>

      <rect x="150" y="220" width="180" height="28" rx="10" fill="rgba(20,20,24,0.82)" stroke="rgba(52,211,153,0.4)" />
      <text x="167" y="238" fill="#a7f3d0" fontSize="10.5" fontWeight="600" fontFamily="ui-monospace, monospace">
        Supabase Realtime · 1:1
      </text>
    </svg>
  </div>
);

const AgentGraphic = () => (
  <div className="project-graphic graphic-agent" aria-hidden="true">
    <svg viewBox="0 0 480 270" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="22" width="170" height="28" rx="14" fill="rgba(14,14,17,0.8)" stroke="rgba(252,211,77,0.3)" />
      <text x="38" y="40" fill="#fcd34d" fontSize="10.5" fontWeight="600" fontFamily="ui-monospace, monospace">
        Multi-Agent · 4 Agents
      </text>

      <rect x="24" y="106" width="94" height="72" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(252,211,77,0.34)" />
      <text x="41" y="138" fill="#fcd34d" fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">
        Monitor
      </text>
      <text x="47" y="156" fill="#c9c6bf" fontSize="10" fontFamily="system-ui, sans-serif">
        IMAP Mail
      </text>

      <path d="M118 142 L138 142" stroke="#fcd34d" strokeWidth="2" />

      <rect x="138" y="106" width="94" height="72" rx="12" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" />
      <text x="155" y="138" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">
        Extract
      </text>
      <text x="151" y="156" fill="#fafaf9" fontSize="10" fontFamily="system-ui, sans-serif">
        Sentiment/SLA
      </text>

      <path d="M232 142 L252 142" stroke="#fcd34d" strokeWidth="2" />

      <rect x="252" y="106" width="94" height="72" rx="12" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" />
      <text x="268" y="138" fill="#bae6fd" fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">
        BigQuery
      </text>
      <text x="272" y="156" fill="#c9c6bf" fontSize="10" fontFamily="system-ui, sans-serif">
        Ticket ID
      </text>

      <path d="M346 142 L366 142" stroke="#fcd34d" strokeWidth="2" />

      <rect x="366" y="106" width="90" height="72" rx="12" fill="rgba(251,146,60,0.16)" stroke="#fb923c" />
      <text x="383" y="138" fill="#fed7aa" fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">
        Respond
      </text>
      <text x="385" y="156" fill="#fafaf9" fontSize="10" fontFamily="system-ui, sans-serif">
        Auto-Reply
      </text>

      <rect x="280" y="216" width="176" height="28" rx="10" fill="rgba(245,158,11,0.18)" stroke="rgba(245,158,11,0.45)" />
      <text x="298" y="234" fill="#fde68a" fontSize="10.5" fontWeight="600" fontFamily="ui-monospace, monospace">
        IIIEOM Published Paper
      </text>
    </svg>
  </div>
);

const ProjectVisual = ({ project }) => {
  if (project.visual === "sdn") return <SdnGraphic />;
  if (project.visual === "rag") return <RagGraphic />;
  if (project.visual === "syncon") return <SynconGraphic />;
  if (project.visual === "agent") return <AgentGraphic />;
  return (
    <div className="project-image-wrap">
      <img src={project.img} alt={project.title} loading="lazy" />
    </div>
  );
};

const VisibilityBadge = ({ visibility }) => {
  const isPrivate = visibility === "private";
  return (
    <span className={`project-visibility ${isPrivate ? "is-private" : "is-public"}`}>
      {isPrivate ? <LockIcon size={11} /> : <GlobeIcon size={11} />}
      <span>{isPrivate ? "Private" : "Public"}</span>
    </span>
  );
};

const Portfolio = () => {
  return (
    <section id="projects" className="section-block projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
          <p className="section-subtitle">
            Curated public and private projects across Generative AI,
            multi-agent systems, networking, data analytics, and full-stack
            software engineering.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              className={`project-card ${idx < 3 ? "project-featured" : ""}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: (idx % 2) * 0.06 }}
            >
              <ProjectVisual project={project} />

              <div className="project-body">
                <div className="project-meta-row">
                  <div className="project-badges">
                    <span className="project-category">{project.category}</span>
                    <VisibilityBadge visibility={project.visibility} />
                  </div>
                  <span className="project-metric">
                    {project.date ? `${project.date} · ${project.metric}` : project.metric}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <ul className="project-bullets">
                  {project.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn"
                    >
                      <GitHubIcon size={15} />
                      <span>{project.linkLabel}</span>
                      <ExternalLinkIcon size={13} />
                    </a>
                  )}
                  {project.secondaryLink && (
                    <a
                      href={project.secondaryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn secondary"
                    >
                      <GitHubIcon size={15} />
                      <span>{project.secondaryLinkLabel}</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link-btn secondary"
                    >
                      <ExternalLinkIcon size={14} />
                      <span>{project.demoLabel}</span>
                    </a>
                  )}
                  {project.visibility === "private" && !project.link && (
                    <span className="private-note">
                      <LockIcon size={12} />
                      <span>Source code private</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
