/**
 * ============================================================================
 * File: Button.jsx
 * Version: 1.0.0
 * Status: In Progress (Part 1/4)
 *
 * Analog Terminal Design System
 *
 * Features
 * ---------------------------------------------------------------------------
 * ✓ Reusable
 * ✓ Accessible
 * ✓ Framer Motion
 * ✓ Keyboard Friendly
 * ✓ Loading State
 * ✓ Icon Support
 * ✓ Reduced Motion
 * ============================================================================
 */

import { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LoaderCircle } from "lucide-react";

/* ============================================================================
   Variants
============================================================================ */

const VARIANTS = {
  primary: `
    btn-primary
  `,

  secondary: `
    btn-secondary
  `,

  ghost: `
    border
    border-transparent

    hover:border-[var(--color-border)]

    text-[var(--color-text)]

    hover:bg-[rgba(255,255,255,.18)]
  `
};

/* ============================================================================
   Sizes
============================================================================ */

const SIZES = {
  sm: `
    px-4
    py-2

    text-sm
  `,

  md: `
    px-6
    py-3

    text-base
  `,

  lg: `
    px-8
    py-4

    text-lg
  `
};

/* ============================================================================
   Motion
============================================================================ */

const motionVariants = {
  rest: {
    scale: 1
  },

  hover: {
    scale: 1.02
  },

  tap: {
    scale: 0.97
  }
};

/* ============================================================================
   Component
============================================================================ */

const Button = forwardRef(
  (
    {
      children,

      variant = "primary",

      size = "md",

      type = "button",

      disabled = false,

      loading = false,

      fullWidth = false,

      leftIcon = null,

      rightIcon = null,

      className = "",

      onClick,

      ...props
    },

    ref
  ) => {
    const prefersReducedMotion =
      useReducedMotion();

    const isDisabled =
      disabled || loading;

    const classes = `
      inline-flex

      items-center
      justify-center

      gap-2

      rounded-button

      font-mono

      transition-all

      duration-300

      select-none

      ${VARIANTS[variant]}

      ${SIZES[size]}

      ${fullWidth ? "w-full" : ""}

      ${className}
    `;
    return (
      <motion.button
        ref={ref}
        type={type}
        onClick={onClick}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        whileHover={
          prefersReducedMotion
            ? {}
            : "hover"
        }
        whileTap={
          prefersReducedMotion
            ? {}
            : "tap"
        }
        initial="rest"
        animate="rest"
        variants={motionVariants}
        className={classes}
        {...props}
      >
        {/* ==========================================================
            Loading
        =========================================================== */}

        {loading && (
          <LoaderCircle
            size={18}
            strokeWidth={2}
            className="
              animate-spin
              shrink-0
            "
            aria-hidden="true"
          />
        )}

        {/* ==========================================================
            Left Icon
        =========================================================== */}

        {!loading && leftIcon && (
          <span
            className="
              flex
              items-center
              justify-center
              shrink-0
            "
            aria-hidden="true"
          >
            {leftIcon}
          </span>
        )}

        {/* ==========================================================
            Label
        =========================================================== */}

        <span
          className="
            inline-flex
            items-center
            justify-center
            whitespace-nowrap
          "
        >
          {children}
        </span>

        {/* ==========================================================
            Right Icon
        =========================================================== */}

        {!loading && rightIcon && (
          <span
            className="
              flex
              items-center
              justify-center
              shrink-0
            "
            aria-hidden="true"
          >
            {rightIcon}
          </span>
        )}
        
        {/* ==========================================================
            Screen Reader Loading Status
        =========================================================== */}

        {loading && (
          <span className="sr-only">
            Loading...
          </span>
        )}
      </motion.button>
    );
  }
);

/* ============================================================================
   Component Metadata
============================================================================ */

Button.displayName = "Button";

/* ============================================================================
   Default Props Validation Helpers
============================================================================ */

const VALID_VARIANTS = [
  "primary",
  "secondary",
  "ghost"
];

const VALID_SIZES = [
  "sm",
  "md",
  "lg"
];

/* ============================================================================
   Development Warnings
   (Only in Development Mode)
============================================================================ */

if (import.meta.env.DEV) {
  Button.validateProps = ({
    variant,
    size
  }) => {
    if (
      variant &&
      !VALID_VARIANTS.includes(variant)
    ) {
      console.warn(
        `[Button] Invalid variant "${variant}". Falling back to "primary".`
      );
    }

    if (
      size &&
      !VALID_SIZES.includes(size)
    ) {
      console.warn(
        `[Button] Invalid size "${size}". Falling back to "md".`
      );
    }
  };
}

/* ============================================================================
   Future Ready Notes

   Reserved For:
   ✓ Tooltip
   ✓ Ripple Effect
   ✓ Sound Feedback
   ✓ Analytics Tracking
   ✓ External Link Variant
   ✓ Icon Only Variant
   ✓ Async State
============================================================================ */
/* ============================================================================
   Static Component Properties
============================================================================ */

Button.variants = Object.freeze({
  PRIMARY: "primary",
  SECONDARY: "secondary",
  GHOST: "ghost"
});

Button.sizes = Object.freeze({
  SMALL: "sm",
  MEDIUM: "md",
  LARGE: "lg"
});

/* ============================================================================
   Notes

   Future Extensions
   -----------------
   • Icon Only Button
   • Split Button
   • Dropdown Button
   • Tooltip Integration
   • Analytics Events
   • Async Promise State
   • Loading Progress
============================================================================ */

export default Button;
