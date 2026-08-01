/**
 * ============================================================================
 * File: Navbar.jsx
 * Version: 2.0.0
 * Status: Production Ready
 * ============================================================================
 */

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const prefersReducedMotion = useReducedMotion();

  const navigation = useMemo(() => NAV_ITEMS, []);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* ==========================================================================
     Hide / Show Navbar
  ========================================================================== */

  useEffect(() => {
    let lastScroll = window.scrollY;

    const handleScroll = () => {
      const current = window.scrollY;

      setScrolled(current > 30);

      if (current > lastScroll && current > 120) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScroll = current;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  /* ==========================================================================
     Active Section
  ========================================================================== */

  useEffect(() => {
    const sections =
      document.querySelectorAll("section[id]");

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            setActiveSection(
              entry.target.id
            );
          });
        },
        {
          threshold: 0.45,
        }
      );

    sections.forEach((section) =>
      observer.observe(section)
    );

    return () => observer.disconnect();
  }, []);

  /* ==========================================================================
     ESC Close
  ========================================================================== */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, []);

  /* ==========================================================================
     Lock Body Scroll
  ========================================================================== */

  useEffect(() => {
    document.body.style.overflow = menuOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* ==========================================================================
     Resize Close
  ========================================================================== */

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  const handleNavigation = (id) => {
    setMenuOpen(false);

    const section =
      document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({
      behavior:
        prefersReducedMotion
          ? "auto"
          : "smooth",
      block: "start",
    });
  };

  const navbarVariants = {
    visible: {
      y: 0,
      opacity: 1,
    },

    hidden: {
      y: -120,
      opacity: 0,
    },
  };

  return (
        <motion.header
      initial={false}
      animate={hidden ? "hidden" : "visible"}
      variants={navbarVariants}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.35,
      }}
      className={`
        fixed
        inset-x-0
        top-0
        z-50
        transition-all
        duration-300
        ${
          scrolled
            ? "border-b border-[var(--color-border)] bg-[rgba(237,228,211,.88)] backdrop-blur-md"
            : "bg-transparent"
        }
      `}
    >
      <nav
        className="
          container
          mx-auto
          flex
          h-20
          items-center
          justify-between
        "
        aria-label="Primary Navigation"
      >
        {/* ================= Logo ================= */}

        <motion.button
          whileHover={
            prefersReducedMotion
              ? {}
              : { scale: 1.03 }
          }
          whileTap={
            prefersReducedMotion
              ? {}
              : { scale: 0.97 }
          }
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: prefersReducedMotion
                ? "auto"
                : "smooth",
            })
          }
          className="
            font-display
            text-xl
            tracking-wide
            text-[var(--color-text)]
            transition-colors
            hover:text-[var(--color-accent)]
          "
        >
          SAURABH
        </motion.button>

        {/* ================= Desktop Navigation ================= */}

        <ul
          className="
            hidden
            items-center
            gap-8
            lg:flex
          "
        >
          {navigation.map((item) => (
            <li key={item.id}>
              <button
                onClick={() =>
                  handleNavigation(item.id)
                }
                aria-current={
                  activeSection === item.id
                    ? "page"
                    : undefined
                }
                className={`
                  relative
                  pb-1
                  font-mono
                  text-sm
                  tracking-wider
                  transition-colors
                  hover:text-[var(--color-accent)]
                  ${
                    activeSection === item.id
                      ? "text-[var(--color-accent)] after:w-full"
                      : "text-[var(--color-text)] after:w-0 hover:after:w-full"
                  }

                  after:absolute
                  after:left-0
                  after:bottom-0
                  after:h-[2px]
                  after:bg-[var(--color-accent)]
                  after:transition-all
                `}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* ================= Resume ================= */}

        <div className="hidden lg:flex">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="
              btn-primary
              crt-hover
            "
          >
            Resume

            <ArrowUpRight
              size={18}
              strokeWidth={2}
            />
          </a>
        </div>

        {/* ================= Mobile Toggle ================= */}

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={
            menuOpen
              ? "Close menu"
              : "Open menu"
          }
          onClick={() =>
            setMenuOpen((prev) => !prev)
          }
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-md
            border
            border-[var(--color-border)]
            bg-[var(--color-surface)]
            transition-all
            hover:border-[var(--color-accent)]
            lg:hidden
          "
        >
          {menuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </nav>
            {/* =====================================================
          Mobile Navigation
      ====================================================== */}

      <AnimatePresence>
        {menuOpen && (
          <>
            {/* ================= Backdrop ================= */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.25,
              }}
              className="
                fixed
                inset-0
                z-40
                bg-black/30
                backdrop-blur-sm
                lg:hidden
              "
              onClick={() => setMenuOpen(false)}
            />

            {/* ================= Drawer ================= */}

            <motion.aside
              id="mobile-navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.35,
                ease: "easeInOut",
              }}
              className="
                fixed
                right-0
                top-0
                z-50
                flex
                h-screen
                w-[300px]
                max-w-[85vw]
                flex-col
                border-l
                border-[var(--color-border)]
                bg-[var(--color-bg)]
                shadow-2xl
              "
            >
              {/* Drawer Header */}

              <div
                className="
                  flex
                  h-20
                  items-center
                  justify-between
                  border-b
                  border-[var(--color-border)]
                  px-6
                "
              >
                <span
                  className="
                    font-display
                    text-lg
                  "
                >
                  SAURABH
                </span>

                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close Menu"
                  className="
                    rounded-md
                    p-2
                    transition-colors
                    hover:text-[var(--color-accent)]
                  "
                >
                  <X size={22} />
                </button>
              </div>

              {/* Drawer Links */}

              <ul
                className="
                  flex-1
                  space-y-2
                  px-6
                  py-8
                "
              >
                {navigation.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() =>
                        handleNavigation(item.id)
                      }
                      aria-current={
                        activeSection === item.id
                          ? "page"
                          : undefined
                      }
                      className={`
                        w-full
                        rounded-md
                        px-3
                        py-3
                        text-left
                        font-mono
                        transition-all

                        ${
                          activeSection === item.id
                            ? "bg-[rgba(217,122,61,.12)] text-[var(--color-accent)]"
                            : "text-[var(--color-text)]"
                        }

                        hover:bg-[rgba(217,122,61,.08)]
                        hover:text-[var(--color-accent)]
                      `}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Resume */}

              <div className="p-6">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    btn-primary
                    w-full
                  "
                >
                  Resume

                  <ArrowUpRight size={18} />
                </a>
              </div>

              {/* Footer */}

              <div
                className="
                  border-t
                  border-[var(--color-border)]
                  px-6
                  py-5
                "
              >
                <p
                  className="
                    font-mono
                    text-xs
                    text-[var(--color-text-muted)]
                  "
                >
                  COMPUTER SCIENCE
                </p>

                <p
                  className="
                    mt-1
                    font-display
                    text-lg
                  "
                >
                  Saurabh Kumar
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
          </motion.header>
  );
}

export default Navbar;