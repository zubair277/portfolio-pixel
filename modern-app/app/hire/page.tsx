import { profile, pageMetadata } from "../../lib/profile";
export const metadata = pageMetadata("Hire me", "/hire/");
export default function Hire() {
  return (
    <div className="hire-page">
      <h1>Looking to work with Sayed Zubair?</h1>
      <p>
        I&apos;m a Full Stack Developer &amp; AI Enthusiast based in Goa, India.
      </p>
      <p>
        Have a project in mind, a question, or just want to say hi? I&apos;d
        love to hear from you!
      </p>
      <div className="actions flex flex-wrap gap-2">
        <a className="primary" href={`mailto:${profile.email}`}>
          E-mail me
        </a>
        <a className="secondary" href={profile.linkedin}>
          LinkedIn
        </a>
        <a
          className="outlined"
          role="link"
          aria-disabled="true"
          tabIndex={0}
          title="CV PDF not yet supplied"
        >
          CV pending
        </a>
      </div>
    </div>
  );
}
