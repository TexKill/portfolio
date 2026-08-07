"use client";

import { useState, useEffect, useRef } from "react";

const stack = ["Front-end Engineer", "React Engineer", "Computer Engineer"];

export default function Hero() {
  const [displayed, setDisplayed] = useState("");
  const wordIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = stack[wordIdx.current % stack.length];

      if (!deleting.current) {
        charIdx.current++;
        setDisplayed(word.slice(0, charIdx.current));

        if (charIdx.current === word.length) {
          timer = setTimeout(() => {
            deleting.current = true;
            tick();
          }, 1500);
          return;
        }
        timer = setTimeout(tick, 120);
      } else {
        charIdx.current--;
        setDisplayed(word.slice(0, charIdx.current));

        if (charIdx.current === 0) {
          deleting.current = false;
          wordIdx.current++;
        }
        timer = setTimeout(tick, 60);
      }
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen scroll-mt-28 flex-col items-center justify-center px-6 pt-20 text-white"
    >
      <p className="text-center text-3xl font-semibold leading-tight">
        <span className="text-[#a1a1a1]">
          Hey, I'm <br />{" "}
          <span className="text-5xl text-white md:text-7xl">
            Ilchenko Denys
          </span>
        </span>{" "}
        <br />{" "}
        <span className="text-4xl text-[#b90000] md:text-6xl">
          {displayed}
          <span className="animate-pulse">|</span>
        </span>
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a
          href="#projects"
          className="rounded-xl border border-[#b50000] bg-[#8f000052] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#b90000]"
        >
          View projects
        </a>
        <a
          href="#contact"
          className="rounded-xl border border-white/15 bg-black/40 px-6 py-3 text-sm font-semibold text-white/80 transition hover:text-white"
        >
          Contact me
        </a>
      </div>
    </section>
  );
}
