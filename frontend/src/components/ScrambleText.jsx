
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const ScrambleText = ({ text, duration = 3, className = "" }) => {
  const textRef = useRef(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";
    const rainbow = [
      "#ff4d4d",
      "#ff9f43",
      "#feca57",
      "#1dd1a1",
      "#48dbfb",
      "#5f27cd",
      "#ff6bcb",
    ];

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

          span.style.color =
            rainbow[Math.floor(Math.random() * rainbow.length)];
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
