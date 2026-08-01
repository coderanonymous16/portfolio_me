/**
 * ============================================================================
 * File: Footer.jsx
 * Version: 1.0.0
 * Status: In Progress (Part 1/4)
 *
 * Global Footer
 *
 * Features
 * ----------------------------------------------------------------------------
 * ✓ Responsive
 * ✓ Analog Terminal Theme
 * ✓ Social Links
 * ✓ Smooth Scroll To Top
 * ✓ Accessibility
 * ✓ Keyboard Friendly
 * ✓ Framer Motion
 * ============================================================================
 */

import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUp,
  Github,
  Linkedin,
  Mail
} from "lucide-react";

/* ============================================================================
   Social Links
============================================================================ */

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/coderanonymous16",
    icon: Github
  },

  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/saurabh-kumar-67747a269",
    icon: Linkedin
  },

  {
    name: "Email",
    href: "mailto:tetrabo1234@gmail.com",
    icon: Mail
  }
];

/* ============================================================================
   Motion
============================================================================ */

const footerVariants = {
  hidden: {
    opacity: 0,
    y: 40
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
};

/* ============================================================================
   Component
============================================================================ */

function Footer() {
  const prefersReducedMotion =
    useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion
        ? "auto"
        : "smooth"
    });
  };

  const currentYear =
    new Date().getFullYear();

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.2
      }}
      variants={footerVariants}
      className="
        relative

        border-t

        border-[var(--color-border)]

        bg-[var(--color-surface)]

        overflow-hidden
      "
    >
      <div
        className="
          container

          py-16
        "
      >
        {/* ==========================================================
            Top Row
        ========================================================== */}

        <div
          className="
            flex

            flex-col

            lg:flex-row

            justify-between

            gap-10
          "
        >
          {/* ======================================================
              Branding
          ======================================================= */}

          <div className="max-w-md">
            <p
              className="
                section-label
              "
            >
              [ SYSTEM STATUS ]
            </p>

            <h3
              className="
                mt-5

                font-display

                text-3xl

                text-glow
              "
            >
              Saurabh Kumar
            </h3>

            <p className="mt-5">
              I build practical software,
              machine learning systems,
              and full-stack web
              applications focused on
              performance, usability,
              and long-term maintainability.
            </p>
          </div>
                    {/* ======================================================
              Navigation
          ======================================================= */}

          <div>
            <p
              className="
                font-mono
                text-sm
                tracking-[0.18em]
                uppercase
                text-[var(--color-text-muted)]
              "
            >
              Navigation
            </p>

            <nav
              aria-label="Footer Navigation"
              className="mt-5"
            >
              <ul className="space-y-3">
                {[
                  "About",
                  "Skills",
                  "Projects",
                  "Experience",
                  "Contact"
                ].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => {
                        document
                          .getElementById(
                            item.toLowerCase()
                          )
                          ?.scrollIntoView({
                            behavior:
                              prefersReducedMotion
                                ? "auto"
                                : "smooth"
                          });
                      }}
                      className="
                        link-terminal
                        text-left
                      "
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* ======================================================
              Connect
          ======================================================= */}

          <div>
            <p
              className="
                font-mono
                text-sm
                tracking-[0.18em]
                uppercase
                text-[var(--color-text-muted)]
              "
            >
              Connect
            </p>

            <div
              className="
                mt-5

                flex

                flex-wrap

                gap-3
              "
            >
              {SOCIAL_LINKS.map(
                ({
                  name,
                  href,
                  icon: Icon
                }) => (
                  <motion.a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={
                      prefersReducedMotion
                        ? {}
                        : {
                            y: -3
                          }
                    }
                    whileTap={
                      prefersReducedMotion
                        ? {}
                        : {
                            scale: 0.96
                          }
                    }
                    aria-label={name}
                    className="
                      icon-box
                    "
                  >
                    <Icon
                      size={18}
                      strokeWidth={2}
                    />
                  </motion.a>
                )
              )}
            </div>

            {/* ===============================================
                Back To Top
            ================================================ */}

            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={
                prefersReducedMotion
                  ? {}
                  : {
                      y: -3
                    }
              }
              whileTap={
                prefersReducedMotion
                  ? {}
                  : {
                      scale: 0.96
                    }
              }
              className="
                btn-secondary

                mt-8
              "
            >
              Back to Top

              <ArrowUp
                size={18}
                strokeWidth={2}
              />
            </motion.button>
          </div>
        </div>

        {/* ==========================================================
            Divider
        ========================================================== */}

        <div className="divider my-12" />
                {/* ==========================================================
            Bottom Information
        ========================================================== */}

        <div
          className="
            flex

            flex-col

            lg:flex-row

            items-start

            lg:items-center

            justify-between

            gap-8
          "
        >
          {/* ======================================================
              Copyright
          ======================================================= */}

          <div>
            <p
              className="
                font-mono

                text-sm

                text-[var(--color-text-muted)]
              "
            >
              © {currentYear} Saurabh Kumar
            </p>

            <p
              className="
                mt-2

                text-sm

                text-[var(--color-text-muted)]
              "
            >
              Designed & engineered with attention to
              performance, accessibility and long-term
              maintainability.
            </p>
          </div>

          {/* ======================================================
              Build Information
          ======================================================= */}

          <div
            className="
              flex

              flex-col

              items-start

              lg:items-end

              gap-2
            "
          >
            <span
              className="
                tag
              "
            >
              React
            </span>

            <span
              className="
                tag
              "
            >
              Vite
            </span>

            <span
              className="
                tag
              "
            >
              Tailwind CSS
            </span>

            <span
              className="
                tag
              "
            >
              Framer Motion
            </span>
          </div>

          {/* ======================================================
              Terminal Status
          ======================================================= */}

          <div
            className="
              terminal-card

              max-w-sm

              p-5
            "
          >
            <p
              className="
                font-mono

                text-xs

                tracking-[0.16em]

                uppercase

                text-[var(--color-text-muted)]
              "
            >
              Terminal Status
            </p>

            <p
              className="
                mt-3

                font-display

                text-lg

                text-glow
              "
            >
              SYSTEM ONLINE
            </p>

            <p
              className="
                mt-2

                text-sm

                text-[var(--color-text-muted)]
              "
            >
              Ready for internships,
              collaborations and exciting
              software engineering projects.
            </p>
          </div>
        </div>
                {/* ==========================================================
            Terminal Metadata
        ========================================================== */}

        <div
          className="
            mt-12

            pt-6

            border-t

            border-dashed

            border-[var(--color-border)]
          "
        >
          <div
            className="
              flex

              flex-col

              md:flex-row

              items-start

              md:items-center

              justify-between

              gap-4
            "
          >
            <p
              className="
                font-mono

                text-xs

                tracking-[0.14em]

                uppercase

                text-[var(--color-text-muted)]
              "
            >
              BUILD v1.0.0 • ANALOG TERMINAL INTERFACE
            </p>

            <p
              className="
                font-mono

                text-xs

                text-[var(--color-text-muted)]
              "
            >
              Last Updated • {currentYear}
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}

export default Footer;