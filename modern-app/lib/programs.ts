export const tabs = [
  ["/", "HOME", "#AAFFEE"],
  ["/resume", "RESUME", "#DD8855"],
  ["/projects", "PROJECTS", "#EEEE77"],
  ["/clicks", "CLICKS", "#AAFFEE"],
  ["/hire", "HIRE ME", "#AAFF66"],
] as const;

export const socials = [
  ["Github", "https://github.com/zubair277"],
  ["LinkedIn", "https://www.linkedin.com/in/sayed-zubair/"],
  ["X", "https://x.com/zubaiir07"],
  ["Website", "https://www.sayedzubair.com/"],
  ["Email", "mailto:sayedzubair0304004@gmail.com"],
] as const;

const programs: Record<string, { file: string; bytes: number }> = {
  "/": { file: "ZUBAIR", bytes: 0 },
  "/resume": { file: "RESUME", bytes: 17408 },
  "/projects": { file: "PROJECTS", bytes: 7168 },
  "/clicks": { file: "BEST_CLICKS.EXE", bytes: 8192 },
  "/hire": { file: "HIRE.ME", bytes: 3072 },
  "/projects/notifyiq": { file: "NOTIFYIQ", bytes: 11264 },
  "/projects/lost-and-found": { file: "LOST.AND.FOUND", bytes: 13312 },
  "/projects/career-path-visualizer": { file: "CAREER.PATH", bytes: 9216 },
  "/projects/solar-crm-hub": { file: "SOLAR.CRM", bytes: 11264 },
  "/projects/aitd": { file: "AITD", bytes: 9216 },
  "/projects/deblurai": { file: "DEBLURAI", bytes: 13312 },
};

export function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export function getProgram(path: string) {
  return programs[normalizePath(path)] ?? { file: "NOT.FOUND", bytes: 0 };
}

export function isActiveTab(path: string, href: string) {
  const normalized = normalizePath(path);
  return (
    normalized === href || (href !== "/" && normalized.startsWith(`${href}/`))
  );
}
