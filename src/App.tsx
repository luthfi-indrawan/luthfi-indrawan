import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import * as THREE from "three";
import Lottie from "lottie-react";
import { annotate, annotationGroup } from "rough-notation";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
  ExternalLink,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SITE_CONFIG = {
  name: "Luthfi Indrawan",
  role: "Software Engineer & Computer Science Student",
  university: "BINUS University (Jakarta Kemanggisan)",
  // Replace this URL with a local asset such as "/images/luthfi-portrait.jpg" or your own hosted image.
  heroImageUrl:
    "https://xfkluxgdfbddbjcpgzjx.supabase.co/storage/v1/object/public/sources/pp-luthfi.jpeg",
  contact: {
    location: "Jakarta, Indonesia",
    email: "luthfiindrawan218@gmail.com",
    phone: "+62 813-1828-1410",
    whatsappUrl: "https://wa.me/6281318281410",
    github: "https://github.com/luthfi-indrawan",
    linkedin: "https://www.linkedin.com/in/luthfi-indrawan",
  },
};

const LIVE_PROJECTS = [
  {
    number: "01",
    title: "Mahligai WO Catalog",
    description:
      "Interactive digital catalog for Mahligai Wedding Organizer - featuring wedding package lists, concept galleries, and service details in a modern and responsive display.",
    tags: ["React.js", "TypeScript", "Tailwind CSS"],
    demoUrl: "https://kelarinconsulting.github.io/mahligai-wo-catalog/",
    repoUrl: "https://github.com/kelarinconsulting/mahligai-wo-catalog",
    preview: "dashboard",
  },
  {
    number: "02",
    title: "Kopi Teras Rukun",
    description:
      "Modern F&B landing page and interactive ordering catalog for Kopi Teras Rukun, designed with responsive layouts, dynamic menu filtering, and a seamless cart drawer.",
    tags: ["React.js", "TypeScript", "Tailwind CSS"],
    demoUrl: "https://kelarinconsulting.github.io/kopi-teras-rukun/",
    repoUrl: "https://github.com/kelarinconsulting/kopi-teras-rukun",
    preview: "dashboard",
  },
];

