// Roof moss scroll scene + scrub patch.
import { all, clamp, ease, one, scrolly, scrub, type Cleanup } from "./engine";

export function initRoof(page: HTMLElement): Cleanup {
  const root = page.querySelector<HTMLElement>(".scrolly");
  const svg = root?.querySelector<SVGSVGElement>("svg.house");
  if (!root || !svg) return () => {};
  const $ = (s: string) => all(svg, s);

  const clumps = $(".moss .c").map((el) => ({ el, t: +el.dataset.t!, dx: +el.dataset.dx!, k: -1 }));
  const debris = $(".debris .d").map((el) => ({ el, t: +el.dataset.t!, dx: +el.dataset.dx!, k: -1 }));
  const strips = $(".grime .gs");
  const sparks = $(".sp");
  const scan = one(svg, ".scan");
  const wand = one(svg, ".wand");
  const shine = one(svg, ".shine");
  const marks = one(svg, ".marks");
  const splash = one(svg, ".splash");
  const wall = one(svg, ".wall-lit");
  const wins = $(".win-glow");
  const skyNew = root.querySelector<HTMLElement>(".sky-new")!;
  const rain = root.querySelector<HTMLElement>(".rain")!;

  function render(t: number) {
    // t: 0 (mossy) .. 5 (clean)
    const insp = clamp((t - 0.35) / 0.9);
    const moss = clamp((t - 1.35) / 1.05);
    const clean = clamp((t - 2.45) / 0.85);
    const gut = clamp((t - 3.4) / 0.8);
    const fin = clamp((t - 4.15) / 0.75);

    scan.style.transform = `translateY(${(130 + 170 * insp).toFixed(1)}px)`;
    scan.style.opacity = (Math.sin(Math.PI * insp) * 0.9).toFixed(3);
    marks.style.opacity = (clamp(insp * 2.5) * (1 - clamp(moss * 1.6))).toFixed(3);

    for (const c of clumps) {
      const k = ease(clamp((moss - c.t * 0.72) / 0.28));
      if (k === c.k) continue;
      c.k = k;
      c.el.style.transform = k
        ? `translate(${(c.dx * k).toFixed(1)}px,${(150 * k * k).toFixed(1)}px) rotate(${(c.dx * k).toFixed(1)}deg) scale(${(1 - 0.3 * k).toFixed(3)})`
        : "";
      c.el.style.opacity = (1 - k).toFixed(3);
    }
    for (let s = 0; s < strips.length; s++) {
      const g = clamp((clean - (s / strips.length) * 0.7) / 0.3);
      strips[s].style.opacity = (0.62 * (1 - g)).toFixed(3);
    }
    wand.style.transform = `translateX(${(110 + 580 * clean).toFixed(1)}px)`;
    wand.style.opacity = Math.sin(Math.PI * clean).toFixed(3);

    for (const b of debris) {
      const q = ease(clamp((gut - b.t * 0.7) / 0.3));
      if (q === b.k) continue;
      b.k = q;
      b.el.style.transform = q
        ? `translate(${(b.dx * q).toFixed(1)}px,${(-50 * q + 30 * q * q).toFixed(1)}px) rotate(${(b.dx * 3 * q).toFixed(0)}deg)`
        : "";
      b.el.style.opacity = (1 - q).toFixed(3);
    }
    splash.style.opacity = (clamp((gut - 0.6) / 0.4) * (1 - fin * 0.6)).toFixed(3);

    skyNew.style.opacity = fin.toFixed(3);
    rain.style.opacity = (0.5 * (1 - clamp((t - 1) / 1.6))).toFixed(3);
    wall.style.opacity = (0.55 * fin).toFixed(3);
    for (const w of wins) w.style.opacity = (0.55 * (1 - fin)).toFixed(3);
    shine.style.transform = `translateX(${(100 + 760 * fin).toFixed(1)}px)`;
    shine.style.opacity = Math.sin(Math.PI * fin).toFixed(3);
    for (let p = 0; p < sparks.length; p++) {
      const sv = ease(clamp((fin - 0.4 - p * 0.1) / 0.3));
      sparks[p].style.opacity = sv.toFixed(3);
      sparks[p].style.transform = `scale(${(0.2 + 0.8 * sv).toFixed(3)}) rotate(${(45 * sv).toFixed(0)}deg)`;
    }
  }

  const offScroll = scrolly({
    page,
    root,
    steps: 5,
    render,
    names: [
      "Scroll to clean the roof",
      "1 · Inspect",
      "2 · Hand-remove moss",
      "3 · Clean shingles",
      "4 · Clear gutters",
      "5 · Brand new look",
    ],
    reduceText: "Tap Before and After to compare.",
  });

  const greens = ["#4f7f25", "#5f9a2c", "#6fae35", "#87c447", "#3f6b1e"];
  const offScrub = scrub({
    wrap: page.querySelector<HTMLElement>(".scrub-wrap"),
    drawBase(bctx, W, H, rnd) {
      const rowH = Math.max(18, H / 8);
      const tab = rowH * 1.9;
      const pal = ["#3b4659", "#36415a", "#414d63", "#465269", "#323d52"];
      for (let y = 0, j = 0; y < H; y += rowH, j++) {
        for (let x = (-(j % 2) * tab) / 2; x < W; x += tab) {
          bctx.fillStyle = pal[Math.floor(rnd() * pal.length)];
          bctx.fillRect(x, y, tab - 2, rowH);
        }
        bctx.fillStyle = "rgba(86,99,123,.6)";
        bctx.fillRect(0, y, W, 2);
        bctx.fillStyle = "rgba(20,26,36,.85)";
        bctx.fillRect(0, y + rowH - 2, W, 2);
      }
    },
    drawDirt(mctx, W, H, rnd) {
      mctx.fillStyle = "rgba(70,92,40,.78)";
      mctx.fillRect(0, 0, W, H);
      for (let i = 0; i < (W * H) / 500; i++) {
        mctx.fillStyle = greens[Math.floor(rnd() * greens.length)];
        mctx.beginPath();
        mctx.ellipse(rnd() * W, rnd() * H, 6 + rnd() * 14, 3 + rnd() * 7, rnd() * 0.6 - 0.3, 0, Math.PI * 2);
        mctx.fill();
      }
      for (let s = 0; s < (W * H) / 900; s++) {
        mctx.fillStyle = "#a8d86a";
        mctx.fillRect(rnd() * W, rnd() * H, 2, 2);
      }
    },
  });

  return () => {
    offScroll();
    offScrub();
  };
}
