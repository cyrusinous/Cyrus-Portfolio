export type Project = {
  slug: string;
  name: string;
  year: string;
  type: string;
  label: string;
  status: string;
  actionLabel: string;
  summary: string;
  details: string[];
  recognition: string[];
  stack: string[];
  accent: string;
  accentTwo: string;
  image: string;
  imageAlt: string;
  href: string;
  external: boolean;
  hasDetailPage: boolean;
  availability?: string;
  metrics?: Array<{
    label: string;
    value: string;
  }>;
};

export const projects = [
  {
    slug: "unifind",
    name: "UniFind",
    year: "2026",
    type: "University Lost-and-Found Management Platform",
    label: "Full-Stack Project",
    status: "Live deployment",
    actionLabel: "Open live site",
    summary:
      "A university lost-and-found platform that lets users report lost or found items, upload images, search listings, submit claims, and receive item-match alerts.",
    details: [
      "Implemented database-driven workflows for profiles, items, claims, messages, notifications, and item matching.",
      "Built protected data access with Supabase Row Level Security, real-time updates, image storage, and notification flows.",
      "Deployed with Next.js, Supabase, PostgreSQL, Supabase Auth, and Vercel.",
    ],
    recognition: ["Secure recovery workflows", "Real-time item-match alerts"],
    stack: [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Supabase Auth",
      "Vercel",
      "RLS",
      "Realtime",
    ],
    accent: "#e00012",
    accentTwo: "#12d7c6",
    image: "/project-unifind.png",
    imageAlt: "UniFind campus lost-and-found landing page with floating report cards.",
    href: "https://unifind-cyrus.vercel.app/",
    external: true,
    hasDetailPage: false,
  },
  {
    slug: "trendywear",
    name: "TrendyWear",
    year: "2026",
    type: "Full-Stack E-Commerce Platform",
    label: "Commerce System",
    status: "Live deployment",
    actionLabel: "Open live site",
    summary:
      "A full-featured online shopping platform for customers and store administrators, covering product discovery, secure transactions, order tracking, and inventory operations.",
    details: [
      "Implemented authentication, profile management, cart, wishlist, reviews, product search, filtering, variations, and stock visibility.",
      "Integrated PayRex payments with GCash and PayMaya support plus secure webhook verification.",
      "Built admin tools for product management, inventory monitoring, fulfillment status updates, and sales reporting.",
    ],
    recognition: ["Payment gateway integration", "Admin inventory and reporting"],
    stack: [
      "Laravel",
      "PHP",
      "MySQL",
      "Supabase",
      "JavaScript",
      "Tailwind CSS",
      "PayRex API",
      "Webhooks",
    ],
    accent: "#d90416",
    accentTwo: "#f59e0b",
    image: "/project-trendywear.png",
    imageAlt: "TrendyWear product listing page with filters and apparel cards.",
    href: "https://trendy-wear-retailers.vercel.app/",
    external: true,
    hasDetailPage: false,
  },
  {
    slug: "airpointment",
    name: "Airpointment",
    year: "2026",
    type: "Airline Booking and Travel Management System",
    label: "Full-Stack Project",
    status: "In active development",
    actionLabel: "View project details",
    summary:
      "A full-stack airline booking web application supporting flight search, fare bundles, passenger forms, seat selection, baggage add-ons, booking references, and ticket generation.",
    details: [
      "Built booking, payment, cancellation, seat hold, ticket record, fare availability, and booking status workflows.",
      "Implemented protected user access, input validation, Supabase Auth, REST APIs, and Laravel backend processes.",
      "Developed admin features for organizations, airports, aircraft, seats, routes, flights, fares, bookings, and role-based airline operations.",
    ],
    recognition: ["Role-based airline operations", "Booking and ticket workflows"],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
      "PHP",
      "Supabase Auth",
      "REST APIs",
    ],
    accent: "#23c4ff",
    accentTwo: "#ff9f43",
    image: "/project-airpointment.png",
    imageAlt: "Airpointment airline booking hero screen with flight search controls.",
    href: "/projects/airpointment",
    external: false,
    hasDetailPage: true,
    availability:
      "Airpointment is still in development, so the public version is not open yet. This page documents the current scope, booking flow, and system features while the app is being refined.",
    metrics: [
      { label: "Core flow", value: "Flight booking" },
      { label: "User access", value: "Protected" },
      { label: "Backend", value: "Laravel APIs" },
    ],
  },
  {
    slug: "tiny-tech",
    name: "Tiny Tech",
    year: "2025",
    type: "Visual-Based Learning Platform for Python Fundamentals",
    label: "Thesis Research Project",
    status: "Deployment expired",
    actionLabel: "View project details",
    summary:
      "A web-based educational platform for beginners aged 12-17 that teaches Python fundamentals through drag-and-drop visual coding, quizzes, instant feedback, progress tracking, and gamified module progression.",
    details: [
      "Built structured learning modules, interactive coding activities, XP, leaderboards, and learner progress tracking.",
      "Integrated Pyodide for in-browser Python execution, Google Authentication API, PHP, MySQL, HTML, CSS, and JavaScript.",
      "Validated through ISO 25010 evaluation with strong usability, reliability, and satisfaction results.",
    ],
    recognition: [
      "3rd Place, Engineering Exhibit 2026",
      "Certificate of Recognition for outstanding research and innovation",
    ],
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "MySQL",
      "Pyodide",
      "Google Auth API",
    ],
    accent: "#5b4bff",
    accentTwo: "#facc15",
    image: "/project-tiny-tech.png",
    imageAlt: "Tiny Tech dashboard showing leaderboard, progress metrics, and learning path.",
    href: "/projects/tiny-tech",
    external: false,
    hasDetailPage: true,
    availability:
      "Tiny Tech's previous deployment has expired, so this project page keeps the thesis work visible until it is redeployed.",
    metrics: [
      { label: "Audience", value: "Ages 12-17" },
      { label: "Recognition", value: "3rd Place" },
      { label: "Runtime", value: "Pyodide" },
    ],
  },
] satisfies Project[];

export const detailProjects = projects.filter((project) => project.hasDetailPage);

export function getProjectBySlug(slug: string) {
  return detailProjects.find((project) => project.slug === slug);
}
