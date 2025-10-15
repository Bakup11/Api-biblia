import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { RecursoProvider } from "./context/RecursoContext";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <RecursoProvider>
        <App />
      </RecursoProvider>
    </BrowserRouter>
  </React.StrictMode>
);
