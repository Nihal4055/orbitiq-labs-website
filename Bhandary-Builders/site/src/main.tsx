import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./styles/chrome.css";
import "./styles/hero.css";
import "./styles/home.css";
import "./styles/arjun.css";
import "./styles/project.css";
import "./styles/pages.css";
import "./styles/v3.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
