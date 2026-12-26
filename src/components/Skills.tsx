type Skill = {
  name: string;
  color: string;
  bg: string;
  iconUrl?: string;
  icon?: "api" | "responsive" | "frontend" | "webapp" | "cicd" | "zustand";
};

const iconUrl = (slug: string, color: string) =>
  `https://cdn.simpleicons.org/${slug}/${color.replace("#", "")}`;

const skills: Skill[] = [
  {
    name: "React.js",
    color: "#61DAFB",
    bg: "rgba(97, 218, 251, 0.25)",
    iconUrl: iconUrl("react", "#61DAFB"),
  },
  {
    name: "Next.js",
    color: "#292524",
    bg: "rgba(68, 64, 60, 0.16)",
    iconUrl: iconUrl("nextdotjs", "#292524"),
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    bg: "rgba(49, 120, 198, 0.28)",
    iconUrl: iconUrl("typescript", "#3178C6"),
  },
  {
    name: "JavaScript",
    color: "#F7DF1E",
    bg: "rgba(247, 223, 30, 0.27)",
    iconUrl: iconUrl("javascript", "#F7DF1E"),
  },
  {
    name: "Redux Toolkit",
    color: "#764ABC",
    bg: "rgba(118, 74, 188, 0.28)",
    iconUrl: iconUrl("redux", "#764ABC"),
  },
  {
    name: "Zustand",
    color: "#D6B58C",
    bg: "rgba(214, 181, 140, 0.26)",
    icon: "zustand",
  },
  {
    name: "REST APIs",
    color: "#00D4FF",
    bg: "rgba(0, 212, 255, 0.25)",
    icon: "api",
  },
  {
    name: "Axios",
    color: "#5A29E4",
    bg: "rgba(90, 41, 228, 0.28)",
    iconUrl: iconUrl("axios", "#5A29E4"),
  },
  {
    name: "Tailwind CSS",
    color: "#38BDF8",
    bg: "rgba(56, 189, 248, 0.26)",
    iconUrl: iconUrl("tailwindcss", "#38BDF8"),
  },
  {
    name: "SCSS",
    color: "#CC6699",
    bg: "rgba(204, 102, 153, 0.27)",
    iconUrl: iconUrl("sass", "#CC6699"),
  },
  {
    name: "HTML5",
    color: "#E34F26",
    bg: "rgba(227, 79, 38, 0.26)",
    iconUrl: iconUrl("html5", "#E34F26"),
  },
  {
    name: "CSS3",
    color: "#1572B6",
    bg: "rgba(21, 114, 182, 0.27)",
    iconUrl: iconUrl("css", "#1572B6"),
  },
  {
    name: "Responsive Web Design",
    color: "#22C55E",
    bg: "rgba(34, 197, 94, 0.25)",
    icon: "responsive",
  },
  {
    name: "Frontend Development",
    color: "#F97316",
    bg: "rgba(249, 115, 22, 0.25)",
    icon: "frontend",
  },
  {
    name: "Web Applications",
    color: "#A855F7",
    bg: "rgba(168, 85, 247, 0.26)",
    icon: "webapp",
  },
  {
    name: "Git",
    color: "#2563EB",
    bg: "rgba(37, 99, 235, 0.25)",
    iconUrl: iconUrl("git", "#2563EB"),
  },
  {
    name: "GitHub",
    color: "#292524",
    bg: "rgba(68, 64, 60, 0.16)",
    iconUrl: iconUrl("github", "#292524"),
  },
  {
    name: "GitHub Actions",
    color: "#2088FF",
    bg: "rgba(32, 136, 255, 0.26)",
    iconUrl: iconUrl("githubactions", "#2088FF"),
  },
  {
    name: "CI/CD",
    color: "#14B8A6",
    bg: "rgba(20, 184, 166, 0.25)",
    icon: "cicd",
  },
  {
    name: "Figma",
    color: "#F24E1E",
    bg: "rgba(242, 78, 30, 0.26)",
    iconUrl: iconUrl("figma", "#F24E1E"),
  },
  {
    name: "JWT",
    color: "#D63AFF",
    bg: "rgba(214, 58, 255, 0.26)",
    iconUrl: iconUrl("jsonwebtokens", "#D63AFF"),
  },
  {
    name: "Jira",
    color: "#0052CC",
    bg: "rgba(0, 82, 204, 0.28)",
    iconUrl: iconUrl("jira", "#2684FF"),
  },
  {
    name: "Node.js",
    color: "#5FA04E",
    bg: "rgba(95, 160, 78, 0.27)",
    iconUrl: iconUrl("nodedotjs", "#5FA04E"),
  },
  {
    name: "Express.js",
    color: "#292524",
    bg: "rgba(68, 64, 60, 0.16)",
    iconUrl: iconUrl("express", "#292524"),
  },
  {
    name: "Redis",
    color: "#2775C9",
    bg: "rgba(39, 117, 201, 0.25)",
    iconUrl: iconUrl("redis", "#2775C9"),
  },
];

function ConceptIcon({ type }: { type: NonNullable<Skill["icon"]> }) {
  if (type === "zustand") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M6.4 7.2 8.1 4h7.8l1.7 3.2 2.3 1.2-1.1 7.2-3.2 4.4H8.4l-3.2-4.4-1.1-7.2 2.3-1.2Z"
          fill="#D6B58C"
        />
        <path
          d="M8.6 9.1h6.8l1.6 2.3-.6 3.1-2.2 2.6H9.8l-2.2-2.6-.6-3.1 1.6-2.3Z"
          fill="#18120D"
        />
        <path
          d="M9.4 7.1 10 5.9h4l.6 1.2M9.2 12.3h1.7M13.1 12.3h1.7M10.4 15h3.2"
          fill="none"
          stroke="#D6B58C"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  if (type === "api") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M8 8 4 12l4 4M16 8l4 4-4 4M14 5l-4 14"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (type === "responsive") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5V14H4V6.5ZM8 20h8M10 17h4M6 17h12"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (type === "frontend") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 5h16v14H4V5ZM4 9h16M8 13h3M8 16h8"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (type === "webapp") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M5 5h14v14H5V5ZM8 9h8M8 13h3M14 13h2M8 16h8"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 7h8a4 4 0 0 1 0 8H9M9 11l-3 4 3 4M18 17h-8a4 4 0 0 1 0-8h5M15 13l3-4-3-4"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-2 px-6 py-24 text-stone-900">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-sky-800">
          Skills
        </p>
        <h2 className="text-4xl font-black md:text-5xl">Technology stack</h2>

        <div className="mt-10 flex flex-wrap gap-4">
          {skills.map((skill) => (
            <button
              key={skill.name}
              type="button"
              className="inline-flex items-center gap-3 rounded-2xl border px-5 py-3 text-base font-bold text-stone-800 shadow-[0_10px_28px_rgba(52,42,34,0.08)] backdrop-blur-md transition hover:-translate-y-1"
              style={{
                backgroundColor: skill.bg,
                borderColor: `${skill.color}80`,
                boxShadow: `0 0 28px ${skill.color}22`,
              }}
            >
              <span
                className="grid h-8 w-8 place-items-center rounded-xl bg-stone-100"
                style={{ color: skill.color }}
              >
                <span className="h-5 w-5 [&>img]:h-full [&>img]:w-full [&>svg]:h-full [&>svg]:w-full">
                  {skill.iconUrl ? (
                    <img src={skill.iconUrl} alt="" loading="lazy" />
                  ) : (
                    <ConceptIcon type={skill.icon ?? "frontend"} />
                  )}
                </span>
              </span>
              <span>{skill.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
