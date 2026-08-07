import portfolioImage from "../assets/portfolio.png";
import ecomImage from "../assets/ecom.png";

const projects = [
  {
    title: "Portfolio Website",
    type: "Personal Portfolio",
    image: portfolioImage,
    githubUrl: "https://github.com/Texkill/portfolio",
    description:
      "Personal developer portfolio with animated constellation background, smooth section navigation, experience, skills, projects, and contact blocks.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Canvas"],
  },
  {
    title: "Ecom Full-Stack",
    type: "Diploma Project",
    image: ecomImage,
    githubUrl: "https://github.com/Texkill/ecom",
    description:
      "Full-stack e-commerce app with separate API and client services. Includes product catalog, users, carts, favorites, orders, promo codes, payments, subscribers, and product caching.",
    stack: [
      "Express 5",
      "TypeScript",
      "Next.js 16",
      "React 19",
      "MongoDB",
      "PostgreSQL",
      "Redis",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b90000]">
              Projects
            </p>
            <h2 className="text-4xl font-black md:text-5xl">Selected work</h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-white/10 bg-black/55 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-[#b90000]/70"
            >
              <div className="mb-8 grid h-44 place-items-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-contain p-6 transition duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-sm text-[#b90000]">{project.type}</p>
              <div className="mt-3 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <span className="shrink-0 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/60 transition group-hover:border-[#b90000]/70 group-hover:text-white">
                  GitHub
                </span>
              </div>
              <p className="mt-4 leading-7 text-white/65">
                {project.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
