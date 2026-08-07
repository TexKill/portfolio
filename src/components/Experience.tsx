const experience = [
  {
    role: "Frontend Developer",
    company: "Freelance",
    type: "Freelance",
    period: "Feb 2026 - Present",
    location: "Remote",
    accent: "#F97316",
    bullets: [
      "Built landing pages and small websites for clients.",
      "Developed responsive interfaces using HTML, CSS, and JavaScript.",
      "Created and maintained React components.",
      "Integrated forms and worked with REST APIs.",
      "Used Git and GitHub for version control.",
      "Made revisions based on client feedback and improved UX.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b90000]">
          Experience
        </p>
        <h2 className="text-4xl font-black md:text-5xl">Work history</h2>

        <div className="mt-10 grid gap-6">
          {experience.map((job) => (
            <article
              key={`${job.company}-${job.period}`}
              className="rounded-2xl border border-white/10 bg-black/55 p-6 backdrop-blur-md md:p-8"
            >
              <div className="min-w-0">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                  <div>
                    <h3 className="text-2xl font-bold">{job.role}</h3>
                    <p className="mt-1 text-white/70">
                      {job.company} / {job.type}
                    </p>
                    <p className="mt-2 text-sm text-white/45">
                      {job.period} / {job.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 grid gap-3 text-white/70">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 leading-7">
                      <span
                        className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: job.accent }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
