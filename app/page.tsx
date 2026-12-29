"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Camera,
  Clapperboard,
  Sparkles,
  Palette,
  Music,
  Phone,
  Mail,
} from "lucide-react";

const PHONE = "9131484821";
const EMAIL = "pal.vaishali.2022@gmail.com";

export default function Home() {
  const journeyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    mass: 0.95,
  });

  // Pose windows
  const standingOpacity = useTransform(smooth, [0, 0.14, 0.21], [1, 1, 0]);
  const walkingToSitOpacity = useTransform(smooth, [0.18, 0.23, 0.31, 0.36], [0, 1, 1, 0]);
  const sittingOpacity = useTransform(smooth, [0.33, 0.39, 0.54, 0.60], [0, 1, 1, 0]);
  const walkingProjectsOpacity = useTransform(smooth, [0.57, 0.62, 0.73, 0.78], [0, 1, 1, 0]);
  const dancingOpacity = useTransform(smooth, [0.75, 0.81, 1], [0, 1, 1]);

  // Character travels Right -> Left (for About & Projects) -> Right (for Dance & Art)
  const travelX = useTransform(
    smooth,
    [0, 0.18, 0.33, 0.56, 0.74, 0.88, 1],
    ["24vw", "24vw", "-28vw", "-28vw", "24vw", "20vw", "24vw"]
  );

  // Held facing direction (turns once per walk leg)
  const walkToSeatFace = useTransform(smooth, [0, 0.36, 0.37, 1], [-1, -1, 1, 1]);
  const walkBackFace = useTransform(smooth, [0, 0.74, 0.75, 1], [1, 1, -1, -1]);

  // Stride bob + seat sink + dance groove
  const bodyY = useTransform(
    smooth,
    [0, 0.20, 0.25, 0.30, 0.35, 0.42, 0.56, 0.62, 0.67, 0.72, 0.80, 0.90, 1],
    [0, -7, 3, -7, 2, 18, 18, -6, 3, -6, -10, 4, 0]
  );

  const sitScale = useTransform(
    smooth,
    [0.32, 0.41, 0.56, 0.61],
    [1, 0.96, 0.96, 1]
  );

  const danceTilt = useTransform(
    smooth,
    [0.75, 0.88, 1],
    [0, -2.5, 0]
  );

  // Content animation: glides RIGHT when character goes LEFT, and LEFT when character goes RIGHT
  const heroContentX = useTransform(smooth, [0, 0.2], [0, -24]);
  const aboutContentX = useTransform(smooth, [0.18, 0.36, 0.54], [90, 0, -24]);
  const projectsContentX = useTransform(smooth, [0.46, 0.62, 0.75], [110, 0, -30]);
  const danceContentX = useTransform(smooth, [0.68, 0.82, 1], [-80, 0, 0]);

  const projects = [
    {
      name: "AroundU",
      type: "STARTUP / PRODUCT",
      role: "Founder",
      description: "Building a digital product from idea to execution.",
      url: "https://aroundu.app",
      number: "01",
    },
    {
      name: "TerraGuard",
      type: "SMART INDIA HACKATHON",
      role: "Team Leader",
      description: "AI-powered early-warning and landslide monitoring prototype.",
      url: "https://terraguard-three.vercel.app",
      number: "02",
    },
    {
      name: "AICTE OneDesk",
      type: "SMART INDIA HACKATHON",
      role: "Team Leader",
      description: "Centralized grievance and monitoring platform.",
      url: "https://aicte-onedesk-live.vercel.app",
      number: "03",
    },
    {
      name: "3 Art Architecture",
      type: "CLIENT PROJECT",
      role: "Web Developer & Social Media Manager",
      description: "Website development, social media management and digital presence.",
      url: "https://3art-architecture-red.vercel.app/",
      number: "04",
    },
  ];

  const creativePillars = [
    {
      icon: Music,
      title: "Dance & Rhythm",
      detail: "Stage energy, expressive movement, and musicality.",
    },
    {
      icon: Sparkles,
      title: "Choreography",
      detail: "Formation design, transitions, and crowd pacing.",
    },
    {
      icon: Palette,
      title: "Drawing & Sketching",
      detail: "Hand-drawn concepts, portraits, and visual composition.",
    },
    {
      icon: Clapperboard,
      title: "Video Editing & Shooting",
      detail: "Framing, cuts, and narrative pacing.",
    },
  ];

  const techSkills = [
    { icon: Code2, title: "Web Development" },
    { icon: BrainCircuit, title: "AI & Machine Learning" },
    { icon: Camera, title: "Photography & Shooting" },
    { icon: Sparkles, title: "Entrepreneurship" },
  ];

  return (
    <main className="overflow-x-clip bg-[#F5F1E9] text-[#171717] selection:bg-[#E63B2E] selection:text-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-black/10 bg-[#F5F1E9]/90 px-6 py-4 backdrop-blur-xl">
        <a href="#home" className="text-2xl font-black">
          VP<span className="text-[#E63B2E]">.</span>
        </a>

        <div className="hidden gap-8 text-xs font-bold uppercase tracking-widest md:flex">
          <a href="#about" className="transition hover:text-[#E63B2E]">About</a>
          <a href="#projects" className="transition hover:text-[#E63B2E]">Projects</a>
          <a href="#dance-art" className="transition hover:text-[#E63B2E]">Dance &amp; Art</a>
          <a href="#contact" className="transition hover:text-[#E63B2E]">Contact</a>
        </div>

        <a
          href="#contact"
          className="rounded-full bg-[#E63B2E] px-5 py-2.5 text-xs font-bold uppercase text-white transition hover:bg-[#171717]"
        >
          LET&apos;S TALK ↗
        </a>
      </nav>

      {/* SCROLL STORY */}
      <section id="home" ref={journeyRef} className="relative pt-16">
        {/* STICKY CHARACTER RAIL (Behind content so it never covers text) */}
        <div className="pointer-events-none sticky top-16 z-10 flex h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4">
          <motion.div
            style={{ x: travelX, y: bodyY, scale: sitScale, rotate: danceTilt }}
            className="relative flex h-[70vh] w-[42vw] max-w-[340px] items-end justify-center sm:w-[32vw] lg:w-[25vw]"
          >
            <div className="absolute bottom-[4%] h-[66%] w-full rounded-t-full bg-[#EDB5A2]" />
            <div className="absolute bottom-[3%] h-3 w-[84%] rounded-full bg-black/15 blur-[2px]" />

            <motion.img
              src="/images/standing.png"
              alt="Vaishali standing"
              style={{ opacity: standingOpacity }}
              className="absolute bottom-0 z-10 h-full w-full object-contain object-bottom"
            />
            <motion.img
              src="/images/walking.png"
              alt="Vaishali walking to seat"
              style={{ opacity: walkingToSitOpacity, scaleX: walkToSeatFace }}
              className="absolute bottom-0 z-10 h-full w-full object-contain object-bottom"
            />
            <motion.img
              src="/images/sitting.png"
              alt="Vaishali sitting on seat"
              style={{ opacity: sittingOpacity }}
              className="absolute bottom-0 z-10 h-full w-full object-contain object-bottom"
            />
            <motion.img
              src="/images/walking.png"
              alt="Vaishali walking back"
              style={{ opacity: walkingProjectsOpacity, scaleX: walkBackFace }}
              className="absolute bottom-0 z-10 h-full w-full object-contain object-bottom"
            />
            <motion.img
              src="/images/dancing.png"
              alt="Vaishali dancing"
              style={{ opacity: dancingOpacity }}
              className="absolute bottom-0 z-10 h-full w-full object-contain object-bottom"
            />
          </motion.div>
        </div>

        {/* STORY CONTENT (Always above character rail) */}
        <div className="relative z-20 -mt-[calc(100vh-4rem)]">
          {/* 1. HERO (Character Right -> Content Left) */}
          <article className="flex min-h-screen items-center px-6 py-16">
            <div className="mx-auto w-full max-w-7xl">
              <motion.div style={{ x: heroContentX }} className="min-w-0 max-w-[54%] lg:max-w-[48%]">
                <p className="mb-4 text-xs font-black uppercase tracking-[0.28em] text-[#E63B2E]">
                  PORTFOLIO / 2026
                </p>

                <h1 className="text-[clamp(2.8rem,6.5vw,6.5rem)] font-black uppercase leading-[0.86] tracking-[-0.04em]">
                  VAISHALI
                  <span className="block text-[#E63B2E]">PAL.</span>
                </h1>

                <p className="mt-6 max-w-md text-sm font-bold uppercase leading-relaxed tracking-wider sm:text-base">
                  AI &amp; FULL-STACK DEVELOPER
                  <span className="mt-2 block font-normal normal-case text-black/60">
                    Founder of AroundU · SIH Team Leader · Dancer &amp; Artist
                  </span>
                </p>

                <div className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#E63B2E]">
                  <ArrowDown size={16} />
                  SCROLL TO WALK &amp; SIT
                </div>
              </motion.div>
            </div>
          </article>

          {/* 2. ABOUT (Character Left -> Content animates into Right) */}
          <article id="about" className="flex min-h-screen items-center justify-end px-6 py-16">
            <div className="mx-auto flex w-full max-w-7xl justify-end">
              <motion.div style={{ x: aboutContentX }} className="min-w-0 w-full max-w-[54%] lg:max-w-[48%]">
                <p className="mb-4 text-xs font-black uppercase tracking-widest text-[#E63B2E]">
                  01 / ABOUT ME
                </p>

                <h2 className="text-4xl font-black uppercase leading-[0.9] sm:text-6xl">
                  BEYOND
                  <span className="block text-[#E63B2E]">THE CODE.</span>
                </h2>

                <p className="mt-6 max-w-md text-sm leading-7 text-black/70 sm:text-base">
                  I am Vaishali Pal, a developer, entrepreneur, and creative thinker building
                  products and stories with impact.
                </p>

                <div className="mt-7 space-y-4 border-l-2 border-[#E63B2E] pl-5">
                  <div>
                    <p className="text-xs font-black uppercase">Diploma in Computer Science</p>
                    <p className="mt-1 text-xs text-black/55">Technical foundation</p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase">Benfie Consultancy</p>
                    <p className="mt-1 text-xs text-black/55">1 Year · Web Developer</p>
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase">B.Tech in AI &amp; ML</p>
                    <p className="mt-1 text-xs text-black/55">Currently pursuing</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </article>

          {/* 3. PROJECTS (Character Left -> Content animates into Right) */}
          <article id="projects" className="flex min-h-screen items-center justify-end px-6 py-16">
            <div className="mx-auto flex w-full max-w-7xl justify-end">
              <motion.div style={{ x: projectsContentX }} className="min-w-0 w-full max-w-[56%] lg:max-w-[52%]">
                <p className="mb-4 text-xs font-black uppercase tracking-widest text-[#E63B2E]">
                  02 / MY WORK
                </p>

                <h2 className="text-4xl font-black uppercase leading-[0.9] sm:text-6xl">
                  IDEAS
                  <span className="block text-[#E63B2E]">INTO REALITY.</span>
                </h2>

                <div className="mt-7 space-y-2">
                  {projects.map((project) => (
                    <a
                      key={project.number}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border-b border-black/15 py-4 transition hover:border-[#E63B2E]"
                    >
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#E63B2E]">
                          {project.number} / {project.type}
                        </p>
                        <h3 className="mt-1 text-lg font-black uppercase sm:text-xl">
                          {project.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-black/55">{project.role}</p>
                      </div>
                      <ArrowUpRight size={20} />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </article>

          {/* 4. DANCE, CHOREOGRAPHY & DRAWING (Character Right -> Content Left) */}
          <article id="dance-art" className="flex min-h-screen items-center px-6 py-16">
            <div className="mx-auto w-full max-w-7xl">
              <motion.div style={{ x: danceContentX }} className="min-w-0 max-w-[58%] lg:max-w-[54%]">
                <p className="mb-4 text-xs font-black uppercase tracking-widest text-[#E63B2E]">
                  03 / DANCE · CHOREOGRAPHY · DRAWING
                </p>

                <h2 className="text-4xl font-black uppercase leading-[0.9] sm:text-6xl">
                  MOTION, INK
                  <span className="block text-[#E63B2E]">&amp; STAGE.</span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-black/70 sm:text-base">
                  Beyond code and startups, my creative side lives in dance, choreography,
                  drawing, and video shooting/editing.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {creativePillars.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="border border-black/15 bg-white/80 p-4"
                      >
                        <Icon size={20} className="mb-2.5 text-[#E63B2E]" />
                        <h3 className="text-xs font-black uppercase">{item.title}</h3>
                        <p className="mt-1 text-xs text-black/60">{item.detail}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {techSkills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <div
                        key={skill.title}
                        className="border border-black/10 bg-[#F5F1E9] p-3"
                      >
                        <Icon size={16} className="mb-2 text-[#E63B2E]" />
                        <p className="text-[11px] font-bold uppercase">{skill.title}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </article>
        </div>
      </section>

      {/* PROJECT SHOWCASE */}
      <section className="relative z-30 bg-[#171717] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#E63B2E]">
            SELECTED PROJECTS
          </p>

          <h2 className="mb-12 text-4xl font-black uppercase sm:text-6xl">
            MADE WITH
            <span className="block text-[#E63B2E]">PURPOSE.</span>
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project, i) => (
              <a
                key={project.number}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex min-h-[250px] flex-col justify-between p-8 transition hover:-translate-y-1.5 ${
                  i === 0 ? "bg-[#E63B2E]" : "border border-white/15 hover:border-[#E63B2E]"
                }`}
              >
                <div className="flex justify-between">
                  <span className="text-xs font-bold">
                    {project.number} / {project.type}
                  </span>
                  <ArrowUpRight />
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase text-white/70">
                    {project.role}
                  </p>
                  <h3 className="text-3xl font-black uppercase">{project.name}</h3>
                  <p className="mt-2 max-w-sm text-sm text-white/75">{project.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative z-30 bg-[#F5F1E9] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-black uppercase tracking-widest text-[#E63B2E]">
            LET&apos;S WORK TOGETHER
          </p>

          <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-7xl">
            HAVE AN
            <span className="block text-[#E63B2E]">IDEA?</span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-7 text-black/65">
            Have a project, collaboration, dance set, or visual brief in mind? Reach out directly.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#171717] px-7 py-4 text-xs font-black uppercase text-white transition hover:bg-[#E63B2E]"
            >
              <Mail size={16} />
              {EMAIL}
              <ArrowUpRight size={16} />
            </a>

            <a
              href={`tel:+91${PHONE}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-black/20 bg-white px-7 py-4 text-xs font-black uppercase text-[#171717] transition hover:border-[#E63B2E] hover:text-[#E63B2E]"
            >
              <Phone size={16} />
              +91 {PHONE}
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-black/15 pt-8">
            <h3 className="text-2xl font-black uppercase">
              VAISHALI PAL<span className="text-[#E63B2E]">.</span>
            </h3>

            <div className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-widest">
              <a href={`mailto:${EMAIL}`} className="transition hover:text-[#E63B2E]">
                {EMAIL}
              </a>
              <a href={`tel:+91${PHONE}`} className="transition hover:text-[#E63B2E]">
                {PHONE}
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#E63B2E]"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#E63B2E]"
              >
                LinkedIn
              </a>
            </div>

            <p className="text-xs text-black/40">© 2026 Vaishali Pal</p>
          </div>
        </div>
      </section>
    </main>
  );
}