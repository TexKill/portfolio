const highlights = [
  "Builds responsive interfaces with React, TypeScript, and Tailwind CSS.",
  "Focuses on clean UI, readable code, and smooth user interactions.",
  "Interested in frontend engineering, creative web effects, and practical products.",
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-28 px-6 py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b90000]">
            About
          </p>
          <h2 className="text-4xl font-black leading-tight md:text-5xl">
            Frontend developer with an engineering mindset.
          </h2>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/55 p-6 backdrop-blur-md">
          <p className="text-lg leading-8 text-white/75">
            I'm Denys Ilchenko, a computer engineering graduated student and
            frontend developer. I like turning ideas into sharp, reliable
            interfaces: clear layout, strong visual rhythm, and code that stays
            easy to change after the first version ships.
          </p>

          <div className="mt-8 grid gap-4">
            {highlights.map((item) => (
              <div
                key={item}
                className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#b90000] shadow-[0_0_18px_rgba(185,0,0,0.9)]" />
                <p className="text-white/75">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
