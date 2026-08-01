/**
 * ============================================================================
 * File: projects.js
 * Version: 1.0.0
 * Status: Stable
 *
 * Portfolio Project Database
 *
 * Single source of truth for all portfolio projects.
 * Add, edit or remove projects only from this file.
 * ============================================================================
 */

const projects = [
  {
    id: 1,

    slug: "bengaluru-house-price-prediction",

    title: "Bengaluru House Price Prediction",

    featured: true,

    category: "Machine Learning",

    status: "Completed",

    duration: "Jun 2026 - Aug 2026",

    shortDescription:
      "Machine learning model for predicting Bengaluru house prices using data preprocessing, feature engineering and regression algorithms.",

    description:
      "Developed an end-to-end machine learning pipeline for house price prediction. Performed extensive preprocessing, feature engineering and model comparison to achieve reliable prediction performance.",

    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib"
    ],

    github: "#",

    liveDemo: "",

    image: "/projects/bengaluru-house-price.png",

    accent: "amber",

    metrics: [
      "Regression Models",
      "Feature Engineering",
      "GridSearchCV"
    ],

    highlights: [
      "Cleaned and preprocessed housing dataset.",

      "Removed outliers using domain-specific logic.",

      "Applied Label Encoding and One-Hot Encoding.",

      "Compared Linear Regression, Decision Tree and Random Forest.",

      "Selected best model using GridSearchCV."
    ]
  },

  {
    id: 2,

    slug: "cinewatch-ai-movie-recommendation",

    title: "CineWatch — AI Movie Recommendation System",

    featured: true,

    category: "Full Stack",

    status: "Completed",

    duration: "Aug 2025 - Nov 2025",

    shortDescription:
      "AI-powered movie discovery platform using TMDB API and Gemini API.",

    description:
      "Built a modern movie recommendation platform with intelligent search, real-time movie discovery and responsive interface.",

    techStack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Tailwind CSS",
      "TMDB API",
      "Gemini API"
    ],

    github: "#",

    liveDemo: "#",

    image: "/projects/cinewatch.png",

    accent: "green",

    metrics: [
      "AI Search",
      "TMDB API",
      "Responsive UI"
    ],

    highlights: [
      "Integrated TMDB API for movie discovery.",

      "Implemented AI-powered search using Gemini API.",

      "Created responsive glassmorphism interface.",

      "Added favourites and search history.",

      "Stored user preferences using localStorage."
    ]
  },

  {
    id: 3,

    slug: "human-face-detection",

    title: "Human Face Detection System",

    featured: false,

    category: "Computer Vision",

    status: "Completed",

    duration: "Aug 2024 - Dec 2024",

    shortDescription:
      "Real-time face detection using OpenCV and Haar Cascade classifiers.",

    description:
      "Implemented a computer vision application capable of detecting faces from webcam streams and static images using OpenCV.",

    techStack: [
      "Python",
      "OpenCV",
      "Haar Cascade",
      "Computer Vision"
    ],

    github: "#",

    liveDemo: "",

    image: "/projects/face-detection.png",

    accent: "amber",

    metrics: [
      "Real-Time Detection",
      "Webcam",
      "Image Processing"
    ],

    highlights: [
      "Detected human faces in real time.",

      "Supported webcam and image inputs.",

      "Implemented live bounding boxes.",

      "Worked with Haar Cascade classifiers.",

      "Built complete image processing pipeline."
    ]
  }
];

/* ============================================================================
   Featured Projects
============================================================================ */

export const featuredProjects =
  projects.filter(
    (project) => project.featured
  );

/* ============================================================================
   Categories
============================================================================ */

export const projectCategories = [
  "All",

  ...new Set(
    projects.map(
      (project) => project.category
    )
  )
];

/* ============================================================================
   Statistics
============================================================================ */

export const projectStats = {
  totalProjects: projects.length,

  featuredProjects:
    featuredProjects.length,

  categories:
    projectCategories.length - 1
};

export default projects;