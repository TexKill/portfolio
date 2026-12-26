const highlights = [
  "Builds responsive interfaces with React, TypeScript, and Tailwind CSS.",
  "Focuses on clean UI, readable code, and smooth user interactions.",
  "Interested in frontend engineering, creative web effects, and practical products.",
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-2 px-6 py-24 text-stone-900">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-sky-800">
            About
          </p>
          <h2 className="text-4xl font-black leading-tight md:text-5xl">
            Frontend developer with an engineering mindset.
          </h2>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white/85 p-6 backdrop-blur-md">
          <p className="text-lg leading-8 text-stone-600">
            I'm Denys Ilchenko, a computer engineering graduated student and
            frontend developer. I like turning ideas into sharp, reliable
            interfaces: clear layout, strong visual rhythm, and code that stays
            easy to change after the first version ships.
          </p>

          <div className="mt-8 grid gap-4">
            {highlights.map((item) => (
              <div
                key={item}
                className="flex gap-4 rounded-xl border border-stone-200 bg-stone-50 p-4"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-700 shadow-[0_0_12px_rgba(2,132,199,0.28)]" />
                <p className="text-stone-600">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
