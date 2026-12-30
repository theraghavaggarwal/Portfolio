import { Canvas } from "@react-three/fiber";
import "./hero.css";
import Speech from "./Speech";
import { motion } from "motion/react";
import Shape from "./Shape";
import { Suspense } from "react";
import { PROFILE, SOCIAL_LINKS } from "../../data/portfolioData";
import { ExternalLinkIcon, SocialIcon } from "../Icons";

const heroVariants = {
  initial: { y: 24, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, staggerChildren: 0.1 },
  },
};

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg" aria-hidden="true">
        <Canvas>
          <Suspense fallback={null}>
            <Shape />
          </Suspense>
        </Canvas>
        <div className="hero-img">
          <img src="/hero.png" alt="Raghav Aggarwal portrait" />
        </div>
        <div className="hero-vignette" />
      </div>

      <div className="container hero-inner">
        <motion.div
          className="hero-left"
          variants={heroVariants}
          initial="initial"
          animate="animate"
        >
          <motion.span variants={heroVariants} className="hero-badge">
            <span className="status-dot" aria-hidden="true" />
            Ex-AI Practice Intern @ Minfy Technologies
          </motion.span>

          <motion.h1 variants={heroVariants} className="hero-title">
            Hey,
            <br />
            <span>I&apos;m Raghav!</span>
          </motion.h1>

          <motion.div variants={heroVariants} className="hero-meta">
            <h2>{PROFILE.role}</h2>
            <p>
              Building Generative AI, RAG pipelines, data analytics tools, and
              full-stack software — IEEE Author, 2&times; Patent Inventor, and
              700+ LeetCode solver.
            </p>
          </motion.div>

          <motion.div variants={heroVariants} className="hero-cta-row">
            <a href="#projects" className="btn-primary">
              <span>Explore Projects</span>
              <ExternalLinkIcon size={15} />
            </a>
          </motion.div>

          <motion.div variants={heroVariants} className="hero-mobile-socials">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} (${item.handle})`}
                title={`${item.label}: ${item.handle}`}
                className="mobile-social-pill"
              >
                <SocialIcon id={item.id} size={17} />
              </a>
            ))}
          </motion.div>

          <motion.a
            animate={{ y: [0, 6, 0], opacity: [0.55, 1, 0.55] }}
            transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
            href="#about"
            className="hero-scroll"
            aria-label="Scroll to About section"
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 9C5 5.13401 8.13401 2 12 2C15.866 2 19 5.13401 19 9V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V9Z"
                stroke="white"
                strokeWidth="1.4"
              />
              <motion.path
                animate={{ y: [0, 4, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.8,
                  ease: "easeInOut",
                }}
                d="M12 6V10"
                stroke="#fcd34d"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <span>Scroll down</span>
          </motion.a>
        </motion.div>

        <div className="hero-right">
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="follow-rail"
          >
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} (${item.handle})`}
                className="follow-icon-link"
              >
                <SocialIcon id={item.id} size={18} />
                <span className="follow-tooltip">
                  <strong>{item.label}</strong>
                  <span>{item.handle}</span>
                </span>
              </a>
            ))}
            <div className="follow-tag">FOLLOW</div>
          </motion.div>

          <Speech />
        </div>
      </div>
    </section>
  );
};

export default Hero;
