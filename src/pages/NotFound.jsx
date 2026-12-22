import { Link } from "react-router-dom";
import { useTranslation } from "../i18n/LanguageContext";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <section className="section not-found">
      <div className="section-inner">
        <h1 className="section-title">{t("notFound.title")}</h1>
        <p>{t("notFound.text")}</p>
        <Link to="/" className="btn btn-primary">
          {t("back")}
        </Link>
      </div>
    </section>
  );
}
