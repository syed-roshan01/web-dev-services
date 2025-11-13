import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WebDevelopment } from "./screens/WebDevelopment";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <WebDevelopment />
  </StrictMode>,
);
