import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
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
  Grid,
  Linkedin,
  List,
  Mail,
  MapPin,
  Menu,
  MousePointerClick,
  Phone,
  Plus,
  X,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SITE_CONFIG = {
  name: "Luthfi Indrawan",
  role: "Software Engineer & Computer Science Student",
  university: "BINUS University (Jakarta Kemanggisan)",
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

const CORE_PILLARS = [
  { code: "01", label: "Backend-minded", meta: "CONCURRENCY / DATA FLOW" },
  { code: "02", label: "API development", meta: "REST / CONTRACTS / AUTH" },
  { code: "03", label: "Workflow tooling", meta: "CLI / PIPELINES / OPS" },
  { code: "04", label: "Systems thinking", meta: "MODULAR / OBSERVABLE" },
];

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
              c: { a: 0, k: [0.85, 0.85, 0.88, 1] },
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
              c: { a: 0, k: [0.95, 0.95, 0.96, 1] },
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

const NAV_LINKS = [
  { label: "Live Demos", href: "#live-demos", code: "01A" },
  { label: "Repositories", href: "#repositories", code: "01B" },
  { label: "Background", href: "#background", code: "02" },
  { label: "Contact", href: "#contact", code: "03" },
];

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-";

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

function EditorialStyles() {
  return (
    <style>{`
      :root { color-scheme: dark; }
      ::selection { background: #F4F4F5; color: #0A0A0A; }
      html { background: #0A0A0A; scroll-behavior: auto; }
      body { background: #0A0A0A; color: #F4F4F5; overflow-x: hidden; }
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: #0A0A0A; }
      ::-webkit-scrollbar-thumb { background: #27272A; }
      ::-webkit-scrollbar-thumb:hover { background: #52525B; }

      .noise-layer {
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      }

      @keyframes blinkCursor {
        0%, 49% { opacity: 1; }
        50%, 100% { opacity: 0; }
      }
      .terminal-blink { animation: blinkCursor 1.05s steps(1) infinite; }

      @keyframes scanlineMove {
        0% { transform: translateY(-100%); }
        100% { transform: translateY(320%); }
      }
      .scanline-beam { animation: scanlineMove 4.2s linear infinite; }

      @keyframes marqueeLeft {
        0% { transform: translate3d(0, 0, 0); }
        100% { transform: translate3d(-50%, 0, 0); }
      }
      @keyframes marqueeRight {
        0% { transform: translate3d(-50%, 0, 0); }
        100% { transform: translate3d(0, 0, 0); }
      }
      .stack-track-left { animation: marqueeLeft 34s linear infinite; }
      .stack-track-right { animation: marqueeRight 38s linear infinite; }
      .marquee-pause:hover .stack-track-left,
      .marquee-pause:hover .stack-track-right { animation-play-state: paused; }

      .blueprint-grid {
        background-image:
          linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px);
        background-size: 64px 64px;
      }

      @media (prefers-reduced-motion: reduce) {
        .stack-track-left, .stack-track-right, .scanline-beam { animation: none !important; }
      }
    `}</style>
  );
}

function IntroCurtain({
  onReveal,
  onDone,
}: {
  onReveal: () => void;
  onDone: () => void;
}) {
  const [count, setCount] = useState(0);
  const [split, setSplit] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      onReveal();
      onDone();
      return;
    }

    const state = { val: 0 };
    const tl = gsap.timeline();
    tl.to(state, {
      val: 100,
      duration: 0.75,
      ease: "power3.inOut",
      onUpdate: () => setCount(Math.round(state.val)),
    })
      .add(() => {
        setSplit(true);
        onReveal();
      })
      .to({}, { duration: 0.6 })
      .add(() => onDone());

    return () => {
      tl.kill();
    };
  }, [onReveal, onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden ${
        split ? "pointer-events-none" : ""
      }`}
      aria-hidden="true"
    >
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: split ? "-100%" : 0 }}
        transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
        className="relative flex flex-1 items-end justify-between border-b border-white/10 bg-[#0A0A0A] px-6 pb-8 pt-6 sm:px-12"
      >
        <div className="flex flex-col gap-1 font-mono text-[10px] tracking-[0.22em] text-zinc-500">
          <span className="text-zinc-200">LUTHFI-INDRAWAN.DEV_</span>
          <span>INIT // PORTFOLIO INDEX 2026</span>
        </div>
        <span className="hidden font-mono text-[10px] tracking-[0.2em] text-zinc-500 sm:inline">
          JAKARTA, ID — [UTC+7]
        </span>
      </motion.div>

      <motion.div
        initial={{ y: 0 }}
        animate={{ y: split ? "100%" : 0 }}
        transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
        className="relative flex flex-1 items-start justify-between bg-[#0A0A0A] px-6 pt-8 sm:px-12"
      >
        <div className="w-40 sm:w-64">
          <div className="h-[1px] w-full overflow-hidden bg-white/15">
            <div
              className="h-full bg-white transition-[width] duration-75"
              style={{ width: `${count}%` }}
            />
          </div>
          <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-zinc-500">
            {count < 100 ? "MOUNTING SYSTEMS" : "READY"}
          </p>
        </div>

        <span className="font-mono text-[clamp(3.2rem,9vw,6.8rem)] font-medium leading-none tracking-[-0.06em] text-white tabular-nums">
          {String(count).padStart(3, "0")}
        </span>
      </motion.div>
    </div>
  );
}

function CustomCursor({ label }: { label: string }) {
  const [enabled, setEnabled] = useState(false);
  const [hidden, setHidden] = useState(true);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45 });
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setHidden(false);
    };
    const onLeave = () => setHidden(true);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || hidden) return null;
  const active = Boolean(label);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90]"
      aria-hidden="true"
    >
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: active ? 84 : 30,
          height: active ? 30 : 30,
          marginLeft: active ? -42 : -15,
          marginTop: active ? -15 : -15,
          borderRadius: active ? 2 : 999,
          backgroundColor: active ? "rgba(244,244,245,0.95)" : "rgba(0,0,0,0)",
          borderColor: active
            ? "rgba(244,244,245,1)"
            : "rgba(244,244,245,0.45)",
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center border"
      >
        {active && (
          <span className="font-mono text-[9px] font-semibold tracking-[0.16em] text-[#0A0A0A]">
            {label}
          </span>
        )}
      </motion.div>
      <motion.div
        style={{ x: dotX, y: dotY, marginLeft: -2, marginTop: -2 }}
        animate={{ opacity: active ? 0 : 1, scale: active ? 0 : 1 }}
        className="fixed left-0 top-0 h-1 w-1 rounded-full bg-white"
      />
    </div>
  );
}

function Magnetic({
  children,
  strength = 0.28,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

function ScrambleText({ text, active }: { text: string; active: boolean }) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (!active) {
      setDisplay(text);
      return;
    }
    let iteration = 0;
    const step = () => {
      iteration += 0.55;
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "—" || char === "-") return char;
          if (idx < iteration) return text[idx];
          return SCRAMBLE_CHARS[
            Math.floor(Math.random() * SCRAMBLE_CHARS.length)
          ];
        })
        .join("");
      setDisplay(next);
      if (iteration < text.length) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };
    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [active, text]);

  return <>{display}</>;
}

function RollingLink({
  href,
  label,
  code,
  active,
  onClick,
}: {
  href: string;
  label: string;
  code: string;
  active: boolean;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  return (
    <a
      href={href}
      onClick={(e) => onClick(e, href)}
      className="group relative flex items-center gap-1.5 overflow-hidden py-1 font-mono text-[11px] uppercase tracking-[0.12em]"
    >
      <span
        className={`h-1 w-1 rounded-full transition-colors ${
          active ? "bg-emerald-400" : "bg-transparent group-hover:bg-zinc-600"
        }`}
      />
      <span className="text-[9px] text-zinc-600">{code}</span>
      <span className="relative inline-flex h-[1.2em] flex-col overflow-hidden leading-[1.2em]">
        <span
          className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full ${
            active ? "text-white" : "text-zinc-400"
          }`}
        >
          {label}
        </span>
        <span className="absolute left-0 top-full text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
          {label}
        </span>
      </span>
    </a>
  );
}

function LiveClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-[10px] tracking-[0.14em] text-zinc-500 tabular-nums">
      JKT {time || "--:--:--"} WIB
    </span>
  );
}

function SplitWordReveal({
  children,
  as: Tag = "h2",
  className = "",
  trigger = true,
  play = true,
  delay = 0,
}: {
  children: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  trigger?: boolean;
  play?: boolean;
  delay?: number;
}) {
  const root = useRef<HTMLHeadingElement>(null);
  const words = useMemo(() => children.trim().split(/\s+/), [children]);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    const ctx = gsap.context(() => {
      const targets =
        element.querySelectorAll<HTMLElement>(".split-word-inner");
      if (!targets.length) return;
      if (!play) {
        gsap.set(targets, { yPercent: 112, rotate: 2, opacity: 0 });
        return;
      }
      gsap.fromTo(
        targets,
        { yPercent: 112, rotate: 2, opacity: 0 },
        {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.9,
          delay,
          stagger: 0.055,
          ease: "power4.out",
          scrollTrigger: trigger
            ? { trigger: element, start: "top 88%", once: true }
            : undefined,
        },
      );
    }, element);
    return () => ctx.revert();
  }, [trigger, play, children, delay]);

  return (
    <Tag ref={root} className={className} aria-label={children}>
      {words.map((word, index) => (
        <span
          className="mr-[0.2em] inline-block overflow-hidden pb-[0.06em] align-bottom"
          key={`${word}-${index}`}
          aria-hidden="true"
        >
          <span className="split-word-inner inline-block origin-bottom-left will-change-transform">
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}

function HeroTopologyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let disposed = false;

    try {
      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x0a0a0a, 0.042);

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || 720;

      const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 120);
      camera.position.set(0, 7.2, 18.5);
      camera.lookAt(0, -1.5, 0);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
      renderer.setSize(width, height);
      renderer.setClearColor(0x0a0a0a, 1);
      container.appendChild(renderer.domElement);

      const planeGeo = new THREE.PlaneGeometry(54, 34, 48, 30);
      planeGeo.rotateX(-Math.PI / 2.08);
      const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
      const baseY = new Float32Array(posAttr.count);
      for (let i = 0; i < posAttr.count; i++) {
        baseY[i] = posAttr.getY(i);
      }

      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x3f3f46,
        wireframe: true,
        transparent: true,
        opacity: 0.3,
      });
      const mesh = new THREE.Mesh(planeGeo, wireMat);
      mesh.position.set(0, -3.8, -2);
      scene.add(mesh);

      const pCount = 260;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 44;
        pPos[i * 3 + 1] = Math.random() * 11 - 2.5;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 28 - 4;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xe4e4e7,
        size: 0.08,
        transparent: true,
        opacity: 0.45,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointerMove = (e: PointerEvent) => {
        pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
      };
      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || 720;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("resize", onResize);

      let t = 0;
      const animate = () => {
        if (disposed || !renderer) return;
        t += prefersReduced ? 0.002 : 0.011;
        pointer.x += (pointer.tx - pointer.x) * 0.04;
        pointer.y += (pointer.ty - pointer.y) * 0.04;

        for (let i = 0; i < posAttr.count; i++) {
          const x = posAttr.getX(i);
          const z = posAttr.getZ(i);
          const dx = x - pointer.x * 11;
          const dz = z + pointer.y * 7;
          const dist = Math.sqrt(dx * dx + dz * dz);
          const wave =
            Math.sin(x * 0.22 + t * 1.1) * Math.cos(z * 0.25 + t * 0.85) * 1.05;
          const ripple =
            Math.sin(dist * 0.55 - t * 2.2) * Math.exp(-dist * 0.08) * 1.2;
          posAttr.setY(i, baseY[i] + wave + ripple);
        }
        posAttr.needsUpdate = true;

        camera.position.x = pointer.x * 2.2;
        camera.position.y = 7.2 + pointer.y * 0.85;
        camera.lookAt(0, -1.6, -2);
        particles.rotation.y = t * 0.035;

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        planeGeo.dispose();
        wireMat.dispose();
        pGeo.dispose();
        pMat.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0A0A0A]"
      aria-hidden="true"
    >
      <div className="blueprint-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_36%,rgba(255,255,255,0.06),transparent_55%)]" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0A0A0A] to-transparent" />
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
      color: type === "highlight" ? "rgba(244,244,245,0.14)" : "#F4F4F5",
      animate: true,
      animationDuration: 900,
      iterations: 2,
      strokeWidth: type === "highlight" ? 1.8 : 1.7,
      padding: type === "highlight" ? 3 : 4,
    });
    const group = annotationGroup([mark]);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          group.show();
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    observer.observe(target.current);
    return () => {
      observer.disconnect();
      mark.remove();
    };
  }, [type]);

  return (
    <span ref={target} className={`text-white ${className}`}>
      {children}
    </span>
  );
}

