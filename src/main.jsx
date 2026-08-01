import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import App from "./App";

/**
 * ==========================================================
 * Root Application Entry
 * ----------------------------------------------------------
 * Future Ready:
 * • Theme Provider
 * • Router Provider
 * • Context Providers
 * • Analytics
 * • Error Boundary
 * • Performance Monitoring
 * • Authentication
 * • Toast Provider
 * ==========================================================
 */

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error(
    "Root element (#root) was not found. Check index.html."
  );
}

const root = ReactDOM.createRoot(rootElement);

function RootApp() {
  return (
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

root.render(<RootApp />);