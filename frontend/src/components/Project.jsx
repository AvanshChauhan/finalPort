
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Project = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const content = contentRef.current;

    // Prevent errors if elements are unavailable
    if (!section || !title || !content) return;

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const heading = "PROJECTS";

      title.textContent = "";

      gsap.set(title, { opacity: 1 });

      const textProgress = { value: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 65%",
          once: true,
        },
      });

      // Typewriter animation
      tl.to(textProgress, {
        value: heading.length,
        duration: 1.2,
        ease: "none",
        onUpdate: () => {
          title.textContent = heading.slice(
            0,
            Math.floor(textProgress.value)
          );
        },
      });

      // Hold
      tl.to({}, { duration: 0.5 });

      // Hide background heading
      tl.to(title, {
        opacity: 0,
        y: -30,
        duration: 0.8,
        ease: "power2.inOut",
      });

      // Reveal project content
      tl.from(
        content,
        {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.3"
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative min-h-screen w-full overflow-hidden bg-[#080808] px-6 py-28 text-white sm:px-10"
    >
      {/* Background heading */}
      <div className="pointer-events-none absolute left-1/2 top-20 w-full -translate-x-1/2 text-center">
        <h1
          ref={titleRef}
          className="font-mono text-5xl font-bold tracking-tight text-white/10 sm:text-7xl md:text-8xl"
        >
          PROJECTS
        </h1>
      </div>

      {/* Foreground content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-6xl pt-20"
      >
        <p className="mb-5 font-mono text-xs tracking-[0.25em] text-[#21b858]">
          03 / SELECTED WORK
        </p>

        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
            Things I've
            <span className="text-[#21b858]"> built.</span>
          </h2>

          <p className="max-w-sm text-sm leading-7 text-gray-400">
            A collection of ideas, experiments and products
            I've brought to life through code.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <a href="https://github.com/AvanshChauhan" target="_blank" rel="noreferrer"
            className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-[#21b858]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#21b858] sm:p-8">
            <p className="font-mono text-xs tracking-widest text-[#21b858]">CODE / GITHUB</p>
            <h3 className="mt-5 text-2xl font-semibold">Explore my work <span aria-hidden="true" className="text-[#21b858] transition-transform group-hover:translate-x-1">↗</span></h3>
            <p className="mt-3 text-sm leading-7 text-gray-400">Browse my public repositories and the projects I’m building.</p>
          </a>
          <div className="rounded-2xl border border-white/10 p-6 sm:p-8">
            <p className="font-mono text-xs tracking-widest text-gray-500">PORTFOLIO UPDATE</p>
            <h3 className="mt-5 text-2xl font-semibold">Project case studies</h3>
            <p className="mt-3 text-sm leading-7 text-gray-400">Detailed project write-ups are in progress. Contact me if you’d like to discuss my work.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
