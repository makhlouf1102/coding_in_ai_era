import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Presentation } from "./Presentation";

import "./styles.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("The presentation root element was not found.");
}

createRoot(root).render(
  <StrictMode>
    <Presentation />
  </StrictMode>,
);
