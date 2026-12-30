import "./contact.css";
import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import ContactSvg from "./ContactSvg";
import { PROFILE } from "../../data/portfolioData";
import { MailIcon, MapPinIcon, PhoneIcon } from "../Icons";

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  ownerTemplateId: import.meta.env.VITE_EMAILJS_TEMPLATE_TO_OWNER_ID,
  autoReplyTemplateId: import.meta.env.VITE_EMAILJS_TEMPLATE_AUTO_REPLY_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  // "idle" | "sending" | "success" | "partial" | "error"
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const form = useRef(null);
  const lastSentAt = useRef(0);

  const sendEmail = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    const formEl = form.current;
    if (!formEl) return;

    // Silently ignore automated bot submissions caught by the honeypot field.
    if (formEl.website_url.value.trim() !== "") {
      setStatus("success");
      formEl.reset();
      return;
    }

    const now = Date.now();
    if (now - lastSentAt.current < 30000) {
      setStatus("error");
      setErrorMessage("Please wait a few seconds before sending another message.");
      return;
    }

    const name = formEl.user_username.value.trim();
    const email = formEl.user_email.value.trim();
    const message = formEl.user_message.value.trim();

    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (
      !EMAILJS_CONFIG.serviceId ||
      !EMAILJS_CONFIG.ownerTemplateId ||
      !EMAILJS_CONFIG.publicKey
    ) {
      console.error(
        "EmailJS env vars missing. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_TO_OWNER_ID, VITE_EMAILJS_TEMPLATE_AUTO_REPLY_ID, and VITE_EMAILJS_PUBLIC_KEY."
      );
      setStatus("error");
      setErrorMessage("Contact form is temporarily unavailable.");
      return;
    }

    setStatus("sending");

    const templateParams = {
      user_username: name,
      user_email: email,
      user_message: message,
      to_name: PROFILE.name,
      to_email: PROFILE.email,
      reply_to: email,
      submitted_at: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.ownerTemplateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey }
      );
    } catch (err) {
      console.error("Owner notification email failed:", err);
      setStatus("error");
      setErrorMessage("Could not send your message right now.");
      return;
    }

    lastSentAt.current = Date.now();
    formEl.reset();

    if (!EMAILJS_CONFIG.autoReplyTemplateId) {
      setStatus("partial");
      return;
    }

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.autoReplyTemplateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey }
      );
      setStatus("success");
    } catch (err) {
      console.error("Visitor auto-reply email failed:", err);
      setStatus("partial");
    }
  };

  return (
    <section id="contact" className="section-block contact-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">
            Let&apos;s keep in <span>touch</span>
          </h2>
          <p className="section-subtitle">
            Reach out for AI/ML, Generative AI, software engineering roles,
            research collaborations, or dev conversations.
          </p>
        </div>

        <div className="contact-grid">
          <motion.div
            className="contact-info-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact-direct-list">
              <a href={`mailto:${PROFILE.email}`} className="contact-direct-item">
                <span className="contact-direct-icon">
                  <MailIcon size={18} />
                </span>
                <div>
                  <small>Email</small>
                  <strong>{PROFILE.email}</strong>
                </div>
              </a>

              <a href={PROFILE.phoneHref} className="contact-direct-item">
                <span className="contact-direct-icon">
                  <PhoneIcon size={18} />
                </span>
                <div>
                  <small>Phone</small>
                  <strong>{PROFILE.phone}</strong>
                </div>
              </a>

              <div className="contact-direct-item">
                <span className="contact-direct-icon">
                  <MapPinIcon size={18} />
                </span>
                <div>
                  <small>Location</small>
                  <strong>{PROFILE.location}</strong>
                </div>
              </div>
            </div>

            <div className="contact-svg-box" aria-hidden="true">
              <ContactSvg />
            </div>
          </motion.div>

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            className="contact-form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                name="website_url"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="form-item">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="user_username"
                placeholder="Your name"
                maxLength={100}
                required
              />
            </div>

            <div className="form-item">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                name="user_email"
                placeholder="Your email"
                maxLength={160}
                required
              />
            </div>

            <div className="form-item">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={6}
                name="user_message"
                placeholder="Write your message..."
                maxLength={2500}
                required
              />
            </div>

            <button
              className="btn-primary form-submit"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="form-feedback success" role="status">
                Thank you for your message! A confirmation email has been sent
                to your inbox, and I&apos;ll get back to you shortly.
              </p>
            )}
            {status === "partial" && (
              <p className="form-feedback partial" role="status">
                Thank you for your message! I&apos;ve received it and will get
                back to you shortly.
              </p>
            )}
            {status === "error" && (
              <p className="form-feedback error" role="alert">
                {errorMessage || "Could not send message right now."} Please
                email me directly at{" "}
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
