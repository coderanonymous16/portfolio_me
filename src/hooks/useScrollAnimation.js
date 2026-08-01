/**
 * ============================================================================
 * File: useScrollAnimation.js
 * Version: 1.0.0
 * Status: Stable
 *
 * Reusable Scroll Animation Hook
 *
 * Features
 * ---------------------------------------------------------------------------
 * ✓ Framer Motion Ready
 * ✓ Reduced Motion Support
 * ✓ Reusable Variants
 * ✓ Consistent Animation Timing
 * ✓ Production Ready
 * ============================================================================
 */

import { useReducedMotion } from "framer-motion";

/* ============================================================================
   Hook
============================================================================ */

export default function useScrollAnimation() {
  const prefersReducedMotion = useReducedMotion();

  const viewport = {
    once: true,
    amount: 0.2
  };

  const container = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: prefersReducedMotion
          ? 0
          : 0.12
      }
    }
  };

  const item = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0,
      y: prefersReducedMotion ? 0 : 24
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: prefersReducedMotion
          ? 0
          : 0.65,

        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const fade = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0
    },

    visible: {
      opacity: 1,

      transition: {
        duration: prefersReducedMotion
          ? 0
          : 0.55
      }
    }
  };

  const slideLeft = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0,
      x: prefersReducedMotion ? 0 : -40
    },

    visible: {
      opacity: 1,
      x: 0,

      transition: {
        duration: prefersReducedMotion
          ? 0
          : 0.65,

        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const slideRight = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0,
      x: prefersReducedMotion ? 0 : 40
    },

    visible: {
      opacity: 1,
      x: 0,

      transition: {
        duration: prefersReducedMotion
          ? 0
          : 0.65,

        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const scale = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0,
      scale: prefersReducedMotion ? 1 : 0.96
    },

    visible: {
      opacity: 1,
      scale: 1,

      transition: {
        duration: prefersReducedMotion
          ? 0
          : 0.55
      }
    }
  };

  return {
    prefersReducedMotion,

    viewport,

    container,

    item,

    fade,

    slideLeft,

    slideRight,

    scale
  };
}