import { Link } from "react-router-dom";
import Section from "../components/Section";
import { useTranslation } from "../i18n/LanguageContext";
import { PRICES } from "../data/site";
import "./Pricing.css";

export default function Pricing() {
  const { t, lang } = useTranslation();
  const currency = lang === "pl" ? "zł" : "PLN";

  const pricingOptions = [
    { key: "first", price: PRICES.first, badge: t("pricing.free") },
    { key: "one", price: PRICES.one },
    { key: "pair", price: PRICES.pair },
    { key: "pack", price: PRICES.pack, badge: t("pricing.popular"), featured: true },
  ];

  return (
    <Section id="pricing" title={t("pricing.title")} intro={t("pricing.intro")} className="pricing-section">
      <div className="pricing-grid">
        {pricingOptions.map((o) => (
          <article className={`pricing-card reveal ${o.featured ? "featured" : ""}`} key={o.key}>
            {o.badge && <span className="pricing-badge">{o.badge}</span>}
            <h3>{t(`pricing.${o.key}`)}</h3>
            <p className="price">
              {o.price} <span>{currency}</span>
            </p>
            <p className="pricing-note">{t(`pricing.${o.key}Note`)}</p>
            <Link to="/#contact" className={`btn ${o.featured ? "btn-primary" : "btn-ghost"} btn-block`}>
              {t("pricing.cta")}
            </Link>
          </article>
        ))}
      </div>
    </Section>
  );
}
