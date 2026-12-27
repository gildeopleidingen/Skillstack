import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, Route, Routes } from "react-router";
import Home from "./pages/Home.js";
function About() {
    return _jsx("h1", { className: "text-2xl font-bold", children: "About Skillstack" });
}
function NotFound() {
    return _jsx("h1", { children: "Page not found" });
}
export default function App() {
    return (_jsxs("div", { className: "p-6", children: [_jsxs("nav", { className: "mb-6 flex gap-4", children: [_jsx(Link, { to: "/", children: "Home" }), _jsx(Link, { to: "/about", children: "About" })] }), _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(Home, {}) }), _jsx(Route, { path: "/about", element: _jsx(About, {}) }), _jsx(Route, { path: "*", element: _jsx(NotFound, {}) })] })] }));
}
