"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\|_-+=*#@&";

type Props = {
  text: string;
  className?: string;
  trigger?: "mount" | "hover" | "inview";
  speed?: number;
};

export default function ScrambleText({ text, className, trigger = "inview", speed = 40 }: Props) {
  const [output, setOutput] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  const scramble = () => {
    let iter = 0;
    const interval = setInterval(() => {
      setOutput(
        text
          .split("")
          .map((ch, i) => {
            if (i < iter) return text[i];
            if (ch === " ") return " ";
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      if (iter >= text.length) clearInterval(interval);
      iter += 1 / 3;
    }, speed);
  };

  useEffect(() => {
    if (trigger === "mount") {
      scramble();
      return;
    }
    if (trigger === "inview" && ref.current) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !started.current) {
              started.current = true;
              scramble();
            }
          });
        },
        { threshold: 0.3 }
      );
      obs.observe(ref.current);
      return () => obs.disconnect();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const onHover = () => {
    if (trigger !== "hover") return;
    scramble();
  };

  return (
    <span ref={ref} onMouseEnter={onHover} className={className}>
      {output}
    </span>
  );
}
