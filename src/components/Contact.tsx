const contacts = [
  {
    label: "Email",
    value: "ilchenko.denys.dev@gmail.com",
    href: "mailto:ilchenko.denys.dev@gmail.com",
  },
  {
    label: "GitHub",
    value: "https://github.com/TexKill",
    href: "https://github.com/TexKill",
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/denys-ilchenko-frontend/",
    href: "https://www.linkedin.com/in/denys-ilchenko-frontend/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 px-6 py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#b90000]">
            Contact
          </p>
          <h2 className="text-4xl font-black leading-tight md:text-5xl">
            Let's build something clean and useful.
          </h2>
          <p className="mt-5 max-w-xl leading-8 text-white/65">
            Open to frontend work, portfolio collaborations, and practical web
            projects where the details matter.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/55 p-6 backdrop-blur-md">
          <div className="grid gap-4">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#b90000]/70 hover:bg-[#8f000052]"
              >
                <p className="text-sm text-white/45">{contact.label}</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {contact.value}
                </p>
              </a>
            ))}
          </div>

          <div
            id="resume"
            className="mt-8 rounded-xl border border-[#b90000]/60 bg-[#8f000052] p-5"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-white/55">
              Resume
            </p>
            <h3 className="mt-2 text-2xl font-bold">Need my CV?</h3>
            <a
              href="/my-cv.pdf"
              download="my-cv.pdf"
              className="mt-5 inline-flex rounded-xl border border-[#b50000] bg-black/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b90000]"
            >
              Request resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
