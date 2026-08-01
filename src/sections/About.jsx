/**
 * ============================================================================
 * File: About.jsx
 * Version: 1.0.0
 * Status: In Progress (Part 1/4)
 *
 * About Section
 *
 * Features
 * ----------------------------------------------------------------------------
 * ✓ Responsive
 * ✓ Analog Terminal Theme
 * ✓ Framer Motion
 * ✓ Timeline Ready
 * ✓ Recruiter Friendly
 * ✓ Accessibility
 * ============================================================================
 */

import { motion, useReducedMotion } from "framer-motion";

import {
  Brain,
  Code2,
  Cpu,
  GraduationCap
} from "lucide-react";

import Card from "@/components/Card";
import Button from "@/components/Button";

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
   Engineering Highlights
============================================================================ */

const HIGHLIGHTS = [
  {
    icon: Brain,
    title: "Machine Learning",
    description:
      "Building regression models, computer vision applications and learning modern deep learning workflows."
  },

  {
    icon: Code2,
    title: "Full Stack",
    description:
      "Creating responsive web applications using JavaScript, React, Node.js and MongoDB."
  },

  {
    icon: Cpu,
    title: "Problem Solving",
    description:
      "Strengthening core computer science fundamentals through continuous DSA practice."
  },

  {
    icon: GraduationCap,
    title: "Learning",
    description:
      "Focused on improving software engineering skills through practical projects."
  }
];

/* ============================================================================
   Component
============================================================================ */

function About() {

  const prefersReducedMotion =
    useReducedMotion();

  return (

    <section
      id="about"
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
            Left Content
        ========================================================== */}

        <div
          className="
            grid

            lg:grid-cols-[1.15fr_.85fr]

            gap-12

            items-start
          "
        >
          <motion.div variants={itemVariants}>
            {/* ======================================================
                Section Label
            ======================================================= */}

            <div className="section-title-wrapper">
              <span className="section-label">
                [ SECTION : ABOUT ]
              </span>
            </div>

            {/* ======================================================
                Heading
            ======================================================= */}

            <h2
              className="
                mt-6

                max-w-3xl

                font-display

                text-4xl

                md:text-5xl

                leading-tight

                text-balance
              "
            >
              I prefer building
              <span
                className="
                  text-[var(--color-accent)]

                  phosphor
                "
              >
                {" "}
                practical software
              </span>
              ,
              <br />
              not just demo projects.
            </h2>

            {/* ======================================================
                Introduction
            ======================================================= */}

            <motion.p
              variants={itemVariants}
              className="
                mt-8

                text-lg
              "
            >
              I'm currently pursuing a
              Bachelor's degree in Computer
              Science and Engineering.

              My work mainly focuses on
              machine learning, computer
              vision and full-stack web
              development. I enjoy taking
              ideas from experimentation to
              working software that solves a
              real problem.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-6"
            >
              Recently I've been working on
              regression models, computer
              vision applications and
              API-driven web projects while
              expanding my knowledge of deep
              learning and backend deployment
              using FastAPI.
            </motion.p>

            {/* ======================================================
                Engineering Philosophy
            ======================================================= */}

            <motion.div
              variants={itemVariants}
              className="
                terminal-card

                mt-10
              "
            >
              <p
                className="
                  font-mono

                  text-xs

                  tracking-[0.18em]

                  uppercase

                  text-[var(--color-text-muted)]
                "
              >
                Engineering Philosophy
              </p>

              <p className="mt-4">
                I believe good software is
                understandable, maintainable
                and useful. I enjoy learning
                by building projects instead
                of only studying theory, and
                I'm continuously improving my
                understanding of computer
                science fundamentals.
              </p>
            </motion.div>

            {/* ======================================================
                CTA
            ======================================================= */}

            <motion.div
              variants={itemVariants}
              className="mt-8"
            >
              <Button
                onClick={() =>
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({
                      behavior:
                        prefersReducedMotion
                          ? "auto"
                          : "smooth"
                    })
                }
              >
                Explore My Projects
              </Button>
            </motion.div>
          </motion.div>
                    {/* ==========================================================
              Right Content
          ========================================================== */}

          <motion.div
            variants={itemVariants}
            className="
              space-y-6
            "
          >
            {/* ======================================================
                Engineering Highlights
            ======================================================= */}

            {HIGHLIGHTS.map(
              (
                {
                  icon: Icon,
                  title,
                  description
                },
                index
              ) => (
                <motion.div
                  key={title}
                  variants={itemVariants}
                  transition={{
                    delay:
                      prefersReducedMotion
                        ? 0
                        : index * 0.08
                  }}
                >
                  <Card
                    hover
                    padding="md"
                  >
                    <Card.Header>
                      <div
                        className="
                          flex

                          items-center

                          gap-4
                        "
                      >
                        <div
                          className="
                            icon-box
                          "
                        >
                          <Icon
                            size={22}
                            strokeWidth={2}
                          />
                        </div>

                        <Card.Title
                          className="text-xl"
                        >
                          {title}
                        </Card.Title>
                      </div>
                    </Card.Header>

                    <Card.Body>
                      <Card.Description>
                        {description}
                      </Card.Description>
                    </Card.Body>
                  </Card>
                </motion.div>
              )
            )}

            {/* ======================================================
                Education Snapshot
            ======================================================= */}

            <Card
              padding="lg"
              hover={false}
            >
              <Card.Header>

                <span
                  className="
                    section-label
                  "
                >
                  [ EDUCATION ]
                </span>

                <Card.Title>
                  Bachelor of Technology
                </Card.Title>

              </Card.Header>

              <Card.Body>

                <div className="space-y-4">

                  <div
                    className="
                      flex

                      justify-between

                      items-center
                    "
                  >
                    <span className="text-mono">
                      Degree
                    </span>

                    <span>
                      Computer Science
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
                      University
                    </span>

                    <span>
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
                      Status
                    </span>

                    <span
                      className="
                        text-secondary
                      "
                    >
                      Currently Pursuing
                    </span>
                  </div>

                </div>

              </Card.Body>
            </Card>
          </motion.div>
        </div>
                {/* ==========================================================
            Terminal Footer
        ========================================================== */}

        <motion.div
          variants={itemVariants}
          className="
            mt-12

            border-t

            border-dashed

            border-[var(--color-border)]

            pt-6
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

                uppercase

                tracking-[0.16em]

                text-[var(--color-text-muted)]
              "
            >
              PROFILE SUMMARY • READY FOR SOFTWARE ENGINEERING INTERNSHIPS
            </p>

            <p
              className="
                font-mono

                text-xs

                text-[var(--color-text-muted)]
              "
            >
              Building • Learning • Improving
            </p>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}

export default About;