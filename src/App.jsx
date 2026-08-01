/**
 * ============================================================================
 * File: App.jsx
 * Version: 1.0.0
 * Status: Stable
 *
 * Root Application Component
 *
 * Responsibilities:
 * - Global Layout
 * - Section Composition
 * - Future Provider Integration
 * - Scroll Flow
 * ============================================================================
 */

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import Contact from "@/sections/Contact";

function App() {
  return (
    <>
      {/* ===========================================================
          Global Navigation
      ============================================================ */}

      <Navbar />

      {/* ===========================================================
          Main Content
      ============================================================ */}

      <main
        id="main-content"
        className="
          relative
          overflow-x-hidden
        "
      >
        <Hero />

        <About />

        <Skills />

        <Projects />

        <Experience />

        <Contact />
      </main>

      {/* ===========================================================
          Global Footer
      ============================================================ */}

      <Footer />
    </>
  );
}

export default App;