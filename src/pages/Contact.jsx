import Section from "../components/Section";
import { useTranslation } from "../i18n/LanguageContext";
import { EMAIL, PHONE, PHONE_DISPLAY, trackContact } from "../data/site";
import "./Contact.css";

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function Contact() {
  const { t } = useTranslation();

  const items = [
    { key: "phone", icon: <PhoneIcon />, href: `tel:${PHONE}`, value: PHONE_DISPLAY, action: t("contact.call") },
    { key: "email", icon: <MailIcon />, href: `mailto:${EMAIL}`, value: EMAIL, action: t("contact.write") },
  ];

  return (
    <Section id="contact" title={t("contact.title")} intro={t("contact.lead")} className="contact-section">
      <address className="contact-content">
        {items.map(({ key, icon, href, value, action }) => (
          <a key={key} className="contact-card reveal" href={href} onClick={() => trackContact(key)}>
            <span className="contact-icon">{icon}</span>
            <span className="contact-label">{t(`contact.${key}`)}</span>
            <span className="contact-value">{value}</span>
            <span className="btn btn-primary btn-sm">{action}</span>
          </a>
        ))}
      </address>
      <p className="contact-area reveal">
        <PinIcon />
        <span>
          <strong>{t("contact.areaLabel")}:</strong> {t("contact.area")}
        </span>
      </p>
    </Section>
  );
}
