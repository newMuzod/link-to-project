import { useEffect, useRef, useState, type PointerEvent } from "react";

export function usePointerMotion<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  function onPointerMove(event: PointerEvent<T>) {
    const element = ref.current;
    if (!element || event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    element.style.setProperty("--pointer-x", `${x * 100}%`);
    element.style.setProperty("--pointer-y", `${y * 100}%`);
    element.style.setProperty("--tilt-x", `${(0.5 - y) * 9}deg`);
    element.style.setProperty("--tilt-y", `${(x - 0.5) * 9}deg`);
    element.style.setProperty("--depth-x", `${(x - 0.5) * 12}px`);
    element.style.setProperty("--depth-y", `${(y - 0.5) * 12}px`);
  }
  function onPointerLeave() {
    const element = ref.current;
    if (!element) return;
    for (const property of ["--tilt-x", "--tilt-y", "--depth-x", "--depth-y"]) element.style.removeProperty(property);
  }
  return { ref, onPointerMove, onPointerLeave };
}

export function useReplayInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setVisible(entry.isIntersecting);
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

export function AnimatedSkill({ name, value, index, visible }: { name: string; value: number; index: number; visible: boolean }) {
  const pointer = usePointerMotion<HTMLDivElement>();
  const [count, setCount] = useState(value);
  const bar = useRef<HTMLDivElement>(null);
  const item = pointer.ref;
  useEffect(() => {
    item.current?.style.setProperty("--entrance-delay", `${index * 85}ms`);
    bar.current?.style.setProperty("--skill-width", `${value}%`);
  }, [index, value, item]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }
    setCount(0);
    if (!visible) return;
    let frame = 0;
    const start = performance.now() + index * 85;
    function tick(now: number) {
      const progress = Math.min(1, Math.max(0, (now - start) / 1100));
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, value, index]);
  return (
    <div {...pointer} className={`skill-motion ${visible ? "is-visible" : ""}`}>
      <div className="relative flex justify-between text-sm"><span>{name}</span><span className="tabular-nums text-muted-foreground" aria-label={`${value}%`}>{count}%</span></div>
      <div className="relative mt-2 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label={name} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <div ref={bar} className="skill-fill h-full rounded-full bg-linear-to-r from-sky to-violet" />
      </div>
    </div>
  );
}

export function MotionCard({ children, className }: { children: React.ReactNode; className: string }) {
  const pointer = usePointerMotion<HTMLElement>();
  return <article {...pointer} className={`motion-card ${className}`}>{children}</article>;
}

export function HeroBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvasElement = ref.current;
    const parentElement = canvasElement?.parentElement;
    const drawingContext = canvasElement?.getContext("2d");
    if (!canvasElement || !parentElement || !drawingContext) return;
    const canvas = canvasElement;
    const parent = parentElement;
    const context = drawingContext;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const target = { x: 0.6, y: 0.45 };
    const cursor = { ...target };
    const particles = Array.from({ length: 38 }, (_, i) => ({ x: ((i * 73 + 19) % 101) / 101, y: ((i * 47 + 11) % 103) / 103, phase: i * 1.7 }));
    const styles = getComputedStyle(parent);
    const sky = styles.getPropertyValue("--sky").trim();
    const violet = styles.getPropertyValue("--violet").trim();
    function resize() {
      width = parent?.clientWidth ?? 0;
      height = parent?.clientHeight ?? 0;
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    function move(event: globalThis.PointerEvent) {
      if (event.pointerType === "touch") return;
      const rect = parent?.getBoundingClientRect();
      if (!rect) return;
      target.x = (event.clientX - rect.left) / rect.width;
      target.y = (event.clientY - rect.top) / rect.height;
    }
    function draw(now: number) {
      context.clearRect(0, 0, width, height);
      cursor.x += (target.x - cursor.x) * 0.045;
      cursor.y += (target.y - cursor.y) * 0.045;
      const time = reduced.matches ? 0 : now / 2200;
      const points = particles.map((p) => ({ x: p.x * width + Math.sin(time + p.phase) * 9 + (cursor.x - 0.5) * 18, y: p.y * height + Math.cos(time * 0.6 + p.phase) * 9 + (cursor.y - 0.5) * 14 }));
      points.forEach((point, i) => {
        const distance = Math.hypot(point.x - cursor.x * width, point.y - cursor.y * height);
        context.fillStyle = i % 3 === 0 ? violet : sky;
        context.globalAlpha = 0.18 + Math.max(0, 1 - distance / 240) * 0.5;
        context.beginPath();
        context.arc(point.x, point.y, i % 4 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
        context.fill();
        points.slice(i + 1).forEach((next) => {
          const length = Math.hypot(point.x - next.x, point.y - next.y);
          if (length > 145) return;
          context.strokeStyle = sky;
          context.globalAlpha = (1 - length / 145) * (distance < 240 ? 0.22 : 0.07);
          context.lineWidth = 0.65;
          context.beginPath(); context.moveTo(point.x, point.y); context.lineTo(next.x, next.y); context.stroke();
        });
      });
      context.globalAlpha = 1;
      if (!reduced.matches && visible) frame = requestAnimationFrame(draw);
    }
    function restart() { cancelAnimationFrame(frame); draw(performance.now()); }
    const resizeObserver = new ResizeObserver(() => { resize(); restart(); });
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = Boolean(entry?.isIntersecting); if (visible) restart(); else cancelAnimationFrame(frame); });
    resizeObserver.observe(parent);
    visibilityObserver.observe(parent);
    parent.addEventListener("pointermove", move);
    reduced.addEventListener("change", restart);
    return () => { cancelAnimationFrame(frame); resizeObserver.disconnect(); visibilityObserver.disconnect(); parent.removeEventListener("pointermove", move); reduced.removeEventListener("change", restart); };
  }, []);
  return <><div className="hero-light-field" aria-hidden="true" /><canvas ref={ref} className="hero-network" aria-hidden="true" /></>;
}