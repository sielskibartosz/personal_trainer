import translations from "./i18n/translations";
import { AREAS, CATEGORIES, CITY, EMAIL, PHONE, PRICES, SITE_URL } from "./data/site";

// Wszystkie adresy, które są pre-renderowane do statycznego HTML i trafiają do sitemap.xml
export const ROUTES = ["/", ...CATEGORIES.map((c) => `/exercises/${c}/`)];

export function getSeo(pathname, lang = "pl") {
  const tr = translations[lang] || translations.pl;
  const match = pathname.match(/^\/exercises\/([^/]+)\/?$/);

  if (pathname === "/" || pathname === "") {
    return {
      title: tr.seo.homeTitle,
      description: tr.seo.homeDescription,
      canonical: `${SITE_URL}/`,
    };
  }

  if (match && CATEGORIES.includes(match[1])) {
    const category = match[1];
    return {
      title: tr.seo.categoryTitle.replace("{category}", tr.exercises[category]),
      description: tr.seo[category],
      canonical: `${SITE_URL}/exercises/${category}/`,
      image: `${SITE_URL}/images/${category}-1200.webp`,
    };
  }

  return {
    title: `${tr.notFound.title} | Bartosz Sielski`,
    description: tr.notFound.text,
    noindex: true,
  };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Tagi <head> wstawiane do statycznego HTML przy buildzie (scripts/prerender.mjs)
export function renderHeadTags(pathname) {
  const seo = getSeo(pathname, "pl");
  const image = seo.image || `${SITE_URL}/images/og-image.jpg`;
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${seo.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pl_PL" />`,
    `<meta name="geo.region" content="PL-DS" />`,
    `<meta name="geo.placename" content="Wrocław" />`,
    `<meta property="og:site_name" content="Bartosz Sielski – trener personalny" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (seo.canonical) {
    tags.push(`<link rel="canonical" href="${seo.canonical}" />`);
    tags.push(`<meta property="og:url" content="${seo.canonical}" />`);
  }
  if (!seo.noindex) {
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData(pathname))}</script>`);
  }
  return tags.join("\n    ");
}

// Dane strukturalne (schema.org) – pomagają Google zrozumieć, kim jesteś i co oferujesz
function structuredData(pathname) {
  const pl = translations.pl;
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Bartosz Sielski",
    jobTitle: "Trener personalny",
    workLocation: { "@type": "City", name: CITY },
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/trainer-900.webp`,
    telephone: PHONE,
    email: EMAIL,
  };
  const business = {
    "@type": "HealthAndBeautyBusiness",
    "@id": `${SITE_URL}/#business`,
    name: "Bartosz Sielski – trener personalny",
    description: pl.seo.homeDescription,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/og-image.jpg`,
    telephone: PHONE,
    email: EMAIL,
    priceRange: `${PRICES.first}–${PRICES.pack} zł`,
    address: {
      "@type": "PostalAddress",
      addressLocality: CITY,
      addressRegion: "dolnośląskie",
      addressCountry: "PL",
    },
    areaServed: [
      { "@type": "City", name: CITY },
      ...AREAS.map((name) => ({ "@type": "Place", name: `${name}, ${CITY}` })),
    ],
    currenciesAccepted: "PLN",
    founder: { "@id": `${SITE_URL}/#person` },
    makesOffer: ["first", "one", "pair", "pack"].map((k) => ({
      "@type": "Offer",
      name: pl.pricing[k],
      price: String(PRICES[k]),
      priceCurrency: "PLN",
    })),
  };
  const graph = [person, business];

  if (pathname === "/") {
    const vars = {
      price_one: PRICES.one,
      price_pair: PRICES.pair,
      price_pack: PRICES.pack,
      pack_per_session: PRICES.pack / PRICES.packSessions,
      pack_savings: PRICES.one * PRICES.packSessions - PRICES.pack,
    };
    graph.push({
      "@type": "FAQPage",
      mainEntity: pl.faq.items.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m) },
      })),
    });
  } else {
    const category = pathname.split("/")[2];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Bartosz Sielski", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: pl.exercises[category], item: `${SITE_URL}/exercises/${category}/` },
      ],
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
