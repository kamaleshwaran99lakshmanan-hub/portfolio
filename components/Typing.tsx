"use client";
import { useEffect, useState } from "react";

export default function Typing({ words }: { words: string[] }) {
  // Starts with the first word in full, so it reads correctly without JavaScript.
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0, length = words[0].length, deleting = true, timer = 0;
    const step = () => {
      length += deleting ? -1 : 1;
      setText(words[word].slice(0, length));
      let wait = deleting ? 35 : 70;
      if (!deleting && length === words[word].length) {
        deleting = true;
        wait = 1800;
      } else if (deleting && length === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        wait = 300;
      }
      timer = window.setTimeout(step, wait);
    };
    timer = window.setTimeout(step, 1800);
    return () => window.clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="sr">{words.join(", ")}</span>
      <span className="typing" aria-hidden="true">{text}</span>
    </>
  );
}
