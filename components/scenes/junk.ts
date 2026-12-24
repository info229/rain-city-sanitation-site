// Junk removal scroll scene + "toss the leftovers" toy.
import { all, bell, clamp, ease, one, pan, pop, prefersReducedMotion, scrolly, type Cleanup } from "./engine";

export function initJunk(page: HTMLElement): Cleanup {
  const root = page.querySelector<HTMLElement>(".scrolly");
  const svg = root?.querySelector<SVGSVGElement>("svg.house");
  if (!root || !svg) return () => {};
  const q = (s: string) => one(svg, s);
  const $ = (s: string) => all(svg, s);
  const TX = 256;
  const TY = 372; // trailer landing point

  const items = $(".items .it").map((el) => {
    const d = el.dataset;
    return { el, cx: +d.cx!, cy: +d.cy!, spin: +d.spin!, lift: +d.lift!, o: +d.o!, k: -1 };
  });
  const N = items.length;
  const stains = $(".stains .st").map((el) => ({ el, x: +el.dataset.x! }));
  const rig = q(".rig");
  const heap = q(".heap");
  const broom = q(".broom");
  const dust = $(".dust .du");
  const puffs = $(".puffs .pf");
  const vf = q(".vf");
  const flash = q(".flash");
  const chip1 = q(".chip1");
  const chip2 = q(".chip2");
  const chip3 = q(".chip3");
  const gdirt = q(".gdirt");
  const gfloor = q(".gfloor-lit");
  const drive = q(".drive-lit");
  const wall = q(".wall-lit");
  const sparks = $(".sp");
  const skyNew = root.querySelector<HTMLElement>(".sky-new");

  function render(t: number) {
    // 0 (pile) .. 4 (swept, truck gone)
    const f1 = ease(clamp((t - 1.6) / 0.6));
    const f2 = ease(clamp((t - 3.1) / 0.5));
    pan(svg!, 590 - 190 * f1 + 170 * f2);
    // 1 · Text a photo
    const ph = clamp((t - 0.25) / 0.6);
    vf.style.opacity = bell(t, 0.25, 0.6, 1.0, 1.25).toFixed(3);
    vf.style.transform = `translate(605px,415px) scale(${(1.25 - 0.25 * ease(ph)).toFixed(3)}) translate(-605px,-415px)`;
    flash.style.opacity = (0.75 * bell(t, 0.78, 0.85, 0.86, 1.0)).toFixed(3);
    pop(chip1, bell(t, 0.95, 1.1, 1.35, 1.5));
    // 2 · Get a price: chip, then truck backs in
    pop(chip2, bell(t, 1.45, 1.6, 1.85, 1.98));
    pop(chip3, bell(t, 1.95, 2.08, 2.35, 2.5));
    const arrive = ease(clamp((t - 1.5) / 0.65));
    const leave = clamp((t - 3.55) / 0.42);
    const rx = -560 * (1 - arrive) - 820 * leave * leave;
    rig.style.transform = `translateX(${rx.toFixed(1)}px)`;
    for (let p = 0; p < puffs.length; p++) {
      const pv =
        leave > 0 && leave < 1
          ? (Math.sin(leave * Math.PI * 3 + p) * 0.5 + 0.5) * (1 - leave)
          : arrive > 0 && arrive < 1
            ? 0.4 * (1 - arrive)
            : 0;
      puffs[p].style.opacity = pv.toFixed(3);
    }
    // 3 · We load it: items arc into the trailer one by one
    const load = clamp((t - 2.15) / 0.95);
    let loaded = 0;
    for (let i = 0; i < N; i++) {
      const it = items[i];
      const k = clamp((load - (it.o / N) * 0.82) / 0.2);
      loaded += k;
      if (k === it.k) continue;
      it.k = k;
      if (!k) {
        it.el.style.transform = "";
        it.el.style.opacity = "1";
        continue;
      }
      const e = ease(k);
      const dx = (TX - it.cx) * e;
      const dy = (TY - it.cy) * e - it.lift * 4 * e * (1 - e);
      it.el.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) translate(${it.cx}px,${it.cy}px) rotate(${(it.spin * e).toFixed(1)}deg) scale(${(1 - 0.6 * e).toFixed(3)}) translate(${-it.cx}px,${-it.cy}px)`;
      it.el.style.opacity = (k > 0.85 ? 1 - (k - 0.85) / 0.15 : 1).toFixed(3);
    }
    heap.style.transform = `translateY(${(40 * (1 - loaded / N)).toFixed(1)}px)`;
    heap.style.opacity = clamp((loaded / N) * 3).toFixed(3);
    // 4 · Swept clean
    const sw = clamp((t - 3.05) / 0.55);
    broom.style.opacity = bell(t, 3.0, 3.08, 3.55, 3.65).toFixed(3);
    const bx = 400 + 360 * sw;
    const by = 470 + Math.sin(sw * Math.PI * 6) * 26;
    broom.style.transform = `translate(${bx.toFixed(1)}px,${by.toFixed(1)}px) rotate(${(Math.sin(sw * Math.PI * 12) * 10).toFixed(1)}deg)`;
    for (let s = 0; s < stains.length; s++) {
      const g = clamp((sw - stains[s].x * 0.85) / 0.15);
      stains[s].el.style.opacity = (0.75 * (1 - g)).toFixed(3);
    }
    for (let d = 0; d < dust.length; d++) {
      const dv = sw > 0 && sw < 1 ? 0.6 * Math.abs(Math.sin(sw * 20 + d)) : 0;
      dust[d].style.opacity = dv.toFixed(3);
      dust[d].style.transform = `translate(${(bx - 20 + d * 12).toFixed(1)}px,${(by + 18 - d * 5 - 10 * Math.abs(Math.sin(sw * 9 + d))).toFixed(1)}px)`;
    }
    pop(gdirt, 0.8 * (1 - clamp((t - 3.2) / 0.3)));
    pop(gfloor, 0.6 * clamp((t - 3.2) / 0.3));
    pop(drive, 0.22 * sw);
    const fin = clamp((t - 3.6) / 0.4);
    pop(skyNew, 0.85 * fin);
    pop(wall, 0.45 * fin);
    for (let sp = 0; sp < sparks.length; sp++) {
      const sv = ease(clamp((fin - 0.2 - sp * 0.1) / 0.3));
      sparks[sp].style.opacity = sv.toFixed(3);
      sparks[sp].style.transform = `scale(${(0.2 + 0.8 * sv).toFixed(3)}) rotate(${(45 * sv).toFixed(0)}deg)`;
    }
  }

  const offScroll = scrolly({
    page,
    root,
    steps: 4,
    render,
    names: ["Scroll to clear the driveway", "1 · Text a photo", "2 · Get a price", "3 · We load it", "4 · Swept clean"],
    reduceText: "Tap Before and After to compare.",
  });

  // ---------- Toss the leftovers ----------
  const box = page.querySelector<HTMLElement>("[data-toss]");
  if (!box) return offScroll;
  const btns = Array.from(box.querySelectorAll<HTMLButtonElement>(".toss-it"));
  const left = box.querySelector<HTMLElement>(".toss-left");
  const done = box.querySelector<HTMLElement>(".toss-done");
  const trailer = box.querySelector<HTMLElement>(".toss-trailer");
  const heapEl = box.querySelector<SVGElement>(".toss-heap");
  const resetBtn = box.querySelector<HTMLButtonElement>("[data-toss-reset]");
  let count = btns.length;
  const setHeap = () => {
    if (!heapEl) return;
    const f = (btns.length - count) / btns.length;
    heapEl.style.transform = `translateY(${(34 * (1 - f)).toFixed(1)}px)`;
    heapEl.style.opacity = f ? "1" : "0";
  };
  const gone = (b: HTMLButtonElement) => {
    b.hidden = true;
    count--;
    setHeap();
    if (left) left.textContent = count ? `${count} left` : "All loaded";
    if (!count && done) done.hidden = false;
  };
  const handlers = btns.map((b) => {
    const h = () => {
      if (b.dataset.busy) return;
      b.dataset.busy = "1";
      if (!trailer || prefersReducedMotion() || !b.animate) {
        gone(b);
        return;
      }
      const a = b.getBoundingClientRect();
      const z = trailer.getBoundingClientRect();
      const dx = z.left + z.width / 2 - (a.left + a.width / 2);
      const dy = z.top + z.height * 0.3 - (a.top + a.height / 2);
      const anim = b.animate(
        [
          { transform: "translate(0,0) rotate(0) scale(1)", opacity: 1 },
          {
            transform: `translate(${dx * 0.5}px,${dy * 0.5 - 90}px) rotate(${dx > 0 ? 160 : -160}deg) scale(.85)`,
            opacity: 1,
            offset: 0.5,
          },
          { transform: `translate(${dx}px,${dy}px) rotate(${dx > 0 ? 320 : -320}deg) scale(.35)`, opacity: 0 },
        ],
        { duration: 650, easing: "cubic-bezier(.3,.6,.4,1)" },
      );
      anim.onfinish = () => gone(b);
    };
    b.addEventListener("click", h);
    return () => b.removeEventListener("click", h);
  });
  const onReset = () => {
    btns.forEach((b) => {
      b.hidden = false;
      delete b.dataset.busy;
    });
    count = btns.length;
    if (left) left.textContent = `${count} left`;
    if (done) done.hidden = true;
    setHeap();
  };
  resetBtn?.addEventListener("click", onReset);
  setHeap();

  return () => {
    offScroll();
    handlers.forEach((off) => off());
    resetBtn?.removeEventListener("click", onReset);
  };
}
