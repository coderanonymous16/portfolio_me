/**
 * ============================================================================
 * File: Projects.jsx
 * Version: 1.0.0
 * Status: In Progress (Part 1/4)
 *
 * Projects Section
 *
 * Features
 * ---------------------------------------------------------------------------
 * ✓ Featured Projects
 * ✓ Responsive Grid
 * ✓ Framer Motion
 * ✓ Analog Terminal Theme
 * ✓ GitHub & Live Demo Links
 * ✓ Data Driven (projects.js)
 * ============================================================================
 */

import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowUpRight,
  Github,
  Star
} from "lucide-react";

import Card from "@/components/Card";
import Button from "@/components/Button";

import projects, {
  featuredProjects
} from "@/data/projects";

/* ============================================================================
   Motion Variants
============================================================================ */

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 24
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.65,

      ease: [0.22, 1, 0.36, 1]
    }
  }
};

/* ============================================================================
   Component
============================================================================ */

function Projects() {

  const prefersReducedMotion =
    useReducedMotion();

  return (

    <section
      id="projects"
      className="section"
    >

      <motion.div

        className="container"

        variants={containerVariants}

        initial="hidden"

        whileInView="visible"

        viewport={{
          once: true,
          amount: 0.2
        }}
      >
                {/* ==========================================================
            Section Header
        ========================================================== */}

        <motion.div
          variants={itemVariants}
          className="
            mx-auto

            max-w-4xl

            text-center
          "
        >
          <div className="section-title-wrapper">
            <span className="section-label">
              [ SECTION : PROJECTS ]
            </span>
          </div>

          <h2
            className="
              mt-6

              font-display

              text-4xl

              md:text-5xl

              leading-tight

              text-balance
            "
          >
            Software I've built through
            <span
              className="
                text-[var(--color-accent)]

                phosphor
              "
            >
              {" "}
              practical engineering
            </span>
          </h2>

          <p
            className="
              mt-8

              mx-auto

              max-w-3xl

              text-lg
            "
          >
            I enjoy building projects that
            combine machine learning,
            computer vision and modern web
            development. Each project helps
            me strengthen engineering
            fundamentals while solving
            practical problems.
          </p>
        </motion.div>

        {/* ==========================================================
            Featured Projects Banner
        ========================================================== */}

        <motion.div
          variants={itemVariants}
          className="
            mt-12

            flex

            items-center

            justify-between

            flex-wrap

            gap-4
          "
        >
          <div>
            <h3
              className="
                font-display

                text-2xl
              "
            >
              Featured Projects
            </h3>

            <p
              className="
                mt-2

                text-[var(--color-text-muted)]
              "
            >
              Selected work showcasing my
              learning and engineering
              approach.
            </p>
          </div>

          <div
            className="
              inline-flex

              items-center

              gap-2

              tag
            "
          >
            <Star
              size={16}
              strokeWidth={2}
            />

            <span>
              {featuredProjects.length}
              {" "}Featured
            </span>
          </div>
        </motion.div>

        {/* ==========================================================
            Projects Grid
        ========================================================== */}

        <motion.div
          variants={containerVariants}
          className="
            mt-14

            grid

            lg:grid-cols-2

            xl:grid-cols-3

            gap-8
          "
        >
                      {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              transition={{
                delay: prefersReducedMotion
                  ? 0
                  : index * 0.08
              }}
            >
              <Card
                padding="lg"
                hover
                className="h-full"
              >
                {/* ======================================================
                    Project Header
                ======================================================= */}

                <Card.Header>
                  <div
                    className="
                      flex

                      items-start

                      justify-between

                      gap-4
                    "
                  >
                    <div>
                      <div
                        className="
                          flex

                          flex-wrap

                          items-center

                          gap-2

                          mb-3
                        "
                      >
                        <span className="tag">
                          {project.category}
                        </span>

                        {project.featured && (
                          <span
                            className="
                              tag

                              bg-[rgba(217,122,61,.12)]

                              text-[var(--color-accent)]
                            "
                          >
                            Featured
                          </span>
                        )}
                      </div>

                      <Card.Title>
                        {project.title}
                      </Card.Title>

                      <Card.Description
                        className="mt-3"
                      >
                        {project.shortDescription}
                      </Card.Description>
                    </div>
                  </div>
                </Card.Header>

                {/* ======================================================
                    Project Body
                ======================================================= */}

                <Card.Body>
                  <div className="space-y-6">

                    {/* ----------------------------
                        Status
                    ----------------------------- */}

                    <div
                      className="
                        flex

                        justify-between

                        items-center
                      "
                    >
                      <span className="text-mono">
                        Status
                      </span>

                      <span className="text-secondary">
                        {project.status}
                      </span>
                    </div>

                    <div className="divider" />

                    {/* ----------------------------
                        Duration
                    ----------------------------- */}

                    <div
                      className="
                        flex

                        justify-between

                        items-center
                      "
                    >
                      <span className="text-mono">
                        Duration
                      </span>

                      <span>
                        {project.duration}
                      </span>
                    </div>

                    <div className="divider" />

                    {/* ----------------------------
                        Metrics
                    ----------------------------- */}

                    <div>
                      <p className="text-mono">
                        Highlights
                      </p>

                      <div
                        className="
                          mt-3

                          flex

                          flex-wrap

                          gap-2
                        "
                      >
                        {project.metrics.map(
                          (metric) => (
                            <span
                              key={metric}
                              className="tag"
                            >
                              {metric}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    <div className="divider" />

                    {/* ----------------------------
                        Tech Stack
                    ----------------------------- */}

                    <div>
                      <p className="text-mono">
                        Tech Stack
                      </p>

                      <div
                        className="
                          mt-3

                          flex

                          flex-wrap

                          gap-2
                        "
                      >
                        {project.techStack.map(
                          (tech) => (
                            <span
                              key={tech}
                              className="tag"
                            >
                              {tech}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                  </div>
                </Card.Body>

                {/* ======================================================
                    Footer
                ======================================================= */}

                <Card.Footer>

                  <Button
                    variant="ghost"
                    onClick={() =>
                      window.open(
                        project.github,
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                    leftIcon={
                      <Github size={18} />
                    }
                  >
                    GitHub
                  </Button>

                  {project.liveDemo && (
                    <Button
                      variant="secondary"
                      onClick={() =>
                        window.open(
                          project.liveDemo,
                          "_blank",
                          "noopener,noreferrer"
                        )
                      }
                      rightIcon={
                        <ArrowUpRight
                          size={18}
                        />
                      }
                    >
                      Live Demo
                    </Button>
                  )}

                </Card.Footer>
              </Card>
            </motion.div>
          ))}
                  </motion.div>

        {/* ==========================================================
            Terminal Footer
        ========================================================== */}

        <motion.div
          variants={itemVariants}
          className="
            mt-16

            border-t

            border-dashed

            border-[var(--color-border)]

            pt-8
          "
        >
          <div
            className="
              flex

              flex-col

              lg:flex-row

              items-start

              lg:items-center

              justify-between

              gap-6
            "
          >
            <div>
              <p
                className="
                  font-mono

                  text-xs

                  uppercase

                  tracking-[0.18em]

                  text-[var(--color-text-muted)]
                "
              >
                PROJECT ARCHIVE
              </p>

              <p
                className="
                  mt-3

                  max-w-2xl
                "
              >
                Every project represents a step in
                improving my understanding of software
                engineering. I enjoy experimenting,
                learning from mistakes and converting
                ideas into maintainable applications.
              </p>
            </div>

            <div
              className="
                terminal-card

                max-w-xs

                p-5
              "
            >
              <p
                className="
                  font-mono

                  text-xs

                  uppercase

                  tracking-[0.16em]

                  text-[var(--color-text-muted)]
                "
              >
                Current Direction
              </p>

              <h3
                className="
                  mt-3

                  font-display

                  text-2xl

                  text-glow
                "
              >
                ML × Full Stack × AI
              </h3>

              <p
                className="
                  mt-3

                  text-sm
                "
              >
                Continuously building projects that
                combine machine learning, backend
                engineering and modern frontend
                development.
              </p>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}

export default Projects;