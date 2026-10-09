import Link from "next/link";
import data from "../lib/content.json";
import { Recommendation } from "../components/Content";
const skills: [string, string, number, string][] = [
  ["JAVASCRIPT", "20Y", 100, "2005 > 2026"],
  ["PHP", "20Y", 100, "2005 > 2025"],
  ["NODE", "10Y", 50, "2012 > 2025"],
  ["AWS", "10Y", 50, "2014 > 2026"],
  ["TYPESCRIPT", "7Y", 35, "2019 > 2026"],
  ["REACT", "6Y", 30, "2020 > 2026"],
  ["REACT NATIVE", "6Y", 30, "2020 > 2026"],
  ["JAVA", "5Y", 25, "2005 > 2025"],
  ["OBJECTIVE-C + SWIFT", "3Y", 15, "2012 > 2025"],
  ["AI / LLM", "1.5Y", 8, "2024 > 2026"],
  ["KOTLIN", "1Y", 5, "2024 > 2026"],
  ["AZURE", "1Y", 5, "2021"],
];
export default function Home() {
  return (
    <div className="home-page">
      <div className="flex justify-end">
        <Link
          className="availability"
          href="/hire"
          aria-label="Available 08/2026 - hire me"
        >
          <span className="chip green inline-flex items-center gap-2">
            <span aria-hidden="true" className="blinker" />
            Available 08/2026
          </span>
        </Link>
      </div>
      <div className="intro flex flex-wrap items-start gap-6 mt-6">
        <img
          src="/assets/james-pixel-CMny9f1A.png"
          alt="Pixel-art portrait of James Mahy"
          width={160}
          height={160}
        />
        <div>
          <h1>
            Hi, I&apos;m James, a{" "}
            <span>
              Full Stack Engineer with 20 Years experience from Bristol in the
              UK
            </span>
          </h1>
          <p>
            I grew up in the 80s/90s and became obsessed with building stuff
            from the moment I got my first C64.
          </p>
        </div>
      </div>
      <p>
        You might know me from building <Link href="/projects/sosa">SoSa</Link>{" "}
        or <Link href="/projects/bearly-fit">Bearly Fit</Link> on{" "}
        <a href="https://twitch.tv/mahybe">Twitch</a> or sharing my journey
        through <a href="https://mahybe.substack.com/">Substack</a> or{" "}
        <a href="https://www.linkedin.com/in/james-mahy/">LinkedIn</a>.
      </p>
      <p>
        If you&apos;re looking for a passionate, experienced, product led and
        user focused engineer then let&apos;s have a chat :)
      </p>
      <section className="skills mt-6" aria-labelledby="skills-heading">
        <div className="py-2">
          <h2 className="label secondary m-0 px-4 py-1" id="skills-heading">
            20 years, by language
          </h2>
        </div>
        <ul className="rows mt-2 mb-0 p-4">
          {skills.map(([name, years, width, range]) => (
            <li key={name} tabIndex={0}>
              <span className="name">{name}</span>
              <span aria-hidden="true" className="track">
                <span className="fill" style={{ width: `${width}%` }} />
              </span>
              <span className="years">{years}</span>
              <span className="visually-hidden">Used {range}</span>
            </li>
          ))}
        </ul>
        <p className="skills-note mt-4 mb-0 p-4" aria-hidden="true">
          Years worked, across the roles on the CV.
        </p>
      </section>
      <section
        className="recommendations mt-6"
        aria-labelledby="recommendations-heading"
      >
        <div className="py-2">
          <h2
            id="recommendations-heading"
            className="label light m-0 px-4 py-1"
          >
            Nice things people said
          </h2>
        </div>
        <ul className="list flex flex-col gap-6 mt-4 mb-0 p-4">
          {data.recommendations.map((item) => (
            <Recommendation key={item.name} item={item} />
          ))}
        </ul>
      </section>
    </div>
  );
}
