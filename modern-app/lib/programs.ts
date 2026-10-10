export const tabs = [
  ["/", "HOME", "#AAFFEE"],
  ["/resume", "RESUME", "#DD8855"],
  ["/projects", "PROJECTS", "#EEEE77"],
  ["/clicks", "CLICKS", "#AAFFEE"],
  ["/hire", "HIRE ME", "#AAFF66"],
] as const;

export const socials = [
  ["Github", "https://github.com/JamesMahy"],
  ["LinkedIn", "https://www.linkedin.com/in/james-mahy/"],
  ["Twitch", "https://twitch.tv/mahybe"],
  ["Substack", "https://mahybe.substack.com/"],
  ["Bluesky", "https://bsky.app/profile/mahybe.com"],
] as const;

const programs: Record<string, { file: string; bytes: number }> = {
  "/": { file: "JAMES", bytes: 0 },
  "/resume": { file: "RESUME", bytes: 17408 },
  "/projects": { file: "PROJECTS", bytes: 7168 },
  "/clicks": { file: "BEST_CLICKS.EXE", bytes: 8192 },
  "/hire": { file: "HIRE.ME", bytes: 3072 },
  "/projects/bearly-fit": { file: "BEARLY.FIT", bytes: 11264 },
  "/projects/sosa": { file: "SOSA", bytes: 13312 },
  "/projects/daily-diamond": { file: "DAILY.DIAMOND", bytes: 9216 },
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
