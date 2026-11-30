
import { useEffect, useRef, useState } from "react";

export default function TypingText() {
  const text = "Full-Stack Developer";
  const [displayed, setDisplayed] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout>;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timeout = setTimeout(resolve, ms);
      });

    const type = async (
      value: string,
      speed: number,
      hacker = false
    ) => {
      const characters = "!@#$%^&*<>?/\\01_";

      for (let i = 1; i <= value.length; i++) {
        if (cancelled) return;

        const correctText = value.slice(0, i);

        if (hacker && i < value.length && Math.random() > 0.65) {
          const randomChar =
            characters[Math.floor(Math.random() * characters.length)];

          setDisplayed(correctText + randomChar);
        } else {
          setDisplayed(correctText);
        }

        await wait(speed);
      }

      if (!cancelled) setDisplayed(value);
    };

    const animate = async () => {
      // Initial typing
      await type(text, 85);

      while (!cancelled) {
        // Stay idle
        await wait(5000);

        if (cancelled) break;

        // Rapid deletion
        for (let i = text.length - 1; i >= 0; i--) {
          if (cancelled) return;

          setDisplayed(text.slice(0, i));
          await wait(45);
        }

        // Hacker-style retyping
        await type(text, 75, true);

        // Pause before next cycle
        await wait(3000);
      }
    };

    let observer: IntersectionObserver;

    const start = () => {
      if (cancelled) return;
      animate();
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          start();
        }
      },
      { threshold: 0.8 }
    );

    if (headingRef.current) {
      observer.observe(headingRef.current);
    }

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      observer.disconnect();
    };
  }, []);

  return (
    <h2
      ref={headingRef}
      className="font-mono text-5xl text-blue-400"
    >
      {displayed}
      <span className="ml-1 inline-block h-[1em] w-[2px] translate-y-1 bg-blue-400 animate-pulse" />
    </h2>
  );
}