const REPO_ONLY_PROJECTS = [
  {
    number: "01",
    previewLabel: "CIVIC TECH & GIS",
    codeTag: "{ LAPORRUTA }",
    slotTitle: "LaporRuta Screenshot",
    slotSubtitle: "public/projects/laporruta.jpg",
    imageUrl: "./laporruta.jpg",
    statusBadge: "ITechnoCup 2026",
    title: "LaporRuta — Public Infrastructure Reporting Platform",
    description:
      "Location-based web application for reporting damaged roads and public facilities, featuring interactive maps, geotagging, tiered moderation, a priority scoring algorithm, and real-time status updates.",
    role: "Fullstack Developer & System Architect",
    tags: [
      "React 19",
      "Vite",
      "Leaflet",
      "Node.js 24",
      "Express",
      "Socket.IO",
      "PostgreSQL",
      "Docker",
    ],
    repoUrl: "https://github.com/luthfi-indrawan/laporruta-itechnocup2026",
    highlights: [
      "Interactive Leaflet map with marker clustering, geotagging, and real-time updates via Socket.IO",
      "Role-Based Access Control (User, Regional Admin, Central Admin) complete with activity logs",
      "Decision-support Priority Algorithm based on upvote count, urgency weight, coordinates, and report age",
      "Structured moderation workflow (Moderation → Verification → Regional Assignment → In Progress → Resolved)",
    ],
  },
  {
    number: "02",
    previewLabel: "COMPETITIVE PROGRAMMING",
    codeTag: "{ OJ LITE }",
    slotTitle: "Online Judge Lite Screenshot",
    slotSubtitle: "public/projects/online-judge-lite.jpg",
    imageUrl: "./online-judge-lite.jpg",
    statusBadge: "FRONTEND + API",
    title: "Online Judge Lite — Automated Code Evaluation Platform",
    description:
      "Web platform for competitive programming and coding labs featuring Monaco Editor (C/C++), a PDF problem viewer, automated verdict polling, a First Blood scoreboard, and bulk CSV user management.",
    role: "Frontend & Integration Engineer",
    tags: [
      "React 19",
      "TypeScript",
      "Vite",
      "Monaco Editor",
      "Axios",
      "Papa Parse",
      "Supabase Storage",
    ],
    repoUrl: "https://github.com/luthfi-indrawan/online-judge-lite",
    highlights: [
      "Integrated problem workspace: PDF problem viewer, C/C++ Monaco Editor, and sample test cases",
      "Real-time submission status polling until final verdict (Accepted, First Blood, Attempted)",
      "Interactive scoreboard matrix and contest group management (UPCOMING, ONGOING, ENDED)",
      "Comprehensive Admin panel for bulk CSV account imports, password resets, and test case uploads",
    ],
  },
  {
    number: "03",
    previewLabel: "AI & MEDIA AUTOMATION",
    codeTag: "{ SUNGCLIP }",
    slotTitle: "SungClip Screenshot",
    slotSubtitle: "public/projects/sungclip.jpg",
    imageUrl: "./sungclip.jpg",
    statusBadge: "CLI & RENDERER",
    title: "SungClip — AI Short Video Clip Generator",
    description:
      "Automated tool for generating short-form video clips from long-form YouTube videos using AI highlight analysis, automated FFmpeg trimming, face tracking, and word-by-word animated subtitles.",
    role: "Creator & Software Engineer",
    tags: [
      "Go (Golang)",
      "TypeScript",
      "Remotion",
      "Python",
      "FFmpeg",
      "yt-dlp",
    ],
    repoUrl: "https://github.com/luthfi-indrawan/SungClip",
    highlights: [
      "End-to-end pipeline: automated YouTube downloads (yt-dlp), audio extraction, and AI transcription (Python)",
      "AI-driven viral moment analysis and precision segment cutting powered by FFmpeg in Go",
      "Automated video rendering via Remotion (TypeScript) complete with aspect ratio cropping and face tracking",
      "Word-by-word animated subtitles with dynamic word highlighting to maximize viewer retention",
    ],
  },
  {
    number: "04",
    previewLabel: "EDTECH & EVENT-DRIVEN",
    codeTag: "{ SIPRESI }",
    slotTitle: "SIPRESI Screenshot",
    slotSubtitle: "public/projects/sipresi.jpg",
    imageUrl: "./sipresi.jpg",
    statusBadge: "GO + REDIS PUB/SUB",
    title: "SIPRESI — Student Merit & Demerit Point Management System",
    description:
      "Event-driven school discipline and achievement management system for tracking student points, homeroom teacher follow-ups, automated warning letter issuance, and academic year auto-promotion.",
    role: "Backend Engineer & System Architect",
    tags: [
      "Go (Golang)",
      "Redis Pub/Sub",
      "MySQL",
      "JWT",
      "Docker",
      "Excel Generator",
    ],
    repoUrl: "https://github.com/codespacedev4/SIPRESI-Services",
    highlights: [
      "Event-driven architecture using Redis Pub/Sub to trigger real-time notifications and warning letter threshold checks",
      "JWT authentication with refresh token rotation and multi-role RBAC (Admin, Homeroom Teacher, Teacher)",
      "Automated bulk grade promotion and 12th-grade graduation triggered by academic year transition events",
      "Bulk student/teacher master data imports via Excel and exportable disciplinary statistical reports",
    ],
  },
  {
    number: "05",
    previewLabel: "INVENTORY & RESOURCE SYSTEM",
    codeTag: "{ SIPALA }",
    slotTitle: "SIPALA Screenshot",
    slotSubtitle: "public/projects/sipala.jpg",
    imageUrl: "./sipala.jpg",
    statusBadge: "40+ REST ENDPOINTS",
    title: "SIPALA — Equipment Lending & Inventory Information System",
    description:
      "Production-grade modular backend platform comprising 10 decoupled services for equipment stock management, borrowing approval workflows, automated late-fee calculation, and activity audit logs.",
    role: "Backend Engineer",
    tags: [
      "Go (Golang)",
      "REST API",
      "JWT Auth",
      "Relational DB",
      "Audit Logging",
    ],
    repoUrl: "https://github.com/lttpiii/services-sipala",
    highlights: [
      "Modular architecture across 10 domain services (Auth, Users, Tools, Borrows, Approvals, Returns, Monitoring, Reports, Logs)",
      "End-to-end borrowing lifecycle management (Draft → Submit → Approval → Return) with real-time stock locking",
      "Automated late-fee calculator and monitoring services for active and overdue loans",
      "Aggregated analytical reporting (loans, returns, fines) complete with an audit trail for every data mutation",
    ],
  },
];
const EXPERIENCE = [
  {
    organization: "PT Softion Gerbang Teknologi Kreatif",
    role: "Research and Development (RnD)",
    date: "Apr 2025 – Nov 2025",
    location: "Jakarta",
    detail:
      "Researched emerging technologies and product architectures; built internal workflow automation apps that accelerated project delivery.",
  },
  {
    organization: "Software Engineer League (SEL)",
    role: "Head of Committee",
    date: "School-wide competition",
    location: "Bekasi",
    detail:
      "Led a cross-functional committee to plan and execute a school-wide software engineering competition.",
  },
  {
    organization: "Algorythm Of Creative (AOC)",
    role: "Administration & Event Coordination",
    date: "Organization experience",
    location: "Bekasi",
    detail:
      "Managed official documentation, proposals, budget tracking, and cross-divisional scheduling.",
  },
];

