/**
 * ============================================================================
 * File: Hero.jsx
 * Version: 1.0.0
 * Status: In Progress (Part 1/4)
 *
 * Hero Section
 *
 * Features
 * ---------------------------------------------------------------------------
 * ✓ Typewriter Heading
 * ✓ Analog Terminal Theme
 * ✓ Framer Motion
 * ✓ Responsive Layout
 * ✓ Reusable Components
 * ✓ Reduced Motion Support
 * ============================================================================
 */

import { useEffect, useState } from "react";

import {
  motion,
  useReducedMotion
} from "framer-motion";

import {
  ArrowDown,
  ArrowRight,
  Download,
  Sparkles
} from "lucide-react";

import Button from "@/components/Button";
import Card from "@/components/Card";
import profile from "../assets/images/profile.webp";
/* ============================================================================
   Constants
============================================================================ */

const TYPEWRITER_TEXT =
  "Machine Learning & Software Systems";

const TECHNOLOGIES = [
  "Python",
  "React",
  "Scikit-learn",
  "OpenCV",
  "Node.js",
  "MongoDB"
];

/* ============================================================================
   Motion Variants
============================================================================ */

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

/* ============================================================================
   Component
============================================================================ */

function Hero() {
  const prefersReducedMotion =
    useReducedMotion();

  const [displayText, setDisplayText] =
    useState("");

  /* ==========================================================================
     Typewriter Effect
  ========================================================================== */

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayText(TYPEWRITER_TEXT);
      return;
    }

    let index = 0;

    const interval = setInterval(() => {
      index++;

      setDisplayText(
        TYPEWRITER_TEXT.slice(0, index)
      );

      if (
        index >= TYPEWRITER_TEXT.length
      ) {
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  /* ==========================================================================
     Scroll Handler
  ========================================================================== */

  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({
        behavior: prefersReducedMotion
          ? "auto"
          : "smooth"
      });
  };

  const downloadResume = () => {
    window.open(
      "/resume.pdf",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="hero"
      style={{ paddingTop: '80px' }}
      className="
  relative
  min-h-[calc(100vh-var(--navbar-height))]
  flex
  items-center
  overflow-hidden
  pt-[var(--navbar-height)]
  
"
    >
      {/* ==========================================================
          Background Layer
      ========================================================== */}

      <div
        aria-hidden="true"
        className="
          absolute

          inset-0

          pointer-events-none
        "
      >
        <div
          className="
            absolute

            inset-0

            opacity-20

            bg-[radial-gradient(circle_at_top_right,rgba(217,122,61,.18),transparent_45%)]
          "
        />

        <div
          className="
            absolute

            inset-0

            bg-[linear-gradient(to_bottom,transparent,rgba(43,36,32,.04))]
          "
        />
      </div>

      {/* ==========================================================
          Container
      ========================================================== */}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="
          container

          relative

          z-10

          grid

          lg:grid-cols-2

          gap-12

          items-center

          px-6

          lg:px-10

          pt-8

          pb-6
        "
      >
              {/* ==========================================================
            Left Content
        ========================================================== */}

        <motion.div
          variants={itemVariants}
          className="
            flex
            flex-col
            items-start
          "
        >
          {/* ======================================================
              Availability Badge
          ======================================================= */}

          <div
            className="
              mb-8

              inline-flex

              items-center

              gap-2

              rounded-full

              border

              border-[var(--color-border)]

              bg-[rgba(255,255,255,.18)]

              px-4

              py-2
            "
          >
            <Sparkles
              size={16}
              className="text-[var(--color-accent)]"
            />

            <span
              className="
                font-mono

                text-xs

                tracking-[0.18em]

                uppercase
              "
            >
              Available for Internships
            </span>
          </div>

          {/* ======================================================
              Heading
          ======================================================= */}

          <h1
            className="
              max-w-2xl

              font-display

              text-4xl

              md:text-5xl

              xl:text-6xl

              leading-[1.05]

              text-balance

              
            "
          >
            I Build
            <br />

            <span
              className="
                text-[var(--color-accent)]

                phosphor
              "
            >
              {displayText}
            </span>

            {!prefersReducedMotion && (
              <span className="typewriter-cursor" />
            )}
          </h1>

          {/* ======================================================
              Description
          ======================================================= */}

          <motion.p
            variants={itemVariants}
            className="
              mt-8

              max-w-xl

              text-lg
            "
          >
            I build machine learning models,
            computer vision applications,
            and modern full-stack web
            experiences.

            I'm currently pursuing Computer
            Science while expanding my
            knowledge in Deep Learning,
            FastAPI, and scalable software
            engineering.{" "}
          </motion.p>

          {/* ======================================================
              CTA Buttons
          ======================================================= */}

          <motion.div
            variants={itemVariants}
            className="
              mt-10

              flex

              flex-wrap

              gap-4
            "
          >
            <Button
              onClick={scrollToProjects}
              rightIcon={
                <ArrowRight size={18} />
              }
            >
              View Projects
            </Button>

            <Button
              variant="secondary"
              onClick={downloadResume}
              rightIcon={
                <Download size={18} />
              }
            >
              Download Resume
            </Button>
          </motion.div>

          {/* ======================================================
              Technology Tags
          ======================================================= */}

          <motion.div
            variants={itemVariants}
            className="
              mt-8

              flex

              flex-wrap

              gap-3
            "
          >
            {TECHNOLOGIES.map((tech) => (
              <span
                key={tech}
                className="tag"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </motion.div>
                {/* ==========================================================
            Right Content
        ========================================================== */}

        <motion.div
          variants={itemVariants}
          className="
            relative

            flex

            items-start

            justify-center

            lg:justify-end
          "
        >
          <Card
            as="article"
            padding="lg"
            className="
              w-full

              max-w-xl
            "
          >
            {/* ======================================================
                Terminal Header
            ======================================================= */}

            <Card.Header>
              <div
                className="
                  flex

                  items-center

                  justify-between
                "
              >
                <span className="section-label">
                  [ PROFILE.LOG ]
                </span>

                <span
                  className="
                    tag

                    text-[11px]
                  "
                >
                  STATUS : ACTIVE
                </span>
              </div>

              <Card.Title>
                Computer Science Undergraduate
              </Card.Title>

              <Card.Description>
                Building practical software,
                machine learning solutions,
                and modern web applications.
              </Card.Description>
            </Card.Header>

            {/* ======================================================
                Terminal Body
            ======================================================= */}

            <Card.Body>
              <div className="space-y-5">

                <div
                  className="
                    flex

                    justify-between

                    items-center
                  "
                >
                  <span className="text-mono">
                    Education
                  </span>

                  <span className="text-muted">
                    AKTU
                  </span>
                </div>

                <div className="divider" />

                <div
                  className="
                    flex

                    justify-between

                    items-center
                  "
                >
                  <span className="text-mono">
                    Focus
                  </span>

                  <span className="text-secondary">
                    ML + Full Stack
                  </span>
                </div>

                <div className="divider" />

                <div
                  className="
                    flex

                    justify-between

                    items-center
                  "
                >
                  <span className="text-mono">
                    Current Learning
                  </span>

                  <span>
                    Deep Learning
                  </span>
                </div>

                <div className="divider" />

                <div
                  className="
                    flex

                    justify-between

                    items-center
                  "
                >
                  <span className="text-mono">
                    Deployment
                  </span>

                  <span>
                    FastAPI
                  </span>
                </div>

              </div>

              {/* ==================================================
                  Quick Stats
              =================================================== */}

              <div
                className="
                  mt-10

                  grid

                  grid-cols-2

                  gap-4
                "
              >
                <div className="terminal-card">
                  <p className="text-mono text-xs">
                    PROJECTS
                  </p>

                  <h3
                    className="
                      mt-2

                      text-3xl

                      font-display

                      text-glow
                    "
                  >
                    3+
                  </h3>
                </div>

                <div className="terminal-card">
                  <p className="text-mono text-xs">
                    LEETCODE
                  </p>

                  <h3
                    className="
                      mt-2

                      text-3xl

                      font-display

                      text-glow
                    "
                  >
                    100+
                  </h3>
                </div>

                <div className="terminal-card">
                  <p className="text-mono text-xs">
                    ML
                  </p>

                  <h3
                    className="
                      mt-2

                      text-3xl

                      font-display

                      text-glow
                    "
                  >
                    Scikit
                  </h3>
                </div>

                <div className="terminal-card">
                  <p className="text-mono text-xs">
                    COMPUTER
                  </p>

                  <h3
                    className="
                      mt-2

                      text-3xl

                      font-display

                      text-glow
                    "
                  >
                    Vision
                  </h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </motion.div>
                {/* ==========================================================
            Scroll Indicator
        ========================================================== */}

        <motion.button
          type="button"
          aria-label="Scroll to About section"
          onClick={() => {
            document
              .getElementById("about")
              ?.scrollIntoView({
                behavior: prefersReducedMotion
                  ? "auto"
                  : "smooth"
              });
          }}
          variants={itemVariants}
          whileHover={
            prefersReducedMotion
              ? {}
              : {
                  y: 4
                }
          }
          whileTap={
            prefersReducedMotion
              ? {}
              : {
                  scale: 0.95
                }
          }
          className="
            absolute

            bottom-8

            left-1/2

            -translate-x-1/2

            flex

            flex-col

            items-center

            gap-3

            text-[var(--color-text-muted)]

            hover:text-[var(--color-accent)]

            transition-colors

            crt-hover
          "
        >
          <span
            className="
              font-mono

              text-xs

              tracking-[0.18em]

              uppercase
            "
          >
            Scroll
          </span>

          <motion.span
            animate={
              prefersReducedMotion
                ? {}
                : {
                    y: [0, 8, 0]
                  }
            }
            transition={{
              repeat: Infinity,
              duration: 1.8,
              ease: "easeInOut"
            }}
          >
            <ArrowDown
              size={20}
              strokeWidth={2}
            />
          </motion.span>
        </motion.button>
        </motion.div>
    
    </section>
  );
}

export default Hero;
