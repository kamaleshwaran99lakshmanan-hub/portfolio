// A stylised solar system on canvas. Sizes and distances are not to scale.
const NAMES = ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"];
const PLANETS = [
  // orbit and size are fractions of the system radius; speed is relative to Earth.
  { orbit: 0.17, size: 0.012, speed: 2.2, color: "#a8a29e" }, // Mercury
  { orbit: 0.25, size: 0.019, speed: 1.6, color: "#e9b872" }, // Venus
  { orbit: 0.34, size: 0.021, speed: 1.0, color: "#3b82f6" }, // Earth
  { orbit: 0.43, size: 0.016, speed: 0.8, color: "#dc5a3c" }, // Mars
  { orbit: 0.58, size: 0.052, speed: 0.45, color: "#c99a6b" }, // Jupiter
  { orbit: 0.73, size: 0.042, speed: 0.32, color: "#d9b865" }, // Saturn
  { orbit: 0.87, size: 0.030, speed: 0.23, color: "#5ec4cf" }, // Uranus
  { orbit: 1.0, size: 0.029, speed: 0.18, color: "#4666d8" }, // Neptune
];
const FLAT = 0.42; // how much the orbits are tilted away from the viewer

export function drawSolar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, turn: number, alpha: number, light: boolean, mouse: { x: number; y: number } | null) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.rotate(-0.22);

  ctx.lineWidth = 1;
  ctx.strokeStyle = light ? "rgba(51, 65, 85, 0.25)" : "rgba(148, 163, 184, 0.22)";
  for (const p of PLANETS) {
    ctx.beginPath();
    ctx.ellipse(0, 0, p.orbit * r, p.orbit * r * FLAT, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  const bodies = PLANETS.map((p, i) => {
    const a = i * 2.4 + turn * p.speed;
    return { ...p, name: NAMES[i], x: Math.cos(a) * p.orbit * r, y: Math.sin(a) * p.orbit * r * FLAT };
  });

  const sun = () => {
    const s = r * 0.085;
    const glow = ctx.createRadialGradient(0, 0, s * 0.5, 0, 0, s * 3);
    glow.addColorStop(0, "rgba(251, 191, 36, 0.7)");
    glow.addColorStop(1, "rgba(251, 191, 36, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(-s * 3, -s * 3, s * 6, s * 6);
    ball(0, 0, s, "#f59e0b", "#fff7cc");
  };

  // Lit on the side given by (lx, ly), which for planets faces the sun.
  const ball = (x: number, y: number, size: number, color: string, shine: string, lx = -0.35, ly = -0.35) => {
    const g = ctx.createRadialGradient(x + lx * size, y + ly * size, size * 0.1, x, y, size);
    g.addColorStop(0, shine);
    g.addColorStop(0.6, color);
    g.addColorStop(1, light || color === "#f59e0b" ? color : "#111827"); // the sun has no shadow
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  };

  const planet = (b: (typeof bodies)[number]) => {
    const size = Math.max(2, b.size * r);
    const d = Math.hypot(b.x, b.y) || 1;
    ball(b.x, b.y, size, b.color, "#ffffff", (-b.x / d) * 0.5, (-b.y / d) * 0.5);
    if (b.orbit === 0.73) {
      ctx.strokeStyle = "rgba(217, 184, 101, 0.8)";
      ctx.lineWidth = size * 0.28;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, size * 1.9, size * 0.6, 0, -0.25, Math.PI + 0.25); // front arc
      ctx.stroke();
      ctx.globalAlpha = alpha * 0.45;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, size * 1.9, size * 0.6, 0, Math.PI + 0.25, Math.PI * 2 - 0.25);
      ctx.stroke();
      ctx.globalAlpha = alpha;
    }
  };

  // Planets behind the sun first, then the sun, then those in front.
  bodies.filter((b) => b.y < 0).sort((a, b) => a.y - b.y).forEach(planet);
  sun();
  bodies.filter((b) => b.y >= 0).sort((a, b) => a.y - b.y).forEach(planet);
  ctx.restore();

  // Name the planet under the pointer. Undo the system's tilt to find its screen position.
  if (!mouse) return;
  for (const b of bodies) {
    const x = cx + b.x * Math.cos(-0.22) - b.y * Math.sin(-0.22);
    const y = cy + b.x * Math.sin(-0.22) + b.y * Math.cos(-0.22);
    const size = Math.max(2, b.size * r);
    if (Math.hypot(mouse.x - x, mouse.y - y) > size + 10) continue;
    ctx.save();
    ctx.font = "600 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = light ? "#0f172a" : "#ffffff";
    ctx.fillText(b.name, x, y - size - 10);
    ctx.restore();
    break;
  }
}
