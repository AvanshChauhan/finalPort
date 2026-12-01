
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NowPlaying from "./NowPlaying";

gsap.registerPlugin(ScrollTrigger);

const Connect = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const buttonsRef = useRef(null);

  const [copied, setCopied] = useState(false);

  
  const email = "avanshsingh2017@gmail.com";

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const content = contentRef.current;

    if (!section || !title || !content) return;

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const heading = "CONNECT";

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

      tl.to({}, { duration: 0.5 });

      tl.to(title, {
        opacity: 0,
        y: -30,
        duration: 0.8,
        ease: "power2.inOut",
      });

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

      gsap.from(buttonsRef.current.children, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: buttonsRef.current,
          start: "top 90%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy email:", error);
    }
  };

  const handleButtonHover = (e) => {
    gsap.to(e.currentTarget, {
      y: -5,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleButtonLeave = (e) => {
    gsap.to(e.currentTarget, {
      y: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const buttonStyle =
    "inline-flex items-center gap-2 rounded-full border border-[#21b858] px-6 py-3 text-sm font-semibold text-[#21b858] transition-colors duration-300 hover:bg-[#21b858] hover:text-black";

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen w-full overflow-hidden bg-[#080808] px-6 py-28 text-white sm:px-10"
    >
      {/* Background Heading */}
      <div className="pointer-events-none absolute left-1/2 top-20 w-full -translate-x-1/2 text-center">
        <h1
          ref={titleRef}
          className="font-mono text-5xl font-bold tracking-tight text-white/10 sm:text-7xl md:text-8xl"
        >
          CONNECT
        </h1>
      </div>

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex min-h-[55vh] max-w-6xl flex-col justify-center pt-20"
      >
        <p className="mb-5 font-mono text-xs tracking-[0.25em] text-[#21b858]">
          04 / LET&apos;S CONNECT
        </p>

        <h2 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Have an idea worth
          <span className="text-[#21b858]"> building?</span>
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
          I&apos;m open to new opportunities, collaborations, and
          interesting conversations about software, AI, and the web.
        </p>

        {/* Action Buttons */}
        <div
          ref={buttonsRef}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          {/* Email */}
          <a
            href={`mailto:${email}?subject=${encodeURIComponent(
              "Let's Connect"
            )}`}
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonLeave}
            className={buttonStyle}
          >
            Email Me
            <span>↗</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/AvanshChauhan"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonLeave}
            className={buttonStyle}
          >
            GitHub
            <span>↗</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/avansh-singh-90053b24a/"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={handleButtonHover}
            onMouseLeave={handleButtonLeave}
            className={buttonStyle}
          >
            LinkedIn
            <span>↗</span>
          </a>
        </div>

        {/* Copy Email */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="break-all font-mono text-sm text-gray-500">
            {email}
          </span>

          <button
            onClick={copyEmail}
            aria-label="Copy email address"
            className="shrink-0 py-2 font-mono text-xs text-[#21b858] transition-colors hover:text-white"
          >
            {copied ? "✓ COPIED" : "COPY"}
          </button>
        </div>

        <div className="mt-8 w-full max-w-2xl">
          <NowPlaying />
        </div>

        {/* Footer */}
        <div className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="font-mono text-xs tracking-widest text-gray-600">
            OPEN TO OPPORTUNITIES · INDIA
          </p>

          <p className="font-mono text-xs text-gray-600">
            DESIGNED & BUILT BY AVANSH
          </p>
        </div>
      </div>
    </section>
  );
};

export default Connect;
