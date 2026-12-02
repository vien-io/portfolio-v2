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
    const media = window.matchMedia("(min-width: 1024px)");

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

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="fixed inset-x-0 z-50 top-[max(0.75rem,env(safe-area-inset-top))] md:top-[max(1.5rem,env(safe-area-inset-top))]">
      {isMenuOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}

      <div
        className={`relative z-50 transition-all duration-300 ${
          isHidden
            ? "pointer-events-none -translate-y-8 opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <div className="mx-[5rem]">
          <div className="flex w-full items-center justify-between lg:py-4">
            {/* Logo */}
            <a
              href="#hero"
              className="group pointer-events-auto flex shrink-0 items-center"
              onClick={closeMenu}
            >
              <span className="text-base font-extrabold tracking-[0.2em] sm:tracking-[0.28em] md:text-lg md:tracking-[0.35em]">
                <span className="text-blue-400 transition-colors duration-300 group-hover:text-blue-300 drop-shadow-[0_0_8px_rgba(96,165,250,0.45)]">
                  VI
                </span>
                <span className="text-white transition-colors duration-300 group-hover:text-blue-100">
                  EN
                </span>
              </span>
            </a>
            {/* Desktop Navigation */}
            <nav className="pointer-events-auto hidden max-w-full rounded-full border border-white/10 bg-black/20 px-3 py-1 shadow-[0_0_40px_rgba(255,255,255,0.03)] backdrop-blur-xl lg:block xl:px-4">
              <ul className="flex items-center gap-4 px-1 xl:gap-8 xl:px-2">
                {links.map((link) => {
                  const isActive = activeSection === link.toLowerCase();

                  return (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase()}`}
                        aria-current={isActive ? "location" : undefined}
                        className={`
                        relative inline-block py-2
                        text-xs uppercase tracking-[0.16em] xl:tracking-[0.25em]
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
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:border-white/25 hover:text-white lg:hidden"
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

        {isMenuOpen && (
          <div className="site-container lg:hidden">
            <div
              id="mobile-nav-menu"
              className="pointer-events-auto mt-3 max-h-[min(70dvh,28rem)] overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-black/80 shadow-2xl backdrop-blur-xl"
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
          </div>
        )}
      </div>
    </header>
  );
}
