"use client";

import { useEffect } from "react";
import { initJunk } from "./junk";
import { initRoof } from "./roof";
import { initWash } from "./wash";

const inits = { junk: initJunk, roof: initRoof, wash: initWash };

export type SceneName = keyof typeof inits;

/**
 * Brings a server-rendered scroll scene to life. The scene markup ships as plain HTML
 * (crawlable, no JS needed to read it); this client component only wires up the animation.
 */
export function SceneController({ scene, pageId }: { scene: SceneName; pageId: string }) {
  useEffect(() => {
    const page = document.getElementById(pageId);
    if (!page) return;
    return inits[scene](page);
  }, [scene, pageId]);
  return null;
}
