import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
// Schriften: selbst gehostet über npm-Pakete (kein Abruf bei Google)
import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "./styles/styles.scss";
import "./styles/responsive.css";
// Design-System zuletzt, damit es Vorrang hat
import "./styles/design.scss";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
