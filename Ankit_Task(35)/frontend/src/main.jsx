import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { WorkoutContextProvider } from "./context/WorkoutContext.jsx";
import "./style.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Root element "#root" was not found. Check frontend/index.html.');
}

createRoot(rootElement).render(
  <React.StrictMode>
    <WorkoutContextProvider>
      <App />
    </WorkoutContextProvider>
  </React.StrictMode>
);
