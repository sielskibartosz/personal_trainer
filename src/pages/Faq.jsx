import Section from "../components/Section";
import { useTranslation } from "../i18n/LanguageContext";
import "./Faq.css";

export default function Faq() {
  const { t } = useTranslation();
  const count = t("faq.items").length;

  return (
    <Section id="faq" title={t("faq.title")} className="faq-section">
      <div className="faq-list">
        {Array.from({ length: count }, (_, i) => (
          <details className="faq-item reveal" key={i} open={i === 0}>
            <summary>
              <h3>{t(`faq.items.${i}.q`)}</h3>
            </summary>
            <p>{t(`faq.items.${i}.a`)}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
