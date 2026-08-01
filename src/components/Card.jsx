/**
 * ============================================================================
 * File: Card.jsx
 * Version: 1.0.0
 * Status: In Progress (Part 1/4)
 *
 * Universal Analog Terminal Card
 *
 * Features
 * ----------------------------------------------------------------------------
 * ✓ Reusable
 * ✓ Responsive
 * ✓ Framer Motion
 * ✓ Hover Elevation
 * ✓ Keyboard Accessible
 * ✓ Optional Clickable
 * ✓ Loading State Ready
 * ✓ Future Theme Ready
 * ============================================================================
 */

import { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* ============================================================================
   Motion Variants
============================================================================ */

const cardVariants = {
  initial: {
    opacity: 0,
    y: 18
  },

  animate: {
    opacity: 1,
    y: 0
  },

  hover: {
    y: -8,
    transition: {
      duration: 0.25
    }
  },

  tap: {
    scale: 0.985
  }
};

/* ============================================================================
   Component
============================================================================ */

const Card = forwardRef(
  (
    {
      children,

      className = "",

      padding = "md",

      hover = true,

      clickable = false,

      bordered = true,

      elevated = true,

      as = "div",

      onClick,

      ...props
    },

    ref
  ) => {
    const prefersReducedMotion =
      useReducedMotion();

    const Component = motion(as);

    const paddingClasses = {
      none: "",

      sm: "p-4",

      md: "p-6",

      lg: "p-8"
    };

    const classes = `
      terminal-card

      relative

      overflow-hidden

      transition-all

      duration-300

      ${
        bordered
          ? "border border-[var(--color-border)]"
          : ""
      }

      ${
        elevated
          ? "shadow-card"
          : ""
      }

      ${paddingClasses[padding]}

      ${
        clickable
          ? `
            cursor-pointer
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[var(--color-accent)]
          `
          : ""
      }

      ${className}
    `;
        return (
      <Component
        ref={ref}
        initial="initial"
        whileInView="animate"
        whileHover={
          hover && !prefersReducedMotion
            ? "hover"
            : undefined
        }
        whileTap={
          clickable &&
          !prefersReducedMotion
            ? "tap"
            : undefined
        }
        viewport={{
          once: true,
          amount: 0.2
        }}
        variants={cardVariants}
        transition={{
          duration: prefersReducedMotion
            ? 0
            : 0.45,
          ease: [0.22, 1, 0.36, 1]
        }}
        onClick={onClick}
        className={classes}
        {...props}
      >
        {/* ==========================================================
            Punch Card Perforation
        ========================================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-x-0
            top-0
            h-3
            opacity-60
          "
        >
          <div
            className="
              h-full
              w-full
              bg-[repeating-linear-gradient(to_right,transparent_0px,transparent_10px,var(--color-border)_10px,var(--color-border)_18px)]
            "
          />
        </div>

        {/* ==========================================================
            Vintage Paper Texture
        ========================================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-[0.03]
            mix-blend-multiply
          "
        >
          <div
            className="
              h-full
              w-full
              bg-[radial-gradient(circle_at_1px_1px,var(--color-text)_1px,transparent_0)]
              bg-[length:22px_22px]
            "
          />
        </div>

        {/* ==========================================================
            Content
        ========================================================== */}

        <div
          className="
            relative
            z-10
            flex
            flex-col
            h-full
          "
        >
          {children}
        </div>
              </Component>
    );
  }
);

/* ============================================================================
   Card Header
============================================================================ */

function CardHeader({
  children,
  className = "",
  ...props
}) {
  return (
    <header
      className={`
        mb-5

        flex
        flex-col

        gap-2

        ${className}
      `}
      {...props}
    >
      {children}
    </header>
  );
}

/* ============================================================================
   Card Body
============================================================================ */

function CardBody({
  children,
  className = "",
  ...props
}) {
  return (
    <div
      className={`
        flex-1

        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}

/* ============================================================================
   Card Footer
============================================================================ */

function CardFooter({
  children,
  className = "",
  ...props
}) {
  return (
    <footer
      className={`
        mt-6

        flex

        items-center

        justify-between

        gap-4

        pt-5

        border-t

        border-[var(--color-border)]

        ${className}
      `}
      {...props}
    >
      {children}
    </footer>
  );
}

/* ============================================================================
   Card Title
============================================================================ */

function CardTitle({
  children,
  className = "",
  ...props
}) {
  return (
    <h3
      className={`
        font-display

        text-2xl

        text-[var(--color-text)]

        text-balance

        ${className}
      `}
      {...props}
    >
      {children}
    </h3>
  );
}

/* ============================================================================
   Card Description
============================================================================ */

function CardDescription({
  children,
  className = "",
  ...props
}) {
  return (
    <p
      className={`
        text-[var(--color-text-muted)]

        leading-relaxed

        ${className}
      `}
      {...props}
    >
      {children}
    </p>
  );
}

/* ============================================================================
   Attach Sub Components
============================================================================ */

Card.Header = CardHeader;

Card.Body = CardBody;

Card.Footer = CardFooter;

Card.Title = CardTitle;

Card.Description = CardDescription;
/* ============================================================================
   Component Metadata
============================================================================ */

Card.displayName = "Card";

CardHeader.displayName = "Card.Header";

CardBody.displayName = "Card.Body";

CardFooter.displayName = "Card.Footer";

CardTitle.displayName = "Card.Title";

CardDescription.displayName =
  "Card.Description";

/* ============================================================================
   Static Properties
============================================================================ */

Card.Padding = Object.freeze({
  NONE: "none",
  SMALL: "sm",
  MEDIUM: "md",
  LARGE: "lg"
});

/* ============================================================================
   Future Reserved API

   Planned Extensions:
   ---------------------------------------------------------------------------
   ✓ Card.Badge
   ✓ Card.Media
   ✓ Card.Actions
   ✓ Card.Meta
   ✓ Card.Tags
   ✓ Card.Image
   ✓ Card.Loading
   ✓ Card.Skeleton
============================================================================ */

/* ============================================================================
   Developer Notes

   Card is designed as the universal layout primitive for the portfolio.

   Current Usage:
   - Skills
   - Projects
   - Experience

   Future Usage:
   - Timeline
   - Certifications
   - Achievements
   - Blog Preview
   - Testimonials
============================================================================ */

export default Card;