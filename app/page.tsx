"use client";

import { useEffect, useState } from "react";
import {
   Mail, MapPin, ArrowUp, X, FileText, Menu, Code2, Wrench, Lightbulb, Trophy, Medal,
  Palette, GraduationCap, Monitor, Bot, ShieldCheck, Check, Phone, User, Sparkles,
  ArrowRight, ExternalLink, Send, Calendar
} from "lucide-react";
import DocumentViewerModal, { type ViewerDoc } from "../components/DocumentViewerModal";
import {
  PROFILE, ABOUT, FORM_ENDPOINT, NAV, SKILL_GROUPS, SERVICES, PROJECTS, EDUCATION,
  CERTIFICATES, ARTICLES, ACHIEVEMENTS, type Project
} from "../lib/data";

// Custom Brand SVG Icons
type IconProps = { size?: number };
const IconGithub = ({ size = 24 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
);
const IconLinkedin = ({ size = 24 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
);

// Theme Colors & Shared Class Presets
const RED = "#e8434a", RED_DARK = "#c9333a", NAVY = "#0b1324", HERO_BG = "#0f2329";
const ext = { target: "_blank", rel: "noreferrer" };
const wrap = "mx-auto max-w-6xl px-5";
const grid = "grid [&>*]:min-w-0 gap-6";
const pill = "rounded-full border px-3 py-1 text-xs";
const inputCls = "w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#e8434a] focus:ring-2 focus:ring-[#e8434a]/20";

const HERO_ROLES = [
  "CS APPLICANT",
  "AI PROJECT BUILDER",
  "TECH EXPLORER",
] as const;

// Rotating Typing Effect Hook for Hero Headline
function useRotatingTyping(words: readonly string[], typeSpeed = 85, pause = 1600) {
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    const delay = !deleting && charIdx === word.length ? pause : deleting ? 45 : typeSpeed;
    const id = setTimeout(() => {
      if (!deleting && charIdx < word.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === word.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setWordIdx((i) => (i + 1) % words.length);
      }
    }, delay);
    return () => clearTimeout(id);
  }, [words, wordIdx, charIdx, deleting, typeSpeed, pause]);

  return words[wordIdx].slice(0, charIdx);
}