const EDUCATION = [
  {
    organization: "BINUS University",
    qualification: "B.Sc. in Computer Science — School of Computer Science",
    date: "Sep 2026 – Present · Expected 2030",
    location: "Jakarta Kemanggisan",
  },
  {
    organization: "SMKN 5 Kota Bekasi",
    qualification: "Vocational Diploma in Software Engineering — Best Graduate",
    date: "Jun 2023 – May 2026",
    location: "Bekasi",
  },
];

const STACK = [
  {
    name: "Go (Golang)",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original-wordmark.svg",
  },
  {
    name: "C",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg",
  },
  {
    name: "C++",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "React.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "RESTful APIs",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/openapi/openapi-original.svg",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "MySQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
  },
];

// Minimal self-contained Lottie shape animation. Swap this object for an imported custom .json file when needed.
const NODE_PULSE_ANIMATION = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 64,
  h: 64,
  nm: "Minimal node pulse",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Orbit nodes",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 60, s: [360] },
          ],
        },
        p: { a: 0, k: [32, 32, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          nm: "Orbit",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [34, 34] },
              p: { a: 0, k: [0, 0] },
              nm: "Orbit path",
            },
            {
              ty: "st",
              c: { a: 0, k: [0.45, 0.45, 0.48, 1] },
              o: { a: 0, k: 55 },
              w: { a: 0, k: 1.5 },
              lc: 2,
              lj: 2,
              nm: "Orbit stroke",
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
        {
          ty: "gr",
          nm: "Center node",
          it: [
            {
              ty: "el",
              s: { a: 0, k: [8, 8] },
              p: { a: 0, k: [0, 0] },
              nm: "Center",
            },
            {
              ty: "fl",
              c: { a: 0, k: [0.09, 0.09, 0.1, 1] },
              o: { a: 0, k: 100 },
              r: 1,
              nm: "Fill",
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0] },
              a: { a: 0, k: [0, 0] },
              s: { a: 0, k: [100, 100] },
              r: { a: 0, k: 0 },
              o: { a: 0, k: 100 },
              sk: { a: 0, k: 0 },
              sa: { a: 0, k: 0 },
            },
          ],
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
      bm: 0,
    },
  ],
};

function SplitWordReveal({
  children,
  as: Tag = "h2",
  className = "",
  trigger = true,
}: {
  children: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  trigger?: boolean;
}) {
  const root = useRef<HTMLHeadingElement | null>(null);
  const words = useMemo(() => children.trim().split(/\s+/), [children]);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const ctx = gsap.context(() => {
      const targets =
        element.querySelectorAll<HTMLElement>(".split-word-inner");
      if (!targets?.length) return;
      gsap.fromTo(
        targets,
        { y: "100%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 0.85,
          stagger: 0.045,
          ease: "power3.out",
          scrollTrigger: trigger
            ? { trigger: root.current, start: "top 86%", once: true }
            : undefined,
        },
      );
    }, element);
    return () => ctx.revert();
  }, [trigger, children]);

  return (
    <Tag ref={root} className={className} aria-label={children}>
      {words.map((word, index) => (
        <span
          className="split-word"
          key={`${word}-${index}`}
          aria-hidden="true"
        >
          <span className="split-word-inner inline-block">{word}</span>
        </span>
      ))}
    </Tag>
  );
}

