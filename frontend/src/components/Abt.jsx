import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticleSphere from "./ParticleSphere";
gsap.registerPlugin(ScrollTrigger);

const Abt = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const title = titleRef.current;
      const content = contentRef.current;

      // Initial state
      title.textContent = "";
      gsap.set(title, { opacity: 1 });

      const textProgress = { value: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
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
          title.textContent = "ABOUT".slice(0, Math.floor(textProgress.value));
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen w-full overflow-hidden px-8 py-20 text-white"
    >
      {/* Animated Background Heading */}
      <h1
        ref={titleRef}
        className="absolute top-8 left-1/2 -translate-x-1/2
        text-[12rem] md:text-[20rem] font-black uppercase
        leading-[1.2] pt-4
        text-white/[0.035] tracking-widest whitespace-nowrap
        pointer-events-none select-none z-0"
        aria-label="ABOUT"
      />

      
     
{/* Foreground Content */}
<div
  ref={contentRef}
  className="relative z-10 mx-auto max-w-7xl pt-20 md:pt-28"
>
  <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] items-center gap-10 lg:gap-16">

    {/* Left Content */}
    <div className="min-w-0">

      <p className="text-[#21b858] font-mono text-sm tracking-widest">
        01 / WHO I AM
      </p>

      <h2 className="text-5xl md:text-7xl font-bold mt-6">
        Beyond the <span className="text-[#21b858]">Code.</span>
      </h2>

      <p className="mt-6 max-w-2xl text-lg text-gray-400 leading-relaxed">
        I'm someone who gets curious about how things work and even more
        curious about how they could work better. I love building things for
        the web, experimenting with AI, and turning random ideas that pop into
        my head into something real. I enjoy the process just as much as the
        outcome — figuring things out, breaking things, fixing them, and
        learning something new along the way. I'm not here to just write code;
        I want to create things that make people stop, explore, and say,
        "that's actually pretty cool."
      </p>

      <p className="mt-6 max-w-2xl text-lg text-gray-500 leading-relaxed">
        When I'm not around, I'm probably somewhere between getting lost in my
        Spotify playlists, watching my favourite club play football. I enjoy
        designing things, experimenting with ideas, and occasionally starting
        projects I probably didn't need to start.
      </p>

    </div>

    {/* Right Side - Particle Sphere */}
    <div className="flex justify-center items-center lg:justify-end">
      <ParticleSphere />
    </div>

  </div>
</div>

    </section>
  );
};

export default Abt;
