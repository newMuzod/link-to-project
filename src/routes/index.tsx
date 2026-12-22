import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Send, Mail, Menu, X } from "lucide-react";
import { AnimatedSkill, HeroBackground, MotionCard, usePointerMotion, useReplayInView } from "@/components/portfolio-motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ozodbek — Full-Stack & Mobile Developer" },
      { name: "description", content: "Ozodbek: full-stack and mobile developer based in Czechia." },
      { property: "og:title", content: "Ozodbek — Full-Stack & Mobile Developer" },
      { property: "og:description", content: "Ozodbek: full-stack and mobile developer based in Czechia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Languages", href: "#languages" },
  { label: "Contact", href: "#contact" },
] as const;

const projects = [
  {
    tag: "m4-motion-chapters.vercel.app",
    big: "M4 Motion Chapters",
    cat: "MOTION / INTERACTIVE WEB",
    title: "M4 Motion Chapters",
    desc: "Scroll-driven interactive chapters and smooth motion transitions designed for engaging storytelling on the web.",
    stack: "React · TypeScript · Tailwind CSS",
    href: "https://m4-motion-chapters.vercel.app/",
    tone: "teal",
  },
  {
    tag: "6thmaktab.vercel.app",
    big: "6th Maktab",
    cat: "EDUCATION / WEB PLATFORM",
    title: "6th Maktab",
    desc: "A clean, modern web portal for school information, navigation, and student-friendly digital access.",
    stack: "React · TypeScript · Tailwind CSS",
    href: "https://6thmaktab.vercel.app/",
    tone: "violet",
  },
  {
    tag: "car3dmodel.vercel.app",
    big: "Car 3D Model",
    cat: "3D / WEB EXPERIENCE",
    title: "Car 3D Model",
    desc: "An interactive 3D car showcase in the browser with smooth camera movement and real-time visual presentation.",
    stack: "React · Three.js · TypeScript",
    href: "https://car3dmodel.vercel.app/",
    tone: "sky",
  },
] as const;

const tones = {
  teal: { bg: "bg-teal/10", bar: "bg-teal", text: "text-teal", border: "border-teal/25", badge: "bg-teal/10 text-teal" },
  violet: { bg: "bg-violet/10", bar: "bg-violet", text: "text-violet", border: "border-violet/25", badge: "bg-violet/10 text-violet" },
  sky: { bg: "bg-sky/10", bar: "bg-sky", text: "text-sky", border: "border-sky/25", badge: "bg-sky/10 text-sky" },
};

const skills = [["HTML", 95], ["CSS", 90], ["JavaScript", 88], ["TypeScript", 80], ["React", 85], ["React Native", 78], ["Node.js", 75]] as const;
const langs = [["UZ", "Uzbek", "Native"], ["RU", "Russian", "Fluent"], ["EN", "English", "Professional / Upper-Intermediate"], ["CZ", "Czech", "Conversational / Intermediate"]] as const;
const bars = [30, 55, 90, 60, 85, 50, 80, 45, 75];

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/newMuzod" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/ozodbek-musoev-832781221/" },
  { icon: Send, label: "Telegram", href: "https://t.me/musoev_ozodbek" },
  { icon: Mail, label: "Email", href: "mailto:musayev.2502@gmail.com" },
];

const SOFT_PALETTE: ReadonlyArray<readonly [number, number, number]> = [
  [56, 189, 248],  // sky
  [139, 92, 246],  // violet
  [45, 212, 191],  // teal
  [129, 140, 248], // indigo
  [148, 163, 184], // slate
];

const HEX_COLOR_EVENT = "musoev:hex-color";

