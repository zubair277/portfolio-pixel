"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Play, Square } from "lucide-react";
import { Boot } from "./Boot";
import { useLoadingSound } from "./useLoadingSound";
const tabs = [
  ["/", "HOME", "#AAFFEE"],
  ["/resume", "RESUME", "#DD8855"],
  ["/projects", "PROJECTS", "#EEEE77"],
  ["/hire", "HIRE ME", "#AAFF66"],
];
const socials = [
  ["Github", "https://github.com/JamesMahy"],
  ["LinkedIn", "https://www.linkedin.com/in/james-mahy/"],
  ["Twitch", "https://twitch.tv/mahybe"],
  ["Substack", "https://mahybe.substack.com/"],
  ["Bluesky", "https://bsky.app/profile/mahybe.com"],
];
export function Computer({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const reduced = useReducedMotion();
  const main = useRef<HTMLElement>(null);
  const trough = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [boot, setBoot] = useState(false);
  const bootStarted = useRef(false);
  const endBoot = useCallback(() => setBoot(false), []);
  useEffect(() => {
    if (reduced === null || bootStarted.current) return;
    bootStarted.current = true;
    if (!reduced) setBoot(true);
  }, [reduced]);
  const [playing, setPlaying] = useState(false);
  const [audioStatus, setAudioStatus] = useState("Stopped");
  const [thumb, setThumb] = useState({ top: 0, height: 20 });
  const [loading, setLoading] = useState(false);
  const previous = useRef(path);
  useLoadingSound(loading);
  useEffect(() => {
    if (previous.current !== path) {
      previous.current = path;
      main.current?.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
      if (!reduced) setLoading(true);
    }
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, [path, reduced]);
  useEffect(() => {
    const el = main.current;
    const track = trough.current;
    if (!el || !track) return;
    const update = () => {
      const h = Math.max(
        20,
        (track.clientHeight * el.clientHeight) / Math.max(1, el.scrollHeight),
      );
      setThumb({
        height: Math.min(track.clientHeight, h),
        top:
          ((track.clientHeight - h) * el.scrollTop) /
          Math.max(1, el.scrollHeight - el.clientHeight),
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    observer.observe(track);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    el.addEventListener("scroll", update);
    update();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [path]);
  async function play() {
    try {
      await audio.current?.play();
      setPlaying(true);
      setAudioStatus("Playing");
    } catch {
      setAudioStatus("Audio could not be played. Try Play again.");
    }
  }
  function stop() {
    if (audio.current) {
      audio.current.pause();
      audio.current.currentTime = 0;
    }
    setPlaying(false);
    setAudioStatus("Stopped");
  }
  const bytes: Record<string, number> = {
    "/": 0,
    "/resume": 17408,
    "/projects": 7168,
    "/hire": 3072,
    "/projects/bearly-fit": 11264,
    "/projects/sosa": 13312,
    "/projects/daily-diamond": 9216,
  };
  const file =
    path === "/"
      ? "JAMES"
      : path === "/hire"
        ? "HIRE.ME"
        : (path.split("/").pop()?.toUpperCase().replaceAll("-", ".") ??
          "NOT.FOUND");
  return (
    <>
      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>
      <div className="outer">
        <div className="limiter">
          <div className="case">
            <div className="bezel">
              <div className="innerBezel">
                <div className="screen">
                  <nav aria-label="Programs" className="tabs flex flex-wrap">
                    {tabs.map(([href, label, color]) => (
                      <Link
                        key={href}
                        href={href}
                        aria-current={
                          href === "/"
                            ? path === "/"
                              ? "page"
                              : undefined
                            : path.startsWith(href)
                              ? "page"
                              : undefined
                        }
                        className={`flex items-center justify-center ${href === "/" ? (path === "/" ? "active" : "") : path.startsWith(href) ? "active" : ""}`}
                        style={{ "--tab-accent": color } as CSSProperties}
                      >
                        <span aria-hidden="true" />
                        <span>{label}</span>
                      </Link>
                    ))}
                  </nav>
                  <div className="row flex items-stretch">
                    <main
                      ref={main}
                      id="main-content"
                      tabIndex={-1}
                      aria-label="Program output"
                      className="scroller"
                    >
                      {children}
                    </main>
                    <div className="scrollbar hidden sm:flex flex-col items-center">
                      <button
                        aria-label="Scroll up"
                        onClick={() =>
                          main.current?.scrollBy({
                            top: -160,
                            behavior: reduced ? "instant" : "smooth",
                          })
                        }
                      >
                        ▲
                      </button>
                      <div
                        ref={trough}
                        onPointerDown={(e) => {
                          if (e.target !== e.currentTarget) return;
                          const el = main.current;
                          if (el)
                            el.scrollTop =
                              ((e.clientY -
                                e.currentTarget.getBoundingClientRect().top) /
                                e.currentTarget.clientHeight) *
                              (el.scrollHeight - el.clientHeight);
                        }}
                      >
                        <span
                          style={thumb}
                          onPointerDown={(e) => {
                            e.preventDefault();
                            e.currentTarget.setPointerCapture(e.pointerId);
                          }}
                          onPointerMove={(e) => {
                            if (!e.currentTarget.hasPointerCapture(e.pointerId))
                              return;
                            const el = main.current;
                            const track = trough.current;
                            if (el && track)
                              el.scrollTop +=
                                (e.movementY *
                                  (el.scrollHeight - el.clientHeight)) /
                                Math.max(1, track.clientHeight - thumb.height);
                          }}
                          onPointerUp={(e) =>
                            e.currentTarget.releasePointerCapture(e.pointerId)
                          }
                        />
                      </div>
                      <button
                        aria-label="Scroll down"
                        onClick={() =>
                          main.current?.scrollBy({
                            top: 160,
                            behavior: reduced ? "instant" : "smooth",
                          })
                        }
                      >
                        ▼
                      </button>
                    </div>
                  </div>
                  <div className="status-bar flex flex-wrap justify-between">
                    <span>{38911 - (bytes[path] ?? 0)} basic bytes free</span>
                    <nav
                      aria-label="Elsewhere"
                      className="links flex flex-wrap"
                    >
                      {socials.map(([label, url]) => (
                        <a key={label} href={url}>
                          {label}
                        </a>
                      ))}
                    </nav>
                  </div>
                  <AnimatePresence>
                    {loading && (
                      <motion.div
                        className="loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.1 }}
                      >
                        <div className="stripes">
                          {Array.from({ length: 40 }, (_, i) => (
                            <span
                              key={i}
                              style={{ animationDelay: `${-i * 0.035}s` }}
                            />
                          ))}
                        </div>
                        <div className="panel">
                          <p>Loading</p>
                          <p>
                            {file}
                            <span>_</span>
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {boot && <Boot file={file} onDone={endBoot} />}
                </div>
              </div>
              <div className="scanlines" aria-hidden="true" />
              <div className="glare" aria-hidden="true" />
            </div>
            <div className="plate">
              <span aria-hidden="true">
                james&nbsp;<span>64</span>
              </span>
              <div
                role="group"
                aria-label="Music"
                className="player flex items-center gap-2"
              >
                <span
                  className={`led ${playing ? "on" : ""}`}
                  aria-hidden="true"
                />
                <button className="key" onClick={play}>
                  <Play size={10} fill="currentColor" aria-hidden="true" /> Play
                </button>
                <button className="key" onClick={stop}>
                  <Square size={10} fill="currentColor" aria-hidden="true" />{" "}
                  Stop
                </button>
                <span
                  className={`meter ${playing ? "on" : ""}`}
                  aria-hidden="true"
                >
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i} style={{ animationDelay: `${i * 0.12}s` }} />
                  ))}
                </span>
                <span role="status" className="visually-hidden">
                  {audioStatus}
                </span>
                <audio ref={audio} loop preload="none">
                  <source
                    src="/assets/future-ambition-B2b881-9.ogg"
                    type="audio/ogg"
                  />
                  <source
                    src="/assets/future-ambition-6QsIs2zK.m4a"
                    type="audio/mp4"
                  />
                </audio>
              </div>
              <span aria-hidden="true">
                Power
                <span />
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
