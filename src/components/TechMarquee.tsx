
import { useEffect, useRef } from "react";
import "../css/TechMarquee.css";

const technologies = [
  "React",
  "TypeScript",
  "JavaScript",
  "Laravel",
  "PHP",
  "PostgreSQL",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "Python",
  "Kotlin",
  "Three.js",
  "Chart.js",
  "MySQL",
  "Docker",
  "Git",
  "Vite",
  "Jetpack Compose",
  "Supabase",
];

export default function TechMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;

    if (!track || !group) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    let offset = 0;
    let velocity = 0;
    let direction = -1;
    let scrollBoost = 0;
    let groupWidth = group.getBoundingClientRect().width;
    let animationFrame = 0;

    const BASE_SPEED = 45;
    const MAX_BOOST = 550;
    const ACCELERATION = 7;
    const DECAY = 3.5;

    const resizeObserver = new ResizeObserver(() => {
      groupWidth = group.getBoundingClientRect().width;
    });

    resizeObserver.observe(group);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      lastScrollY = currentScrollY;

      if (delta !== 0) {
        direction = delta > 0 ? -1 : 1;

        scrollBoost = Math.min(
          scrollBoost + Math.abs(delta) * 8,
          MAX_BOOST
        );
      }
    };

    const animate = (time: number) => {
      const deltaTime = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      // Gradually remove the extra speed after scrolling.
      scrollBoost *= Math.exp(-DECAY * deltaTime);

      if (scrollBoost < 0.1) {
        scrollBoost = 0;
      }

      const targetVelocity =
        direction * (BASE_SPEED + scrollBoost);

      // Smoothly accelerate and reverse direction.
      const smoothing = 1 - Math.exp(-ACCELERATION * deltaTime);

      velocity += (targetVelocity - velocity) * smoothing;

      if (groupWidth > 0) {
        offset = (offset + velocity * deltaTime) % groupWidth;

        if (offset < 0) {
          offset += groupWidth;
        }

        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section className="tech-marquee">
      <div className="tech-marquee-mask">
        <div ref={trackRef} className="tech-marquee-track">
          {[0, 1].map((group) => (
            <div
              key={group}
              ref={group === 0 ? groupRef : undefined}
              className="tech-marquee-group"
              aria-hidden={group === 1}
            >
              {technologies.map((tech, index) => (
                <span className="tech-marquee-item" key={tech}>
                  {index !== 0 && (
                    <span className="tech-marquee-dot" />
                  )}

                  {tech}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
