import { Link } from "react-router-dom";
import { useTranslation } from "../i18n/LanguageContext";
import { EMAIL, PHONE, PHONE_DISPLAY } from "../data/site";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <p className="footer-name">Bartosz Sielski</p>
          <p className="footer-tagline">{t("footer.tagline")}</p>
        </div>
        <nav aria-label="Stopka" className="footer-links">
          {["about", "exercises", "pricing", "faq", "contact"].map((id) => (
            <Link key={id} to={`/#${id}`}>
              {t(`navbar.${id}`)}
            </Link>
          ))}
        </nav>
        <div className="footer-contact">
          <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
      <p className="footer-copy">
        © Bartosz Sielski. {t("footer.rights")}
      </p>
    </footer>
  );
}
