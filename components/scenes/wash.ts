// Pressure washing scroll scene + wash-the-patch toy.
import { all, bell, clamp, ease, one, pan, pop, scrolly, scrub, type Cleanup } from "./engine";

type Pass = {
  el: SVGElement;
  ax: "x" | "y";
  k: number;
  x0?: number;
  x1?: number;
  y?: number;
  sx0?: number;
  sx1?: number;
  box?: [number, number];
  x?: number;
  y0?: number;
  y1?: number;
};

export function initWash(page: HTMLElement): Cleanup {
  const root = page.querySelector<HTMLElement>(".scrolly");
  const svg = root?.querySelector<SVGSVGElement>("svg.house");
  if (!root || !svg) return () => {};
  const q = (s: string) => one(svg, s);
  const $ = (s: string) => all(svg, s);

  // Each pass: element, axis, start point and length (for the wand), in user units.
  const passes: Pass[] = [];
  $(".dclean .ds").forEach((el) => {
    const y = +el.getAttribute("y")!;
    const h = +el.getAttribute("height")!;
    // driveway is a trapezoid; wand runs across its width at that row
    const f = (y + h / 2 - 372) / 188;
    const xl = 330 - 190 * f;
    const xr = 510 + 210 * f;
    passes.push({ el, ax: "x", k: -1, x0: xl, x1: xr, y: y + h / 2, sx0: (xl - 130) / 600, sx1: (xr - 130) / 600 });
  });
  $(".sclean .sr").forEach((el) => {
    const y = +el.querySelector("rect")!.getAttribute("y")!;
    passes.push({ el, ax: "x", k: -1, x0: 110, x1: 530, y: y + 8, sx0: 0, sx1: 1, box: [110, 420] });
  });
  $(".fclean .fb").forEach((el) => {
    const x = +el.getAttribute("x")!;
    passes.push({ el, ax: "y", k: -1, x: x + 10, y0: 268, y1: 372 });
  });
  const NP = passes.length;
  const nD = svg.querySelectorAll(".dclean .ds").length;
  const nS = svg.querySelectorAll(".sclean .sr").length;
  passes.forEach((p) => {
    p.el.style.transformBox = "view-box";
  });

  const wand = q(".wand");
  const rinse = q(".rinse");
  const wets = $(".wet");
  const leaves = $(".leaves .lf").map((el) => ({ el, dx: +el.dataset.dx! }));
  const vf = q(".vf");
  const flash = q(".flash");
  const chip1 = q(".chip1");
  const chip2 = q(".chip2");
  const wall = q(".wall-lit");
  const wins = $(".win-glow");
  const shine = q(".shine");
  const sparks = $(".sp");
  const skyNew = root.querySelector<HTMLElement>(".sky-new");

  function setPass(p: Pass, k: number) {
    if (k === p.k) return;
    p.k = k;
    if (p.ax === "x") {
      // reveal from the left edge of the surface: scaleX around the stripe's left edge
      const left = p.box ? p.box[0] : 130;
      const sc = k <= 0 ? 0 : k >= 1 ? 1 : p.sx0! + (p.sx1! - p.sx0!) * k;
      p.el.style.transform = `translate(${left}px,0) scale(${sc.toFixed(4)},1) translate(${-left}px,0)`;
    } else {
      const sy = k <= 0 ? 0 : k;
      p.el.style.transform = `translate(0,${p.y0}px) scale(1,${sy.toFixed(4)}) translate(0,${-p.y0!}px)`;
    }
  }

  function render(t: number) {
    // 0 grimy .. 4 like new
    const ph = clamp((t - 0.25) / 0.6);
    vf.style.opacity = bell(t, 0.25, 0.6, 1.0, 1.25).toFixed(3);
    vf.style.transform = `translate(425px,465px) scale(${(1.25 - 0.25 * ease(ph)).toFixed(3)}) translate(-425px,-465px)`;
    flash.style.opacity = (0.75 * bell(t, 0.78, 0.85, 0.86, 1.0)).toFixed(3);
    pop(chip1, bell(t, 0.95, 1.08, 1.25, 1.38));
    pop(chip2, bell(t, 1.35, 1.48, 1.62, 1.75));
    // 2 · Rinse
    const rn = clamp((t - 1.5) / 0.6);
    rinse.style.opacity = (0.9 * bell(t, 1.5, 1.6, 2.05, 2.25)).toFixed(3);
    rinse.style.transform = `translate(${(-30 * rn).toFixed(1)}px,${(60 * rn).toFixed(1)}px)`;
    const wet = 0.28 * bell(t, 1.5, 1.7, 3.3, 3.6);
    for (const w of wets) w.style.opacity = wet.toFixed(3);
    for (let l = 0; l < leaves.length; l++) {
      const lk = ease(clamp((rn - (l / leaves.length) * 0.5) / 0.5));
      leaves[l].el.style.transform = lk ? `translate(${(leaves[l].dx * lk).toFixed(1)}px,${(40 * lk).toFixed(1)}px)` : "";
      leaves[l].el.style.opacity = (1 - lk).toFixed(3);
    }
    // 3 · Wash: passes run one after another
    const wsh = clamp((t - 2.3) / 1.15);
    const pos = wsh * NP;
    let active: Pass | null = null;
    let ak = 0;
    for (let i = 0; i < NP; i++) {
      const k = clamp(pos - i);
      setPass(passes[i], k);
      if (k > 0 && k < 1) {
        active = passes[i];
        ak = k;
      }
    }
    pan(
      svg!,
      425 -
        105 * ease(clamp((pos - nD + 0.7) / 1.4)) +
        320 * ease(clamp((pos - nD - nS + 0.7) / 1.4)) -
        215 * ease(clamp((t - 3.45) / 0.4)),
    );
    if (active) {
      let x: number;
      let y: number;
      if (active.ax === "x") {
        x = active.x0! + (active.x1! - active.x0!) * ak;
        y = active.y! - 40;
      } else {
        x = active.x!;
        y = active.y0! + (active.y1! - active.y0!) * ak - 40;
      }
      wand.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      wand.style.opacity = "1";
    } else {
      wand.style.opacity = "0";
    }
    // 4 · Like new
    const fin = clamp((t - 3.5) / 0.5);
    pop(skyNew, fin);
    pop(wall, 0.25 * fin);
    for (const w of wins) w.style.opacity = (0.45 * (1 - fin)).toFixed(3);
    shine.style.transform = `translateX(${(100 + 760 * fin).toFixed(1)}px)`;
    shine.style.opacity = Math.sin(Math.PI * fin).toFixed(3);
    for (let s = 0; s < sparks.length; s++) {
      const sv = ease(clamp((fin - 0.3 - s * 0.1) / 0.3));
      sparks[s].style.opacity = sv.toFixed(3);
      sparks[s].style.transform = `scale(${(0.2 + 0.8 * sv).toFixed(3)}) rotate(${(45 * sv).toFixed(0)}deg)`;
    }
  }

  const offScroll = scrolly({
    page,
    root,
    steps: 4,
    render,
    names: ["Scroll to wash it", "1 · Text a photo", "2 · Rinse", "3 · Wash", "4 · Like new"],
    reduceText: "Tap Before and After to compare.",
  });

  const offScrub = scrub({
    wrap: page.querySelector<HTMLElement>(".scrub-wrap"),
    brush: "stripe",
    drawBase(c, W, H, rnd) {
      c.fillStyle = "#c4ccd4";
      c.fillRect(0, 0, W, H);
      for (let i = 0; i < (W * H) / 60; i++) {
        c.fillStyle = rnd() > 0.5 ? "rgba(255,255,255,.25)" : "rgba(90,100,112,.18)";
        c.fillRect(rnd() * W, rnd() * H, 2, 2);
      }
      c.fillStyle = "rgba(60,70,82,.35)";
      c.fillRect(W * 0.62, 0, 2, H);
      c.fillRect(0, H * 0.55, W, 2);
    },
    drawDirt(c, W, H, rnd) {
      c.fillStyle = "#4a4e45";
      c.fillRect(0, 0, W, H);
      const cols = ["#3a3e36", "#3f4339", "#55594d", "#2f332c", "#5c6b44"];
      for (let i = 0; i < (W * H) / 700; i++) {
        c.fillStyle = cols[Math.floor(rnd() * cols.length)];
        c.beginPath();
        c.ellipse(rnd() * W, rnd() * H, 8 + rnd() * 26, 4 + rnd() * 10, rnd() * 0.5, 0, Math.PI * 2);
        c.fill();
      }
    },
  });

  return () => {
    offScroll();
    offScrub();
  };
}
