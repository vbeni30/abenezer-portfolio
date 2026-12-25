import { PROJECTS } from "@/lib/data";
import { ALT, META } from "@/lib/meta";
import { projectPath } from "@/lib/site";
import Image from "next/image";

const ROWS = [
  ["gela", "abol"],
  ["addis-posters", "peel-lab"],
  ["abol-packaging", "internova"],
];

const sizes = META as unknown as Record<string, [number, number]>;

function size(key: string): [number, number] {
  return sizes[key] ?? [1600, 1000];
}

export default function HomeGrid() {
  return (
    <>
      {ROWS.map((row) => (
        <div className="row" key={row.join("-")}>
          {row.map((id) => {
            const p = PROJECTS.find((x) => x.id === id);
            if (!p) return null;
            const i = PROJECTS.indexOf(p);
            const [w, h] = size(p.cover);
            const aspect = (w / h).toFixed(4);
            const alt = (ALT as Record<string, string>)[p.cover] ?? p.name;
            const priority = i < 2;
            return (
              <a
                key={p.id}
                className="tile"
                href={projectPath(p.id)}
                data-id={p.id}
                data-fly
                style={{ "--a": aspect } as React.CSSProperties}
              >
                <div className="im">
                  <Image
                    src={`/img/${p.cover}.webp`}
                    alt={alt}
                    fill
                    sizes="(max-width: 820px) 100vw, 48vw"
                    priority={priority}
                    fetchPriority={priority ? "high" : "auto"}
                  />
                </div>
                <div className="cap">
                  <span className="no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="nm">
                    <span>{p.name}</span>
                    <span aria-hidden="true">Open case study</span>
                  </span>
                  <span className="kd">{p.kind}</span>
                </div>
              </a>
            );
          })}
        </div>
      ))}
    </>
  );
}