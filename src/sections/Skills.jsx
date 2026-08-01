/**
 * ============================================================================
 * File: Skills.jsx
 * Version: 1.0.0
 * Status: In Progress (Part 1/4)
 *
 * Skills Section
 *
 * Features
 * ---------------------------------------------------------------------------
 * ✓ Responsive Grid
 * ✓ Category Cards
 * ✓ Featured Skills
 * ✓ Animated Progress Bars
 * ✓ Framer Motion
 * ✓ Analog Terminal Theme
 * ✓ Accessible
 * ============================================================================
 */

import { motion, useReducedMotion } from "framer-motion";

import Card from "@/components/Card";

import skills, {
  featuredSkills
} from "@/data/skills";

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

function Skills() {
  const prefersReducedMotion =
    useReducedMotion();

  return (
    <section
      id="skills"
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
            text-center

            max-w-4xl

            mx-auto
          "
        >
          <div className="section-title-wrapper">
            <span className="section-label">
              [ SECTION : SKILLS ]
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
            Technologies I use to
            <span
              className="
                text-[var(--color-accent)]

                phosphor
              "
            >
              {" "}
              build reliable software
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
            My primary focus is machine learning,
            full-stack web development and strong
            computer science fundamentals. I enjoy
            learning technologies by applying them
            in real-world projects rather than only
            studying theory.
          </p>
        </motion.div>

        {/* ==========================================================
            Featured Skills
        ========================================================== */}

        <motion.div
          variants={itemVariants}
          className="
            mt-12
          "
        >
          <div
            className="
              flex

              items-center

              justify-between

              flex-wrap

              gap-4

              mb-6
            "
          >
            <h3
              className="
                font-display

                text-2xl
              "
            >
              Featured Skills
            </h3>

            <span
              className="
                tag
              "
            >
              {featuredSkills.length} Featured
            </span>
          </div>

          <div
            className="
              flex

              flex-wrap

              gap-3
            "
          >
            {featuredSkills.map((skill) => (
              <motion.span
                key={skill.name}
                variants={itemVariants}
                whileHover={
                  prefersReducedMotion
                    ? {}
                    : {
                        y: -3
                      }
                }
                className="
                  tag

                  cursor-default
                "
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* ==========================================================
            Skills Grid
        ========================================================== */}

        <motion.div
          variants={containerVariants}
          className="
            mt-16

            grid

            md:grid-cols-2

            xl:grid-cols-3

            gap-8
          "
        >          {skills.map((category, categoryIndex) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.id}
                variants={itemVariants}
                transition={{
                  delay: prefersReducedMotion
                    ? 0
                    : categoryIndex * 0.08
                }}
              >
                <Card
                  padding="lg"
                  hover
                  className="h-full"
                >
                  {/* ======================================================
                      Category Header
                  ======================================================= */}

                  <Card.Header>
                    <div
                      className="
                        flex

                        items-center

                        gap-4
                      "
                    >
                      <div className="icon-box">
                        <Icon
                          size={22}
                          strokeWidth={2}
                        />
                      </div>

                      <div>
                        <Card.Title
                          className="text-2xl"
                        >
                          {category.title}
                        </Card.Title>

                        <Card.Description
                          className="mt-2"
                        >
                          {category.description}
                        </Card.Description>
                      </div>
                    </div>
                  </Card.Header>

                  {/* ======================================================
                      Skill List
                  ======================================================= */}

                  <Card.Body>
                    <div className="space-y-6">
                      {category.items.map(
                        (skill) => (
                          <div
                            key={skill.name}
                          >
                            {/* -------------------------------
                                Skill Name
                            -------------------------------- */}

                            <div
                              className="
                                mb-2

                                flex

                                items-center

                                justify-between

                                gap-4
                              "
                            >
                              <div
                                className="
                                  flex

                                  items-center

                                  gap-2
                                "
                              >
                                <span>
                                  {skill.name}
                                </span>

                                {skill.featured && (
                                  <span
                                    className="
                                      tag

                                      text-[10px]

                                      py-1

                                      px-2
                                    "
                                  >
                                    FEATURED
                                  </span>
                                )}
                              </div>

                              <span
                                className="
                                  font-mono

                                  text-xs

                                  text-[var(--color-text-muted)]
                                "
                              >
                                {skill.level}%
                              </span>
                            </div>

                            {/* -------------------------------
                                Progress Bar
                            -------------------------------- */}

                            <div
                              className="
                                h-2

                                overflow-hidden

                                rounded-full

                                bg-[rgba(43,36,32,.08)]
                              "
                              role="progressbar"
                              aria-label={
                                skill.name
                              }
                              aria-valuemin={
                                0
                              }
                              aria-valuemax={
                                100
                              }
                              aria-valuenow={
                                skill.level
                              }
                            >
                              <motion.div
                                initial={{
                                  width: 0
                                }}
                                whileInView={{
                                  width: `${skill.level}%`
                                }}
                                viewport={{
                                  once: true
                                }}
                                transition={{
                                  duration:
                                    prefersReducedMotion
                                      ? 0
                                      : 0.9,
                                  ease:
                                    "easeOut"
                                }}
                                className="
                                  h-full

                                  rounded-full

                                  bg-[var(--color-accent)]
                                "
                              />
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </Card.Body>
                </Card>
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
            mt-20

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
                ENGINEERING TOOLKIT
              </p>

              <p
                className="
                  mt-3

                  max-w-2xl
                "
              >
                I focus on understanding
                fundamentals first and then
                applying them to real projects.
                Every new technology I learn is
                backed by hands-on implementation
                rather than tutorials alone.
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

                  tracking-[0.16em]

                  uppercase

                  text-[var(--color-text-muted)]
                "
              >
                Current Focus
              </p>

              <h3
                className="
                  mt-3

                  font-display

                  text-2xl

                  text-glow
                "
              >
                AI • ML • Full Stack
              </h3>

              <p
                className="
                  mt-3

                  text-sm
                "
              >
                Continuously improving my
                software engineering skills
                through practical projects and
                consistent learning.
              </p>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}

export default Skills;