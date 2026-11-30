
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
  isHidden?: boolean;
}

export default function Navbar({ isHidden = false }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const links = ["Projects", "Skills", "Experience", "About", "Contact"];

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");

    const closeOnDesktop = () => {
      if (media.matches) {
        setIsMenuOpen(false);
      }
    };

    media.addEventListener("change", closeOnDesktop);

    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  // Close mobile menu when navbar is hidden
  useEffect(() => {
    if (isHidden) {
      setIsMenuOpen(false);
    }
  }, [isHidden]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Detect active section while scrolling
  useEffect(() => {
    const sections = ["hero", ...links.map((link) => link.toLowerCase())];

    let ticking = false;

    const updateActiveSection = () => {
      const checkpoint = window.innerHeight * 0.4;
      let current = "hero";

      sections.forEach((id) => {
        const element = document.getElementById(id);

        if (element && element.getBoundingClientRect().top <= checkpoint) {
          current = id;
        }
      });

      setActiveSection(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-3 z-50 transition-all duration-300 md:top-6 ${
        isHidden
          ? "pointer-events-none -translate-y-8 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="mx-auto flex w-full items-center justify-between px-4">
        <div className="flex w-full items-center justify-between md:px-8 md:py-4">

          {/* Logo */}
          <a
            href="#hero"
            className="group pointer-events-auto flex shrink-0 items-center gap-2.5 md:gap-3"
            onClick={closeMenu}
          >
            <div className="h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.9)] transition-transform duration-300 group-hover:scale-125" />

            <span className="text-base font-bold tracking-[0.28em] text-white md:text-lg md:tracking-[0.35em]">
              VIEN
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="pointer-events-auto hidden rounded-full border border-white/10 bg-black/20 px-4 py-1 shadow-[0_0_40px_rgba(255,255,255,0.03)] backdrop-blur-xl md:block">
            <ul className="flex items-center gap-8 px-2">
              {links.map((link) => {
                const isActive = activeSection === link.toLowerCase();

                return (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`
                        relative inline-block py-2
                        text-xs uppercase tracking-[0.25em]
                        transition-all duration-200 ease-out
                        hover:-translate-y-0.5 hover:text-white

                        after:absolute after:bottom-0 after:left-2
                        after:h-[2px] after:bg-blue-400
                        after:shadow-[0_0_10px_rgba(59,130,246,0.9)]
                        after:transition-all after:duration-200

                        ${
                          isActive
                            ? "text-blue-400 after:w-[calc(100%-1rem)]"
                            : "text-gray-500 after:w-0 hover:after:w-[calc(100%-1rem)]"
                        }
                      `}
                    >
                      {link}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:border-white/25 hover:text-white md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="pointer-events-auto mx-4 mt-3 overflow-hidden rounded-3xl border border-white/10 bg-black/80 shadow-2xl backdrop-blur-xl md:hidden"
        >
          <nav>
            <ul>
              {links.map((link) => {
                const isActive = activeSection === link.toLowerCase();

                return (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`
                        block border-b border-white/10 px-5 py-4
                        text-sm uppercase tracking-[0.2em]
                        transition duration-200 last:border-b-0
                        ${
                          isActive
                            ? "bg-blue-400/10 text-blue-400"
                            : "text-gray-300 hover:bg-white/5 hover:text-white"
                        }
                      `}
                      onClick={closeMenu}
                    >
                      <span className="flex items-center justify-between">
                        {link}

                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.9)]" />
                        )}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
