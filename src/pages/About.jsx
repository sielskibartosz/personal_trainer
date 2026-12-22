import Section from "../components/Section";
import { useTranslation } from "../i18n/LanguageContext";
import { img, srcSet } from "../data/site";
import "./About.css";

export default function About() {
  const { t } = useTranslation();

  return (
    <Section id="about" title={t("about.title")} className="about-section">
      <div className="about-container">
        <div className="about-left reveal">
          <p className="about-hook">{t("about.hook")}</p>

          <div className="about-text">
            {t("about.text")
              .split("\n\n")
              .map((p, i) => (
                <p key={i}>{p}</p>
              ))}
          </div>

          <ul className="about-list">
            {[1, 2, 3, 4].map((n) => (
              <li key={n}>{t(`about.highlight_${n}`)}</li>
            ))}
          </ul>
        </div>

        <div className="about-right reveal">
          <img
            src={img("trainer", 900)}
            srcSet={srcSet("trainer", [480, 900])}
            sizes="(max-width: 900px) 90vw, 450px"
            width="1179"
            height="2090"
            alt={t("about.photoAlt")}
            className="about-photo"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </Section>
  );
}
