
import { useEffect, useRef } from "react";
import gsap from "gsap";

const ScrambleText = ({ text, duration = 3, className = "" }) => {
  const textRef = useRef(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      element.textContent = text;
      return undefined;
    }

    const progress = { value: 0 };

    const updateText = () => {
      const resolved = Math.floor(progress.value * text.length);

      element.replaceChildren();

      text.split("").forEach((char, index) => {
        const span = document.createElement("span");

        if (char === " ") {
          span.textContent = " ";
        } else if (index < resolved) {
          span.textContent = char;
        } else {
          span.textContent =
            chars[Math.floor(Math.random() * chars.length)];

          span.style.color = "#21b858";
        }

        element.appendChild(span);
      });
    };

    updateText();

    const tween = gsap.to(progress, {
      value: 1,
      duration,
      ease: "none",
      onUpdate: updateText,
      onComplete: () => {
        element.textContent = text;
      },
    });

    return () => tween.kill();
  }, [text, duration]);

  return (
    <span ref={textRef} className={className} aria-label={text}>
      {text}
    </span>
  );
};

export default ScrambleText;
