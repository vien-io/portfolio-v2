import { useEffect, useRef } from "react";

export default function DotBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let inactivityTimer: ReturnType<typeof setTimeout>;
    let dots: { x: number; y: number }[] = [];

    const spacing = 28;
    const radius = 150;
    const repelStrength = 12;

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };
    let movement = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];

      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          dots.push({ x, y });
        }
      }
    };

    const handleMouseMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;

      clearTimeout(inactivityTimer);

      inactivityTimer = setTimeout(() => {
        mouse.active = false;
      }, 1);
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const glowX = width / 2 + 150;

      const gradient = ctx.createRadialGradient(
        glowX,
        0,
        0,
        glowX,
        0,
        height * 0.7,
      );

      gradient.addColorStop(0, "rgba(59, 130, 246, 0.12)");
      gradient.addColorStop(0.5, "rgba(59, 130, 246, 0.05)");
      gradient.addColorStop(1, "rgba(59, 130, 246, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Movement fades when mouse stops
      const movementTarget = mouse.active ? 1 : 0;
      movement += (movementTarget - movement) * 0.045;

      dots.forEach((dot) => {
        const dx = dot.x - mouse.x;
        const dy = dot.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        let influence = 0;

        if (distance < radius) {
          const t = 1 - distance / radius;
          influence = t * t * (3 - 2 * t);
        }

        const colorInfluence = influence;
        const movementInfluence = influence * movement;

        // Push dots away from the cursor
        const force = distance > 0 ? movementInfluence * repelStrength : 0;

        const offsetX = distance > 0 ? (dx / distance) * force : 0;
        const offsetY = distance > 0 ? (dy / distance) * force : 0;

        const x = dot.x + offsetX;
        const y = dot.y + offsetY;

        const red = Math.round(
          255 * (1 - colorInfluence) + 59 * colorInfluence,
        );
        const green = Math.round(
          255 * (1 - colorInfluence) + 130 * colorInfluence,
        );
        const blue = Math.round(
          255 * (1 - colorInfluence) + 246 * colorInfluence,
        );

        const fadeStart = height * 0.5;
        const fadeEnd = height;

        const verticalFade =
          1 -
          Math.min(Math.max((dot.y - fadeStart) / (fadeEnd - fadeStart), 0), 1);

        const opacity = (0.16 + colorInfluence * 0.84) * verticalFade;
        const size = 1.1 + colorInfluence * 0.5;

        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${opacity})`;
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMouseMove);
    window.addEventListener("pointerleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(inactivityTimer);

      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMouseMove);
      window.removeEventListener("pointerleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
