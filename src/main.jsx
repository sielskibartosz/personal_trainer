import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

// Przekierowanie starych adresów z # (np. /#/exercises/core) na nowe, czyste adresy
if (window.location.hash.startsWith("#/")) {
  const path = window.location.hash.slice(1).replace(/\/?$/, "/");
  window.history.replaceState(null, "", path);
}

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const root = document.getElementById("root");
// Na produkcji HTML jest wygenerowany przy buildzie – React tylko go "ożywia" (hydracja)
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
