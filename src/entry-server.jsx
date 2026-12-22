/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

// Używane tylko przy buildzie (scripts/prerender.mjs) do wygenerowania statycznego HTML
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}

export { ROUTES, renderHeadTags } from "./seo.js";
