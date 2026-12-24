import React from "react";
import { createRoot } from "react-dom/client";
import "../base.css";
import { GlobalContextProviders } from "../components/_globalContextProviders";
import IndexPage from "../pages/_index";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <GlobalContextProviders>
      <IndexPage />
    </GlobalContextProviders>
  </React.StrictMode>,
);