function VelocityTicker({
  items,
  baseVelocity = -1.8,
  skew = false,
}: {
  items: string[];
  baseVelocity?: number;
  skew?: boolean;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 48,
    stiffness: 380,
  });
  const velocityFactor = useTransform(
    smoothVelocity,
    [-2000, 2000],
    [-3.8, 3.8],
  );
  const skewX = useTransform(smoothVelocity, [-1800, 1800], [-6, 6]);
  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 40) / 1000;
    const vf = velocityFactor.get();
    if (vf < -0.1) directionRef.current = -1;
    else if (vf > 0.1) directionRef.current = 1;

    let moveBy = directionRef.current * baseVelocity * dt;
    moveBy += directionRef.current * moveBy * Math.abs(vf);
    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <div className="w-full overflow-hidden whitespace-nowrap border-y border-white/10 bg-[#0E0E10] py-3.5 select-none">
      <motion.div
        style={{ x, skewX: skew ? skewX : 0 }}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex items-center">
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="flex items-center font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400"
              >
                <span className="px-6">{item}</span>
                <span className="h-1 w-1 rotate-45 bg-zinc-600" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function PortraitTiltFrame({
  imageUrl,
  alt,
  ready,
  onCursor,
}: {
  imageUrl: string;
  alt: string;
  ready: boolean;
  onCursor: (label: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), {
    stiffness: 200,
    damping: 22,
  });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), {
    stiffness: 200,
    damping: 22,
  });
  const sheenX = useTransform(mx, (v) => v * 100);
  const sheenY = useTransform(my, (v) => v * 100);
  const sheen = useMotionTemplate`radial-gradient(360px circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.16), transparent 65%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    onCursor("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: "inset(100% 0% 0% 0%)" }}
      animate={
        ready
          ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
          : { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" }
      }
      transition={{ duration: 0.95, delay: 0.18, ease: [0.76, 0, 0.24, 1] }}
      style={{ perspective: 1000 }}
      className="relative mx-auto w-full max-w-[390px]"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseEnter={() => onCursor("ID // 01")}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="group relative border border-white/15 bg-[#0F0F11] p-2.5 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)]"
      >
        <span className="pointer-events-none absolute -left-2 -top-2 font-mono text-[11px] text-zinc-500">
          +
        </span>
        <span className="pointer-events-none absolute -right-2 -top-2 font-mono text-[11px] text-zinc-500">
          +
        </span>
        <span className="pointer-events-none absolute -bottom-2 -left-2 font-mono text-[11px] text-zinc-500">
          +
        </span>
        <span className="pointer-events-none absolute -bottom-2 -right-2 font-mono text-[11px] text-zinc-500">
          +
        </span>

        <div className="relative aspect-[4/5] overflow-hidden bg-zinc-950">
          <img
            src={imageUrl}
            alt={alt}
            className="h-full w-full object-cover grayscale contrast-[1.08] brightness-95 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0 group-hover:contrast-100"
          />
          <motion.div
            style={{ background: sheen }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div className="scanline-beam pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-white/[0.06] to-transparent opacity-60" />

          <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-white/75 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="h-1.5 w-1.5 bg-white" />
            REC // 35MM
          </div>
          <div className="pointer-events-none absolute bottom-3 right-3 border border-white/25 bg-black/50 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            6.2000°S 106.8167°E
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-1 pb-0.5 pt-3 font-mono text-[9px] tracking-[0.14em] text-zinc-500">
          <span>IMG_01 // JAKARTA, ID</span>
          <span className="inline-flex items-center gap-1.5 tracking-normal text-zinc-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Available for Tech Internships
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function LiveShowcaseRow({
  project,
  index,
  onCursor,
}: {
  project: (typeof LIVE_PROJECTS)[number];
  index: number;
  onCursor: (label: string) => void;
}) {
  const [interactive, setInteractive] = useState(false);
  const rowRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const ghostY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const previewY = useTransform(scrollYProgress, [0, 1], [28, -24]);
  const reversed = index % 2 === 1;
  const hasLiveUrl =
    project.demoUrl && !project.demoUrl.includes("example.com");

  return (
    <motion.article
      ref={rowRef}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid grid-cols-1 items-center gap-10 border-t border-white/10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20"
    >
      <motion.span
        style={{ y: ghostY }}
        aria-hidden="true"
        className={`pointer-events-none absolute top-4 select-none font-mono text-[clamp(6rem,18vw,14rem)] font-semibold leading-none tracking-[-0.08em] text-white/[0.025] ${
          reversed ? "left-0" : "right-0"
        }`}
      >
        {project.number}
      </motion.span>

      <div
        className={`relative z-10 lg:col-span-5 ${
          reversed ? "lg:order-2 lg:pl-6" : "lg:order-1 lg:pr-6"
        }`}
      >
        <div className="mb-5 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-zinc-500">
          <span className="border border-white/15 px-2 py-0.5 text-zinc-200">
            APP / {project.number}
          </span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            LIVE PREVIEW
          </span>
        </div>

        <h3 className="text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-white">
          {project.title}
        </h3>

        <p className="mt-5 text-sm leading-7 text-zinc-400 sm:text-[15px]">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
          <Magnetic>
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => onCursor("OPEN ↗")}
              onMouseLeave={() => onCursor("")}
              className="group relative inline-flex items-center gap-2 overflow-hidden bg-[#F4F4F5] px-5 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] transition hover:bg-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Live Demo
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Magnetic>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => onCursor("SOURCE")}
            onMouseLeave={() => onCursor("")}
            className="group inline-flex items-center gap-1.5 border border-white/15 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-300 transition hover:border-white/50 hover:text-white"
          >
            GitHub Repo
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>

      <motion.div
        style={{ y: previewY }}
        className={`relative z-10 lg:col-span-7 ${
          reversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div
          className={`overflow-hidden border bg-[#0E0E10] transition-colors duration-300 ${
            interactive ? "border-emerald-400/60" : "border-white/15"
          }`}
          onMouseEnter={() => onCursor(interactive ? "" : "LIVE")}
          onMouseLeave={() => onCursor("")}
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#121215] px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="h-2 w-2 bg-white/25" />
                <span className="h-2 w-2 bg-white/15" />
                <span className="h-2 w-2 bg-white/10" />
              </div>
              <div className="truncate font-mono text-[10px] text-zinc-400">
                {hasLiveUrl
                  ? project.demoUrl.replace(/^https?:\/\//, "")
                  : `${project.preview}.preview`}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setInteractive((v) => !v);
                onCursor("");
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] transition ${
                interactive
                  ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                  : "border-white/15 text-zinc-300 hover:border-white/40 hover:text-white"
              }`}
            >
              <MousePointerClick size={11} />
              {interactive ? "Lock" : "Interact"}
            </button>
          </div>

          <div
            data-lenis-prevent={interactive ? "" : undefined}
            className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950"
          >
            {hasLiveUrl ? (
              <div
                className={`h-[250%] w-[250%] origin-top-left scale-[0.4] ${
                  interactive ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <iframe
                  src={project.demoUrl}
                  title={`Preview ${project.title}`}
                  loading="lazy"
                  className="h-full w-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-forms"
                />
              </div>
            ) : (
              <div className="flex h-full items-center justify-center font-mono text-xs text-zinc-500">
                {project.preview.toUpperCase()} MOCKUP
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

function RepoMediaVisual({
  project,
  className = "",
}: {
  project: (typeof REPO_ONLY_PROJECTS)[number];
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden border border-white/15 bg-[#09090B] ${className}`}
    >
      <span className="absolute right-3 top-3 z-10 border border-white/20 bg-black/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-100 backdrop-blur-sm">
        {project.statusBadge}
      </span>

      {!imgError ? (
        <img
          src={project.imageUrl}
          alt={project.slotTitle}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
        />
      ) : (
        <div className="blueprint-grid flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <span className="font-mono text-xs tracking-[0.2em] text-emerald-400">
            {project.codeTag}
          </span>
          <p className="mt-2.5 text-sm font-medium text-zinc-100">
            {project.slotTitle}
          </p>
          <p className="mt-1.5 border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-zinc-400">
            {project.slotSubtitle}
          </p>
        </div>
      )}
    </div>
  );
}

function RepoLedgerSection({
  projects,
  onCursor,
  onLayoutChange,
}: {
  projects: typeof REPO_ONLY_PROJECTS;
  onCursor: (label: string) => void;
  onLayoutChange: () => void;
}) {
  const [viewMode, setViewMode] = useState<"index" | "grid">("index");
  const [openIndex, setOpenIndex] = useState<string | null>(projects[0].number);
  const [hoveredNum, setHoveredNum] = useState<string | null>(null);
  const px = useMotionValue(-300);
  const py = useMotionValue(-300);
  const smoothX = useSpring(px, { stiffness: 260, damping: 28 });
  const smoothY = useSpring(py, { stiffness: 260, damping: 28 });

  const hoveredProject = projects.find((p) => p.number === hoveredNum) || null;
  const showFloating =
    viewMode === "index" &&
    hoveredProject &&
    hoveredProject.number !== openIndex;

  useEffect(() => {
    const id = window.setTimeout(onLayoutChange, 360);
    return () => window.clearTimeout(id);
  }, [openIndex, viewMode, onLayoutChange]);

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        px.set(e.clientX + 28);
        py.set(e.clientY - 108);
      }}
      onMouseLeave={() => setHoveredNum(null)}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold tracking-tight text-white">
            01B — Backend, Systems &amp; Open Source{" "}
            <span className="font-normal text-zinc-500">(Repositories)</span>
          </h3>
          <span className="font-mono text-[10px] text-zinc-500">
            0{projects.length} ITEMS
          </span>
        </div>

        <div className="inline-flex border border-white/15 bg-[#0E0E10] p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("index")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
              viewMode === "index"
                ? "bg-[#F4F4F5] text-[#0A0A0A]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <List size={12} /> Index
          </button>
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition ${
              viewMode === "grid"
                ? "bg-[#F4F4F5] text-[#0A0A0A]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Grid size={12} /> Grid
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === "index" ? (
          <motion.div
            key="index"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="border-b border-white/10"
          >
            {projects.map((project) => {
              const isOpen = openIndex === project.number;
              const isHovered = hoveredNum === project.number;
              return (
                <div
                  key={project.number}
                  className="border-t border-white/10 transition-colors"
                  onMouseEnter={() => {
                    setHoveredNum(project.number);
                    onCursor(isOpen ? "CLOSE" : "INSPECT");
                  }}
                  onMouseLeave={() => {
                    setHoveredNum(null);
                    onCursor("");
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : project.number)}
                    className={`group grid w-full grid-cols-12 items-center gap-4 px-2 py-7 text-left transition-colors duration-300 sm:px-4 sm:py-8 ${
                      isOpen ? "bg-white/[0.03]" : "hover:bg-white/[0.025]"
                    }`}
                  >
                    <span className="col-span-2 font-mono text-xs text-zinc-500 transition-colors group-hover:text-white sm:col-span-1">
                      /{project.number}
                    </span>

                    <div className="col-span-8 pr-3 sm:col-span-7">
                      <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                        {project.previewLabel}
                      </span>
                      <span className="block text-[clamp(1.2rem,2.4vw,1.85rem)] font-medium leading-[1.15] tracking-[-0.03em] text-zinc-100 transition-transform duration-300 group-hover:translate-x-2 group-hover:text-white">
                        <ScrambleText
                          text={project.title}
                          active={isHovered && !isOpen}
                        />
                      </span>
                    </div>

                    <div className="hidden sm:col-span-3 sm:flex sm:flex-col sm:items-end sm:gap-1.5">
                      <span className="border border-white/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-300">
                        {project.statusBadge}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {project.role}
                      </span>
                    </div>

                    <span className="col-span-2 flex justify-end sm:col-span-1">
                      <span
                        className={`flex h-9 w-9 items-center justify-center border border-white/15 text-zinc-300 transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-white bg-white text-[#0A0A0A]"
                            : "group-hover:border-white/50 group-hover:text-white"
                        }`}
                      >
                        <Plus size={15} />
                      </span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="drawer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 border-t border-white/[0.06] bg-[#0D0D0F] px-3 py-8 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:py-10">
                          <div className="lg:col-span-5">
                            <RepoMediaVisual project={project} />
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-zinc-500">
                              <span>{project.codeTag}</span>
                              <span>{project.role}</span>
                            </div>
                          </div>

                          <div className="flex flex-col justify-between lg:col-span-7">
                            <div>
                              <p className="max-w-2xl text-sm leading-7 text-zinc-300 sm:text-[15px]">
                                {project.description}
                              </p>

                              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                {project.highlights.map((item, idx) => (
                                  <motion.div
                                    key={item}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.08 + idx * 0.05 }}
                                    className="border-l border-white/20 pl-3.5"
                                  >
                                    <span className="font-mono text-[9px] text-zinc-500">
                                      0{idx + 1}.
                                    </span>
                                    <p className="mt-1 text-xs leading-5 text-zinc-400">
                                      {item}
                                    </p>
                                  </motion.div>
                                ))}
                              </div>

                              <div className="mt-6 flex flex-wrap gap-1.5">
                                {project.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                                {project.previewLabel}
                              </span>
                              <Magnetic strength={0.2}>
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  onMouseEnter={() => onCursor("GITHUB ↗")}
                                  onMouseLeave={() => onCursor("")}
                                  className="inline-flex items-center gap-2 bg-[#F4F4F5] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] transition hover:bg-white"
                                >
                                  View Source on GitHub
                                  <ArrowUpRight size={14} />
                                </a>
                              </Magnetic>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid gap-px border border-white/10 bg-white/10 lg:grid-cols-2"
          >
            {projects.map((project, idx) => (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`group flex flex-col justify-between bg-[#0C0C0E] p-6 transition-colors hover:bg-[#101013] ${
                  idx === projects.length - 1 && projects.length % 2 === 1
                    ? "lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
                    : ""
                }`}
              >
                <div
                  className={
                    idx === projects.length - 1 && projects.length % 2 === 1
                      ? "lg:col-span-5"
                      : ""
                  }
                >
                  <RepoMediaVisual project={project} />
                </div>

                <div
                  className={
                    idx === projects.length - 1 && projects.length % 2 === 1
                      ? "mt-6 lg:col-span-7 lg:mt-0"
                      : "mt-6"
                  }
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-zinc-500">
                    <span>REPOSITORY / {project.number}</span>
                    <span>{project.previewLabel}</span>
                  </div>
                  <h4 className="mt-3 text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    {project.description}
                  </p>
                  <ul className="mt-4 space-y-1.5 border-l border-white/15 pl-3.5 text-xs leading-5 text-zinc-400">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/10 bg-white/[0.02] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="font-mono text-[10px] text-zinc-500">
                      {project.role}
                    </span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onMouseEnter={() => onCursor("GITHUB ↗")}
                      onMouseLeave={() => onCursor("")}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-200 transition hover:text-white"
                    >
                      View Source on GitHub <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFloating && hoveredProject && (
          <motion.div
            key={hoveredProject.number}
            style={{ x: smoothX, y: smoothY }}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[310px] shadow-[0_24px_60px_rgba(0,0,0,0.85)] lg:block"
            aria-hidden="true"
          >
            <RepoMediaVisual project={hoveredProject} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SpotlightStackCell({
  skill,
  index,
}: {
  skill: (typeof STACK)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const bg = useMotionTemplate`radial-gradient(150px circle at ${mx}px ${my}px, rgba(255,255,255,0.10), transparent 70%)`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: Math.min(index * 0.03, 0.35), duration: 0.45 }}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      className="group relative flex items-center gap-3 overflow-hidden bg-[#0E0E10] px-4 py-4 transition-colors hover:bg-[#141418]"
    >
      <motion.div
        style={{ background: bg }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <img
        src={skill.icon}
        alt={skill.name}
        className="relative z-10 h-5 w-5 shrink-0 object-contain grayscale transition duration-300 group-hover:scale-110 group-hover:grayscale-0"
      />
      <span className="relative z-10 font-mono text-[11px] text-zinc-300 transition-colors group-hover:text-white">
        {skill.name}
      </span>
    </motion.div>
  );
}

function App() {
  const [bootDone, setBootDone] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const [activeSection, setActiveSection] = useState("#home");
  const [toast, setToast] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const experienceRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, {
    stiffness: 200,
    damping: 32,
  });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const firstNameX = useTransform(heroScroll, [0, 1], [0, -70]);
  const lastNameX = useTransform(heroScroll, [0, 1], [0, 65]);

  const { scrollYProgress: expProgress } = useScroll({
    target: experienceRef,
    offset: ["start 75%", "end 55%"],
  });
  const timelineScale = useSpring(expProgress, { stiffness: 160, damping: 28 });

  const revealHero = useCallback(() => setHeroReady(true), []);
  const finishBoot = useCallback(() => {
    setBootDone(true);
    ScrollTrigger.refresh();
  }, []);
  const refreshScroll = useCallback(() => ScrollTrigger.refresh(), []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.92,
    });
    lenisRef.current = lenis;
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(ticker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const sections = [
      "#home",
      "#live-demos",
      "#repositories",
      "#background",
      "#contact",
    ];
    const observers: IntersectionObserver[] = [];
    sections.forEach((id) => {
      const el = document.querySelector(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-35% 0px -50% 0px" },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setMenuOpen(false);
    if (href === "#home") {
      lenisRef.current?.scrollTo(0, { duration: 1.1 });
      return;
    }
    const target = document.querySelector<HTMLElement>(href);
    if (target) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -72, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setToast(`${label} COPIED — ${value}`);
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(null), 2200);
    } catch {
      setToast("COPY FAILED");
    }
  };

  const [firstName, lastName] = useMemo(() => {
    const parts = SITE_CONFIG.name.split(" ");
    return [parts[0] || "", parts.slice(1).join(" ")];
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0A0A0A] text-[#F4F4F5]">
      <EditorialStyles />
      <div
        className="noise-layer pointer-events-none fixed inset-0 z-[80] opacity-[0.032]"
        aria-hidden="true"
      />
      <CustomCursor label={cursorLabel} />
      {!bootDone && <IntroCurtain onReveal={revealHero} onDone={finishBoot} />}

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0A]/85 backdrop-blur-md">
        <nav
          className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
          aria-label="Main navigation"
        >
          <div className="flex items-center gap-5">
            <a
              href="#home"
              onClick={(e) => handleAnchor(e, "#home")}
              onMouseEnter={() => setCursorLabel("TOP")}
              onMouseLeave={() => setCursorLabel("")}
              className="font-mono text-[14px] font-semibold tracking-tight text-white"
            >
              luthfi-indrawan.dev
              <span className="terminal-blink ml-0.5 inline-block h-[13px] w-[6px] translate-y-[2px] bg-white" />
            </a>
            <span className="hidden h-3.5 w-px bg-white/15 md:block" />
            <span className="hidden md:inline-flex">
              <LiveClock />
            </span>
          </div>

          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((item) => (
              <RollingLink
                key={item.href}
                href={item.href}
                label={item.label}
                code={item.code}
                active={activeSection === item.href}
                onClick={handleAnchor}
              />
            ))}
            <span className="h-4 w-px bg-white/15" />
            <a
              href={SITE_CONFIG.contact.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              onMouseEnter={() => setCursorLabel("GH")}
              onMouseLeave={() => setCursorLabel("")}
              className="text-zinc-400 transition hover:text-white"
            >
              <Github size={16} />
            </a>
            <a
              href={SITE_CONFIG.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              onMouseEnter={() => setCursorLabel("IN")}
              onMouseLeave={() => setCursorLabel("")}
              className="text-zinc-400 transition hover:text-white"
            >
              <Linkedin size={16} />
            </a>
          </div>

          <button
            type="button"
            className="border border-white/15 p-2 text-zinc-200 lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="h-[1.5px] w-full bg-white"
        />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-x-0 top-[72px] z-40 border-b border-white/15 bg-[#0A0A0A] px-5 py-8 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05 }}
                  onClick={(e) => handleAnchor(e, item.href)}
                  className="flex items-center justify-between py-4"
                >
                  <span className="text-2xl font-medium tracking-tight text-white">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    /{item.code}
                  </span>
                </motion.a>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <LiveClock />
              <div className="flex items-center gap-4 text-zinc-300">
                <a
                  href={SITE_CONFIG.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href={SITE_CONFIG.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section
          ref={heroRef}
          id="home"
          className="relative isolate flex min-h-[calc(100svh-72px)] items-center overflow-hidden"
        >
          <HeroTopologyCanvas />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <div className="mb-10 flex flex-wrap items-center justify-end gap-4 border-b border-white/10 pb-5">
              <div className="hidden items-center gap-5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 sm:flex">
                <span>[ 06.2000° S, 106.8167° E ]</span>
                <span>SYS.PORTFOLIO // 2026</span>
              </div>
            </div>

            <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <motion.div
                  style={{ x: firstNameX }}
                  className="will-change-transform"
                >
                  <SplitWordReveal
                    as="h1"
                    trigger={false}
                    play={heroReady}
                    delay={0.12}
                    className="text-[clamp(3.6rem,10vw,8.2rem)] font-semibold uppercase leading-[0.88] tracking-[-0.07em] text-white"
                  >
                    {firstName}
                  </SplitWordReveal>
                </motion.div>

                <motion.div
                  style={{ x: lastNameX }}
                  className="will-change-transform lg:pl-14"
                >
                  <SplitWordReveal
                    as="h1"
                    trigger={false}
                    play={heroReady}
                    delay={0.22}
                    className="text-[clamp(3.6rem,10vw,8.2rem)] font-light uppercase leading-[0.9] tracking-[-0.07em] text-zinc-300"
                  >
                    {lastName}
                  </SplitWordReveal>
                </motion.div>

                <div className="mt-10 border-t border-white/15 pt-8">
                  <p className="max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
                    Software Engineer focused on{" "}
                    <RoughMark>backend systems</RoughMark>, RESTful APIs, and
                    internal <RoughMark>workflow automation</RoughMark>. Former
                    R&amp;D at PT Softion Gerbang Teknologi Kreatif.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <Magnetic>
                      <a
                        href="#live-demos"
                        onClick={(e) => handleAnchor(e, "#live-demos")}
                        onMouseEnter={() => setCursorLabel("WORK")}
                        onMouseLeave={() => setCursorLabel("")}
                        className="group inline-flex items-center gap-2.5 bg-[#F4F4F5] px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition hover:bg-white"
                      >
                        Explore Work
                        <ArrowDown
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-y-0.5"
                        />
                      </a>
                    </Magnetic>
                    <Magnetic>
                      <a
                        href="#contact"
                        onClick={(e) => handleAnchor(e, "#contact")}
                        onMouseEnter={() => setCursorLabel("HELLO")}
                        onMouseLeave={() => setCursorLabel("")}
                        className="group inline-flex items-center gap-2.5 border border-white/20 bg-black/40 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-sm transition hover:border-white hover:bg-white/[0.06] hover:text-white"
                      >
                        Contact Me
                        <ArrowDownRight
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        />
                      </a>
                    </Magnetic>
                  </div>

                  <div className="mt-12 flex items-center gap-4 font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                    <span className="h-px w-10 bg-zinc-600" />
                    <span>SCROLL TO EXPLORE</span>
                    <motion.span
                      animate={{ y: [0, 4, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    >
                      ↓
                    </motion.span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pb-3">
                <PortraitTiltFrame
                  imageUrl={SITE_CONFIG.heroImageUrl}
                  alt={SITE_CONFIG.name}
                  ready={heroReady}
                  onCursor={setCursorLabel}
                />
              </div>
            </div>
          </div>
        </section>

        <VelocityTicker
          skew
          baseVelocity={-2.2}
          items={[
            "BACKEND SYSTEMS",
            "RESTFUL APIS",
            "WORKFLOW TOOLING",
            "SYSTEMS THINKING",
            "GO / TYPESCRIPT / REACT",
            "POSTGRESQL & REDIS",
          ]}
        />

        <section className="border-b border-white/10 bg-[#0A0A0A]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {CORE_PILLARS.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.06, duration: 0.5 }}
                className="group relative flex flex-col justify-between gap-4 overflow-hidden px-6 py-8 transition-colors hover:bg-white/[0.03] sm:border-b sm:border-white/10 lg:border-b-0 lg:px-8"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>{item.code}</span>
                  <span className="text-[9px] tracking-[0.16em]">
                    {item.meta}
                  </span>
                </div>
                <span className="text-lg font-medium tracking-[-0.02em] text-zinc-100 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
          <div className="mb-5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-zinc-500">
            <span>
              <span className="text-white">01 /</span> SELECTED WORK
            </span>
            <span>2024 — 2026 / PORTFOLIO INDEX</span>
          </div>

          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/15 pb-10 md:flex-row md:items-end">
            <div>
              <SplitWordReveal className="text-[clamp(2.4rem,6vw,4.8rem)] font-semibold uppercase leading-[0.95] tracking-[-0.055em] text-white">
                Selected Projects
              </SplitWordReveal>
              <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
                A collection of application concepts and technical explorations.
                The demo URLs and repositories are examples of published
                projects.
              </p>
            </div>
            <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
              <span>0{LIVE_PROJECTS.length} Live</span>
              <span className="h-3 w-px bg-white/15" />
              <span>0{REPO_ONLY_PROJECTS.length} Systems</span>
            </div>
          </div>

          <div id="live-demos" className="scroll-mt-24">
            <div className="mb-2 flex items-center justify-between pb-3">
              <h3 className="text-sm font-semibold tracking-tight text-white">
                01A — Featured Applications{" "}
                <span className="font-normal text-zinc-500">(Live Demos)</span>
              </h3>
              <span className="font-mono text-[10px] text-zinc-500">
                0{LIVE_PROJECTS.length} ITEMS
              </span>
            </div>
            <div className="border-b border-white/10">
              {LIVE_PROJECTS.map((project, index) => (
                <LiveShowcaseRow
                  key={project.number}
                  project={project}
                  index={index}
                  onCursor={setCursorLabel}
                />
              ))}
            </div>
          </div>

          <div id="repositories" className="mt-24 scroll-mt-24 lg:mt-28">
            <RepoLedgerSection
              projects={REPO_ONLY_PROJECTS}
              onCursor={setCursorLabel}
              onLayoutChange={refreshScroll}
            />
          </div>
        </section>

        <section
          id="background"
          className="scroll-mt-20 border-y border-white/10 bg-[#0D0D0F]"
        >
          <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="mb-5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-zinc-500">
              <span>
                <span className="text-white">02 /</span> BACKGROUND
              </span>
              <span>LEARNING IN PUBLIC</span>
            </div>

            <div className="mb-16 border-b border-white/15 pb-10">
              <SplitWordReveal className="text-[clamp(2.4rem,5.5vw,4.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.055em] text-white">
                Experience & Education
              </SplitWordReveal>
              <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400">
                The teams, responsibilities, and academic foundations that have
                shaped how I approach software engineering.
              </p>
            </div>

            <div className="grid gap-16 lg:grid-cols-12">
              <div ref={experienceRef} className="lg:col-span-7">
                <h3 className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-200">
                  <span className="h-1.5 w-1.5 bg-white" />
                  Experience &amp; Leadership
                </h3>

                <div className="relative pl-8">
                  <div className="absolute bottom-2 left-[5px] top-2 w-px bg-white/10" />
                  <motion.div
                    style={{ scaleY: timelineScale, transformOrigin: "top" }}
                    className="absolute bottom-2 left-[5px] top-2 w-px bg-white"
                  />

                  <div className="space-y-0">
                    {EXPERIENCE.map((item, index) => (
                      <motion.article
                        key={item.organization}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ delay: index * 0.08, duration: 0.55 }}
                        className="group relative border-t border-white/10 py-8 transition-colors hover:bg-white/[0.02]"
                      >
                        <span className="absolute -left-[31px] top-[38px] h-2.5 w-2.5 border border-white/40 bg-[#0D0D0F] transition-colors duration-300 group-hover:border-white group-hover:bg-white" />

                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                          <div>
                            <h4 className="text-xl font-medium tracking-tight text-white transition-transform duration-300 group-hover:translate-x-1">
                              {item.organization}
                            </h4>
                            <p className="mt-1 font-mono text-xs text-zinc-400">
                              {item.role}
                            </p>
                          </div>
                          <div className="sm:text-right">
                            <span className="inline-block border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                              {item.date}
                            </span>
                            <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                              {item.location}
                            </p>
                          </div>
                        </div>

                        <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
                          {item.detail}
                        </p>
                      </motion.article>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-200">
                  <span className="h-1.5 w-1.5 bg-white" />
                  Education
                </h3>

                <div className="border-b border-white/10">
                  {EDUCATION.map((item, idx) => (
                    <motion.article
                      key={item.organization}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ delay: idx * 0.08 }}
                      className="group border-t border-white/10 py-7 transition-colors hover:bg-white/[0.02]"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h4 className="text-lg font-medium tracking-tight text-white">
                          {item.organization}
                        </h4>
                        <span className="font-mono text-[10px] text-zinc-500">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-zinc-400">
                        {item.qualification}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                        <span>{item.date}</span>
                        <span>// {item.location}</span>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-20 border-t border-white/15 pt-12">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h3 className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-white">
                  <span className="h-1.5 w-1.5 bg-white" />
                  Technical Stack
                </h3>
                <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-500">
                  CORE TOOLKIT // {STACK.length} TECHNOLOGIES
                </span>
              </div>

              <div className="marquee-pause mb-8 space-y-px overflow-hidden border border-white/10 bg-white/10">
                <div className="overflow-hidden bg-[#0A0A0A] py-3.5">
                  <div className="stack-track-left flex w-max items-center">
                    {[...STACK, ...STACK].map((skill, idx) => (
                      <div
                        key={`l-${skill.name}-${idx}`}
                        className="flex items-center gap-2.5 px-6 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-400 transition-colors hover:text-white"
                      >
                        <img
                          src={skill.icon}
                          alt=""
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 object-contain grayscale transition hover:grayscale-0"
                        />
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="overflow-hidden bg-[#0A0A0A] py-3.5">
                  <div className="stack-track-right flex w-max items-center">
                    {[
                      ...STACK.slice().reverse(),
                      ...STACK.slice().reverse(),
                    ].map((skill, idx) => (
                      <div
                        key={`r-${skill.name}-${idx}`}
                        className="flex items-center gap-2.5 px-6 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 transition-colors hover:text-white"
                      >
                        <img
                          src={skill.icon}
                          alt=""
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 object-contain grayscale transition hover:grayscale-0"
                        />
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {STACK.map((skill, idx) => (
                  <SpotlightStackCell
                    key={skill.name}
                    skill={skill}
                    index={idx}
                  />
                ))}
                <div className="hidden items-center justify-center bg-[#0B0B0D] px-4 py-4 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-600 lg:col-span-2 lg:flex">
                  + ALWAYS LEARNING SYSTEMS
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
          <div className="mb-5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-zinc-500">
            <span>
              <span className="text-white">03 /</span> CONTACT
            </span>
            <span>OPEN FOR INTERNSHIPS &amp; COLLAB</span>
          </div>

          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <SplitWordReveal className="text-[clamp(2.6rem,6.5vw,5.4rem)] font-semibold uppercase leading-[0.95] tracking-[-0.06em] text-white">
                Let’s Build Something
              </SplitWordReveal>
              <h2 className="mt-2 text-[clamp(2.6rem,6.5vw,5.4rem)] font-light uppercase leading-[0.95] tracking-[-0.06em] text-white">
                <RoughMark type="underline">Get in Touch</RoughMark>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-7 text-zinc-400">
                Have a project, internship opportunity, or technical problem
                worth discussing? Reach out through any channel below.
              </p>
            </div>
            <Lottie
              animationData={NODE_PULSE_ANIMATION}
              loop
              autoplay
              className="h-20 w-20 self-start md:self-end"
            />
          </div>

          <div className="border-b border-white/15">
            <div className="group relative grid grid-cols-1 items-center gap-4 overflow-hidden border-t border-white/15 px-3 py-6 transition-colors duration-300 hover:bg-[#F4F4F5] hover:text-[#0A0A0A] sm:grid-cols-12 sm:px-6">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 group-hover:text-zinc-600 sm:col-span-3">
                <Mail size={15} /> EMAIL
              </div>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                onMouseEnter={() => setCursorLabel("MAIL")}
                onMouseLeave={() => setCursorLabel("")}
                className="break-all text-lg font-medium tracking-tight sm:col-span-6 sm:text-2xl"
              >
                {SITE_CONFIG.contact.email}
              </a>
              <div className="flex items-center gap-3 sm:col-span-3 sm:justify-end">
                <button
                  type="button"
                  onClick={() =>
                    void handleCopy(SITE_CONFIG.contact.email, "EMAIL")
                  }
                  onMouseEnter={() => setCursorLabel("COPY")}
                  onMouseLeave={() => setCursorLabel("")}
                  className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition group-hover:border-[#0A0A0A]/30 hover:bg-[#0A0A0A] hover:text-white"
                >
                  <Copy size={12} /> Copy
                </button>
              </div>
            </div>

            <div className="group relative grid grid-cols-1 items-center gap-4 overflow-hidden border-t border-white/15 px-3 py-6 transition-colors duration-300 hover:bg-[#F4F4F5] hover:text-[#0A0A0A] sm:grid-cols-12 sm:px-6">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 group-hover:text-zinc-600 sm:col-span-3">
                <Phone size={15} /> PHONE / WHATSAPP
              </div>
              <a
                href="tel:+6281318281410"
                className="text-lg font-medium tracking-tight tabular-nums sm:col-span-6 sm:text-2xl"
              >
                {SITE_CONFIG.contact.phone}
              </a>
              <div className="flex flex-wrap items-center gap-2.5 sm:col-span-3 sm:justify-end">
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => setCursorLabel("WA ↗")}
                  onMouseLeave={() => setCursorLabel("")}
                  className="inline-flex items-center gap-1 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition group-hover:border-[#0A0A0A]/30 hover:bg-[#0A0A0A] hover:text-white"
                >
                  WhatsApp <ArrowUpRight size={12} />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    void handleCopy(SITE_CONFIG.contact.phone, "PHONE")
                  }
                  onMouseEnter={() => setCursorLabel("COPY")}
                  onMouseLeave={() => setCursorLabel("")}
                  className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition group-hover:border-[#0A0A0A]/30 hover:bg-[#0A0A0A] hover:text-white"
                >
                  <Copy size={12} /> Copy
                </button>
              </div>
            </div>

            <a
              href={SITE_CONFIG.contact.github}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setCursorLabel("OPEN ↗")}
              onMouseLeave={() => setCursorLabel("")}
              className="group relative grid grid-cols-1 items-center gap-4 overflow-hidden border-t border-white/15 px-3 py-6 transition-colors duration-300 hover:bg-[#F4F4F5] hover:text-[#0A0A0A] sm:grid-cols-12 sm:px-6"
            >
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 group-hover:text-zinc-600 sm:col-span-3">
                <Github size={15} /> GITHUB
              </div>
              <span className="text-lg font-medium tracking-tight sm:col-span-6 sm:text-2xl">
                github.com/luthfi-indrawan
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] sm:col-span-3 sm:justify-end">
                Open profile
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </a>

            <a
              href={SITE_CONFIG.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setCursorLabel("OPEN ↗")}
              onMouseLeave={() => setCursorLabel("")}
              className="group relative grid grid-cols-1 items-center gap-4 overflow-hidden border-t border-white/15 px-3 py-6 transition-colors duration-300 hover:bg-[#F4F4F5] hover:text-[#0A0A0A] sm:grid-cols-12 sm:px-6"
            >
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 group-hover:text-zinc-600 sm:col-span-3">
                <Linkedin size={15} /> LINKEDIN
              </div>
              <span className="text-lg font-medium tracking-tight sm:col-span-6 sm:text-2xl">
                linkedin.com/in/luthfi-indrawan
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] sm:col-span-3 sm:justify-end">
                Open profile
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </a>

            <div className="group relative grid grid-cols-1 items-center gap-4 border-t border-white/15 px-3 py-6 sm:grid-cols-12 sm:px-6">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 sm:col-span-3">
                <MapPin size={15} /> LOCATION
              </div>
              <span className="text-lg font-medium tracking-tight text-white sm:col-span-6 sm:text-2xl">
                {SITE_CONFIG.contact.location}
              </span>
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:col-span-3 sm:justify-end">
                <span>UTC+7 / WIB</span>
                <span className="h-1 w-1 rounded-full bg-emerald-400" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0A0A0A]">
        <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <p className="font-mono text-[clamp(2rem,6vw,5.2rem)] font-semibold leading-none tracking-[-0.06em] text-white/90">
              luthfi-indrawan.dev<span className="text-zinc-600">_</span>
            </p>
            <Magnetic>
              <a
                href="#home"
                onClick={(e) => handleAnchor(e, "#home")}
                onMouseEnter={() => setCursorLabel("TOP ↑")}
                onMouseLeave={() => setCursorLabel("")}
                className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-200 transition hover:bg-white hover:text-[#0A0A0A]"
              >
                BACK TO TOP <ArrowUpRight size={14} />
              </a>
            </Magnetic>
          </div>
          <div className="mt-6 flex flex-col justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:flex-row sm:items-center">
            <span>
              © 2026 Luthfi Indrawan. Built with React, GSAP &amp; Lenis.
            </span>
            <LiveClock />
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            className="fixed bottom-6 right-6 z-[95] flex items-center gap-2.5 border border-white/25 bg-[#F4F4F5] px-4 py-2.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#0A0A0A] shadow-2xl"
          >
            <Check size={13} className="text-emerald-700" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
