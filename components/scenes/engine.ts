// Shared engine for the interactive scroll scenes (roof moss, junk removal, pressure washing).
// No libraries. Scroll position -> t (0..steps) -> scene-specific render(t).
// Only transforms and opacity are animated. prefers-reduced-motion gets a Before/After toggle instead.

export type Cleanup = () => void;

export const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const ease = (v: number) => v * v * (3 - 2 * v);
export const bell = (v: number, a: number, b: number, c: number, d: number) =>
  clamp((v - a) / (b - a)) * (1 - clamp((v - c) / (d - c)));

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** All matching SVG/HTML elements under root. */
export const all = (root: ParentNode, sel: string) => Array.from(root.querySelectorAll<SVGElement>(sel));

/** First matching element (scene markup is static, so these always exist). */
export const one = (root: ParentNode, sel: string) => root.querySelector<SVGElement>(sel) as SVGElement;

type El = HTMLElement | SVGElement;
export const pop = (el: El | null, v: number) => {
  if (el) el.style.opacity = v.toFixed(3);
};

type ScrollyOptions = {
  /** Wrapper that receives the `pinned` / `rm` mode classes. */
  page: HTMLElement;
  /** The `.scrolly` section. */
  root: HTMLElement;
  steps: number;
  names: string[];
  reduceText?: string;
  render: (t: number) => void;
};

export function scrolly(o: ScrollyOptions): Cleanup {
  const { page, root, steps, names } = o;
  const bar = root.querySelector<HTMLElement>(".hud .bar i");
  const label = root.querySelector<HTMLElement>(".hud-label");
  const slots = Array.from(root.querySelectorAll<HTMLElement>(".rslot"));
  let lastStep = -1;

  const draw = (t: number) => {
    o.render(t);
    if (bar) bar.style.transform = `scaleX(${(t / steps).toFixed(4)})`;
    const step = Math.max(0, Math.min(steps, Math.round(t)));
    if (step !== lastStep) {
      lastStep = step;
      if (label) label.textContent = names[step];
      slots.forEach((sl) => sl.classList.toggle("on", Number(sl.dataset.step) === step));
    }
  };

  if (prefersReducedMotion()) {
    page.classList.add("rm");
    const ip = root.querySelector(".intro-p");
    if (ip && o.reduceText) ip.textContent = o.reduceText;
    const btns = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-rm]"));
    const handlers = btns.map((b) => {
      const h = () => {
        btns.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
        o.render(b.dataset.rm === "1" ? steps : 0);
      };
      b.addEventListener("click", h);
      return () => b.removeEventListener("click", h);
    });
    o.render(0);
    slots.forEach((sl) => sl.classList.add("on"));
    return () => {
      handlers.forEach((off) => off());
      page.classList.remove("rm");
    };
  }

  page.classList.add("pinned");
  let ticking = false;
  let lastT = -1;
  let lastOut: boolean | null = null;
  let raf = 0;
  const update = () => {
    ticking = false;
    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight;
    const range = rect.height - vh;
    const p = range > 0 ? clamp(-rect.top / range) : 0;
    const t = p * steps;
    const out = rect.bottom < vh * 0.75;
    if (out !== lastOut) {
      lastOut = out;
      root.classList.toggle("out", out);
    }
    if (Math.abs(t - lastT) < 0.001) return;
    lastT = t;
    draw(t);
  };
  const req = () => {
    if (!ticking) {
      ticking = true;
      raf = requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", req, { passive: true });
  window.addEventListener("resize", req);
  update();
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", req);
    window.removeEventListener("resize", req);
    page.classList.remove("pinned");
  };
}

/** Mobile 'camera': on narrow screens the wide scene is zoomed and panned to follow the action. */
export function pan(svg: SVGSVGElement & { _pan?: number }, focusX: number) {
  if (prefersReducedMotion() || window.innerWidth >= 700) {
    if (svg._pan) {
      svg.style.transform = "";
      svg._pan = 0;
    }
    return;
  }
  const w = svg.getBoundingClientRect().width;
  const vw = window.innerWidth;
  let x = vw / 2 - (focusX / 800) * w;
  x = Math.min(0, Math.max(vw - w, x));
  svg._pan = 1;
  svg.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
}

export const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

type ScrubOptions = {
  wrap: HTMLElement | null;
  brush?: "stripe";
  drawBase: (ctx: CanvasRenderingContext2D, W: number, H: number, rnd: () => number) => void;
  drawDirt: (ctx: CanvasRenderingContext2D, W: number, H: number, rnd: () => number) => void;
};

