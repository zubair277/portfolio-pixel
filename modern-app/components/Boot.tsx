"use client";
import { useEffect, useState } from "react";
export function Boot({ file, onDone }: { file: string; onDone: () => void }) {
  const [text, setText] = useState("");
  useEffect(() => {
    const program = [
      "",
      "    **** ZUBAIR-64 BASIC V2.6 ****",
      "",
      " 64K RAM SYSTEM  38911 BASIC BYTES FREE",
      "",
      "READY.",
      `LOAD "${file}",8,1`,
      "",
      `SEARCHING FOR ${file}`,
      "LOADING",
      "READY.",
      "RUN",
      "",
    ].join("\n");
    let position = 0;
    let done: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      position += 2;
      setText(program.slice(0, position));
      if (position >= program.length) {
        clearInterval(timer);
        done = setTimeout(onDone, 700);
      }
    }, 20);
    return () => {
      clearInterval(timer);
      clearTimeout(done);
    };
  }, [file, onDone]);
  return (
    <div className="boot" aria-hidden="true">
      {text}
      <span className="cursor" />
    </div>
  );
}
