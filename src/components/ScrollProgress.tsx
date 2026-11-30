
import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100))
          : 0;

      setProgress(percentage);

      // Determine the active section
      const checkpoint = window.innerHeight * 0.45;

      let current = 0;

      sections.forEach((section, index) => {
        const element = document.getElementById(section.id);

        if (element && element.getBoundingClientRect().top <= checkpoint) {
          current = index;
        }
      });

      setActiveSection(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    updateProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const current = sections[activeSection];

  return (
    <div className="fixed right-8 top-1/2 z-[100] hidden -translate-y-1/2 flex-col items-end gap-5 md:flex">

      {/* Current section information */}
      <div className="mb-2 flex flex-col items-end gap-1">
        <span className="font-mono text-[10px] tracking-[0.25em] text-blue-400">
          NAVIGATION
        </span>

        <span className="text-sm font-medium tracking-wide text-white">
          {current.label}
        </span>

        <span className="font-mono text-[10px] tabular-nums text-gray-500">
          {String(activeSection + 1).padStart(2, "0")} / 06
          <span className="mx-2 text-gray-700">|</span>
          {Math.round(progress)}%
        </span>
      </div>

      {/* Navigation rail */}
      <div className="relative flex flex-col items-center gap-5">

        {/* Background line */}
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />

        {/* Scroll progress line */}
        <div
          className="absolute left-1/2 top-0 z-10 w-px -translate-x-1/2 bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)] transition-[height] duration-150"
          style={{ height: `${progress}%` }}
        />

        {sections.map((section, index) => {
          const isActive = activeSection === index;
          const isCompleted = activeSection > index;

          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-label={`Go to ${section.label}`}
              title={section.label}
              className="group relative z-20 flex h-3 w-3 items-center justify-center"
            >
              {/* Section marker */}
              <span
                className={`
                  rounded-full border transition-all duration-300
                  ${
                    isActive
                      ? "h-3 w-3 border-blue-400 bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)]"
                      : isCompleted
                        ? "h-1.5 w-1.5 border-blue-400 bg-blue-400"
                        : "h-1.5 w-1.5 border-gray-600 bg-zinc-950 group-hover:scale-150 group-hover:border-blue-400"
                  }
                `}
              />

              {/* Section label */}
              <span
                className={`
                  pointer-events-none absolute right-7 whitespace-nowrap
                  font-mono text-[10px] uppercase tracking-[0.2em]
                  transition-all duration-200
                  ${
                    isActive
                      ? "translate-x-0 text-blue-400 opacity-100"
                      : "translate-x-2 text-gray-500 opacity-0 group-hover:translate-x-0 group-hover:text-white group-hover:opacity-100"
                  }
                `}
              >
                {section.label}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
