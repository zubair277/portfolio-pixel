import Link from "next/link";
import data from "../../lib/content";
import { Sprite } from "../../components/Sprite";
import { pageMetadata } from "../../lib/profile";
export const metadata = pageMetadata("Projects", "/projects/");
export default function Projects() {
  return (
    <div>
      <h1 className="visually-hidden">Projects</h1>
      <ul className="project-grid m-0 p-0 gap-4">
        {data.projects.map((project) => (
          <li key={project.slug} className="cell">
            <Link className="card p-6" href={`/projects/${project.slug}`}>
              <span className="flex items-start gap-4">
                <Sprite project={project} />
                <span className="title">
                  <strong>{project.name}</strong>
                  <span
                    className={`status ${project.status === "Live" ? "live" : ""}`}
                  >
                    <span aria-hidden="true" />
                    {project.status}
                  </span>
                </span>
              </span>
              <p>{project.summary}</p>
              <span>{project.load}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
