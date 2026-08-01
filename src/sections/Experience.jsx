/**
 * ============================================================================
 * File: Experience.jsx
 * Version: 1.0.0
 * Status: In Progress (Part 1/4)
 *
 * Experience & Learning Journey
 *
 * Features
 * ---------------------------------------------------------------------------
 * ✓ Responsive Timeline
 * ✓ Analog Terminal Theme
 * ✓ Framer Motion
 * ✓ Education Timeline
 * ✓ Project Journey
 * ✓ Learning Progress
 * ✓ Accessibility
 * ============================================================================
 */

import { motion } from "framer-motion";

import {
  GraduationCap,
  Briefcase,
  BookOpen,
  Rocket
} from "lucide-react";

import Card from "@/components/Card";

/* ============================================================================
   Timeline Data
============================================================================ */

const TIMELINE = [
  {
    icon: GraduationCap,

    title: "Bachelor of Technology",

    subtitle:
      "Computer Science & Engineering",

    period: "Present",

    description:
      "Currently pursuing a Bachelor's degree while strengthening software engineering fundamentals, machine learning and full-stack development."
  },

  {
    icon: Briefcase,

    title: "Project-Based Learning",

    subtitle:
      "Machine Learning • Web Development",

    period: "Ongoing",

    description:
      "Building practical projects to improve problem solving, software architecture and real-world development skills."
  },

  {
    icon: BookOpen,

    title: "Continuous Learning",

    subtitle:
      "Deep Learning • FastAPI",

    period: "Current",

    description:
      "Actively studying modern AI techniques and backend technologies through implementation-focused learning."
  },

  {
    icon: Rocket,

    title: "Next Goal",

    subtitle:
      "Software Engineering Internship",

    period: "Upcoming",

    description:
      "Looking forward to contributing to production software while learning from experienced engineering teams."
  }
];

/* ============================================================================
   Motion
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

function Experience() {
  return (
    <section
      id="experience"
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
              [ SECTION : EXPERIENCE ]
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
            My engineering journey is driven by
            <span
              className="
                text-[var(--color-accent)]

                phosphor
              "
            >
              {" "}
              continuous learning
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
            While I'm at the beginning of my
            professional career, I've focused on
            building practical projects, strengthening
            computer science fundamentals and learning
            modern software engineering through
            consistent hands-on practice.
          </p>
        </motion.div>

        {/* ==========================================================
            Timeline Layout
        ========================================================== */}

        <motion.div
          variants={containerVariants}
          className="
            mt-16

            relative

            max-w-5xl

            mx-auto
          "
        >
          {/* ======================================================
              Vertical Timeline Line
          ======================================================= */}

          <div
            aria-hidden="true"
            className="
              absolute

              left-5

              top-0

              bottom-0

              w-px

              bg-[var(--color-border)]

              lg:left-1/2

              lg:-translate-x-1/2
            "
          >
          </div>
                    {TIMELINE.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className={`
                  relative

                  mb-12

                  flex

                  ${
                    index % 2 === 0
                      ? "lg:justify-start"
                      : "lg:justify-end"
                  }
                `}
              >
                {/* ==================================================
                    Timeline Node
                =================================================== */}

                <div
                  className="
                    absolute

                    left-5

                    top-8

                    z-20

                    flex

                    h-10

                    w-10

                    -translate-x-1/2

                    items-center

                    justify-center

                    rounded-full

                    border

                    border-[var(--color-border)]

                    bg-[var(--color-surface)]

                    lg:left-1/2
                  "
                >
                  <Icon
                    size={18}
                    strokeWidth={2}
                    className="
                      text-[var(--color-accent)]
                    "
                  />
                </div>

                {/* ==================================================
                    Timeline Card
                =================================================== */}

                <div
                  className="
                    ml-16

                    w-full

                    lg:ml-0

                    lg:w-[46%]
                  "
                >
                  <Card
                    padding="lg"
                    hover
                  >
                    <Card.Header>

                      <div
                        className="
                          flex

                          items-center

                          justify-between

                          gap-4

                          flex-wrap
                        "
                      >
                        <span
                          className="
                            tag
                          "
                        >
                          {item.period}
                        </span>

                        <span
                          className="
                            font-mono

                            text-xs

                            uppercase

                            tracking-[0.16em]

                            text-[var(--color-text-muted)]
                          "
                        >
                          Timeline
                        </span>
                      </div>

                      <Card.Title>
                        {item.title}
                      </Card.Title>

                      <Card.Description>
                        {item.subtitle}
                      </Card.Description>

                    </Card.Header>

                    <Card.Body>

                      <p
                        className="
                          leading-relaxed
                        "
                      >
                        {item.description}
                      </p>

                    </Card.Body>

                  </Card>
                </div>

              </motion.div>
            );
          })}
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
                LEARNING JOURNEY
              </p>

              <p
                className="
                  mt-3

                  max-w-2xl
                "
              >
                My goal is to keep improving as an
                engineer by building practical
                software, understanding core computer
                science concepts and contributing to
                real-world products.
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
                  NEXT MILESTONE
                </p>

                <h3
                  className="
                    mt-3

                    font-display

                    text-2xl

                    text-glow
                  "
                >
                  Software Engineering Internship
                </h3>

                <p
                  className="
                    mt-3

                    text-sm
                  "
                >
                  Looking forward to collaborating
                  with experienced teams, building
                  production-quality software and
                  continuously expanding my technical
                  skills.
                </p>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}

export default Experience;