import Link from "next/link";
import data from "../lib/content";
import { Recommendation } from "../components/Content";
import { pageMetadata, profile } from "../lib/profile";
export const metadata = {
  ...pageMetadata("Home", "/"),
  title: { absolute: `${profile.name} - ${profile.title}` },
};
const skills: [string, string, number, string][] = data.skills.map((name) => [
  name.toUpperCase(),
  "YES",
  100,
  "listed on my portfolio",
]);
export default function Home() {
  return (
    <div className="home-page">
      <div className="flex justify-end">
        <Link
          className="availability"
          href="/hire"
          aria-label="Connect with Sayed Zubair"
        >
          <span className="chip green inline-flex items-center gap-2">
            <span aria-hidden="true" className="blinker" />
            Let’s connect
          </span>
        </Link>
      </div>
      <div className="intro flex flex-wrap items-start gap-6 mt-6">
        <img
          src="/assets/sayed/avatar-pixel.png"
          alt="Pixel art of Sayed Zubair solving a Rubik’s cube by the beach"
          width={160}
          height={160}
          style={{ aspectRatio: "1 / 1", objectFit: "cover" }}
        />
        <div>
          <h1>
            Hi, I&apos;m Sayed Zubair, a{" "}
            <span>
              Full Stack Developer &amp; AI Enthusiast from Goa, India
            </span>
          </h1>
          <p>
            I love turning ideas into real products and solving problems that
            matter.
          </p>
        </div>
      </div>
      <p>
        I build scalable web apps, explore AI and learn new technology every
        day. My projects include <Link href="/projects/notifyiq">NotifyIQ</Link>{" "}
        and <Link href="/projects/solar-crm-hub">Solar CRM Hub</Link>.
      </p>
      <p>
        Have a project in mind or just want to say hi? Let&apos;s connect on{" "}
        <a href="https://www.linkedin.com/in/sayed-zubair/">LinkedIn</a>.
      </p>
      <section className="skills mt-6" aria-labelledby="skills-heading">
        <div className="py-2">
          <h2 className="label secondary m-0 px-4 py-1" id="skills-heading">
            Technologies I use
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
              <span className="visually-hidden">{range}</span>
            </li>
          ))}
        </ul>
        <p className="skills-note mt-4 mb-0 p-4" aria-hidden="true">
          Listed technologies; bars show inclusion, not years or proficiency.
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
            Recommendations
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
