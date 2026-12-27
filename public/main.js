import { jsx as _jsx } from "react/jsx-runtime";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import App from "./App.js";
createRoot(document.getElementById("root")).render(_jsx(HashRouter, { children: _jsx(App, {}) }));
