import type { CSSProperties } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpenCheck,
  BriefcaseBusiness,
  GitBranch,
  GraduationCap,
  Mail,
  Sparkles,
  Trophy,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { LocalPortrait } from "./components/LocalPortrait";
import { MotionRuntime } from "./components/MotionRuntime";
import { Reveal } from "./components/Reveal";
import { SiteNav } from "./components/SiteNav";
import { projects, type Project } from "./projects/data";

const marqueeRoles = [
  "Full-Stack Developer",
  "IT Network Support",
  "React Developer",
  "Laravel Developer",
  "Supabase Builder",
  "Web Developer",
];

const aboutStatementText =
  "Bachelor of Science in Computer Science graduate skilled in building responsive, database-driven web applications using React, Next.js, Tailwind CSS, JavaScript, PHP, Laravel, and Supabase.";

const stack = [
  {
    name: "HTML",
    note: "Semantic Markup",
    icon: SiHtml5,
    color: "#e34f26",
  },
  {
    name: "CSS",
    note: "Responsive Styling",
    icon: SiCss,
    color: "#1572b6",
  },
  {
    name: "JavaScript",
    note: "Web Scripting Language",
    icon: SiJavascript,
    color: "#f7df1e",
  },
  {
    name: "TypeScript",
    note: "Typed JavaScript",
    icon: SiTypescript,
    color: "#3178c6",
  },
  {
    name: "React",
    note: "Frontend UI Library",
    icon: SiReact,
    color: "#61dafb",
  },
  {
    name: "Next.js",
    note: "React Framework",
    icon: SiNextdotjs,
    color: "#ffffff",
  },
  {
    name: "Tailwind CSS",
    note: "Utility-First Styling",
    icon: SiTailwindcss,
    color: "#38bdf8",
  },
  {
    name: "PHP",
    note: "Server-Side Scripting",
    icon: SiPhp,
    color: "#777bb4",
  },
  {
    name: "Laravel",
    note: "Backend Web Framework",
    icon: SiLaravel,
    color: "#ff2d20",
  },
  {
    name: "Supabase",
    note: "Auth, Storage, and Realtime",
    icon: SiSupabase,
    color: "#3ecf8e",
  },
  {
    name: "MySQL",
    note: "Relational Database",
    icon: SiMysql,
    color: "#4479a1",
  },
  {
    name: "PostgreSQL",
    note: "Relational Database",
    icon: SiPostgresql,
    color: "#4169e1",
  },
  {
    name: "Vercel",
    note: "Deployment Platform",
    icon: SiVercel,
    color: "#ffffff",
  },
  {
    name: "GitHub",
    note: "Repository Hosting",
    icon: SiGithub,
    color: "#ffffff",
  },
  {
    name: "Git",
    note: "Version Control",
    icon: SiGit,
    color: "#f05032",
  },
] satisfies Array<{
  name: string;
  note: string;
  icon: IconType;
  color: string;
}>;

const journey = [
  {
    year: "2026",
    title: "Bachelor of Science in Computer Science Graduate",
    detail:
      "Graduated Cum Laude with a BS in Computer Science, backed by hands-on experience in full-stack web development, IT support, networking, and database-driven application development.",
    tags: ["BSCS", "Cum Laude", "Full-Stack Development", "Web Development", "Networking"],
    icon: GraduationCap,
  },
  {
    year: "2026",
    title: "Tiny Tech Thesis Recognition",
    detail:
      "Co-developed Tiny Tech as an undergraduate thesis project and earned 3rd Place at Engineering Exhibit 2026, plus a Certificate of Recognition for research and innovation.",
    tags: ["Tiny Tech", "Engineering Exhibit", "Innovation"],
    icon: Trophy,
  },
  {
    year: "2025",
    title: "IT Network Support Intern",
    detail:
      "Gained professional IT support and networking experience at Tech2Go Strategic IT Solutions while continuing to build practical full-stack web systems.",
    tags: ["Tech2Go", "IT Support", "Networking", "Professional Experience", "Web Development"],
    icon: BriefcaseBusiness,
  },
];

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className="preview-screen screenshot-screen">
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        unoptimized
        sizes="(min-width: 1024px) 980px, calc(100vw - 48px)"
        className="project-screenshot"
      />
    </div>
  );
}

