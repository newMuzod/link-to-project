import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Send, Mail } from "lucide-react";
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

const nav = ["About", "Projects", "Skills", "Languages", "Contact"];

const projects = [
  { tag: "flow / overview", big: "$12,480.00", cat: "FINANCE / WEB APP", title: "Personal Finance Tracker", desc: "A clearer picture of your money. Track spending, set budgets, and build better habits.", stack: "React · Node.js · MongoDB", tone: "teal" },
  { tag: "Attendance dashboard", big: "Good morning, Alex", cat: "EDUCATION / PLATFORM", title: "School Attendance System", desc: "Less paperwork. More teaching. A streamlined way to manage students and attendance.", stack: "TypeScript · React · Node.js", tone: "violet" },
  { tag: "STUDIO / SHOP", big: "Made for your everyday.", cat: "COMMERCE / MOBILE", title: "E-Commerce App", desc: "A seamless shopping experience, from discovering your next favorite to checkout.", stack: "React Native · Node.js", tone: "sky" },
] as const;

const tones = {
  teal: { bg: "bg-teal/10", bar: "bg-teal", text: "text-teal" },
  violet: { bg: "bg-violet/10", bar: "bg-violet", text: "text-violet" },
  sky: { bg: "bg-sky/10", bar: "bg-sky", text: "text-sky" },
};

const skills = [["HTML", 95], ["CSS", 90], ["JavaScript", 88], ["TypeScript", 80], ["React", 85], ["React Native", 78], ["Node.js", 75]] as const;
const langs = [["UZ", "Uzbek", "Native"], ["RU", "Russian", "Fluent"], ["EN", "English", "Professional / Upper-Intermediate"], ["CZ", "Czech", "Conversational / Intermediate"]];
const bars = [30, 55, 90, 60, 85, 50, 80, 45, 75];

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/newMuzod" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/ozodbek-musoev-832781221/" },
  { icon: Send, label: "Telegram", href: "https://t.me/musoev_ozodbek" },
  { icon: Mail, label: "Email", href: "mailto:musayev.2502@gmail.com" },
];

function Btn({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="inline-flex items-center justify-center gap-3 rounded-md bg-primary px-10 py-3 text-sm font-medium text-primary-foreground transition hover:brightness-110">
      {children} <ArrowUpRight className="size-4" />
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
      <svg viewBox="0 0 400 400" className="absolute inset-0 animate-[spin_40s_linear_infinite]">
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

function Index() {
  const heroMotion = usePointerMotion<HTMLElement>();
  const skillMotion = useReplayInView();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/50 bg-background/80 backdrop-blur">
        <div className="mx-auto grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 sm:flex sm:justify-between md:px-12 lg:px-16">
          <a href="#" className="min-w-0 truncate text-xl font-bold">musoev.live</a>
          <nav className="hidden gap-6 text-sm text-muted-foreground md:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-foreground">{n}</a>)}
          </nav>
          <a href="#contact" className="inline-flex shrink-0 items-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground">Hire Me <ArrowUpRight className="size-4 shrink-0" /></a>
        </div>
      </header>

      <main className="mx-auto max-w-full px-4 md:px-8 lg:px-12">
        <section {...heroMotion} id="about" className="hero-motion grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:py-28">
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

        <section id="projects" className="py-20">
          <Label>01 / Selected work</Label>
          <h2 className="mt-4 text-4xl font-bold tracking-tight">Ideas, brought to life.</h2>
          <p className="mt-6 text-muted-foreground">A few things I’ve been building — from everyday tools to full-scale experiences.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {projects.map((p) => {
              const t = tones[p.tone];
              return (
                <MotionCard key={p.title} className="rounded-xl border bg-card p-3">
                  <div className={`rounded-lg ${t.bg} p-5`}>
                    <p className={`text-xs ${t.text}`}>{p.tag}</p>
                    <div className="mt-4 rounded-md border bg-background/60 p-4">
                      <p className="text-lg font-semibold">{p.big}</p>
                      <div className="mt-4 flex h-16 items-end gap-2">
                        {bars.map((h, i) => <div key={i} className={`flex-1 rounded-sm ${t.bar} opacity-60`} style={{ height: `${h}%` }} />)}
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground">{p.cat}</p>
                    <h3 className="mt-2 text-xl font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                    <p className="mt-4 text-xs">{p.stack}</p>
                    <div className="mt-4 flex gap-4 text-xs text-muted-foreground"><span>Live Demo · Coming soon</span><span>GitHub · Coming soon</span></div>
                  </div>
                </MotionCard>
              );
            })}
          </div>
        </section>

        <section id="skills" className="py-20">
          <Label>02 / My toolkit</Label>
          <h2 className="mt-4 text-4xl font-bold tracking-tight">The stack behind the experience.</h2>
          <div ref={skillMotion.ref} className="mt-12 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {skills.map(([n, v], index) => (
              <AnimatedSkill key={n} name={n} value={v} index={index} visible={skillMotion.visible} />
            ))}
          </div>
        </section>

        <section id="languages" className="py-20">
          <Label>03 / Beyond the code</Label>
          <h2 className="mt-4 text-4xl font-bold tracking-tight">Four languages. More possibilities.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {langs.map(([c, n, l]) => (
              <MotionCard key={c} className="rounded-xl border bg-card p-6">
                <p className="text-3xl font-bold text-primary">{c}</p>
                <p className="mt-6 font-semibold">{n}</p>
                <p className="mt-1 text-sm text-muted-foreground">{l}</p>
              </MotionCard>
            ))}
          </div>
        </section>

        <section id="contact" className="grid gap-12 py-20 lg:grid-cols-2">
          <div>
            <Label>04 / Let’s connect</Label>
            <h2 className="mt-4 text-4xl font-bold tracking-tight">Have something in mind?<br /><span className="text-primary">Let’s build something great.</span></h2>
            <p className="mt-6 text-muted-foreground">Have a project, an opportunity, or just a good question? I’d love to hear from you.</p>
            <div className="mt-8 flex gap-3">
              {socials.map(({ icon: I, label, href }) => (
                <a
                  key={label}
                  href={href}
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
          <form className="space-y-4 rounded-xl border bg-card p-6" onSubmit={(e) => e.preventDefault()}>
            {["Name", "Email"].map((f) => (
              <label key={f} className="block text-sm">{f}<input type={f === "Email" ? "email" : "text"} className="mt-2 w-full rounded-md border bg-background px-4 py-3 outline-hidden focus:border-primary" /></label>
            ))}
            <label className="block text-sm">Message<textarea rows={5} className="mt-2 w-full rounded-md border bg-background px-4 py-3 outline-hidden focus:border-primary" /></label>
            <button className="w-full rounded-md bg-primary py-3 text-sm font-medium text-primary-foreground">Send Message</button>
            <p className="text-xs text-muted-foreground">Message delivery is not connected yet.</p>
          </form>
        </section>
      </main>
      <footer className="border-t py-8 text-center text-xs text-muted-foreground">© 2026 Musoev.live</footer>
    </div>
  );
}