function VantaHero() {
  const host = useRef<HTMLDivElement>(null);
  const effect = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      try {
        const module = await import("vanta/dist/vanta.net.min");
        if (cancelled || !host.current) return;
        const NET = module.default;
        effect.current = NET({
          el: host.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color: 0xd4d4d8,
          backgroundColor: 0xfafafa,
          points: 8.0,
          maxDistance: 18.0,
          spacing: 18.0,
          showDots: true,
        });
      } catch {
        // The alabaster CSS background remains as a safe fallback if WebGL is unavailable.
      }
    };
    void init();
    return () => {
      cancelled = true;
      effect.current?.destroy();
      effect.current = null;
    };
  }, []);

  return (
    <div
      ref={host}
      className="absolute inset-0 -z-0 overflow-hidden bg-[#FAFAFA]"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FAFAFA]" />
    </div>
  );
}

function RoughMark({
  children,
  type = "highlight",
  className = "",
}: {
  children: React.ReactNode;
  type?: "highlight" | "underline";
  className?: string;
}) {
  const target = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!target.current) return;
    const mark = annotate(target.current, {
      type,
      color: type === "highlight" ? "#FEF08A" : "#18181B",
      animate: true,
      animationDuration: 850,
      iterations: 1,
      strokeWidth: type === "highlight" ? 1.8 : 1.7,
      padding: type === "highlight" ? 2 : 3,
    });
    const group = annotationGroup([mark]);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          group.show();
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(target.current);
    return () => {
      observer.disconnect();
      mark.remove();
    };
  }, [type]);
  return (
    <span ref={target} className={className}>
      {children}
    </span>
  );
}

function BrowserPreview({ variant, url }: { variant: string; url?: string }) {
  // Jika url valid (bukan example.com), tampilkan live website via iframe
  const hasLiveUrl = url && !url.includes("example.com");

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
      {/* Top Browser Bar */}
      <div className="flex items-center gap-2 border-b border-zinc-200 bg-white px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
        </div>
        <div className="ml-2 flex-1 truncate rounded bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
          {hasLiveUrl ? url.replace(/^https?:\/\//, "") : `${variant}.preview`}
        </div>
      </div>

      {/* Viewport Area */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FBF8F3]">
        {hasLiveUrl ? (
          <div className="pointer-events-none h-[250%] w-[250%] origin-top-left scale-[0.4]">
            <iframe
              src={url}
              title={`Preview ${url}`}
              loading="lazy"
              className="h-full w-full border-0"
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        ) : (
          /* Fallback UI mockup lama jika URL masih example.com */
          <div className="flex h-full items-center justify-center font-mono text-xs text-zinc-400">
            {variant.toUpperCase()} MOCKUP
          </div>
        )}
      </div>
    </div>
  );
}

function RepoMediaPreview({
  project,
}: {
  project: (typeof REPO_ONLY_PROJECTS)[number];
}) {
  const [imgError, setImgError] = useState(false);
  // Menyesuaikan otomatis jika website portfolio di-deploy ke subpath GitHub Pages
  const resolvedSrc = project.imageUrl;

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950">
      {/* Status Badge Pojok Kanan Atas */}
      <span className="absolute right-3 top-3 z-10 rounded-full border border-white/15 bg-zinc-900/80 px-2.5 py-1 font-mono text-[10px] tracking-wider text-zinc-100 backdrop-blur-sm">
        {project.statusBadge}
      </span>

      {!imgError ? (
        <img
          src={resolvedSrc}
          alt={project.slotTitle}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        /* Placeholder rapi otomatis tampil jika foto belum ditaruh di public/projects/ */
        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] p-6 text-center">
          <span className="font-mono text-xs tracking-widest text-emerald-400">
            {project.codeTag}
          </span>
          <p className="mt-2 text-sm font-medium text-zinc-200">
            {project.slotTitle}
          </p>
          <p className="mt-1 rounded bg-zinc-900 px-2.5 py-1 font-mono text-[10px] text-zinc-400">
            {project.slotSubtitle}
          </p>
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof LIVE_PROJECTS)[number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -3 }}
      className="project-card group"
    >
      <BrowserPreview variant={project.preview} url={project.demoUrl} />
      <div className="flex items-center justify-between pt-6 font-mono text-[10px] tracking-wider text-zinc-400">
        <span>APPLICATION / {project.number}</span>
        <span>LIVE PREVIEW</span>
      </div>
      <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#111111]">
        {project.title}
      </h3>
      <p className="mt-2 min-h-[3.5rem] max-w-xl text-sm leading-6 text-[#52525B]">
        {project.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="tech-tag">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-zinc-100 pt-4 font-mono text-[11px]">
        <a
          className="link-action"
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
        >
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Live Demo <ArrowUpRight size={13} />
        </a>
        <a
          className="link-action"
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
        >
          GitHub Repo <ArrowUpRight size={13} />
        </a>
      </div>
    </motion.article>
  );
}

