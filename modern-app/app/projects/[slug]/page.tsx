import Link from "next/link";
import { notFound } from "next/navigation";
import data from "../../../lib/content";
import { Sprite } from "../../../components/Sprite";
import { pageMetadata } from "../../../lib/profile";
import { Screenshot } from "../../../components/Content";
export function generateStaticParams() {
  return data.projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = data.projects.find((p) => p.slug === slug);
  return pageMetadata(
    project?.name ?? "Project not found",
    `/projects/${slug}/`,
    project?.summary,
  );
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = data.projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <article>
      <p className="back mt-0 mb-6">
        <Link href="/projects">&lt; Back to projects</Link>
      </p>
      <header className="project-header flex flex-wrap-reverse items-center justify-between gap-4 p-6">
        <div>
          <h1>{project.name}</h1>
          {project.url && (
            <p>
              <a href={project.url}>{project.urlLabel}</a>
            </p>
          )}
        </div>
        <Sprite project={project} cell={7} />
      </header>
      <div className="project-body mt-6">
        {project.blocks.map((block, i) =>
          block.type === "ul" && "items" in block ? (
            <ul key={i}>
              {block.items?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : block.type === "h2" ? (
            <h2 key={i}>{block.text}</h2>
          ) : (
            <p key={i}>{block.text}</p>
          ),
        )}
      </div>
      <Screenshot project={project} />
      {project.goals.length > 0 && (
        <section className="mt-6">
          <h2 className="label yellow">What it was meant to be</h2>
          <ul className="goals m-0 p-0">
            {project.goals.map((goal) => (
              <li key={goal.title}>
                <h2>{goal.title}</h2>
                <p>{goal.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