function HexGridBackdrop() {
  const lightCanvasRef = useRef<HTMLCanvasElement>(null);
  const gridCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lightCanvas = lightCanvasRef.current;
    const gridCanvas = gridCanvasRef.current;
    if (!lightCanvas || !gridCanvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hexRadius = 32;
    const hexGap = 4;
    const hlWidth = 2;
    const sqrt3 = Math.sqrt(3);
    const unitX = 3 * hexRadius + hexGap * sqrt3;
    const unitY = hexRadius * sqrt3 * 0.5 + 0.5 * hexGap;
    const offX = 1.5 * hexRadius + hexGap * sqrt3 * 0.5;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let t = 0;
    let colorIdx = 0;
    const switchFrames = 96;

    const targetPos = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35 };
    const sourcePos = { x: targetPos.x, y: targetPos.y };

    type Point = { x: number; y: number };
    const hexes: Array<{ hex: Point[]; hl: Point[] }> = [];

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      for (const canvas of [lightCanvas, gridCanvas]) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        const ctx = canvas.getContext("2d");
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      hexes.length = 0;
      const rows = Math.floor(height / unitY) + 3;
      const cols = Math.floor(width / unitX) + 3;
      const ri = hexRadius - 0.5 * hlWidth;

      for (let row = 0; row < rows; row++) {
        const cy = row * unitY;
        for (let col = 0; col < cols; col++) {
          const cx = (row % 2 === 0 ? 0 : offX) + col * unitX;
          const hex: Point[] = [];
          const hl: Point[] = [];
          for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            hex.push({ x: cx + hexRadius * Math.cos(a), y: cy + hexRadius * Math.sin(a) });
            if (i > 2) {
              hl.push({ x: cx + ri * Math.cos(a), y: cy + ri * Math.sin(a) });
            }
          }
          hexes.push({ hex, hl });
        }
      }

      const gctx = gridCanvas.getContext("2d");
      if (!gctx) return;
      gctx.clearRect(0, 0, width, height);

      gctx.fillStyle = "#171717";
      gctx.beginPath();
      for (const item of hexes) {
        item.hex.forEach((p, idx) => (idx === 0 ? gctx.moveTo(p.x, p.y) : gctx.lineTo(p.x, p.y)));
      }
      gctx.closePath();
      gctx.fill();

      gctx.strokeStyle = "#262626";
      gctx.lineWidth = hlWidth;
      gctx.beginPath();
      for (const item of hexes) {
        item.hl.forEach((p, idx) => (idx === 0 ? gctx.moveTo(p.x, p.y) : gctx.lineTo(p.x, p.y)));
      }
      gctx.closePath();
      gctx.stroke();
    };

    buildGrid();

    const onPointerMove = (e: PointerEvent) => {
      targetPos.x = e.clientX;
      targetPos.y = e.clientY;
    };

    const lctx = lightCanvas.getContext("2d");
    const renderFrame = () => {
      if (!lctx) return;

      sourcePos.x += (targetPos.x - sourcePos.x) * 0.08;
      sourcePos.y += (targetPos.y - sourcePos.y) * 0.08;

      const k = (t % switchFrames) / switchFrames;
      const c1 = SOFT_PALETTE[colorIdx] ?? SOFT_PALETTE[0]!;
      const c2 = SOFT_PALETTE[(colorIdx + 1) % SOFT_PALETTE.length] ?? SOFT_PALETTE[0]!;
      const r = Math.round(c1[0] * (1 - k) + c2[0] * k);
      const g = Math.round(c1[1] * (1 - k) + c2[1] * k);
      const b = Math.round(c1[2] * (1 - k) + c2[2] * k);

      window.dispatchEvent(new CustomEvent(HEX_COLOR_EVENT, { detail: `rgb(${r}, ${g}, ${b})` }));

      const radius = Math.max(260, Math.min(width, height) * 0.45);
      const pulse = 0.42 + 0.16 * Math.sin(t * 0.03);
      const grad = lctx.createRadialGradient(sourcePos.x, sourcePos.y, 0, sourcePos.x, sourcePos.y, radius);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.22)`);
      grad.addColorStop(pulse, `rgba(${r}, ${g}, ${b}, 0.06)`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");

      lctx.fillStyle = "rgba(10, 11, 16, 0.12)";
      lctx.fillRect(0, 0, width, height);

      lctx.fillStyle = grad;
      lctx.fillRect(0, 0, width, height);

      t++;
      if (t % switchFrames === 0) {
        colorIdx = (colorIdx + 1) % SOFT_PALETTE.length;
      }

      if (!reduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
    window.addEventListener("resize", buildGrid, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0c0d12]">
      <canvas ref={lightCanvasRef} className="absolute inset-0 h-full w-full" />
      <canvas
        ref={gridCanvasRef}
        className="absolute inset-0 h-full w-full opacity-75 mix-blend-multiply"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 70% at 50% 25%, transparent 35%, rgba(9, 10, 15, 0.65) 100%)",
        }}
      />
    </div>
  );
}

function CubertoCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    let rafId = 0;
    let activeMagnet: HTMLElement | null = null;
    let isPressed = false;

    const pointer = { x: -100, y: -100 };
    const ringState = { x: -100, y: -100, prevX: -100, prevY: -100, scale: 1, rot: 0, sx: 1, sy: 1 };
    const target = { x: -100, y: -100, scale: 1 };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const onHexColor = (ev: Event) => {
      const color = (ev as CustomEvent<string>).detail;
      if (!color) return;
      ring.style.borderColor = color;
      ring.style.boxShadow = `0 0 16px color-mix(in srgb, ${color} 32%, transparent)`;
      dot.style.backgroundColor = color;
    };

    window.addEventListener(HEX_COLOR_EVENT, onHexColor);

    const magnets = Array.from(document.querySelectorAll<HTMLElement>("[data-cursor='magnetic']"));
    const cleanups: Array<() => void> = [];

    magnets.forEach((item) => {
      const onEnter = () => {
        activeMagnet = item;
        target.scale = 1.85;
        ring.classList.add("bg-foreground/5");
      };

      const onMove = (e: PointerEvent) => {
        const rect = item.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;

        item.style.transform = `translate3d(${(dx * 0.22).toFixed(1)}px, ${(dy * 0.22).toFixed(1)}px, 0)`;
        target.x = cx + dx * 0.16;
        target.y = cy + dy * 0.16;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      };

      const onLeave = () => {
        if (activeMagnet === item) activeMagnet = null;
        target.scale = 1;
        ring.classList.remove("bg-foreground/5");
        item.style.transform = "translate3d(0px, 0px, 0)";
        item.style.transition = "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)";
        window.setTimeout(() => {
          item.style.transition = "";
        }, 460);
      };

      item.addEventListener("pointerenter", onEnter);
      item.addEventListener("pointermove", onMove);
      item.addEventListener("pointerleave", onLeave);

      cleanups.push(() => {
        item.removeEventListener("pointerenter", onEnter);
        item.removeEventListener("pointermove", onMove);
        item.removeEventListener("pointerleave", onLeave);
      });
    });

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!activeMagnet) {
        target.x = e.clientX;
        target.y = e.clientY;
        target.scale = 1;
      }
    };

    const onPointerDown = () => {
      isPressed = true;
    };

    const onPointerUp = () => {
      isPressed = false;
    };

    const onPointerLeaveWindow = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const onPointerEnterWindow = () => {
      ring.style.opacity = "1";
      dot.style.opacity = "1";
    };

    const tick = () => {
      const pressFactor = isPressed ? 0.78 : 1;

      dot.style.transform = `translate3d(${pointer.x.toFixed(1)}px, ${pointer.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${pressFactor})`;

      ringState.x = lerp(ringState.x, target.x, 0.13);
      ringState.y = lerp(ringState.y, target.y, 0.13);
      ringState.scale = lerp(ringState.scale, target.scale * pressFactor, 0.16);

      const dx = ringState.x - ringState.prevX;
      const dy = ringState.y - ringState.prevY;
      ringState.prevX = ringState.x;
      ringState.prevY = ringState.y;

      if (activeMagnet) {
        ringState.rot = lerp(ringState.rot, 0, 0.22);
        ringState.sx = lerp(ringState.sx, ringState.scale, 0.22);
        ringState.sy = lerp(ringState.sy, ringState.scale, 0.22);
      } else {
        const speed = Math.hypot(dx, dy);
        const angle = speed > 0.4 ? (Math.atan2(dy, dx) * 180) / Math.PI : ringState.rot;
        const stretch = Math.min(speed * 0.022, 0.48);

        ringState.rot = angle;
        ringState.sx = lerp(ringState.sx, ringState.scale + stretch, 0.2);
        ringState.sy = lerp(ringState.sy, Math.max(0.74, ringState.scale - stretch * 0.4), 0.2);
      }

      ring.style.transform = `translate3d(${ringState.x.toFixed(1)}px, ${ringState.y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${ringState.rot.toFixed(1)}deg) scale(${ringState.sx.toFixed(3)}, ${ringState.sy.toFixed(3)})`;

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeaveWindow);
    document.addEventListener("mouseenter", onPointerEnterWindow);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener(HEX_COLOR_EVENT, onHexColor);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeaveWindow);
      document.removeEventListener("mouseenter", onPointerEnterWindow);
      cancelAnimationFrame(rafId);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-9 w-9 rounded-full border border-sky/75 transition-opacity duration-200 md:block"
        style={{ willChange: "transform" }}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-1.5 w-1.5 rounded-full bg-sky transition-opacity duration-200 md:block"
        style={{ willChange: "transform" }}
      />
    </>
  );
}

function Btn({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      data-cursor="magnetic"
      className="group inline-flex items-center justify-center gap-3 rounded-md bg-primary px-10 py-3 text-sm font-medium text-primary-foreground transition hover:brightness-110"
    >
      {children} <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-medium uppercase tracking-wide text-sky">{children}</p>;
}

function Orbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-xl 2xl:max-w-2xl">
      <div className="absolute inset-[10%] rounded-full bg-[radial-gradient(circle,var(--violet)_0%,transparent_65%)] opacity-25" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 animate-[spin_40s_linear_infinite] motion-reduce:animate-none">
        <circle cx="200" cy="200" r="190" fill="none" stroke="var(--border)" strokeDasharray="2 8" />
        <ellipse cx="200" cy="200" rx="120" ry="60" fill="none" stroke="var(--sky)" strokeOpacity=".5" />
        <ellipse cx="200" cy="200" rx="60" ry="120" fill="none" stroke="var(--violet)" strokeOpacity=".5" />
        <ellipse cx="200" cy="200" rx="150" ry="60" transform="rotate(-35 200 200)" fill="none" stroke="url(#g)" strokeWidth="3" />
        <circle cx="323" cy="115" r="6" fill="var(--sky)" />
        <circle cx="77" cy="285" r="5" fill="var(--violet)" />
        <defs><linearGradient id="g" x1="0" x2="1"><stop stopColor="var(--sky)" /><stop offset="1" stopColor="var(--violet)" /></linearGradient></defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center font-mono text-6xl font-light text-primary">&lt;/&gt;</div>
      <div className="absolute bottom-[2%] left-0 rounded-md border bg-card px-5 py-3 text-xs">Thoughtful code. Real-world impact.</div>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("#about");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      for (let i = nav.length - 1; i >= 0; i--) {
        const item = nav[i];
        if (!item) continue;
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActive(item.href);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled
          ? "border-b border-border/60 bg-background/85 backdrop-blur-md"
          : "border-b border-transparent bg-background/40 backdrop-blur-xs"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
        <a
          href="#about"
          onClick={() => {
            setActive("#about");
            setMobileOpen(false);
          }}
          className="shrink-0 whitespace-nowrap text-xl font-bold tracking-tight transition-opacity hover:opacity-80"
        >
          musoev.live
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm md:flex lg:gap-10">
          {nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActive(item.href)}
                className={`group relative whitespace-nowrap py-1 transition-colors duration-200 ${
                  isActive ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-1 h-0.5 origin-center rounded-full bg-primary transition-transform duration-300 ease-out ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#contact"
            data-cursor="magnetic"
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          >
            Hire Me
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="grid size-10 place-items-center rounded-md border bg-card text-foreground transition hover:border-primary md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile" className="border-t border-border/60 bg-background/95 px-6 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-2">
            {nav.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActive(item.href);
                    setMobileOpen(false);
                  }}
                  className={`rounded-md px-3 py-2.5 text-sm transition ${
                    isActive ? "bg-card font-medium text-foreground" : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

function Index() {
  const heroMotion = usePointerMotion<HTMLElement>();
  const skillMotion = useReplayInView();

  return (
    <div className="relative min-h-screen font-sans text-foreground">
      <HexGridBackdrop />
      <CubertoCursor />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-full px-4 md:px-8 lg:px-12">
        <section {...heroMotion} id="about" className="hero-motion grid scroll-mt-24 items-center gap-12 py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:py-28">
          <HeroBackground />
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium text-teal"><span className="size-1.5 rounded-full bg-teal" />AVAILABLE FOR OPPORTUNITIES</span>
            <p className="mt-8">Hey, I’m Ozodbek.</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">Full-Stack &amp; Mobile Developer</h1>
            <p className="mt-6 max-w-md text-muted-foreground lg:max-w-xl">I turn complex problems into thoughtful digital experiences. Building for the web, crafting for mobile, and always exploring what’s next.</p>
            <div className="mt-8 flex flex-wrap gap-4"><Btn href="#projects">View My Work</Btn><Btn href="#contact">Contact Me</Btn></div>
            <p className="mt-8 text-xs uppercase text-muted-foreground">Based in Czechia / Open to the world</p>
          </div>
          <Orbit />
        </section>

        <section id="projects" className="scroll-mt-24 py-20">
          <Label>01 / Selected work</Label>
          <h2 className="mt-4 text-4xl font-bold tracking-tight">Ideas, brought to life.</h2>
          <p className="mt-6 text-muted-foreground">A few things I’ve been building — from interactive motion experiences to 3D web apps.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projects.map((p) => {
              const t = tones[p.tone];
              return (
                <MotionCard key={p.title} className={`flex flex-col rounded-xl border bg-card/90 p-3 backdrop-blur-xs transition-colors hover:${t.border}`}>
                  <div className={`rounded-lg ${t.bg} p-5`}>
                    <div className="flex items-center justify-between gap-2">
                      <p className={`truncate font-mono text-[11px] ${t.text}`}>{p.tag}</p>
                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${t.badge}`}>Live</span>
                    </div>
                    <div className="mt-4 rounded-md border bg-background/60 p-4">
                      <p className="text-lg font-semibold">{p.big}</p>
                      <div className="mt-4 flex h-16 items-end gap-2">
                        {bars.map((h, i) => <div key={`${h}-${i}`} className={`flex-1 rounded-sm ${t.bar} opacity-60`} style={{ height: `${h}%` }} />)}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground">{p.cat}</p>
                    <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                    <p className="mt-4 text-xs text-foreground/80">{p.stack}</p>
                    <div className="mt-auto flex items-center gap-4 pt-5 text-xs">
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="magnetic"
                        className={`group inline-flex items-center gap-1.5 font-medium ${t.text} transition hover:underline`}
                      >
                        Live Demo
                        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                      <a
                        href="https://github.com/newMuzod"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground transition hover:text-foreground"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </MotionCard>
              );
            })}
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 py-20">
          <Label>02 / My toolkit</Label>
          <h2 className="mt-4 text-4xl font-bold tracking-tight">The stack behind the experience.</h2>
          <div ref={skillMotion.ref} className="mt-12 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {skills.map(([n, v], index) => (
              <AnimatedSkill key={n} name={n} value={v} index={index} visible={skillMotion.visible} />
            ))}
          </div>
        </section>

        <section id="languages" className="scroll-mt-24 py-20">
          <Label>03 / Beyond the code</Label>
          <h2 className="mt-4 text-4xl font-bold tracking-tight">Four languages. More possibilities.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {langs.map(([c, n, l]) => (
              <MotionCard key={c} className="rounded-xl border bg-card/90 p-6 backdrop-blur-xs">
                <p className="text-3xl font-bold text-primary">{c}</p>
                <p className="mt-6 font-semibold">{n}</p>
                <p className="mt-1 text-sm text-muted-foreground">{l}</p>
              </MotionCard>
            ))}
          </div>
        </section>

        <section id="contact" className="grid scroll-mt-24 gap-12 py-20 lg:grid-cols-2">
          <div>
            <Label>04 / Let’s connect</Label>
            <h2 className="mt-4 text-4xl font-bold tracking-tight">Have something in mind?<br /><span className="text-primary">Let’s build something great.</span></h2>
            <p className="mt-6 text-muted-foreground">Have a project, an opportunity, or just a good question? I’d love to hear from you.</p>
            <div className="mt-8 flex gap-3">
              {socials.map(({ icon: I, label, href }) => (
                <a
                  key={label}
                  href={href}
                  data-cursor="magnetic"
                  {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  aria-label={label}
                  title={label}
                  className="grid size-11 place-items-center rounded-md border bg-card transition hover:border-primary hover:text-primary"
                >
                  <I className="size-5" />
                </a>
              ))}
            </div>
          </div>
          <form className="space-y-4 rounded-xl border bg-card/90 p-6 backdrop-blur-xs" onSubmit={(e) => e.preventDefault()}>
            {["Name", "Email"].map((f) => (
              <label key={f} className="block text-sm">{f}<input type={f === "Email" ? "email" : "text"} className="mt-2 w-full rounded-md border bg-background px-4 py-3 outline-hidden focus:border-primary" /></label>
            ))}
            <label className="block text-sm">Message<textarea rows={5} className="mt-2 w-full rounded-md border bg-background px-4 py-3 outline-hidden focus:border-primary" /></label>
            <button data-cursor="magnetic" className="w-full rounded-md bg-primary py-3 text-sm font-medium text-primary-foreground">Send Message</button>
            <p className="text-xs text-muted-foreground">Message delivery is not connected yet.</p>
          </form>
        </section>
      </main>
      <footer className="relative z-10 border-t py-8 text-center text-xs text-muted-foreground">© 2026 Musoev.live</footer>
    </div>
  );
}
