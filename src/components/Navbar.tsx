import { useState, useEffect, useRef } from "react";
interface NavLink {
  label: string;
  href: string;
}

const links: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "#resume" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sectionLinks = links.filter((link) => link.href.startsWith("#"));

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const current = sectionLinks.reduce<NavLink | null>((activeLink, link) => {
        const section = document.querySelector<HTMLElement>(link.href);
        if (!section) return activeLink;

        const top = section.getBoundingClientRect().top;
        if (top <= 160) return link;

        return activeLink;
      }, sectionLinks[0]);

      if (current) setActive(current.label);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!navRef.current) return;
    const nav = navRef.current;

    const updateIndicator = () => {
      const activeEl = nav.querySelector<HTMLElement>("[data-active='true']");
      if (!activeEl) return;

      const navRect = nav.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        left: activeRect.left - navRect.left,
        width: activeRect.width,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [active]);

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center">
      <div
        className={`flex items-center justify-between gap-8 border border-stone-200 rounded-2xl px-6 py-4 transition-all duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md" : "bg-white/85"
        }`}
      >
        <a className="text-xl font-black" href="#">
          TexKill
        </a>

        <ul ref={navRef} className="flex items-center gap-3 relative">
          <div
            className="absolute h-full bg-sky-800 border border-sky-800 rounded-xl py-4 transition-all duration-300 ease-in-out"
            style={{ left: indicatorStyle.left, width: indicatorStyle.width }}
          />

          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                data-active={active === link.label ? "true" : "false"}
                onClick={() => setActive(link.label)}
                className={`relative z-10 px-4 py-1.5 rounded-full text-2 transition-colors duration-300 ${
                  active === link.label
                    ? "text-white"
                    : "text-stone-600 hover:text-stone-900 hover:font-bold"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
