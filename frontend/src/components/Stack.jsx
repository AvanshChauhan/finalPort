import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const stackGroups = [
  {
    title: "Frontend",
    items: [
      { name: "React", image: "/icons/react.png" },
      { name: "JavaScript", image: "/icons/js.png" },
      { name: "TypeScript", image: "/icons/typescript.png" },
      { name: "Next.js", image: "/icons/Next_js%20Icon%20Logo%20PNG%20Vector%20(SVG)%20Free%20Download.jpeg" },
      { name: "Tailwind CSS", image: "/icons/Tailwind%20CSS%20Grid%20Cheat%20Sheet_%20Classes%20%26%20Examples%20(2026).jpeg" },
      { name: "GSAP", image: "/icons/GSAP%20Demo%20Hub.jpeg" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", image: "/icons/nodejs.jpeg" },
      { name: "Express", initials: "Ex" },
      { name: "REST APIs", initials: "API" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", initials: "Pg" },
      { name: "MongoDB", initials: "Mg" },
      { name: "Redis", initials: "Re" },
      { name: "Vector Databases", initials: "VDB" },
    ],
  },
  {
    title: "DevOps & Tooling",
    items: [
      { name: "Git", image: "/icons/git.png" },
      { name: "GitHub", initials: "GH" },
      { name: "Vercel", initials: "Ve" },
      { name: "Railway", initials: "Rw" },
    ],
  },
  {
    title: "AI & Integrations",
    items: [
      { name: "Python", initials: "Py" },
      { name: "C++", image: "/icons/c-.png" },
      { name: "LLMs", initials: "AI" },
      { name: "RAG", initials: "RAG" },
      { name: "Tavily API", initials: "Ta" },
    ],
  },
];

const Stack = () => {
  const stackRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const title = titleRef.current;
      const content = contentRef.current;

      if (!title || !content) return;

      // Initial state
      title.textContent = "";
      gsap.set(title, { opacity: 1 });

      const textProgress = { value: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stackRef.current,
          start: "top 65%",
          once: true,
        },
      });

      // Typewriter effect
      tl.to(textProgress, {
        value: 5,
        duration: 1,
        ease: "none",
        onUpdate: () => {
          title.textContent = "STACK".slice(0, Math.floor(textProgress.value));
        },
      });

      // Hold the text briefly
      tl.to({}, { duration: 0.5 });

      // Disappear
      tl.to(title, {
        opacity: 0,
        y: -30,
        duration: 0.8,
        ease: "power2.inOut",
      });

      // Reveal foreground content
      tl.from(
        content,
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.3",
      );
    }, stackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={stackRef}
      id="stack"
      className="relative min-h-screen w-full overflow-hidden px-8 py-20 text-white"
    >
      <h1
        ref={titleRef}
        className="absolute left-1/2 top-8 -translate-x-1/2 whitespace-nowrap pt-4 text-[12rem] font-black uppercase leading-[1.2] tracking-widest text-white/[0.035] pointer-events-none select-none md:text-[20rem]"
        aria-label="STACK"
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-7xl pt-20 md:pt-28"
      >
        <p className="font-mono text-sm tracking-widest text-[#21b858]">
          02 / TECH STACK
        </p>

        <h2 className="mt-6 text-5xl font-bold md:text-7xl">
          Tools I build <span className="text-[#21b858]">with.</span>
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {stackGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[#21b858]/30 bg-white/[0.015] p-6 transition-all duration-300 hover:border-[#21b858] hover:bg-[#21b858]/[0.06] hover:shadow-[0_0_20px_rgba(33,184,88,0.18)]"
            >
              <h3 className="text-xl font-bold text-[#21b858]">{group.title}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {group.items.map((item) => (
                  <li key={item.name} className="group/item flex min-w-0 items-center gap-3 rounded-xl border border-white/5 bg-black/20 p-3 text-sm text-gray-300 transition-colors duration-200 hover:border-[#21b858]/50 hover:bg-[#21b858]/10">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1.5 transition-all duration-200 group-hover/item:shadow-[0_0_14px_rgba(33,184,88,0.3)]">
                      {item.image ? (
                        <img src={item.image} alt="" loading="lazy" className="h-full w-full object-contain" />
                      ) : (
                        <span className="font-mono text-xs font-bold text-[#21b858]">{item.initials}</span>
                      )}
                    </span>
                    <span className="truncate">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stack;
