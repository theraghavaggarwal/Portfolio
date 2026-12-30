import "./footer.css";
import { NAV_ITEMS, PROFILE } from "../../data/portfolioData";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand-col">
          <a href="#home" className="footer-brand">
            Raghav <span>Aggarwal</span>
          </a>
          <p>{PROFILE.role}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
