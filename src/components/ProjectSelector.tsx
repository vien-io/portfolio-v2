import { useState } from "react";
import { useNavigate } from "react-router-dom";

const projects = [
  {
    id: "lotmatch",
    number: "01",
    title: "LotMatch",
    category:
      "Web-Based Property Management & Forecasting System with Interactive 3D Mapping",
    accent: "#06EBB6",
    logo: "/images/logo/lotmatch_logo.png",
  },
  {
    id: "padrellos",
    number: "02",
    title: "Padrellos",
    category: "Procurement & Cash-flow Monitoring System",
    accent: "#60A5FA",
    logo: "/images/logo/padrellos_logo.png",
  },
  {
    id: "winners",
    number: "03",
    title: "Winners App",
    category: "Offline-First Church Attendance Management System",
    accent: "#A78BFA",
    logo: "/images/logo/winners_logo.png",
  },
];

interface ProjectSelectorProps {
  onSelect?: (projectId: string) => void;
}

export default function ProjectSelector({ onSelect }: ProjectSelectorProps) {
    const navigate = useNavigate();
  const [activeProject, setActiveProject] = useState<string | null>(null);

  const handleSelect = (id: string) => {
  navigate(`/projects/${id}`);
  onSelect?.(id);
};

  return (
    <section id="projects" className="relative w-full py-24 md:py-36">
      {/* Section Heading */}
      <div className="mx-auto mb-16 w-full max-w-[90rem] px-6 md:mb-24 md:px-12 lg:px-20 xl:mx-55 xl:max-w-none xl:px-0">
        <p className="mb-5 text-sm font-medium tracking-[0.18em] text-white/50 sm:tracking-[0.35em]">
          <span className="text-blue-400">02</span> ——— SELECTED WORK
        </p>

        <h2 className="text-fluid-display max-w-5xl font-black uppercase text-white">
          Featured Projects
          <br />
          <span className="text-white/30">& Applications</span>
        </h2>
      </div>

      {/* Project Selector */}
      <div className="flex flex-col">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => handleSelect(project.id)}
            onMouseEnter={() => setActiveProject(project.id)}
            onMouseLeave={() => setActiveProject(null)}
            onFocus={() => setActiveProject(project.id)}
            onBlur={() => setActiveProject(null)}
            aria-pressed={activeProject === project.id}
            style={
              {
                "--project-accent": project.accent,
              } as React.CSSProperties
            }
            className="
              group relative isolate flex min-h-[120px]
              w-full cursor-pointer items-center overflow-hidden
              border border-white/20
              bg-transparent px-5 py-6
              text-left transition-colors duration-300
              md:min-h-[190px] md:px-10
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-blue-400
            "
          >
            {/* Descending Accent Fill */}
            <span
              className="
                absolute inset-0 -z-10
                origin-top scale-y-0
                bg-[var(--project-accent)]
                transition-transform duration-700
                ease-[cubic-bezier(0.22,1,0.36,1)]
                group-hover:scale-y-100
                group-focus-visible:scale-y-100
              "
            />

            {/* Default Project Information */}
            <div
              className="
                flex w-full items-center justify-between
                transition-all duration-500
                group-hover:opacity-0
                group-focus-visible:opacity-0
              "
            >
              <div className="flex items-center gap-5 md:gap-10">
                <span className="text-xs tracking-widest text-white/40 md:text-sm">
                  {project.number}
                </span>

                <h3
                  className="
                        text-3xl font-bold uppercase
                        leading-none tracking-[-0.045em]
                        text-white
                        sm:text-5xl md:text-6xl lg:text-7xl
                    "
                >
                  {project.title}
                </h3>
              </div>

              <span
                className="
                hidden text-xs uppercase tracking-[0.2em]
                text-white/40 md:block
              "
              >
                {project.category}
              </span>
            </div>

            {/* Hover Marquee */}
            <div
              className="
              pointer-events-none absolute inset-0
              flex items-center overflow-hidden
              opacity-0 transition-opacity duration-300
              group-hover:opacity-100
              group-focus-visible:opacity-100
            "
            >
              <div
                className="
                flex w-max items-center gap-12
                animate-marquee
              "
              >
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="
                      flex shrink-0 items-center gap-12
                      text-black
                    "
                  >
                    <span
                      className="
                            text-3xl font-bold uppercase
                            tracking-[-0.045em]
                            sm:text-5xl md:text-7xl
                        "
                    >
                      {project.title}
                    </span>

                    {/* Project Logo */}
                    <div
                      className="
                        flex h-12 w-12 shrink-0 items-center justify-center
                        md:h-16 md:w-16
                        "
                    >
                      <img
                        src={project.logo}
                        alt={`${project.title} logo`}
                        className="
                            h-full w-full object-contain
                            brightness-0
                            transition-transform duration-500
                            group-hover:scale-110
                        "
                        />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
