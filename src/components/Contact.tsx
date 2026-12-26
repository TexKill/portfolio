import resumePdf from "../assets/my-cv.pdf";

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
    <section id="contact" className="scroll-mt-2 px-6 py-24 text-stone-900">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-sky-800">
            Contact
          </p>
          <h2 className="text-4xl font-black leading-tight md:text-5xl">
            Let's build something clean and useful.
          </h2>
          <p className="mt-5 max-w-xl leading-8 text-stone-600">
            Open to frontend work, portfolio collaborations, and practical web
            projects where the details matter.
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white/85 p-6 backdrop-blur-md">
          <div className="grid gap-4">
            {contacts.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className="rounded-xl border border-stone-200 bg-stone-50 p-5 transition hover:border-sky-300 hover:bg-sky-50"
              >
                <p className="text-sm text-stone-500">{contact.label}</p>
                <p className="mt-2 text-lg font-semibold text-stone-900">
                  {contact.value}
                </p>
              </a>
            ))}
          </div>

          <div
            id="resume"
            className="mt-8 rounded-xl border border-sky-800/60 bg-sky-100 p-5"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500">
              Resume
            </p>
            <h3 className="mt-2 text-2xl font-bold">Need my CV?</h3>
            <a
              href={resumePdf}
              download="my-cv.pdf"
              className="mt-5 inline-flex rounded-xl border border-sky-800 bg-sky-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-900"
            >
              Request resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
