import { Link } from "react-router-dom";
import { useTranslation } from "../i18n/LanguageContext";
import { PHONE, img, srcSet, trackContact } from "../data/site";
import "./Hero.css";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero-bg"
        src={img("hero", 1920)}
        srcSet={srcSet("hero", [960, 1920])}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-content">
        <p className="eyebrow">{t("hero.eyebrow")}</p>
        <h1 id="hero-title">{t("hero.title")}</h1>
        <p className="hero-lead">{t("hero.lead")}</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href={`tel:${PHONE}`} onClick={() => trackContact("phone")}>
            {t("hero.ctaPrimary")} →
          </a>
          <Link className="btn btn-ghost" to="/#pricing">
            {t("hero.ctaSecondary")}
          </Link>
        </div>

        <ul className="hero-badges">
          <li>{t("hero.badge_1")}</li>
          <li>{t("hero.badge_2")}</li>
          <li>{t("hero.badge_3")}</li>
          <li>{t("hero.badge_4")}</li>
        </ul>
      </div>
    </section>
  );
}
