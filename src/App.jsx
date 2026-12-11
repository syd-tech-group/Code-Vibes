import React, { useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import GetQuote from "./pages/GetQuote";
import Contact from "./pages/Contact";

export default function App() {
  useEffect(() => {
    document.title = "Code Vibes | Build. Innovate. Grow.";
  }, []);

  return (
    <div className="public-site">
      <Header />
      <main>
        <Home />
        <About />
        <Services />
        <Projects />
        <GetQuote />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
