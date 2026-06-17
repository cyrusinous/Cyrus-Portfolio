import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Layers,
  Rocket,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { MotionRuntime } from "../../components/MotionRuntime";
import { Reveal } from "../../components/Reveal";
import { detailProjects, getProjectBySlug } from "../data";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return detailProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project | Jonas Cyrus Ponpon",
    };
  }

  return {
    title: `${project.name} | Jonas Cyrus Ponpon`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main
      className="motion-page project-detail-page min-h-screen overflow-hidden bg-[#020202] text-[#f7f7f2]"
      style={
        {
          "--project-accent": project.accent,
          "--project-accent-two": project.accentTwo,
        } as CSSProperties
      }
    >
      <MotionRuntime />
      <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50">
        <Link
          href="/"
          className="site-logo pointer-events-auto fixed left-6 top-6 font-display text-2xl font-bold text-white"
        >
          JCP
        </Link>
        <nav className="detail-nav pointer-events-auto fixed right-6 top-6 flex items-center gap-2">
          <Link href="/#work">Projects</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </header>

      <section className="project-detail-hero relative isolate min-h-screen overflow-hidden px-6 pb-20 pt-28">
        <div className="hero-light-field absolute inset-0 -z-20" />
        <div className="project-detail-layout mx-auto flex min-h-[calc(100svh-8rem)] w-full max-w-6xl items-center">
          <Reveal className="detail-hero-copy" variant="left">
            <Link
              href="/#work"
              className="detail-back button-pop inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm font-black text-white/78 transition hover:-translate-y-0.5 hover:bg-white/12 hover:text-white"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Web Creations
            </Link>
            <p className="mt-8 inline-flex rounded-full border border-white/12 bg-white/[0.07] px-3 py-1.5 text-xs font-black uppercase text-white/72">
              {project.status}
            </p>
            <h1 className="project-detail-title mt-5 font-display text-5xl font-bold uppercase leading-none text-white sm:text-6xl lg:text-8xl">
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-semibold leading-8 text-white/74">
              {project.type}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/64 sm:text-lg">
              {project.availability}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="button-pop inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 font-black text-[#050505] transition hover:-translate-y-0.5 hover:bg-[var(--project-accent-two)]"
              >
                Ask about this project
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="project-detail-content px-6 pb-28">
        <div className="mx-auto w-full max-w-6xl">
          <div className="project-detail-preview-wrap">
            <Reveal
              className="project-detail-media project-detail-glow relative overflow-hidden rounded-[30px] border border-white/10 bg-black shadow-2xl shadow-black"
              variant="up"
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                unoptimized
                sizes="(min-width: 1024px) 1152px, calc(100vw - 48px)"
                className="project-detail-image"
              />
            </Reveal>
          </div>

          <Reveal
            className="detail-metrics mt-6 grid gap-4 md:grid-cols-3"
            variant="up"
            delay={90}
          >
            {(project.metrics ?? []).map((metric) => (
              <div key={metric.label} className="detail-metric">
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </Reveal>

          <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal as="article" className="detail-panel" variant="up">
              <div className="detail-panel-heading">
                <Layers size={20} aria-hidden="true" />
                <h2>Project Scope</h2>
              </div>
              <p>{project.summary}</p>
              <div className="mt-6 space-y-4">
                {project.details.map((detail) => (
                  <div key={detail} className="detail-check">
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal
              as="article"
              className="detail-panel"
              variant="up"
              delay={120}
            >
              <div className="detail-panel-heading">
                <Trophy size={20} aria-hidden="true" />
                <h2>Highlights</h2>
              </div>
              <div className="detail-highlight-list">
                {project.recognition.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="detail-panel-heading mt-8">
                <ShieldCheck size={20} aria-hidden="true" />
                <h2>Current Status</h2>
              </div>
              <p>{project.availability}</p>
            </Reveal>
          </div>

          <Reveal
            as="article"
            className="detail-panel detail-stack-panel mt-5"
            variant="up"
            delay={180}
          >
            <div className="detail-panel-heading">
              <Code2 size={20} aria-hidden="true" />
              <h2>Technology Stack</h2>
            </div>
            <div className="detail-stack-list">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </Reveal>

          <Reveal
            className="detail-next-step mt-5 rounded-md border border-white/10 bg-white/[0.045] p-6"
            variant="scale"
            delay={220}
          >
            <Rocket size={24} aria-hidden="true" />
            <div>
              <h2 className="text-2xl font-black text-white">Availability Note</h2>
              <p className="mt-2 max-w-4xl text-sm leading-7 text-white/62">
                {project.name} is shown here as a portfolio case study because
                it is not currently available through a public deployment.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
