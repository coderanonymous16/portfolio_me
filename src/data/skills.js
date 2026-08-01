/**
 * ============================================================================
 * File: skills.js
 * Version: 1.0.0
 * Status: Stable
 *
 * Portfolio Skill Database
 *
 * This file acts as the single source of truth for all technical skills.
 * New skills should only be added here.
 *
 * ============================================================================
 */

import {
  Code2,
  Brain,
  Globe,
  Database,
  GitBranch,
  Cpu,
  Terminal,
  GraduationCap
} from "lucide-react";

const skills = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: Code2,

    description:
      "Languages I use for software development and problem solving.",

    items: [
      {
        name: "Python",
        level: 90,
        featured: true
      },

      {
        name: "C/C++",
        level: 75,
        featured: true
      },

      {
        name: "JavaScript",
        level: 80,
        featured: true
      },

      {
        name: "HTML5",
        level: 90
      },

      {
        name: "CSS3",
        level: 85
      }
    ]
  },

  {
    id: "machine-learning",
    title: "Machine Learning",

    icon: Brain,

    description:
      "Libraries and tools used for data analysis, machine learning and computer vision.",

    items: [
      {
        name: "Scikit-learn",
        level: 85,
        featured: true
      },

      {
        name: "Pandas",
        level: 88,
        featured: true
      },

      {
        name: "NumPy",
        level: 84
      },

      {
        name: "Matplotlib",
        level: 75
      },

      {
        name: "OpenCV",
        level: 82,
        featured: true
      }
    ]
  },

  {
    id: "web",

    title: "Web Development",

    icon: Globe,

    description:
      "Building responsive frontend and backend web applications.",

    items: [
      {
        name: "React",
        level: 80,
        featured: true
      },

      {
        name: "Node.js",
        level: 78
      },

      {
        name: "Express.js",
        level: 76
      },

      {
        name: "MongoDB",
        level: 75
      }
    ]
  },

  {
    id: "developer-tools",

    title: "Developer Tools",

    icon: GitBranch,

    description:
      "Tools used during development and collaboration.",

    items: [
      {
        name: "Git",
        level: 80
      },

      {
        name: "GitHub",
        level: 82
      },

      {
        name: "VS Code",
        level: 90
      },

      {
        name: "Postman",
        level: 75
      },

      {
        name: "MongoDB Compass",
        level: 72
      }
    ]
  },

  {
    id: "core-cs",

    title: "Computer Science",

    icon: Cpu,

    description:
      "Core computer science subjects I continue to strengthen.",

    items: [
      {
        name: "Data Structures & Algorithms",
        level: 78,
        featured: true
      },

      {
        name: "Object-Oriented Programming",
        level: 82
      },

      {
        name: "DBMS",
        level: 76
      },

      {
        name: "Operating Systems",
        level: 72
      },

      {
        name: "Computer Networks",
        level: 70
      }
    ]
  },

  {
    id: "currently-learning",

    title: "Currently Learning",

    icon: GraduationCap,

    description:
      "Technologies I'm actively studying and applying.",

    items: [
      {
        name: "Deep Learning",
        level: 45,
        featured: true
      },

      {
        name: "FastAPI",
        level: 40,
        featured: true
      }
    ]
  }
];

/* ============================================================================
   Featured Skills
============================================================================ */

export const featuredSkills = skills.flatMap(
  (category) =>
    category.items.filter(
      (skill) => skill.featured
    )
);

/* ============================================================================
   Skill Categories
============================================================================ */

export const skillCategories =
  skills.map((category) => ({
    id: category.id,
    title: category.title
  }));

export default skills;