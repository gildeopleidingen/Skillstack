
import { Link, Route, Routes } from "react-router";

import Home from "./pages/Home.js";

function About() {
  return <h1 className="text-2xl font-bold">About Skillstack</h1>;
}

function NotFound() {
  return <h1>Page not found</h1>;
}

export default function App() {
  return (
    <div className="p-6">
      <nav className="mb-6 flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}


