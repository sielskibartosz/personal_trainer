import { Link, useParams } from "react-router-dom";
import { useTranslation } from "../i18n/LanguageContext";
import { CATEGORIES, PHONE, img, srcSet, trackContact } from "../data/site";
import { ExerciseCard } from "./Exercises";
import NotFound from "./NotFound";
import "./ExerciseCategory.css";

export default function ExerciseCategory() {
  const { category } = useParams();
  const { t } = useTranslation();

  if (!CATEGORIES.includes(category)) return <NotFound />;

  const title = t(`exercises.${category}`);
  const paragraphs = t(`categoryDescriptions.${category}`).split("\n");

  return (
    <article className="category-page">
      <header className="category-hero">
        <img
          src={img(category, 1200)}
          srcSet={srcSet(category, [640, 1200])}
          sizes="100vw"
          alt=""
          fetchPriority="high"
        />
        <div className="category-hero-content">
          <nav aria-label="breadcrumb" className="breadcrumb">
            <Link to="/">{t("navbar.title")}</Link> / <Link to="/#exercises">{t("navbar.exercises")}</Link>
          </nav>
          <h1>{title}</h1>
          <p className="category-lead">{t(`exercises.short.${category}`)}</p>
        </div>
      </header>

      <div className="section-inner category-body">
        <div className="category-text">
          {paragraphs.map((p, i) => (
            <p key={i}>{p.trim()}</p>
          ))}

          <div className="category-actions">
            <a className="btn btn-primary" href={`tel:${PHONE}`} onClick={() => trackContact("phone")}>
              {t("hero.ctaPrimary")} →
            </a>
            <Link className="btn btn-ghost" to="/#pricing">
              {t("hero.ctaSecondary")}
            </Link>
          </div>
        </div>

        <h2 className="section-title category-other-title">{t("exercises.other")}</h2>
        <div className="exercise-grid">
          {CATEGORIES.filter((c) => c !== category).map((c) => (
            <ExerciseCard key={c} category={c} />
          ))}
        </div>

        <Link to="/" className="back-link">
          ← {t("back")}
        </Link>
      </div>
    </article>
  );
}
