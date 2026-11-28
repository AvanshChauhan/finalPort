import React from "react";
import ScrambleText from "./ScrambleText";
import RightSide from "./RightSide";

const About = () => {
  const animationDuration = 3;

  return (
    <section className="min-h-screen w-full px-8 py-20 text-white flex justify-evenly">
      {/* Left side part */}
      <div className="w-full max-w-6xl flex justify-between">
        <div>
          <p className="inline-flex items-center rounded-2xl border hover:border-[#8b68f6] border-[#A78BFA]/40 px-4 py-2 font-mono text-[#A78BFA] hover:text-[#9371fa] transition-colors duration-300">
            avansh@dev:~#
          </p>

          {/* About heading */}
          <h2 className="mt-8 text-9xl font-bold">
            <ScrambleText text="Avansh" duration={animationDuration} />
          </h2>

          {/* Description */}
          <div className="flex gap-8">
            <p className="mt-6 max-w-xl text-[#21b858] leading-relaxed flex items-center gap-2 text-4xl">
              <span className="h-2 w-2 rounded-full bg-[#14B8A6]"></span>
              <ScrambleText text="Developer" duration={animationDuration} />
            </p>

            <p className="mt-6 max-w-xl text-[#21b858] leading-relaxed flex items-center gap-2 text-4xl">
              <span className="h-2 w-2 rounded-full bg-[#14B8A6]"></span>
              <ScrambleText text="Experimenter" duration={animationDuration} />
            </p>

            <p className="mt-6 max-w-xl text-[#21b858] leading-relaxed flex items-center gap-2 text-4xl">
              <span className="h-2 w-2 rounded-full bg-[#14B8A6]"></span>
              <ScrambleText text="Builder" duration={animationDuration} />
            </p>
          </div>

          {/* About Description */}
          <div className="text-xl pt-8">
            <p>
              <ScrambleText
                text="I build for the web, experiment with AI, and turn ideas into working products. From interactive React experiences to full-stack applications and intelligent tools, I'm driven by curiosity, problem-solving, and a passion for creating software that is useful, intuitive, and built to scale."
                duration={animationDuration}
              />
            </p>
          </div>

          {/* Terminal Window - No Scramble Animation */}
          <div className="h-[150px] w-[600px] mt-8 rounded-2xl border border-[#21b858]/50 hover:border-[#0dd055] hover:shadow-[0_0_20px_rgba(13,208,85,0.15)] transition-all duration-300 ease-in-out">
            {/* Terminal Header */}
            <div className="h-[45px] flex items-center justify-between px-4 border-b border-[#21b858]/50">
              {/* Traffic Lights */}
              <div className="flex items-center gap-3">
                <p className="w-3 h-3 rounded-full bg-[#b3232a]"></p>
                <p className="w-3 h-3 rounded-full bg-[#d3d029]"></p>
                <p className="w-3 h-3 rounded-full bg-[#4cb323]"></p>
              </div>

              {/* Ready Status */}
              <p className="text-[#21b858] text-sm font-mono">
                system.status: operational
              </p>
            </div>

            {/* Terminal Content */}
            <div className="p-4 flex flex-col gap-2 font-mono text-sm text-gray-300">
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
            <span className="text-xl text-[#21b858] animate-bounce">↓</span>
            <p className="text-gray-500 pl-3">scroll to explore</p>
          </div>
        </div>

        {/* Right side part */}
        <div className="w-[40%] m-40">
          <RightSide/>
        </div>
      </div>
    </section>
  );
};

export default About;
