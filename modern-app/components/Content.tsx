"use client";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import data from "../lib/content.json";
import type { Project, RecommendationData, RoleData } from "../lib/content";
export function Recommendation({ item }: { item: RecommendationData }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li>
      <img src={item.image} alt="" width={64} height={64} loading="lazy" />
      <div>
        <blockquote id={id} className={open ? "" : "clamped"}>
          {item.quote}
        </blockquote>
        <button
          className="toggle p-0 mt-2"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${open ? "Collapse" : "Read all of"} ${item.name}’s recommendation`}
          onClick={() => setOpen(!open)}
        >
          {open ? "Less..." : "More..."}
        </button>
        <p>
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            {item.name}
          </a>
        </p>
        <p>{item.role}</p>
      </div>
    </li>
  );
}
const filters = [
  "Typescript",
  "JavaScript",
  "PHP",
  "Kotlin",
  "Swift",
  "Objective-C",
  "Java",
  "C#",
  "React",
  "React Native",
  "Node",
  "NestJS",
  "Laravel",
  "AWS",
  "Azure",
];
const aliases: Record<string, string[]> = {
  Node: ["node", "nodejs", "express", "nestjs", "socket io", "lambdas"],
  React: ["react", "reactjs", "react dom"],
  "React Native": ["react native", "react native web"],
  AWS: [
    "aws",
    "cdk",
    "ec2",
    "s3",
    "ses",
    "lambdas",
    "dynamodb",
    "route53",
    "cloudfront",
  ],
  Azure: ["azure", "azure b2c", "azure devops", ".net"],
  JavaScript: ["javascript", "typescript", "js", "ecmascript"],
  Typescript: ["typescript", "javascript", "js", "ecmascript"],
  "Objective-C": ["objective-c", "objective c"],
  Java: ["java", "android (java)"],
  Swift: ["swift", "ios (objective c, swift, phonegap)"],
  Kotlin: ["kotlin"],
};
function matches(tech: string, filter: string) {
  return tech
    .toLowerCase()
    .split(",")
    .some((token) =>
      (aliases[filter] ?? [filter.toLowerCase()]).some((alias) =>
        ` ${token
          .replace(/[/()]+/g, " ")
          .replace(/\s+/g, " ")
          .trim()} `.includes(` ${alias} `),
      ),
    );
}
export function Resume() {
  const [picked, setPicked] = useState<string[]>([]);
  const roles = data.roles.filter(
    (role) =>
      !picked.length || picked.some((filter) => matches(role.tech, filter)),
  );
  function toggle(filter: string) {
    setPicked((old) =>
      old.includes(filter) ? old.filter((x) => x !== filter) : [...old, filter],
    );
    document.getElementById("main-content")?.scrollTo(0, 0);
  }
  return (
    <div>
      <h1 className="visually-hidden">Work history</h1>
      <p className="filter-note mb-2" role="status">
        {picked.length
          ? `${roles.length} of ${data.roles.length} roles used ${picked.join(" / ").toUpperCase()}`
          : "Filter by tech (pick as many as you like):"}
      </p>
      <div className="chips flex flex-wrap gap-2 pb-6">
        {filters.map((filter) => (
          <button
            key={filter}
            aria-pressed={picked.includes(filter)}
            className={picked.includes(filter) ? "active" : ""}
            onClick={() => toggle(filter)}
          >
            {filter}
          </button>
        ))}
        {picked.length > 0 && (
          <button
            className="clear"
            onClick={() => {
              setPicked([]);
              document.getElementById("main-content")?.scrollTo(0, 0);
            }}
          >
            Clear
          </button>
        )}
      </div>
      <ul className="roles m-0 p-0">
        {roles.map((role) => (
          <Role key={role.company} role={role} />
        ))}
      </ul>
      {!roles.length && <p className="empty">No matching roles.</p>}
      <p className="mt-4">
        <a className="download" href="/cv/james-mahy-cv.pdf">
          Download the full CV (PDF)
        </a>
      </p>
    </div>
  );
}
function Role({ role }: { role: RoleData }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <li className="entry py-6">
      <div>
        <span>
          <span aria-hidden="true" className="logo-placeholder" />
          {role.company === "Cevo Studios & Media Cake" && (
            <span aria-hidden="true" className="logo-placeholder" />
          )}
          <h2>{role.company}</h2>
        </span>
        <span>{role.date}</span>
      </div>
      <p>{role.title}</p>
      <p>
        {role.description.replace(/\s*Read more\.\.\.$/, "")}
        {role.details.length > 0 && (
          <button
            className="toggle inline ml-2"
            aria-expanded={open}
            aria-controls={id}
            aria-label={`Show highlights for ${role.company}`}
            onClick={() => setOpen(!open)}
          >
            {open ? "Less..." : "Read more..."}
          </button>
        )}
      </p>
      <ul id={id} hidden={!open}>
        {role.details.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <div>
        <span className="chip orange">Tech</span>
        <span>{role.tech}</span>
      </div>
    </li>
  );
}
export function Screenshot({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const close = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const scroller = document.getElementById("main-content");
    const overflow = scroller?.style.overflow;
    if (scroller) scroller.style.overflow = "hidden";
    const mobile = window.matchMedia("(max-width: 575.98px)").matches;
    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;
    if (mobile) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    }
    close.current?.focus({ preventScroll: true });
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        e.preventDefault();
        close.current?.focus();
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      if (scroller) scroller.style.overflow = overflow ?? "";
      if (mobile) {
        document.body.style.overflow = bodyOverflow;
        document.documentElement.style.overflow = htmlOverflow;
      }
      trigger.current?.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <>
      <button
        ref={trigger}
        className="shot mt-4"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge ${project.name} screenshot`}
      >
        <img
          src={project.image}
          alt={project.alt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
        />
        <span>{project.caption}</span>
      </button>
      {typeof document !== "undefined" &&
        document.querySelector(".screen") &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Full size screenshot"
                className="backdrop"
                initial={{ opacity: reduced ? 1 : 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.15 }}
                onClick={() => setOpen(false)}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  onClick={(e) => e.stopPropagation()}
                />
                <button ref={close} onClick={() => setOpen(false)}>
                  Close [esc]
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.querySelector(".screen")!,
        )}
    </>
  );
}