// Reusable Section Heading Component
function SectionTitle({ title, sub, light = false }: { title: string; sub?: string; light?: boolean }) {
  return (
    <div className="mb-8 text-center sm:mb-12">
      <h2 className={`text-2xl font-semibold sm:text-3xl md:text-4xl ${light ? "text-white" : "text-slate-900"}`}>{title}</h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-[#e8434a] to-[#ff8a65]" />
      {sub && <p className={`mx-auto mt-4 max-w-xl text-sm leading-relaxed ${light ? "text-slate-300" : "text-slate-500"}`}>{sub}</p>}
    </div>
  );
}

// Image Component with Fallback Placeholder
function SafeImage({ src, alt, label, className = "", contain = false }: { src: string; alt: string; label?: string; className?: string; contain?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-600 text-center text-white ${className}`}>
        <span className="px-4 text-sm font-medium opacity-90">{label ?? alt}</span>
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`${contain ? "object-contain" : "object-cover"} ${className}`} />;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState<"All" | Project["category"]>("All");
  const [viewerDoc, setViewerDoc] = useState<ViewerDoc | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const typedRole = useRotatingTyping(HERO_ROLES);
  const eraseBgLive = PROJECTS.find((p) => p.title.includes("EraseBG"))?.live || "https://erasebg-web.app";

  const heroSocials = [
    { Ic: IconGithub, href: PROFILE.github, label: "GitHub" },
    { Ic: IconLinkedin, href: PROFILE.linkedin, label: "LinkedIn" },
    { Ic: Mail, href: `mailto:${PROFILE.email}`, label: "Email" },
    { Ic: Phone, href: `tel:${PROFILE.phone}`, label: "Phone" },
  ];

  // Track active section in viewport, scroll position & Escape key
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(([, id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const onScroll = () => setScrolled(window.scrollY > 500);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setViewerDoc(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Contact Form Validation & Submission
  const canSend = form.name.trim() && /^\S+@\S+\.\S+$/.test(form.email) && form.message.trim().length > 5;

  const sendMessage = async () => {
    if (!canSend) return;
    try {
      setStatus("sending");
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, _subject: `Portfolio message from ${form.name}` }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="min-h-screen scroll-smooth overflow-x-clip bg-white text-slate-800 antialiased">
      {/* Top Contact Info Bar */}
      <div className="hidden text-xs text-white sm:block" style={{ background: RED_DARK }}>
        <div className={`${wrap} flex items-center justify-between gap-4 py-2`}>
          <span className="flex min-w-0 items-center gap-2"><Mail size={14} /> {PROFILE.email}</span>
          <a href={`tel:${PROFILE.phone}`} className="flex items-center gap-2"><Phone size={14} /> {PROFILE.phoneLabel}</a>
          <span className="flex min-w-0 items-center gap-2"><MapPin size={14} /> {PROFILE.location}</span>
        </div>
      </div>

      {/* Sticky Header & Navigation */}
      <header className="sticky top-0 z-50 shadow-md" style={{ background: RED }}>
        <div className={`${wrap} flex items-center justify-between py-3.5`}>
          <a href="#home" className="text-2xl font-bold tracking-tight text-white">Haris<span className="text-white/60">.</span></a>
          <nav className="hidden items-center gap-1 xl:flex">
            {NAV.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={`rounded px-3 py-2 text-sm font-medium transition ${active === id ? "bg-white/20 text-white" : "text-white/85 hover:text-white"}`}>{label}</a>
            ))}
            <a href="#contact" className="ml-3 rounded bg-white px-4 py-2 text-sm font-semibold transition hover:bg-slate-100" style={{ color: RED }}>Hire Me</a>
          </nav>
          <button className="cursor-pointer rounded p-1 text-white xl:hidden" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="flex max-h-[calc(100vh-4rem)] flex-col overflow-y-auto border-t border-white/20 px-5 pb-4 xl:hidden">
            {NAV.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className={`py-2.5 text-sm font-medium ${active === id ? "text-white" : "text-white/80"}`}>{label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-2 rounded bg-white px-4 py-2.5 text-center text-sm font-semibold" style={{ color: RED }}>Hire Me</a>
          </nav>
        )}
      </header>

      {/* Hero Section (Full-Bleed hero.png Background + Single-Line Typing Text) */}
      <section
        id="home"
        className="relative flex min-h-[480px] scroll-mt-16 items-center overflow-hidden text-white md:min-h-[440px] lg:min-h-0 lg:aspect-[2.18/1]"
        style={{ backgroundColor: HERO_BG }}
      >
        {/* Full-Width Background Portrait Image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PROFILE.heroPhoto}
          alt={PROFILE.name}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[28%_top] md:object-center"
        />

        {/* Subtle Dark Gradient Overlay for Crisp Text Readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09181d]/95 via-[#09181d]/70 to-[#09181d]/35 md:bg-gradient-to-r md:from-transparent md:via-[#09181d]/35 md:to-[#09181d]/85" />

        {/* Top-Right Circular Social Links */}
        <div className="absolute inset-x-0 top-5 z-20">
          <div className={`${wrap} flex items-center justify-end gap-2`}>
            {heroSocials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                {...(s.href.startsWith("http") ? ext : {})}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/85 backdrop-blur-sm transition hover:border-[#e8434a] hover:bg-[#e8434a] hover:text-white"
              >
                <s.Ic size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Right-Aligned Hero Content (Left side kept open for Portrait) */}
        <div className={`${wrap} relative z-10 flex w-full items-center pt-16 pb-12 md:py-0`}>
          <div className="hidden md:block md:w-[46%]" />
          <div className="w-full md:w-[54%] md:pl-6 lg:pl-10">
            <p className="text-xs font-bold tracking-[0.22em] text-white/80 uppercase sm:text-sm">
              {PROFILE.name}
            </p>
            <h1 className="mt-2.5 whitespace-nowrap text-[21px] font-extrabold tracking-tight text-white uppercase sm:text-3xl md:text-[26px] lg:text-[38px] xl:text-[46px]">
              I&apos;M {typedRole}
              <span className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-1 animate-pulse bg-[#e8434a]" />
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-200 sm:text-base">
              {PROFILE.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-md px-6 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-lg shadow-red-500/25 transition hover:brightness-110 sm:text-sm"
                style={{ background: RED }}
              >
                Learn More
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-6 py-3 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-sm transition hover:bg-white/20 sm:text-sm"
              >
                Projects <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className={`${wrap} scroll-mt-16 py-14 sm:py-20`}>
        <div className="grid [&>*]:min-w-0 items-start gap-8 md:grid-cols-[320px_1fr] md:gap-12">
          <div className="mx-auto w-full max-w-xs overflow-hidden rounded-lg shadow-lg">
            <div className="h-[380px] bg-slate-100"><SafeImage src={PROFILE.aboutPhoto} alt={PROFILE.name} className="h-full w-full object-top" /></div>
            <div className="p-5 text-white" style={{ background: RED }}>
              <p className="text-lg font-semibold">{PROFILE.name}</p>
              <p className="text-sm text-white/90">{PROFILE.role}</p>
              <div className="mt-4 flex gap-2">
                {[
                  { Ic: IconGithub, href: PROFILE.github, label: "GitHub", color: "#181717" },
                  { Ic: IconLinkedin, href: PROFILE.linkedin, label: "LinkedIn", color: "#0A66C2" },
                  { Ic: Mail, href: `mailto:${PROFILE.email}`, label: "Email", color: "#EA4335" },
                ].map((s) => (
                  <a key={s.href} href={s.href} aria-label={s.label} {...ext} className="flex h-9 w-9 items-center justify-center rounded-full transition hover:scale-105" style={{ backgroundColor: s.color }}><s.Ic size={16} /></a>
                ))}
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl md:text-4xl">About Me</h2>
            <div className="mt-3 h-[3px] w-14 rounded" style={{ background: RED }} />
            <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
              {ABOUT.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { Ic: User, k: "Name", v: PROFILE.name },
                { Ic: MapPin, k: "Location", v: "District Mohmand, Pakistan" },
                { Ic: GraduationCap, k: "Education", v: "FSc Computer Science" },
                { Ic: Sparkles, k: "Interests", v: "Computer Science, AI and Software Development" },
              ].map(({ Ic, k, v }) => (
                <li key={k} className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#e8434a]"><Ic size={20} /></span>
                  <div className="min-w-0"><p className="text-xs text-slate-400">{k}</p><p className="text-sm font-semibold text-slate-800">{v}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What I Do / Services Section */}
      <section className="bg-slate-50 py-14 sm:py-20">
        <div className={wrap}>
          <SectionTitle title="What I Do" sub="Areas I am interested in and actively learning." />
          <div className={`${grid} md:grid-cols-3`}>
            {SERVICES.map((s, n) => {
              const Ic = [Monitor, Bot, ShieldCheck][n];
              const tags = [["HTML & CSS", "React", "Next.js"], ["AI Coding Assistants", "Debugging", "Learning"], ["Computer Systems", "Cybersecurity", "Digital Tools"]][n];
              return (
                <div key={s.title} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-[#e8434a] hover:shadow-xl">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#e8434a] transition group-hover:bg-[#e8434a] group-hover:text-white"><Ic size={26} /></span>
                  <h3 className="mt-6 text-xl font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{s.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                    {tags.map((t) => <li key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{t}</li>)}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`${wrap} scroll-mt-16 py-14 sm:py-20`}>
        <SectionTitle title="My Skills" sub="Technologies and tools I have explored through learning and practical projects." />
        <div className={`${grid} md:grid-cols-3`}>
          {SKILL_GROUPS.map((g, n) => {
            const Ic = [Code2, Wrench, Lightbulb][n];
            return (
              <div key={g.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl">
                <div className="flex items-center gap-3 px-6 py-5 text-white" style={{ background: NAVY }}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ background: RED }}><Ic size={20} /></span>
                  <h3 className="font-semibold">{g.title}</h3>
                </div>
                <ul className="divide-y divide-slate-100 px-6 py-2">
                  {g.items.map((i) => (
                    <li key={i} className="flex items-center gap-3 py-3 text-sm text-slate-700">
                      <Check size={16} className="shrink-0 text-[#e8434a]" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="scroll-mt-16 bg-slate-50 py-14 sm:py-20">
        <div className={wrap}>
          <SectionTitle title="My Recent Projects" sub="A few projects I have worked on while learning and exploring technology." />
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {(["All", "AI", "Excel"] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition ${filter === f ? "text-white shadow" : "border border-slate-300 bg-white text-slate-600 hover:border-slate-400"}`} style={filter === f ? { background: RED } : undefined}>{f}</button>
            ))}
          </div>
          <div className={`${grid} md:grid-cols-2 lg:grid-cols-3`}>
            {PROJECTS.filter((p) => filter === "All" || p.category === filter).map((p) => (
              <article key={p.title} className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-md transition hover:shadow-xl">
                <div className="relative min-h-32 overflow-hidden bg-slate-100 md:h-52 md:min-h-0">
                  <SafeImage src={p.image} alt={p.title} className="h-auto min-h-32 w-full transition duration-500 group-hover:scale-105 md:h-full md:min-h-0" />
                  <div className="absolute inset-0 hidden flex-col items-center justify-center gap-3 opacity-0 transition focus-within:opacity-100 group-hover:opacity-100 md:flex" style={{ background: "rgba(232,67,74,.93)" }}>
                    <p className="px-3 text-center text-lg font-semibold text-white">{p.title}</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {p.live && <a href={p.live} {...ext} className="rounded bg-white px-4 py-2 text-xs font-semibold" style={{ color: RED }}><span className="inline-flex items-center gap-1.5"><ExternalLink size={14} />Live Demo</span></a>}
                      {p.github && <a href={p.github} {...ext} className="rounded border border-white px-4 py-2 text-xs font-semibold text-white">GitHub</a>}
                      <button
                        type="button"
                        onClick={() => setViewerDoc({ title: p.title, subtitle: p.date, src: p.pdf, allowDownload: true })}
                        className="cursor-pointer rounded border border-white bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
                      >
                        <span className="inline-flex items-center gap-1.5"><FileText size={14} />Project PDF</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-slate-400">{p.date}</p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => <span key={t} className={pill} style={{ borderColor: RED, color: RED }}>{t}</span>)}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-sm font-semibold">
                    {p.live && <a href={p.live} {...ext} className="inline-flex items-center gap-1.5" style={{ color: RED }}><ExternalLink size={14} />Live Demo</a>}
                    {p.github && <a href={p.github} {...ext} className="inline-flex items-center gap-1.5 text-slate-700"><IconGithub size={14} />GitHub</a>}
                    <button
                      type="button"
                      onClick={() => setViewerDoc({ title: p.title, subtitle: p.date, src: p.pdf, allowDownload: true })}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-slate-700 transition hover:text-[#e8434a]"
                    >
                      <FileText size={14} />Project PDF
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    {/* Education Section */}
      <section id="education" className={`${wrap} scroll-mt-16 py-14 sm:py-20`}>
        <SectionTitle title="My Education" sub="My academic background and qualifications." />

        <div
          className={`${grid} ${
            EDUCATION.length >= 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"
          }`}
        >
          {EDUCATION.map((e) => (
            <article
              key={e.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Navy Header Bar (Matches Skills Section) */}
              <div
                className="flex items-center justify-between gap-3 px-6 py-4 text-white"
                style={{ background: NAVY }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: RED }}
                  >
                    <GraduationCap size={20} />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Qualification
                  </span>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  {e.period}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
                    {e.title}
                  </h3>
                  <p className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-slate-600">
                    <MapPin size={16} className="mt-0.5 shrink-0 text-[#e8434a]" />
                    <span className="min-w-0 [overflow-wrap:anywhere]">{e.place}</span>
                  </p>
                </div>

                {/* Result Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Trophy size={15} className="text-[#e8434a]" />
                    Result
                  </span>
                  <span
                    className="rounded-md bg-red-50 px-3 py-1 text-sm font-bold [overflow-wrap:anywhere]"
                    style={{ color: RED_DARK }}
                  >
                    {e.result}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certificates Section (White Background, 3-Column Grid, Red Theme) */}
      <section id="certificates" className="scroll-mt-16 border-t border-slate-100 bg-white py-14 sm:py-20">
        <div className={wrap}>
          <SectionTitle title="My Certificates" sub="Courses I completed during my learning journey." />
          <div className={`${grid} md:grid-cols-2 lg:grid-cols-3`}>
            {CERTIFICATES.map((c) => {
              const openCertPdf = () =>
                setViewerDoc({
                  title: c.title,
                  subtitle: `${c.issuer} · ${c.date}`,
                  src: c.pdf,
                  allowDownload: false,
                });

              return (
                <article
                  key={c.title}
                  className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div onClick={openCertPdf} className="relative min-h-32 cursor-pointer overflow-hidden bg-slate-50 md:h-52 md:min-h-0">
                    <SafeImage src={c.image} alt={c.title} label="Certificate preview" className="h-auto min-h-32 w-full transition duration-500 group-hover:scale-105 md:h-full md:min-h-0" />
                  </div>
                  <div className="h-[3px] w-full" style={{ background: RED }} />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm text-slate-500">{c.issuer} · {c.date}</p>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug text-slate-900">{c.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">{c.about}</p>
                    <button
                      type="button"
                      onClick={openCertPdf}
                      className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                      style={{ background: RED }}
                    >
                      <FileText size={16} />
                      View Certificate
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Screen PDF Viewer Modal (Projects & Certificates) */}
      {viewerDoc && <DocumentViewerModal doc={viewerDoc} onClose={() => setViewerDoc(null)} />}

      {/* Academic Achievements Section */}
      <section id="achievements" className={`${wrap} scroll-mt-16 py-14 sm:py-20`}>
        <SectionTitle title="Academic Achievements" sub="Positions I earned in studies and competitions." />
        <div className={`${grid} md:grid-cols-3`}>
          {ACHIEVEMENTS.map((a, n) => {
            const Ic = [Trophy, Medal, Palette][n];
            return (
              <div key={a.title} className="rounded-xl border border-slate-200 border-t-4 border-t-[#e8434a] bg-white p-6 text-center shadow-sm">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-white" style={{ background: NAVY }}><Ic size={24} /></span>
                <p className="mt-4 text-2xl font-bold" style={{ color: RED }}>{a.rank}</p>
                <h3 className="mt-1 font-semibold text-slate-900">{a.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{a.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technical Publication Section */}
      <section id="articles" className="scroll-mt-16 bg-slate-50 py-14 sm:py-20">
        <div className={wrap}>
          <SectionTitle title="Technical Publication" sub="A report documenting how I built EraseBG." />
          {ARTICLES.map((a) => (
            <article key={a.title} className="grid items-center overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid-cols-[420px_1fr]">
              <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                <SafeImage src={a.image} alt={a.title} className="h-full w-full" />
              </div>
              <div className="min-w-0 p-6 sm:p-10">
                <h3 className="text-xl font-bold leading-snug text-slate-900 sm:text-2xl">{a.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{a.summary}</p>
                <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
                  {[["Author", PROFILE.name], ["Document Type", a.level], ["Platform", a.read]].map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-slate-50 p-4"><dt className="text-xs text-slate-400">{k}</dt><dd className="mt-1 font-semibold text-slate-900">{v}</dd></div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={a.pdf} {...ext} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110" style={{ background: RED }}><FileText size={16} /> View Publication</a>
                  <a href={eraseBgLive} {...ext} className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900"><span className="inline-flex items-center gap-2">Try EraseBG <ExternalLink size={15} /></span></a>
                </div>
                <p className="mt-5 text-xs text-slate-400 [overflow-wrap:anywhere]">DOI: <a href={a.pdf} {...ext} className="underline">{a.pdf}</a></p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GitHub / Code Section (Hero-Matched Dark Surface) */}
      <section className={`${wrap} py-14 sm:py-20`}>
        <div className="relative overflow-hidden rounded-2xl p-8 text-center text-white shadow-lg sm:p-12" style={{ background: HERO_BG }}>
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white">
              <IconGithub size={22} />
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">GitHub / Code</h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              My project code is available on GitHub. You can explore my repositories to see how my projects are built and follow my progress as I continue learning.
            </p>
            <a href={PROFILE.github} {...ext} className="mt-2 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110" style={{ background: RED }}>
              <IconGithub size={16} /> Visit My GitHub
            </a>
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="scroll-mt-16 bg-slate-50 py-14 sm:py-20">
        <div className={wrap}>
          <SectionTitle title="Contact Me" sub="Have a question, an opportunity, or want to connect? Feel free to send me a message." />
          <div className="grid [&>*]:min-w-0 gap-8 md:grid-cols-2 md:gap-10">
            <div className="space-y-4">
              {[
                { Ic: Mail, l: "Email", v: PROFILE.email, href: `mailto:${PROFILE.email}`, color: "#EA4335" },
                { Ic: Phone, l: "Phone", v: PROFILE.phoneLabel, href: `tel:${PROFILE.phone}`, color: "#16a34a" },
                { Ic: IconGithub, l: "GitHub", v: "github.com/professorharis", href: PROFILE.github, color: "#181717" },
                { Ic: IconLinkedin, l: "LinkedIn", v: "linkedin.com/in/harisxdev", href: PROFILE.linkedin, color: "#0A66C2" },
                { Ic: MapPin, l: "Location", v: PROFILE.location, href: undefined, color: RED },
              ].map((c) => {
                const body = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white" style={{ background: c.color }}><c.Ic size={18} /></span>
                    <span className="min-w-0">
                      <span className="block text-xs text-slate-400">{c.l}</span>
                      <span className="block text-sm font-medium text-slate-800 [overflow-wrap:anywhere]">{c.v}</span>
                    </span>
                  </>
                );
                return c.href ? (
                  <a key={c.l} href={c.href} {...(c.href.startsWith("http") ? ext : {})} className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm transition hover:shadow-md">
                    {body}
                  </a>
                ) : (
                  <div key={c.l} className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm">
                    {body}
                  </div>
                );
              })}
            </div>
            <div className="space-y-4 rounded-lg bg-white p-4 shadow-md sm:p-6">
              {([["name", "Your Name", "text", "Enter your full name"], ["email", "Your Email", "email", "you@example.com"]] as const).map(([key, label, type, hint]) => (
                <label key={key} className="block text-sm font-medium text-slate-700">
                  {label}
                  <input type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={hint} className={`${inputCls} mt-1.5`} />
                </label>
              ))}
              <label className="block text-sm font-medium text-slate-700">
                Message
                <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can I help you?" className={`${inputCls} mt-1.5`} />
              </label>
              <button onClick={sendMessage} disabled={!canSend || status === "sending"} className="w-full cursor-pointer rounded-md px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50" style={{ background: RED }}>
                <span className="inline-flex items-center gap-2"><Send size={16} />{status === "sending" ? "Sending..." : "Send Message"}</span>
              </button>
              <p aria-live="polite" className="min-h-5 text-center text-sm">
                {status === "sent" && <span className="text-green-700">Thanks! Your message was sent. I&apos;ll reply soon.</span>}
                {status === "error" && <span className="text-red-700">Something went wrong. Please email me directly at {PROFILE.email}.</span>}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-white" style={{ background: NAVY }}>
        <div className={`${wrap} flex flex-col items-center justify-between gap-3 py-6 text-sm sm:flex-row`}>
          <p className="text-slate-400">© 2026 {PROFILE.name}. All rights reserved.</p>
          <div className="flex gap-4 text-slate-300">
            <a href={PROFILE.github} {...ext} className="hover:text-white">GitHub</a>
            <a href={PROFILE.linkedin} {...ext} className="hover:text-white">LinkedIn</a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-white">Email</a>
            <a href={`tel:${PROFILE.phone}`} className="hover:text-white">Phone</a>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {scrolled && (
        <a href="#home" aria-label="Back to top" className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg transition hover:brightness-110 sm:bottom-6 sm:right-6" style={{ background: RED }}>
          <ArrowUp size={20} />
        </a>
      )}
    </main>
  );
}