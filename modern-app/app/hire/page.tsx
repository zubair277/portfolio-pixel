export const metadata = { title: "Hire me" };
export default function Hire() {
  return (
    <div className="hire-page">
      <h1>Looking to hire a James?</h1>
      <p>
        I&apos;m available for both contract and permanent roles and want a new
        home.
      </p>
      <p>
        So if you&apos;re looking for an experienced cross stack full stack
        engineer give me a shout!
      </p>
      <div className="actions flex flex-wrap gap-2">
        <a className="primary" href="mailto:james.mahy@cevo.co.uk">
          E-mail me
        </a>
        <a className="secondary" href="https://www.linkedin.com/in/james-mahy/">
          LinkedIn
        </a>
        <a className="outlined" href="/cv/james-mahy-cv.pdf">
          CV (PDF)
        </a>
      </div>
    </div>
  );
}
