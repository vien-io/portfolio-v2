import { BsGithub } from "react-icons/bs";
import { LiaLinkedin } from "react-icons/lia";
import { MdEmail } from "react-icons/md";
import MouseDots from "./MouseDots";
import TypingText from "./TypingText";
import AnimatedName from "./AnimatedName";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] overflow-x-hidden md:h-screen md:overflow-hidden"
    >
      <MouseDots />

      {/* top stuff  */}
      <div className="flex h-full min-w-0 flex-col justify-between px-6 pb-24 pt-28 md:items-center md:px-12 lg:mx-60 lg:px-0">
        <div className="w-full mb-10 flex flex-wrap items-center justify-between gap-4">
          <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-2 pl-3 pr-4 text-sm text-gray-300 backdrop-blur-md">
            <span
              className="size-2 animate-pulse rounded-full bg-blue-400"
              aria-hidden="true"
            />
            Available for opportunities
          </p>

          <p className="hidden items-center gap-3 font-mono text-xs tracking-wide text-gray-400 sm:flex">
            Angeles City, Pampanga, Philippines
            <span aria-hidden="true">·</span>
            <span>Philippine Standard Time (PHT)</span>
          </p>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[1700px] px-0 sm:px-5 lg:px-8">
          <div className="min-w-0">
            <AnimatedName className="font-sans text-[clamp(3rem,11vw,6rem)] font-black lg:text-[8rem]" />

            <TypingText />

            <div className="flex w-full min-w-0 flex-col gap-10 lg:flex-row lg:justify-between lg:gap-20">
              <p className="mt-6 min-w-0 text-gray-400 leading-8 lg:flex-[2]">
                I build web applications, APIs, and data-driven systems with
                React, Laravel, Node.js, and PostgreSQL, with experience in
                authentication, database design, and production-ready systems. I
                also create interactive 3D experiences using Three.js and React
                Three Fiber.
              </p>

              <div className="flex w-full min-w-0 flex-col gap-4 lg:w-auto lg:flex-1 lg:justify-end">
                {/* Social Links */}
                <div className="flex items-center justify-end gap-5 md:ml-3">
                  <a
                    href="https://github.com/vien-io"
                    aria-label="GitHub profile"
                    className="text-gray-400 transition hover:text-white"
                  >
                    <BsGithub size={24} />
                  </a>

                  <a
                    href="https://linkedin.com/in/christopher-vienry-omania-b0380b373"
                    aria-label="LinkedIn profile"
                    className="text-gray-400 transition hover:text-white"
                  >
                    <LiaLinkedin size={27} />
                  </a>

                  <a
                    href="mailto:vienryomania@gmail.com"
                    aria-label="Send email"
                    className="text-gray-400 transition hover:text-white"
                  >
                    <MdEmail size={24} />
                  </a>
                </div>

                {/* Projects and Resume Buttons */}
                <div className="flex flex-wrap justify-end gap-3">
                  {/* Projects Button */}
                  <a
                    href="#projects"
                    className="group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-lg border border-blue-400/30 bg-blue-500/10 px-7 py-4 text-sm font-semibold text-blue-300 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/70 hover:bg-blue-500/20 hover:shadow-[0_0_25px_rgba(59,130,246,0.25)]"
                  >
                    {/* Shine Sweep */}
                    <span className="pointer-events-none absolute inset-0 -translate-x-[150%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-[150%]" />

                    <span className="relative z-10">View Projects</span>

                    <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </a>

                  {/* Resume Button */}
                  <a
                    href="/Vien_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-lg border border-white/15 bg-white/[0.03] px-7 py-4 text-sm font-semibold text-gray-300 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.08)]"
                  >
                    {/* Glass Highlight */}
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    <span className="relative z-10">View Resume</span>

                    <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
