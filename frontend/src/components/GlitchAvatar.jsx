
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

const GlitchAvatar = ({
  src,
  status,
  nextStatus,
  onTransitionComplete,
}) => {
  const [displaySrc, setDisplaySrc] = useState("");
  const [glitchText, setGlitchText] = useState("");
  const [loading, setLoading] = useState(Boolean(src));
  const [failed, setFailed] = useState(false);
  const glitchRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!src) {
      setLoading(false);
      setFailed(true);
      return undefined;
    }

    const randomText = Array.from(
      { length: 12 },
      () => characters[Math.floor(Math.random() * characters.length)]
    ).join("");

    setGlitchText(randomText);
    setLoading(true);
    setFailed(false);

    const image = new Image();
    let active = true;

    image.onload = () => {
      if (!active) return;
      setDisplaySrc(image.src);
      setLoading(false);
    };

    image.onerror = () => {
      if (!active) return;
      setLoading(false);
      setFailed(true);
    };
    image.src = src;

    // Cached images may already be complete before the load handlers run.
    if (image.complete) {
      if (image.naturalWidth > 0) image.onload();
      else image.onerror();
    }

    return () => {
      active = false;
      image.onload = null;
      image.onerror = null;
    };
  }, [src]);

  useEffect(() => {
    if (!loading || !glitchRef.current) return;
    const animation = gsap.fromTo(
      glitchRef.current,
      { opacity: 0.35, scale: 0.96, x: -2 },
      { opacity: 1, scale: 1, x: 0, duration: 0.24, repeat: -1, yoyo: true }
    );
    return () => animation.kill();
  }, [loading, glitchText]);

  useEffect(() => {
    if (!nextStatus || loading) return;
    const image = imageRef.current;
    if (!displaySrc || !image) {
      onTransitionComplete(nextStatus);
      return;
    }

    const animation = gsap.timeline({
      onComplete: () => onTransitionComplete(nextStatus),
    });

    for (let burst = 0; burst < 5; burst += 1) {
      const start = burst * 0.4;

      animation
        .to(
          image,
          {
            x: -3,
            skewX: -2,
            clipPath: "inset(8% 0 76% 0)",
            duration: 0.06,
          },
          start
        )
        .to(
          image,
          {
            x: 4,
            skewX: 2,
            clipPath: "inset(45% 0 30% 0)",
            duration: 0.06,
          },
          start + 0.06
        )
        .to(
          image,
          {
            x: 0,
            skewX: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.08,
          },
          start + 0.12
        );
    }

    animation.to(
      image,
      {
        x: 0,
        skewX: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.2,
      },
      1.8
    );

    return () => {
      animation.kill();
      gsap.set(image, { clearProps: "transform,clipPath" });
    };
  }, [displaySrc, loading, nextStatus, onTransitionComplete]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-full bg-[#111]">
      {displaySrc && (
        <img
          ref={imageRef}
          src={displaySrc}
          alt={`${status} avatar`}
          className={`h-full w-full object-cover transition-opacity duration-200 ${loading ? "opacity-70" : "opacity-100"}`}
        />
      )}
      {(loading || failed) && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#111]/90" aria-live="polite">
          <span
            ref={glitchRef}
            className="avatar-glitch font-mono text-[#21b858] text-xl tracking-widest"
            role="status"
          >
            {loading ? (glitchText || "LOADING...") : "NO SIGNAL"}
          </span>
        </div>
      )}
    </div>
  );
};

export default GlitchAvatar;
