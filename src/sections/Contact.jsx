/**
 * ============================================================================
 * File: Contact.jsx
 * Version: 1.0.0
 * Status: In Progress (Part 1/4)
 *
 * Contact Section
 *
 * Features
 * ---------------------------------------------------------------------------
 * ✓ Contact Information
 * ✓ Resume Download
 * ✓ GitHub
 * ✓ LinkedIn
 * ✓ Email
 * ✓ Copy Email
 * ✓ Framer Motion
 * ✓ Analog Terminal Theme
 * ✓ Responsive
 * ============================================================================
 */

import { useState } from "react";

import { motion, useReducedMotion } from "framer-motion";

import {
  Mail,
  Github,
  Linkedin,
  Download,
  Copy,
  Check
} from "lucide-react";

import Button from "@/components/Button";
import Card from "@/components/Card";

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
   Contact Links
============================================================================ */

const CONTACTS = [
  {
    label: "Email",

    value: "saurabh_kumar...@gmail.com",

    href: "mailto:ss5673526@gmail.com",

    icon: Mail
  },

  {
    label: "GitHub",

    value: "github.com/saurabh_kumar",

    href: "https://github.com/coderanonymous16",

    icon: Github
  },

  {
    label: "LinkedIn",

    value: "linkedin.com/in/saurabh-kumar",

    href: "https://www.linkedin.com/in/saurabh-kumar-67747a269/",

    icon: Linkedin
  }
];

/* ============================================================================
   Component
============================================================================ */

function Contact() {

  const prefersReducedMotion =
    useReducedMotion();

  const [copied, setCopied] =
    useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        "tetrabo1234@gmail.com"
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch {
      console.error(
        "Unable to copy email."
      );
    }
  };

  return (

    <section
      id="contact"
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
              [ SECTION : CONTACT ]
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
            Let's build something
            <span
              className="
                text-[var(--color-accent)]

                phosphor
              "
            >
              {" "}
              meaningful together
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
            I'm currently looking for software
            engineering internships and exciting
            opportunities where I can contribute,
            learn from experienced engineers and
            continue building impactful products.
          </p>
        </motion.div>

        {/* ==========================================================
            Contact Layout
        ========================================================== */}

        <motion.div
          variants={containerVariants}
          className="
            mt-20

            grid

            lg:grid-cols-[1.1fr_.9fr]

            gap-10

            items-start
          "
        >
          {/* ======================================================
              Contact Information
          ======================================================= */}

          <motion.div variants={itemVariants}>
            <Card
              padding="lg"
              className="h-full"
            >
              <Card.Header>
                <span className="section-label">
                  [ CONTACT INFO ]
                </span>

                <Card.Title>
                  Get in Touch
                </Card.Title>

                <Card.Description>
                  Feel free to reach out through any
                  of the platforms below. I usually
                  respond within 24 hours.
                </Card.Description>
              </Card.Header>

              <Card.Body>
                <div className="space-y-5">
                  {CONTACTS.map(
                    ({
                      label,
                      value,
                      href,
                      icon: Icon
                    }) => (
                      <a
                        key={label}
                        href={href}
                        target={
                          label === "Email"
                            ? undefined
                            : "_blank"
                        }
                        rel="noopener noreferrer"
                        className="
                          flex

                          items-center

                          gap-4

                          rounded-lg

                          border

                          border-[var(--color-border)]

                          p-4

                          transition-all

                          hover:border-[var(--color-accent)]

                          hover:bg-[rgba(217,122,61,.05)]
                        "
                      >
                        <div className="icon-box">
                          <Icon
                            size={20}
                            strokeWidth={2}
                          />
                        </div>

                        <div>
                          <p
                            className="
                              font-mono

                              text-xs

                              uppercase

                              tracking-[0.14em]

                              text-[var(--color-text-muted)]
                            "
                          >
                            {label}
                          </p>

                          <p className="mt-1">
                            {value}
                          </p>
                        </div>
                      </a>
                    )
                  )}
                </div>
              </Card.Body>
            </Card>
          </motion.div>
                    {/* ==========================================================
              Contact CTA Panel
          ========================================================== */}

          <motion.div
            variants={itemVariants}
            className="
              space-y-6
            "
          >
            <Card
              padding="lg"
              className="h-full"
            >
              <Card.Header>

                <span className="section-label">
                  [ STATUS ]
                </span>

                <Card.Title>
                  Available for Opportunities
                </Card.Title>

                <Card.Description>
                  I'm currently open to software
                  engineering internships, machine
                  learning projects and collaborative
                  development opportunities.
                </Card.Description>

              </Card.Header>

              <Card.Body>

                <div
                  className="
                    flex

                    items-center

                    gap-3

                    rounded-lg

                    border

                    border-[var(--color-border)]

                    bg-[rgba(62,92,78,.08)]

                    p-4
                  "
                >
                  <span
                    className="
                      h-3

                      w-3

                      rounded-full

                      bg-[var(--color-accent-2)]

                      animate-pulse
                    "
                  />

                  <div>

                    <p
                      className="
                        font-mono

                        text-xs

                        uppercase

                        tracking-[0.14em]

                        text-[var(--color-text-muted)]
                      "
                    >
                      Current Status
                    </p>

                    <p className="mt-1">
                      Open to Internships &
                      Freelance Opportunities
                    </p>

                  </div>

                </div>

                {/* ===============================================
                    Action Buttons
                ================================================ */}

                <div
                  className="
                    mt-8

                    flex

                    flex-wrap

                    gap-4
                  "
                >
                  <Button
                    leftIcon={
                      <Download size={18} />
                    }
                    onClick={() =>
                      window.open(
                        "/resume.pdf",
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                  >
                    Download Resume
                  </Button>

                  <Button
                    variant="secondary"
                    leftIcon={
                      copied ? (
                        <Check size={18} />
                      ) : (
                        <Copy size={18} />
                      )
                    }
                    onClick={copyEmail}
                  >
                    {copied
                      ? "Email Copied"
                      : "Copy Email"}
                  </Button>

                </div>

              </Card.Body>

            </Card>

            {/* ======================================================
                Closing Note
            ======================================================= */}

            <Card
              padding="md"
              hover={false}
            >
              <Card.Body>

                <p
                  className="
                    font-mono

                    text-xs

                    uppercase

                    tracking-[0.16em]

                    text-[var(--color-text-muted)]
                  "
                >
                  FINAL NOTE
                </p>

                <p
                  className="
                    mt-4

                    leading-relaxed
                  "
                >
                  Thank you for taking the time to
                  explore my portfolio. If my work
                  aligns with your team or project,
                  I'd be happy to connect and discuss
                  how I can contribute.
                </p>

              </Card.Body>

            </Card>

          </motion.div>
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
                END OF PORTFOLIO
              </p>

              <p
                className="
                  mt-3

                  max-w-2xl
                "
              >
                Thanks for visiting my portfolio.
                I'm always excited to work on
                meaningful software, learn from
                experienced engineers and contribute
                to products that solve real problems.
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
                SYSTEM STATUS
              </p>

              <h3
                className="
                  mt-3

                  font-display

                  text-2xl

                  text-glow
                "
              >
                READY TO CONNECT
              </h3>

              <p
                className="
                  mt-3

                  text-sm
                "
              >
                Open to internships, collaborations
                and opportunities to build impactful
                software with great teams.
              </p>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}

export default Contact;
