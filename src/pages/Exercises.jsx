import { Link } from "react-router-dom";
import Section from "../components/Section";
import { useTranslation } from "../i18n/LanguageContext";
import { CATEGORIES, img, srcSet } from "../data/site";
import "./Exercises.css";

export function ExerciseCard({ category }) {
  const { t } = useTranslation();
  return (
    <Link to={`/exercises/${category}/`} className="exercise-card reveal">
      <img
        src={img(category, 640)}
        srcSet={srcSet(category, [640, 1200])}
        sizes="(max-width: 600px) 100vw, 300px"
        alt={t(`exercises.${category}`)}
        loading="lazy"
        decoding="async"
        width="640"
        height="427"
      />
      <div className="exercise-body">
        <h3>{t(`exercises.${category}`)}</h3>
        <p>{t(`exercises.short.${category}`)}</p>
        <span className="exercise-more">{t("exercises.more")} →</span>
      </div>
    </Link>
  );
}

export default function Exercises() {
  const { t } = useTranslation();

  return (
    <Section id="exercises" title={t("exercises.title")} intro={t("exercises.text")} className="exercises-section">
      <div className="exercise-grid">
        {CATEGORIES.map((c) => (
          <ExerciseCard key={c} category={c} />
        ))}
      </div>
    </Section>
  );
}
