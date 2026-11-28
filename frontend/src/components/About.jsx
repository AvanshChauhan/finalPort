
import React from "react";
import ScrambleText from "./ScrambleText";
import RightSide from "./RightSide";

const About = () => {
  const animationDuration = 3;

  return (
    <section
      id=""
      className="min-h-screen w-full px-4 py-28 text-white sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-12 lg:flex-row lg:items-center">

        {/* Left Side */}
        <div className="min-w-0 flex-1">

          <p className="inline-flex items-center rounded-2xl border border-[#A78BFA]/40 px-4 py-2 font-mono text-[#A78BFA] transition-colors duration-300 hover:border-[#8b68f6] hover:text-[#9371fa]">
            avansh@dev:~#
          </p>

          {/* About heading */}
          <h2 className="mt-8 text-6xl font-bold sm:text-7xl lg:text-9xl">
            <ScrambleText text="Avansh" duration={animationDuration} />
          </h2>

          {/* Roles */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {["Developer", "Experimenter", "Builder"].map((role) => (
              <p
                key={role}
                className="mt-6 flex items-center gap-2 text-2xl leading-relaxed text-[#21b858] sm:text-3xl lg:text-4xl"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#14B8A6]" />
                <ScrambleText text={role} duration={animationDuration} />
              </p>
            ))}
          </div>

          {/* About Description */}
          <div className="pt-8 text-lg sm:text-xl">
            <p className="max-w-2xl leading-relaxed">
              <ScrambleText
                text="I build for the web, experiment with AI, and turn ideas into working products. From interactive React experiences to full-stack applications and intelligent tools, I'm driven by curiosity, problem-solving, and a passion for creating software that is useful, intuitive, and built to scale."
                duration={animationDuration}
              />
            </p>
          </div>

          {/* Terminal Window */}
          <div className="mt-8 min-h-[150px] w-full max-w-[600px] rounded-2xl border border-[#21b858]/50 transition-all duration-300 ease-in-out hover:border-[#0dd055] hover:shadow-[0_0_20px_rgba(13,208,85,0.15)]">

            {/* Terminal Header */}
            <div className="flex h-[45px] items-center justify-between border-b border-[#21b858]/50 px-4">

              <div className="flex items-center gap-3">
                <p className="h-3 w-3 rounded-full bg-[#b3232a]" />
                <p className="h-3 w-3 rounded-full bg-[#d3d029]" />
                <p className="h-3 w-3 rounded-full bg-[#4cb323]" />
              </div>

              <p className="font-mono text-xs text-[#21b858] sm:text-sm">
                system.status: operational
              </p>
            </div>

            {/* Terminal Content */}
            <div className="flex flex-col gap-2 p-4 font-mono text-xs text-gray-300 sm:text-sm">

              <p>
                <span className="text-amber-300">stack</span>
                <span className="text-[#21b858]"> → </span>
                MERN · PostgreSQL
              </p>

              <p>
                <span className="text-amber-300">languages</span>
                <span className="text-[#21b858]"> → </span>
                C++ · JavaScript · Python
              </p>

              <p>
                <span className="text-amber-300">currently_exploring</span>
                <span className="text-[#21b858]"> → </span>
                AI / LLM Integration · CI/CD
              </p>

            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="flex items-center p-7">
            <span className="animate-bounce text-xl text-[#21b858]">↓</span>
            <p className="pl-3 text-gray-500">scroll to explore</p>
          </div>

        </div>

        {/* Right Side */}
        <div className="flex w-full shrink-0 justify-center lg:w-[300px] lg:justify-end">
          <RightSide />
        </div>

      </div>
    </section>
  );
};

export default About;
