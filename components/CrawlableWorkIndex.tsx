import { PROJECTS } from "@/lib/data";
import { projectPath } from "@/lib/site";

/** Crawlable project links for search engines (visually hidden; grid is enhanced by JS). */
export default function CrawlableWorkIndex() {
  return (
    <nav className="sr-only" aria-label="Case studies">
      <h2>Case studies</h2>
      <ul>
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <a href={projectPath(p.id)}>
              {p.name} — {p.kind}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}