function RepoCard({
  project,
  index,
}: {
  project: (typeof REPO_ONLY_PROJECTS)[number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.07 }}
      whileHover={{ y: -3 }}
      className="project-card group flex flex-col justify-between"
    >
      <div>
        <RepoMediaPreview project={project} />

        {/* Kicker: Number & Domain */}
        <div className="mt-6 flex items-center justify-between font-mono text-[10px] tracking-wider text-zinc-400">
          <span>REPOSITORY / {project.number}</span>
          <span>{project.previewLabel}</span>
        </div>

        {/* Title */}
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#111111]">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-2 text-sm leading-6 text-[#52525B]">
          {project.description}
        </p>

        {/* Key Highlights */}
        <ul className="mt-4 space-y-1.5 border-l-2 border-zinc-200 pl-3.5 text-xs leading-5 text-zinc-600">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {/* Tech Stack Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer: Role & GitHub Link */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
        <span className="font-mono text-[10px] text-zinc-400">
          {project.role}
        </span>
        <a
          className="link-action font-mono text-[11px]"
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
        >
          View Source on GitHub <ArrowUpRight size={13} />
        </a>
      </div>
    </motion.article>
  );
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      onClick={() => void copy()}
      className="copy-button"
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <>
          <Check size={13} /> Copied
        </>
      ) : (
        <>
          <Copy size={13} /> Copy
        </>
      )}
    </button>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const roughTitleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!roughTitleRef.current) return;
    const underline = annotate(roughTitleRef.current, {
      type: "underline",
      color: "#18181B",
      strokeWidth: 1.8,
      padding: 4,
      animate: true,
      animationDuration: 900,
    });
    const group = annotationGroup([underline]);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          group.show();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(roughTitleRef.current);
    return () => {
      observer.disconnect();
      underline.remove();
    };
  }, []);

  const navLinks = [
    ["Live Demos", "#live-demos"],
    ["Repositories", "#repositories"],
    ["Background", "#background"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAFAFA] text-[#111111]">
      <header className="sticky top-0 z-50 border-b border-[#E4E4E7] bg-[#FAFAFA]/95 backdrop-blur-sm">
        <nav
          className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
          aria-label="Main navigation"
        >
          <a
            href="#home"
            className="font-mono text-[15px] font-semibold tracking-tight"
          >
            luthfi-indrawan.dev<span className="text-zinc-400">_</span>
          </a>
          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="nav-link">
                {label}
              </a>
            ))}
            <span className="h-4 w-px bg-zinc-200" />
            <a
              href={SITE_CONFIG.contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-500 transition hover:text-zinc-950"
            >
              <Github size={17} />
            </a>
            <a
              href={SITE_CONFIG.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-500 transition hover:text-zinc-950"
            >
              <Linkedin size={17} />
            </a>
          </div>
          <button
            className="rounded-md p-2 text-zinc-700 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-zinc-200 bg-[#FAFAFA] px-5 py-4 lg:hidden">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm text-zinc-600"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        <section id="home" className="relative isolate">
          <VantaHero />
          <div className="relative z-10 mx-auto grid min-h-[690px] max-w-7xl grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-24">
            <div className="lg:col-span-7">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-3 py-1.5">
                <Lottie
                  animationData={NODE_PULSE_ANIMATION}
                  loop
                  autoplay
                  className="h-5 w-5"
                />
                <span className="text-xs text-zinc-600">
                  Computer Science @ BINUS University
                </span>
              </div>
              <div className="overflow-hidden">
                <SplitWordReveal
                  as="h1"
                  className="max-w-3xl text-[clamp(3.4rem,8vw,6.8rem)] font-semibold leading-[0.98] tracking-[-0.075em]"
                >
                  {SITE_CONFIG.name}
                </SplitWordReveal>
              </div>
              <p className="mt-8 max-w-2xl text-base leading-8 text-[#52525B] sm:text-lg">
                Software Engineer focused on{" "}
                <RoughMark>backend systems</RoughMark>, RESTful APIs, and
                internal <RoughMark>workflow automation</RoughMark>. Former
                R&amp;D at PT Softion Gerbang Teknologi Kreatif.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#live-demos"
                  className="inline-flex items-center gap-2 rounded-md bg-[#18181B] px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-700"
                >
                  Explore Work <ArrowDown size={15} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white/70 px-5 py-3 text-sm font-medium text-zinc-800 transition hover:border-zinc-500 hover:bg-white"
                >
                  Contact Me <ArrowDownRight size={15} />
                </a>
              </div>
              <div className="mt-14 flex items-center gap-3 font-mono text-[10px] tracking-[0.12em] text-zinc-400">
                <span className="h-px w-8 bg-zinc-300" /> SCROLL TO EXPLORE{" "}
                <span className="ml-1">↓</span>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mx-auto max-w-[390px] rounded-[8px] border border-[#E4E4E7] bg-white p-2.5 shadow-sm"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-zinc-100">
                  <img
                    src={SITE_CONFIG.heroImageUrl}
                    alt="Portrait placeholder for Luthfi Indrawan"
                    className="h-full w-full object-cover grayscale-[20%] transition-all duration-500 hover:grayscale-0"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-1 pt-3 font-mono text-[9px] tracking-wider text-zinc-500">
                  <span>IMG_01 // JAKARTA, ID</span>
                  <span className="inline-flex items-center gap-1.5 tracking-normal">
                    <i className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{" "}
                    Available for Tech Internships
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#E4E4E7] bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-7 sm:px-8 md:grid-cols-4 lg:px-12">
            {[
              ["01", "Backend-minded"],
              ["02", "API development"],
              ["03", "Workflow tooling"],
              ["04", "Systems thinking"],
            ].map(([n, label]) => (
              <div key={n} className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-zinc-400">{n}</span>
                <span className="text-xs text-zinc-600 sm:text-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section-shell">
          <div className="section-kicker">
            <span>01 /</span> SELECTED WORK
          </div>
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <SplitWordReveal>Selected Projects</SplitWordReveal>
              <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-500">
                A collection of application concepts and technical explorations.
                The demo URLs and repositories are examples of published
                projects.
              </p>
            </div>
            <span className="font-mono text-[10px] text-zinc-400">
              2024 — 2026 / PORTFOLIO INDEX
            </span>
          </div>

          <div id="live-demos" className="scroll-mt-28">
            <div className="mb-6 flex items-center justify-between border-b border-zinc-200 pb-3">
              <h3 className="text-sm font-semibold">
                01A — Featured Applications{" "}
                <span className="font-normal text-zinc-400">(Live Demos)</span>
              </h3>
              <span className="font-mono text-[10px] text-zinc-400">
                02 ITEMS
              </span>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              {LIVE_PROJECTS.map((project, index) => (
                <ProjectCard
                  key={project.number}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>

          <div id="repositories" className="mt-20 scroll-mt-28">
            <div className="mb-6 flex items-center justify-between border-b border-zinc-200 pb-3">
              <h3 className="text-sm font-semibold">
                01B — Backend, Systems &amp; Open Source{" "}
                <span className="font-normal text-zinc-400">
                  (Repositories)
                </span>
              </h3>
              <span className="font-mono text-[10px] text-zinc-400">
                03 ITEMS
              </span>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              {REPO_ONLY_PROJECTS.map((project, index) => (
                <RepoCard
                  key={project.number}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="background" className="border-y border-[#E4E4E7] bg-white">
          <div className="section-shell">
            <div className="section-kicker">
              <span>02 /</span> BACKGROUND
            </div>
            <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <SplitWordReveal>Experience &amp; Education</SplitWordReveal>
                <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-500">
                  The teams, responsibilities, and academic foundations that
                  have shaped how I approach software engineering.
                </p>
              </div>
              <span className="font-mono text-[10px] text-zinc-400">
                LEARNING IN PUBLIC
              </span>
            </div>
            <div className="grid gap-16 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h3 className="mb-7 flex items-center gap-3 text-sm font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />{" "}
                  Experience &amp; Leadership
                </h3>
                <div className="space-y-0">
                  {EXPERIENCE.map((item, index) => (
                    <motion.article
                      key={item.organization}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ delay: index * 0.08 }}
                      className="border-t border-zinc-200 py-6"
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row">
                        <div>
                          <h4 className="font-semibold tracking-tight">
                            {item.organization}
                          </h4>
                          <p className="mt-1 text-sm text-zinc-500">
                            {item.role}
                          </p>
                        </div>
                        <div className="sm:text-right">
                          <span className="font-mono text-[10px] text-zinc-500">
                            {item.date}
                          </span>
                          <p className="mt-1 text-xs text-zinc-400">
                            {item.location}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-600">
                        {item.detail}
                      </p>
                    </motion.article>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5">
                <h3 className="mb-7 flex items-center gap-3 text-sm font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />{" "}
                  Education
                </h3>
                <div className="space-y-0">
                  {EDUCATION.map((item) => (
                    <article
                      key={item.organization}
                      className="border-t border-zinc-200 py-6"
                    >
                      <h4 className="font-semibold tracking-tight">
                        {item.organization}
                      </h4>
                      <p className="mt-1 text-sm leading-6 text-zinc-500">
                        {item.qualification}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] text-zinc-400">
                        <span>{item.date}</span>
                        <span>{item.location}</span>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="mt-8 border border-zinc-200 p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-semibold">Technical Stack</h3>
                    <span className="font-mono text-[9px] text-zinc-400">
                      CORE TOOLKIT
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {STACK.map((skill) => (
                      <span
                        className="tech-tag inline-flex items-center gap-1.5"
                        key={skill.name}
                      >
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className="h-3.5 w-3.5 shrink-0 object-contain"
                        />
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell scroll-mt-20">
          <div className="section-kicker">
            <span>03 /</span> CONTACT
          </div>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SplitWordReveal>Let’s Build Something</SplitWordReveal>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.05em] sm:text-5xl">
                <RoughMark type="underline">Get in Touch</RoughMark>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-500">
                Have a project, internship opportunity, or technical problem
                worth discussing? Reach out through any channel below.
              </p>
            </div>
            <Lottie
              animationData={NODE_PULSE_ANIMATION}
              loop
              autoplay
              className="h-16 w-16 self-start md:self-auto"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="contact-card">
              <div className="contact-icon">
                <Mail size={17} />
              </div>
              <span className="contact-label">EMAIL</span>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="contact-value"
              >
                {SITE_CONFIG.contact.email}
              </a>
              <CopyButton value={SITE_CONFIG.contact.email} />
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <Phone size={17} />
              </div>
              <span className="contact-label">PHONE / WHATSAPP</span>
              <a href="tel:+6281318281410" className="contact-value">
                {SITE_CONFIG.contact.phone}
              </a>
              <div className="mt-2 flex items-center gap-4">
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-action text-[11px]"
                >
                  WhatsApp <ArrowUpRight size={12} />
                </a>
                <CopyButton value={SITE_CONFIG.contact.phone} />
              </div>
            </div>
            <a
              className="contact-card contact-card-link"
              href={SITE_CONFIG.contact.github}
              target="_blank"
              rel="noreferrer"
            >
              <div className="contact-icon">
                <Github size={17} />
              </div>
              <span className="contact-label">GITHUB</span>
              <span className="contact-value">github.com/luthfi-indrawan</span>
              <span className="contact-out">
                Open profile <ArrowUpRight size={13} />
              </span>
            </a>
            <a
              className="contact-card contact-card-link"
              href={SITE_CONFIG.contact.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <div className="contact-icon">
                <Linkedin size={17} />
              </div>
              <span className="contact-label">LINKEDIN</span>
              <span className="contact-value">
                linkedin.com/in/luthfi-indrawan
              </span>
              <span className="contact-out">
                Open profile <ArrowUpRight size={13} />
              </span>
            </a>
            <div className="contact-card">
              <div className="contact-icon">
                <MapPin size={17} />
              </div>
              <span className="contact-label">LOCATION</span>
              <span className="contact-value">
                {SITE_CONFIG.contact.location}
              </span>
              <span className="mt-2 font-mono text-[10px] text-zinc-400">
                UTC+7 / WIB
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E4E4E7] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-6 font-mono text-[10px] text-zinc-400 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <span>
            © 2026 Luthfi Indrawan. Built with React, GSAP &amp; Lenis.
          </span>
          <a
            href="#home"
            className="inline-flex items-center gap-2 transition hover:text-zinc-900"
          >
            BACK TO TOP <ArrowUpRight size={12} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
