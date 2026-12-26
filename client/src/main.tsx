import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { MoeLifeProvider } from "./context/MoeLifeContext";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <MoeLifeProvider>
        <App />
      </MoeLifeProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