function AboutStatementLetters({ text }: { text: string }) {
  let letterIndex = 0;
  const words = text.split(" ");

  return (
    <>
      {words.map((word, wordIndex) => (
        <span className="about-word" key={`${word}-${wordIndex}`}>
          {Array.from(word).map((letter) => {
            const currentIndex = letterIndex;
            letterIndex += 1;

            return (
              <span
                className="about-letter"
                data-letter-index={currentIndex}
                key={`${letter}-${currentIndex}`}
              >
                {letter}
              </span>
            );
          })}
          {wordIndex < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <main className="motion-page min-h-screen overflow-hidden bg-[#020202] text-[#f7f7f2]">
      <MotionRuntime />
      <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50">
        <a
          href="#home"
          className="site-logo pointer-events-auto fixed left-6 top-6 font-display text-2xl font-bold text-white"
        >
          JCP
        </a>
        <SiteNav />
      </header>

      <section
        id="home"
        data-section="home"
        className="hero-section relative isolate min-h-screen overflow-hidden px-6 pt-24"
      >
        <div className="hero-light-field absolute inset-0 -z-20" />
        <div className="mx-auto grid min-h-[calc(100svh-6rem)] w-full max-w-[1120px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_388px]">
          <div className="hero-copy-block pb-8 lg:mt-[-4rem]">
            <p className="hero-kicker mb-6 text-xl font-bold text-white/70">
              Hello, I&apos;m
            </p>
            <h1
              aria-label="Jonas Cyrus Ponpon"
              className="hero-name font-display text-5xl font-bold uppercase leading-[0.98] text-white sm:text-6xl lg:text-7xl"
            >
              <span>Jonas</span>
              <span>Cyrus</span>
              <span>Ponpon</span>
            </h1>
            <div className="hero-role mt-8 text-3xl font-light leading-tight text-white/82 sm:text-4xl lg:text-5xl">
              <span className="typing-role">Full-Stack Web Developer</span>
            </div>
            <p className="hero-summary mt-8 max-w-2xl text-base leading-8 text-white/68 sm:text-lg">
              I specialize in building responsive, full-stack web applications and digital solutions. My focus is on creating secure, scalable, and user-friendly systems that deliver real-world value.
            </p>
            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#work"
                className="button-pop inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 font-black text-[#050505] transition hover:-translate-y-0.5 hover:bg-[#12d7c6]"
              >
                View Projects
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="button-pop inline-flex items-center justify-center gap-2 rounded-md border border-white/16 bg-white/[0.06] px-6 py-3.5 font-black text-white transition hover:-translate-y-0.5 hover:bg-white/12"
              >
                Contact Me
                <Mail size={19} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="portrait-enter relative mx-auto w-full max-w-[388px] lg:mt-[6.75rem] lg:self-start">
            <div className="pc-card portrait-card reference-photo-card relative aspect-[388/540] overflow-hidden rounded-[30px] bg-[#06162c]">
              <LocalPortrait />
            </div>
          </div>
        </div>
        <p className="welcome-line absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-center text-sm font-semibold text-white/54 md:block">
          Welcome to my Portfolio Website
        </p>
      </section>

      <section className="marquee-shell bg-[#020202] py-10">
        <div className="marquee-track flex min-w-max whitespace-nowrap font-display text-2xl font-bold uppercase leading-none text-white sm:text-4xl">
          {[...marqueeRoles, ...marqueeRoles].map((role, index) => (
            <span key={`${role}-${index}`} className="mx-5 inline-flex items-center gap-5">
              {role}
              <Sparkles className="text-[#b47cff]" size={30} aria-hidden="true" />
            </span>
          ))}
        </div>
      </section>

      <section id="work" className="project-section relative px-6 pb-32 pt-4">
        <div className="section-light-field absolute inset-x-0 top-0 -z-10 h-[38rem]" />
        <div className="mx-auto max-w-[980px]">
          <Reveal className="text-center" variant="up">
            <h2 className="font-display text-4xl font-bold uppercase leading-tight text-white sm:text-5xl lg:text-7xl">
              Web Development Projects
            </h2>
            <div className="mx-auto mt-4 h-1 w-28 rounded-full bg-white" />
          </Reveal>

          <div className="mt-14 space-y-20">
            {projects.map((project, index) => (
              <Reveal
                as="article"
                key={project.name}
                delay={index * 100}
                variant="up"
                className="project-showcase"
              >
                <a
                  href={project.href}
                  target={project.external ? "_blank" : undefined}
                  rel={project.external ? "noreferrer" : undefined}
                  aria-label={`${project.name}: ${project.actionLabel}`}
                  className="project-card-link project-frame group relative block overflow-hidden rounded-[40px] border border-white/10 bg-black shadow-2xl shadow-black"
                  style={
                    {
                      "--project-accent": project.accent,
                      "--project-accent-two": project.accentTwo,
                    } as CSSProperties
                  }
                >
                  <ProjectPreview project={project} />
                  <div className="project-shade absolute inset-0" />
                  <div className="project-topline absolute left-8 top-7 flex items-center gap-3 text-xs font-black uppercase text-white/72">
                    <span>{project.year}</span>
                    <span className="h-1 w-1 rounded-full bg-white/60" />
                    <span>{project.label}</span>
                  </div>
                  <div className="project-cta absolute right-8 top-7 text-right">
                    <span>{project.status}</span>
                    <strong>
                      {project.actionLabel}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </strong>
                  </div>
                  <div className="project-title absolute bottom-8 left-8 right-8">
                    <p className="text-sm font-semibold text-white/68">
                      {project.type}
                    </p>
                    <h3 className="mt-2 font-display text-4xl font-bold uppercase leading-none text-white sm:text-5xl lg:text-6xl">
                      {project.name}
                    </h3>
                  </div>
                </a>

                <div className="project-copy mx-auto mt-6 grid max-w-[900px] gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <p className="text-lg leading-8 text-white/72">
                      {project.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.recognition.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.055] px-3 py-2 text-xs font-bold text-white/76"
                        >
                          <Trophy size={14} aria-hidden="true" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    {project.details.map((detail) => (
                      <p key={detail} className="border-l border-white/14 pl-4 text-sm leading-7 text-white/58">
                        {detail}
                      </p>
                    ))}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-bold text-white/66"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        data-section="about"
        className="about-section relative isolate overflow-hidden bg-black/60 px-6 py-32 backdrop-blur-sm"
      >
        <div className="section-light-field about-light absolute inset-x-0 top-0 -z-10 h-[36rem]" />
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center" variant="scale">
            <h2 className="font-display text-5xl font-bold uppercase leading-tight sm:text-6xl lg:text-7xl">
              About Me
            </h2>
          </Reveal>
          <Reveal className="mx-auto mt-14 max-w-5xl text-center" variant="up" delay={120}>
            <p
              aria-label={aboutStatementText}
              className="about-statement font-display text-xl font-bold uppercase leading-[1.38] sm:text-2xl lg:text-4xl"
            >
              <AboutStatementLetters text={aboutStatementText} />
            </p>
            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-white/64">
              I gained professional experience as an IT Network Support Intern
              at Tech2Go Strategic IT Solutions and practical development
              experience through full-stack projects across education,
              e-commerce, airline booking, and lost-and-found management.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="stack" className="relative bg-[#020202] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center" variant="up">
            <h2 className="font-display text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
              TECHSTACK
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stack.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Reveal
                  as="article"
                  key={tool.name}
                  delay={index * 70}
                  variant="up"
                  className="tool-card group rounded-md border border-white/10 bg-white/[0.045] p-5 transition"
                >
                  <div className="flex items-center gap-4">
                    <span className="tool-icon inline-flex h-12 w-12 items-center justify-center rounded-md text-white">
                      <Icon
                        size={24}
                        color={tool.color}
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <h3 className="text-xl font-black text-white">{tool.name}</h3>
                      <p className="mt-1 text-sm text-white/52">{tool.note}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="experience" className="journey-section relative bg-[#020202] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal variant="left">
            <p className="mb-4 flex items-center gap-2 text-sm font-black uppercase text-[#12d7c6]">
              <BookOpenCheck size={17} aria-hidden="true" />
              Journey
            </p>
            <h2 className="max-w-5xl font-display text-4xl font-bold uppercase leading-tight sm:text-5xl lg:text-6xl">
              Learning, building, and refining.
            </h2>
          </Reveal>

          <div className="timeline mt-14 space-y-14">
            {journey.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  as="article"
                  key={`${item.year}-${item.title}`}
                  delay={index * 100}
                  variant="up"
                  className="timeline-item grid gap-7 lg:grid-cols-[0.32fr_0.08fr_1fr]"
                >
                  <h3 className="font-display text-5xl font-bold text-white">{item.year}</h3>
                  <div className="timeline-rail hidden lg:flex">
                    <span className="timeline-dot">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="timeline-card rounded-md border border-white/10 bg-white/[0.045] p-6">
                    <h4 className="text-2xl font-black text-white">{item.title}</h4>
                    <p className="mt-3 max-w-3xl text-base leading-8 text-white/64">
                      {item.detail}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/[0.07] px-3 py-1.5 text-xs font-bold text-white/66">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" data-section="contact" className="relative px-5 py-24 sm:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(155,92,255,0.22),transparent_38%),linear-gradient(180deg,#050505,#080808)]" />
        <Reveal className="mx-auto max-w-5xl text-center" variant="scale">
          <p className="mb-4 flex items-center justify-center gap-2 text-sm font-black uppercase text-[#12d7c6]">
            <GraduationCap size={17} aria-hidden="true" />
            Get in touch
          </p>
          <h2 className="text-5xl font-black uppercase leading-[0.9] sm:text-6xl lg:text-8xl">
            Let&apos;s build something useful.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/66">
            I&apos;m open to project feedback, entry-level web development
            roles, IT support opportunities, and collaborations around
            practical digital products.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="mailto:jonasponpon73@gmail.com"
              className="button-pop inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-4 font-black text-[#050505] transition hover:-translate-y-0.5 hover:bg-[#12d7c6]"
            >
              Email me
              <Mail size={19} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/jonas-cyrus-o-ponpon-79117a3b2/"
              target="_blank"
              rel="noreferrer"
              className="button-pop inline-flex items-center justify-center gap-2 rounded-md border border-white/14 bg-white/[0.06] px-6 py-4 font-black text-white transition hover:-translate-y-0.5 hover:bg-white/12"
            >
              LinkedIn
              <FaLinkedin size={19} aria-hidden="true" />
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="button-pop inline-flex items-center justify-center gap-2 rounded-md border border-white/14 bg-white/[0.06] px-6 py-4 font-black text-white transition hover:-translate-y-0.5 hover:bg-white/12"
            >
              GitHub
              <GitBranch size={19} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
