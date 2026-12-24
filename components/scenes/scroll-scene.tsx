import { SceneController, type SceneName } from "./scene-controller";
import junkScene from "./markup/junk-scene";
import junkFinale from "./markup/junk-finale";
import roofScene from "./markup/roof-scene";
import roofFinale from "./markup/roof-finale";
import washScene from "./markup/wash-scene";
import washFinale from "./markup/wash-finale";

const scenes: Record<SceneName, { label: string; scene: string; finale: string; pageClass: string }> = {
  junk: { label: "Junk removal & yard cleanup, step by step", scene: junkScene, finale: junkFinale, pageClass: "junk-page" },
  roof: { label: "Roof moss removal, step by step", scene: roofScene, finale: roofFinale, pageClass: "roof-page" },
  wash: { label: "Pressure washing, step by step", scene: washScene, finale: washFinale, pageClass: "wash-page" },
};

/**
 * Interactive scroll scene + "try it" finale from the approved Night concept.
 * Children render inside the finale section (used for the real job photos strip).
 */
export function ScrollScene({ name, children }: { name: SceneName; children?: React.ReactNode }) {
  const s = scenes[name];
  const pageId = `scene-${name}`;
  return (
    <div id={pageId} className={`scene-page ${s.pageClass}`}>
      <section className="scrolly" aria-label={s.label} dangerouslySetInnerHTML={{ __html: s.scene }} />
      <section className="finale" aria-labelledby="fin-h">
        <div dangerouslySetInnerHTML={{ __html: s.finale }} />
        {children}
      </section>
      <SceneController scene={name} pageId={pageId} />
    </div>
  );
}
