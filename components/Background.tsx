"use client";
import { useEffect, useRef } from "react";

// A network of "services" passing messages. Scrolling moves it in depth layers
// and shifts its colour.
export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0, smooth = window.scrollY;
    let nodes: { x: number; y: number; vx: number; vy: number; depth: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const widthChanged = window.innerWidth !== w;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Mobile toolbars change only the height; keep the nodes then.
      if (widthChanged) {
        nodes = Array.from({ length: Math.min(90, Math.floor((w * h) / 14000)) }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          depth: 0.2 + Math.random() * 0.8,
        }));
      }
      if (still) draw(0);
    };

    const draw = (time: number) => {
      smooth += (window.scrollY - smooth) * 0.08;
      const max = document.documentElement.scrollHeight - h;
      const hue = 175 + (max > 0 ? smooth / max : 0) * 110;
      ctx.clearRect(0, 0, w, h);

      const points = nodes.map((n) => {
        if (!still) {
          n.x = (n.x + n.vx + w) % w;
          n.y = (n.y + n.vy + h) % h;
        }
        const shift = still ? 0 : smooth * n.depth * 0.5;
        return { x: n.x, y: (((n.y - shift) % h) + h) % h, depth: n.depth };
      });

      points.forEach((a, i) => {
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > 140) continue;
          ctx.strokeStyle = `hsla(${hue}, 80%, 60%, ${(1 - d / 140) * 0.28})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          // A "message" travelling along some of the links.
          if (!still && (i + j) % 11 === 0) {
            const t = (time / 1800 + i * 0.13) % 1;
            ctx.fillStyle = `hsla(${hue}, 100%, 75%, 0.9)`;
            ctx.fillRect(a.x + (b.x - a.x) * t - 1.5, a.y + (b.y - a.y) * t - 1.5, 3, 3);
          }
        }
        ctx.fillStyle = `hsla(${hue}, 90%, 70%, ${0.25 + a.depth * 0.5})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1 + a.depth * 2, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!still) frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="bg" aria-hidden="true" />;
}
