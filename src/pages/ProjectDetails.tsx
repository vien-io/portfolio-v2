import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";
import { BsGithub } from "react-icons/bs";
import { projects } from "../components/Projects";

export default function ProjectDetails() {
  const { projectId } = useParams();
  const [activeImage, setActiveImage] = useState<number | null>(null);

  const [selectedImage, setSelectedImage] = useState(0);
  const [showVideo, setShowVideo] = useState(true);

  const thumbnailRef = useRef<HTMLDivElement>(null);

  const scrollThumbnails = (direction: "left" | "right") => {
    thumbnailRef.current?.scrollBy({
      left: direction === "left" ? -250 : 250,
      behavior: "smooth",
    });
  };

  const project = projects.find(
    (item) => item.title.toLowerCase() === projectId,
  );

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const relatedProjects = projects.filter((item) => item !== project);

  const closeLightbox = () => setActiveImage(null);

  const showPrevious = () => {
    if (activeImage === null) return;

    setActiveImage(
      (activeImage - 1 + project.images.length) % project.images.length,
    );
  };

  const showNext = () => {
    if (activeImage === null) return;

    setActiveImage((activeImage + 1) % project.images.length);
  };

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage]);

  return (
    <main className="min-h-screen min-w-0 overflow-x-clip bg-zinc-950 text-white">
      <div className="mx-auto w-full min-w-0 max-w-7xl px-6 py-12 md:px-12 lg:px-20">
        {/* Back navigation */}
        <Link
          to="/#projects"
          className="mb-16 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>

        {/* Project heading */}
        <header className="mb-12">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-white/40">
            <span className="text-blue-400">{project.number}</span>
            <span className="mx-3">———</span>
            {project.subtitle}
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            {project.title}
          </h1>
        </header>

        {/* Featured media */}
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035]">
          <div className="relative aspect-video overflow-hidden">
            {showVideo && project.video ? (
              <video
                key={project.video}
                src={project.video}
                autoPlay
                loop
                muted
                playsInline
                controls
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={project.images[selectedImage]}
                alt={`${project.title} screenshot ${selectedImage + 1}`}
                className="h-full w-full object-contain"
              />
            )}
          </div>

          {/* Media selector */}

          <div className="flex items-center gap-3 border-t border-white/10 p-4">
            {/* Left button */}
            <button
              type="button"
              onClick={() => scrollThumbnails("left")}
              aria-label="Scroll thumbnails left"
              className="shrink-0 rounded-full border border-white/10 p-2 text-white/60 transition hover:border-blue-400 hover:text-blue-400"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Thumbnails */}
            <div
              ref={thumbnailRef}
              className="scrollbar-none flex min-w-0 flex-1 gap-2 overflow-x-auto scroll-smooth"
            >
              {project.video && (
                <button
                  type="button"
                  onClick={() => setShowVideo(true)}
                  className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                    showVideo
                      ? "border-blue-400"
                      : "border-white/10 opacity-50 hover:opacity-100"
                  }`}
                >
                  <video
                    src={project.video}
                    muted
                    playsInline
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-xs text-white">
                    ▶ DEMO
                  </span>
                </button>
              )}

              {project.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => {
                    setSelectedImage(index);
                    setShowVideo(false);
                  }}
                  className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                    !showVideo && selectedImage === index
                      ? "border-blue-400"
                      : "border-white/10 opacity-50 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${project.title} preview ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Right button */}
            <button
              type="button"
              onClick={() => scrollThumbnails("right")}
              aria-label="Scroll thumbnails right"
              className="shrink-0 rounded-full border border-white/10 p-2 text-white/60 transition hover:border-blue-400 hover:text-blue-400"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Overview */}
        <section className="mt-20 mb-20 grid gap-12 md:grid-cols-[1fr_280px]">
          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-white/40">
              OVERVIEW
            </p>

            <h2 className="mb-6 text-3xl font-light">About the project</h2>

            <p className="max-w-3xl text-base leading-8 text-white/60">
              {project.description}
            </p>
          </div>

          <aside>
            <p className="mb-5 text-xs tracking-[0.3em] text-white/40">
              TECHNOLOGIES
            </p>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/60"
                >
                  {technology}
                </span>
              ))}
            </div>

            {project.status && (
              <p className="mt-6 text-xs tracking-widest text-white/40">
                {project.status}
              </p>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#06EBB6] px-6 py-3 text-sm font-semibold text-[#061C19] shadow-[0_0_20px_rgba(6,235,182,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#36F5C5] hover:shadow-[0_0_30px_rgba(6,235,182,0.35)]"
                >
                  Live Demo
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
                >
                  <BsGithub size={15} /> GitHub
                </a>
              )}
            </div>

            {project.live && (
              <p className="mt-3 flex items-center gap-4 text-xs text-white/40">
                <Clock size={28} />
                Demo may take 30–60 seconds to start due to server inactivity.
              </p>
            )}
          </aside>
        </section>

        {/* Related projects */}
        <section className="border-t border-white/10 pt-16">
          <p className="mb-4 text-xs tracking-[0.3em] text-white/40">
            KEEP EXPLORING
          </p>

          <h2 className="mb-10 text-3xl font-light md:text-4xl">
            Related Projects
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {relatedProjects.map((related) => (
              <Link
                key={related.number}
                to={`/projects/${related.title.toLowerCase()}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] transition hover:bg-white/[0.07]"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={related.images[0]}
                    alt={`${related.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between p-6">
                  <div>
                    <p className="mb-2 text-xs text-white/40">
                      {related.number} — {related.subtitle}
                    </p>

                    <h3 className="text-2xl font-light">{related.title}</h3>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-white/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox */}
      {activeImage !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-5 backdrop-blur-md"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Project image viewer"
        >
          {/* Close */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image viewer"
            className="absolute right-6 top-6 z-10 rounded-full border border-white/10 bg-white/5 p-3 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X size={22} />
          </button>

          {/* Previous */}
          {project.images.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 rounded-full border border-white/10 bg-white/5 p-3 text-white/70 transition hover:bg-white/10 hover:text-white sm:left-8"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Image */}
          <img
            src={project.images[activeImage]}
            alt={`${project.title} screenshot ${activeImage + 1}`}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] max-w-[85vw] rounded-lg object-contain"
          />

          {/* Next */}
          {project.images.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 rounded-full border border-white/10 bg-white/5 p-3 text-white/70 transition hover:bg-white/10 hover:text-white sm:right-8"
            >
              <ChevronRight size={24} />
            </button>
          )}

          {/* Image counter */}
          <p className="absolute bottom-7 text-xs tracking-widest text-white/50">
            {String(activeImage + 1).padStart(2, "0")} /{" "}
            {String(project.images.length).padStart(2, "0")}
          </p>
        </div>
      )}
    </main>
  );
}
