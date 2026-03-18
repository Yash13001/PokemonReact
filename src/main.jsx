import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { Pokemon } from "./Components/Pokemon.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Pokemon />
  </StrictMode>,
);
