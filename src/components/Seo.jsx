import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "../i18n/LanguageContext";
import { getSeo } from "../seo";

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
}

// Aktualizuje <title>, opis i canonical przy zmianie podstrony lub języka (po stronie przeglądarki)
export default function Seo() {
  const { pathname } = useLocation();
  const { lang } = useTranslation();

  useEffect(() => {
    const seo = getSeo(pathname, lang);
    document.title = seo.title;
    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('link[rel="canonical"]', "href", seo.canonical);
    setMeta('meta[property="og:url"]', "content", seo.canonical);
  }, [pathname, lang]);

  return null;
}
