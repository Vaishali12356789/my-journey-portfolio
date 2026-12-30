"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Phone,
  Mail,
  GraduationCap,
  Briefcase,
  Code2,
  Sparkles,
  FileDown,
  Award,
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

  // 3 Poses: Standing -> Sitting -> Dancing
  const standingOpacity = useTransform(smooth, [0, 0.22, 0.3], [1, 1, 0]);
  const sittingOpacity = useTransform(smooth, [0.24, 0.32, 0.66, 0.74], [0, 1, 1, 0]);
  const dancingOpacity = useTransform(smooth, [0.7, 0.78, 1], [0, 1, 1]);

  const travelX = useTransform(
    smooth,
    [0, 0.18, 0.34, 0.6, 0.76, 1],
    ["24vw", "24vw", "-26vw", "-26vw", "24vw", "22vw"]
  );

  const bodyY = useTransform(
    smooth,
    [0, 0.24, 0.34, 0.62, 0.74, 0.88, 1],
    [0, 0, 18, 18, -10, 4, 0]
  );

  const sitScale = useTransform(smooth, [0.26, 0.35, 0.62, 0.7], [1, 0.96, 0.96, 1]);
  const danceTilt = useTransform(smooth, [0.72, 0.86, 1], [0, -2.5, 0]);

  const academics = [
    {
      degree: "B.Tech in Artificial Intelligence & Machine Learning",
      institute: "Indore Institute of Science and Technology (IIST)",
      status: "Pursuing",
    },
    {
      degree: "Diploma in Computer Science & Engineering",
      institute: "Technical Foundation",
      status: "Completed",
    },
  ];

  const languagesAndStack = [
    "C",
    "C++",
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "Next.js",
    "Supabase",
    "Git & GitHub",
    "Vercel",
  ];

  const projects = [
    {
      number: "01",
      name: "AroundU",
      badge: "FOUNDER · PRODUCT",
      description:
        "End-to-end digital product concept focused on discovery, usability, and real-world rollout.",
      url: "https://aroundu.app",
    },
    {
      number: "02",
      name: "TerraGuard",
      badge: "SIH 2026 · SELECTED · TEAM LEAD",
      description:
        "AI-enabled landslide early-warning and risk monitoring web prototype (PS 26001).",
      url: "https://terraguard-three.vercel.app",
    },
    {
      number: "03",
      name: "AICTE OneDesk",
      badge: "SIH 2026 · SELECTED · TEAM LEAD",
      description:
        "Role-based grievance management and institutional monitoring portal for students and authorities.",
      url: "https://aicte-onedesk-live.vercel.app",
    },
    {
      number: "04",
      name: "AICTE SecureDeposit",
      badge: "SIH 2026 · SELECTED · TEAM LEAD",
      description:
        "Streamlined security deposit and FDR tracking prototype designed for transparency (PS 26265).",
      url: "#",
    },
    {
      number: "05",
      name: "3 Art Architecture",
      badge: "CLIENT · FREELANCE",
      description:
        "Lead-generation website, Google Business Profile optimization, and digital brand presence.",
      url: "https://3art-architecture-red.vercel.app/",
    },
  ];

  const experiences = [
    {
      role: "Team Leader (Selected Tracks)",
      company: "Smart India Hackathon (SIH) 2026",
      duration: "2026",
      detail:
        "Led cross-functional teams from problem framing and architecture to working prototypes, clearing selection milestones.",
    },
    {
      role: "Web Developer",
      company: "Benfie Consultancy",
      duration: "1 Year",
      detail:
        "Built responsive frontend interfaces, collaborated on client requirements, and shipped production web pages.",
    },
    {
      role: "Freelance Web Developer & Digital Manager",
      company: "3 Art Architecture, Indore",
      duration: "Ongoing",
      detail:
        "Developed the studio website and managed local search visibility, listings, and visual presentation.",
    },
    {
      role: "Internshala Student Partner (ISP)",
      company: "Scholiverse Educare Pvt. Ltd.",
      duration: "2026",
      detail:
        "Drove campus outreach, student engagement, and structured communication initiatives.",
    },
  ];

  const interests = [
    {
      title: "Dance & Choreography",
      note: "Stage formations, cue timing, and expressive movement.",
    },
    {
      title: "Drawing & Illustration",
      note: "Hand-sketched compositions, proportions, and visual storytelling.",
    },
    {
      title: "Video Shooting & Editing",
      note: "Shot planning, pacing, and clean post-production cuts.",
    },
  ];

  const handleDownloadResume = () => {
    window.print();
  };

  return (
    <>
      {/* PRINTABLE A4 RESUME */}
      <section className="hidden bg-white p-10 text-[#171717] print:block">
        <div className="mx-auto max-w-3xl space-y-6">
          <div className="flex items-start justify-between border-b-2 border-[#171717] pb-4">
            <div>
              <h1 className="text-3xl font-black uppercase tracking-tight">Vaishali Pal</h1>
              <p className="mt-1 text-sm font-semibold text-[#E63B2E]">
                Software &amp; Web Developer · AI-ML Engineering Undergraduate
              </p>
            </div>
            <div className="text-right text-xs leading-5 text-black/80">
              <p>{EMAIL}</p>
              <p>+91 {PHONE}</p>
              <p>Indore, Madhya Pradesh</p>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-[#E63B2E]">
              Profile
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-black/80">
              Detail-oriented developer and AI-ML engineering student experienced in leading
              selected Smart India Hackathon (SIH) teams, delivering client websites, and building
              structured Next.js applications.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-[#E63B2E]">
              Education
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              {academics.map((a) => (
                <li key={a.degree}>
                  <span className="font-bold">{a.degree}</span> — {a.institute} ({a.status})
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-[#E63B2E]">
              Technical Skills
            </h2>
            <p className="mt-1.5 text-sm text-black/85">{languagesAndStack.join(" · ")}</p>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-[#E63B2E]">
              Experience &amp; Leadership
            </h2>
            <ul className="mt-2 space-y-2 text-sm">
              {experiences.map((e) => (
                <li key={e.role}>
                  <span className="font-bold">{e.role}</span> · {e.company} ({e.duration}) —{" "}
                  <span className="text-black/75">{e.detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-[#E63B2E]">
              Projects
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              {projects.map((p) => (
                <li key={p.number}>
                  <span className="font-bold">{p.name}</span> [{p.badge}] — {p.description}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-black uppercase tracking-widest text-[#E63B2E]">
              Creative Interests
            </h2>
            <p className="mt-1.5 text-sm text-black/80">
              {interests.map((i) => i.title).join(" · ")}
            </p>
          </div>
        </div>
      </section>

      {/* MAIN PORTFOLIO */}
      <main className="overflow-x-clip bg-[#F5F1E9] text-[#171717] selection:bg-[#E63B2E] selection:text-white print:hidden">
        {/* NAVBAR */}
        <nav className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-black/10 bg-[#F5F1E9]/90 px-6 py-4 backdrop-blur-xl">
          <a href="#about" className="text-2xl font-black">
            VP<span className="text-[#E63B2E]">.</span>
          </a>

          <div className="hidden gap-7 text-xs font-bold uppercase tracking-widest md:flex">
            <a href="#about" className="transition hover:text-[#E63B2E]">About</a>
            <a href="#academics" className="transition hover:text-[#E63B2E]">Academics</a>
            <a href="#skills" className="transition hover:text-[#E63B2E]">Skills</a>
            <a href="#projects" className="transition hover:text-[#E63B2E]">Projects</a>
            <a href="#experience" className="transition hover:text-[#E63B2E]">Experience</a>
            <a href="#interests" className="transition hover:text-[#E63B2E]">Interests</a>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white px-4 py-2.5 text-xs font-bold uppercase text-[#171717] transition hover:border-[#171717] hover:bg-[#171717] hover:text-white"
            >
              <FileDown size={15} />
              Resume PDF
            </button>

            <a
              href="#contact"
              className="rounded-full bg-[#E63B2E] px-5 py-2.5 text-xs font-bold uppercase text-white transition hover:bg-[#171717]"
            >
              CONTACT ↗
            </a>
          </div>
        </nav>

        {/* SCROLL STORY */}
        <section ref={journeyRef} className="relative pt-16">
          <div className="pointer-events-none sticky top-16 z-10 flex h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4">
            <motion.div
              style={{ x: travelX, y: bodyY, scale: sitScale, rotate: danceTilt }}
              className="relative flex h-[68vh] w-[42vw] max-w-[330px] items-end justify-center sm:w-[32vw] lg:w-[24vw]"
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
                src="/images/sitting.png"
                alt="Vaishali sitting"
                style={{ opacity: sittingOpacity }}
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

          <div className="relative z-20 -mt-[calc(100vh-4rem)]">
            {/* 1. CLEAN INTRO */}
            <article id="about" className="flex min-h-screen items-center px-6 py-16">
              <div className="mx-auto w-full max-w-7xl">
                <div className="min-w-0 max-w-[56%] lg:max-w-[48%]">
                  <p className="mb-4 text-xs font-black uppercase tracking-[0.28em] text-[#E63B2E]">
                    PORTFOLIO · 2026
                  </p>

                  <h1 className="text-[clamp(2.8rem,6.5vw,6.4rem)] font-black uppercase leading-[0.86] tracking-[-0.04em]">
                    VAISHALI
                    <span className="block text-[#E63B2E]">PAL.</span>
                  </h1>

                  <p className="mt-6 max-w-md text-sm leading-7 text-black/75 sm:text-base">
                    Web developer and AI-ML engineering undergraduate in Indore, focused on
                    reliable software, clean UI systems, and practical execution.
                  </p>

                  <div className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#E63B2E]">
                    <ArrowDown size={16} />
                    SCROLL TO EXPLORE
                  </div>
                </div>
              </div>
            </article>

            {/* 2. ACADEMICS */}
            <article id="academics" className="flex min-h-screen items-center justify-end px-6 py-16">
              <div className="mx-auto flex w-full max-w-7xl justify-end">
                <div className="min-w-0 w-full max-w-[56%] lg:max-w-[48%]">
                  <p className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#E63B2E]">
                    <GraduationCap size={16} />
                    01 / ACADEMICS
                  </p>

                  <h2 className="text-4xl font-black uppercase leading-[0.9] sm:text-6xl">
                    EDUCATION
                    <span className="block text-[#E63B2E]">BACKGROUND.</span>
                  </h2>

                  <div className="mt-8 space-y-6 border-l-2 border-[#E63B2E] pl-5">
                    {academics.map((item) => (
                      <div key={item.degree}>
                        <p className="text-[11px] font-bold uppercase tracking-widest text-[#E63B2E]">
                          {item.status}
                        </p>
                        <h3 className="mt-1 text-lg font-black uppercase leading-snug">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-sm text-black/65">{item.institute}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* 3. LANGUAGES & TECH */}
            <article id="skills" className="flex min-h-screen items-center px-6 py-16">
              <div className="mx-auto w-full max-w-7xl">
                <div className="min-w-0 max-w-[58%] lg:max-w-[50%]">
                  <p className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#E63B2E]">
                    <Code2 size={16} />
                    02 / LANGUAGES &amp; STACK
                  </p>

                  <h2 className="text-4xl font-black uppercase leading-[0.9] sm:text-6xl">
                    CORE
                    <span className="block text-[#E63B2E]">CAPABILITIES.</span>
                  </h2>

                  <div className="mt-8 flex flex-wrap gap-2.5">
                    {languagesAndStack.map((skill, idx) => (
                      <span
                        key={skill}
                        className={`rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-wider ${
                          idx < 2
                            ? "bg-[#E63B2E] text-white"
                            : "border border-black/15 bg-white text-[#171717]"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* PROJECTS, SIH SELECTION & EXPERIENCE */}
        <section id="projects" className="relative z-30 bg-[#171717] px-6 py-24 text-white">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#E63B2E]">
                  03 / PROJECTS
                </p>
                <h2 className="text-4xl font-black uppercase sm:text-6xl">
                  SHIPPED
                  <span className="block text-[#E63B2E]">WORK.</span>
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90">
                <Award size={15} className="text-[#E63B2E]" />
                SIH 2026 · Team Leader &amp; Selected Tracks
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <a
                  key={project.number}
                  href={project.url}
                  target={project.url === "#" ? undefined : "_blank"}
                  rel={project.url === "#" ? undefined : "noopener noreferrer"}
                  className={`group flex min-h-[220px] flex-col justify-between p-7 transition hover:-translate-y-1 ${
                    i === 0 ? "bg-[#E63B2E]" : "border border-white/15 hover:border-[#E63B2E]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider">
                    <span>
                      {project.number} · {project.badge}
                    </span>
                    {project.url !== "#" && <ArrowUpRight size={18} className="shrink-0" />}
                  </div>

                  <div>
                    <h3 className="text-2xl font-black uppercase">{project.name}</h3>
                    <p className="mt-2 text-sm text-white/80">{project.description}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* EXPERIENCE */}
            <div id="experience" className="mt-20 border-t border-white/15 pt-16">
              <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E63B2E]">
                <Briefcase size={16} />
                04 / EXPERIENCE &amp; LEADERSHIP
              </p>

              <h2 className="mb-10 text-3xl font-black uppercase sm:text-5xl">
                ROLES &amp;
                <span className="text-[#E63B2E]"> OUTCOMES.</span>
              </h2>

              <div className="grid gap-4 md:grid-cols-2">
                {experiences.map((exp) => (
                  <div key={exp.role} className="border border-white/15 bg-white/5 p-6">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#E63B2E]">
                        {exp.company}
                      </p>
                      <span className="text-xs font-semibold text-white/60">{exp.duration}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-black uppercase">{exp.role}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">{exp.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* INTERESTS */}
            <div id="interests" className="mt-20 border-t border-white/15 pt-16">
              <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E63B2E]">
                <Sparkles size={16} />
                05 / CREATIVE INTERESTS
              </p>

              <h2 className="mb-10 text-3xl font-black uppercase sm:text-5xl">
                OUTSIDE
                <span className="text-[#E63B2E]"> CODE.</span>
              </h2>

              <div className="grid gap-4 md:grid-cols-3">
                {interests.map((item) => (
                  <div key={item.title} className="border border-white/15 bg-white/5 p-6">
                    <h3 className="text-lg font-black uppercase">{item.title}</h3>
                    <p className="mt-2 text-sm text-white/75">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative z-30 bg-[#F5F1E9] px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 text-xs font-black uppercase tracking-widest text-[#E63B2E]">
              06 / CONTACT
            </p>

            <h2 className="text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-7xl">
              GET IN
              <span className="block text-[#E63B2E]">TOUCH.</span>
            </h2>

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

              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#E63B2E] px-7 py-4 text-xs font-black uppercase text-white transition hover:bg-[#171717]"
              >
                <FileDown size={16} />
                Resume PDF
              </button>
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-black/15 pt-8">
              <h3 className="text-2xl font-black uppercase">
                VAISHALI PAL<span className="text-[#E63B2E]">.</span>
              </h3>
              <p className="text-xs text-black/45">© 2026 Vaishali Pal</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
