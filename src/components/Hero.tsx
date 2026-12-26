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
      className="relative flex min-h-screen scroll-mt-2 flex-col items-center justify-center px-6 pt-20 text-stone-900"
    >
      <p className="text-center text-3xl font-semibold leading-tight">
        <span className="text-stone-500">
          Hey, I'm <br />{" "}
          <span className="text-5xl text-stone-900 md:text-7xl">
            Ilchenko Denys
          </span>
        </span>{" "}
        <br />{" "}
        <span className="text-4xl text-sky-800 md:text-6xl">
          {displayed}
          <span className="animate-pulse">|</span>
        </span>
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a
          href="#projects"
          className="rounded-xl border border-sky-800 bg-sky-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-900"
        >
          View projects
        </a>
        <a
          href="#contact"
          className="rounded-xl border border-stone-300 bg-white/80 px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-sky-300 hover:text-sky-800"
        >
          Contact me
        </a>
      </div>
    </section>
  );
}
