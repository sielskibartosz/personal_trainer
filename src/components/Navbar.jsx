import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "../i18n/LanguageContext";
import "./Navbar.css";

const SECTIONS = ["about", "exercises", "pricing", "faq", "contact"];

export default function Navbar() {
  const { t, lang, setLang } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <div className="navbar-inner">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)} aria-label={`${t("navbar.title")} – ${t("navbar.subtitle")}`}>
          <span className="logo-mark" aria-hidden="true">BS</span>
          <span className="logo-text">
            <strong>{t("navbar.title")}</strong>
            <small>{t("navbar.subtitle")}</small>
          </span>
        </Link>

        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          aria-label={t("navbar.menu")}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Kliknięcie w link lub język zamyka menu mobilne */}
        <nav
          id="nav-links"
          className={`nav-links ${menuOpen ? "open" : ""}`}
          aria-label="Menu"
          onClick={(e) => e.target.closest("a, button") && setMenuOpen(false)}
        >
          <ul>
            {SECTIONS.map((id) => (
              <li key={id}>
                <Link to={`/#${id}`}>{t(`navbar.${id}`)}</Link>
              </li>
            ))}
          </ul>

          <div className="lang-switch" role="group" aria-label={t("navbar.language")}>
            {["pl", "en"].map((l) => (
              <button
                key={l}
                className={lang === l ? "active" : ""}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <Link to="/#contact" className="btn btn-primary btn-sm nav-cta">
            {t("navbar.cta")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
