import { useTranslation } from "../i18n/LanguageContext";
import { PHONE, trackContact } from "../data/site";

// Przycisk "Zadzwoń" przyklejony do dołu ekranu na telefonach
export default function MobileCta() {
  const { t } = useTranslation();
  return (
    <a className="mobile-cta btn btn-primary" href={`tel:${PHONE}`} onClick={() => trackContact("phone")}>
      {t("contact.call")} · {t("hero.ctaPrimary")}
    </a>
  );
}