/** Drag-to-clean canvas toy. */
export function scrub(o: ScrubOptions): Cleanup {
  const wrap = o.wrap;
  if (!wrap) return () => {};
  const panel = wrap.closest<HTMLElement>(".scrub");
  const base = wrap.querySelector<HTMLCanvasElement>(".scrub-base");
  const top = wrap.querySelector<HTMLCanvasElement>(".scrub-moss");
  if (!panel || !base || !top) return () => {};
  const pct = panel.querySelector<HTMLElement>(".scrub-pct");
  const done = wrap.querySelector<HTMLElement>(".scrub-done");
  const bctx = base.getContext("2d");
  const mctx = top.getContext("2d", { willReadFrequently: true });
  if (!bctx || !mctx) return () => {};
  let W = 0;
  let H = 0;
  let strokes = 0;
  let finished = false;
  let last: [number, number] | null = null;
  let down = false;
  let raf = 0;

  const setPct = (s: string) => {
    if (pct) pct.textContent = s;
  };
  const draw = () => {
    cancelAnimationFrame(raf);
    const r = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.round(r.width);
    H = Math.round(r.height);
    [base, top].forEach((c) => {
      c.width = W * dpr;
      c.height = H * dpr;
      c.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    mctx.globalCompositeOperation = "source-over";
    o.drawBase(bctx, W, H, seeded(11));
    o.drawDirt(mctx, W, H, seeded(23));
    finished = false;
    if (done) done.hidden = true;
    setPct("0% clean");
  };
  const finish = () => {
    finished = true;
    last = null;
    mctx.clearRect(0, 0, W, H);
    setPct("100% clean");
    if (done) done.hidden = false;
  };
  const measure = () => {
    try {
      const data = mctx.getImageData(0, 0, top.width, top.height).data;
      let left = 0;
      let n = 0;
      for (let i = 3; i < data.length; i += 64) {
        n++;
        if (data[i] > 40) left++;
      }
      const v = Math.round((1 - left / n) * 100);
      setPct(v + "% clean");
      if (v >= 90 && !finished) finish();
    } catch {
      /* ignore */
    }
  };
  const at = (x: number, y: number) => {
    const rad = Math.max(18, W / (o.brush === "stripe" ? 16 : 14));
    mctx.globalCompositeOperation = "destination-out";
    mctx.lineCap = o.brush === "stripe" ? "butt" : "round";
    mctx.lineJoin = "round";
    mctx.lineWidth = rad * 2;
    mctx.beginPath();
    if (last) {
      mctx.moveTo(last[0], last[1]);
      mctx.lineTo(x, y);
    } else {
      mctx.arc(x, y, rad, 0, Math.PI * 2);
      mctx.fill();
    }
    mctx.stroke();
    last = [x, y];
    if (++strokes % 6 === 0) measure();
  };
  const pos = (e: PointerEvent): [number, number] => {
    const r = top.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const onDown = (e: PointerEvent) => {
    down = true;
    last = null;
    top.setPointerCapture(e.pointerId);
    const p = pos(e);
    at(p[0], p[1]);
  };
  const onMove = (e: PointerEvent) => {
    if (!down) return;
    const p = pos(e);
    at(p[0], p[1]);
  };
  const onUp = () => {
    down = false;
    last = null;
    measure();
  };
  const onAuto = () => {
    const rows = o.brush === "stripe" ? 8 : 7;
    const n = 36;
    let i = 0;
    last = null;
    const go = () => {
      const row = Math.floor(i / n);
      const col = i % n;
      if (row >= rows) {
        finish();
        return;
      }
      const x = (row % 2 ? 1 - col / (n - 1) : col / (n - 1)) * W;
      const y = ((row + 0.5) * H) / rows;
      if (col === 0) last = null;
      at(x, y);
      i++;
      if (prefersReducedMotion()) go();
      else raf = requestAnimationFrame(go);
    };
    go();
  };
  const resetBtn = panel.querySelector("[data-reset]");
  const autoBtn = panel.querySelector("[data-auto]");
  top.addEventListener("pointerdown", onDown);
  top.addEventListener("pointermove", onMove);
  top.addEventListener("pointerup", onUp);
  top.addEventListener("pointercancel", onUp);
  resetBtn?.addEventListener("click", draw);
  autoBtn?.addEventListener("click", onAuto);
  top.tabIndex = 0;
  draw();
  let rt: ReturnType<typeof setTimeout> | undefined;
  const onResize = () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (Math.abs(wrap.getBoundingClientRect().width - W) > 2) draw();
    }, 200);
  };
  window.addEventListener("resize", onResize);
  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(rt);
    top.removeEventListener("pointerdown", onDown);
    top.removeEventListener("pointermove", onMove);
    top.removeEventListener("pointerup", onUp);
    top.removeEventListener("pointercancel", onUp);
    resetBtn?.removeEventListener("click", draw);
    autoBtn?.removeEventListener("click", onAuto);
    window.removeEventListener("resize", onResize);
  };
}
