import { useEffect, useRef } from "react";
import gsap from "gsap";
import Info from "./Info";

const AppearInfo = () => {
  const containerRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    gsap.set(infoRef.current, {
      autoAlpha: 0,
      y: 10,
      scale: 0.95,
    });
  }, []);

  const showInfo = () => {
    gsap.to(infoRef.current, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: "power3.out",
    });
  };

  const hideInfo = () => {
    gsap.to(infoRef.current, {
      autoAlpha: 0,
      y: 10,
      scale: 0.95,
      duration: 0.2,
      ease: "power2.in",
    });
  };
  return (
    <div
      ref={containerRef}
      className="relative flex items-center gap-2 cursor-pointer"
      onMouseEnter={showInfo}
      onMouseLeave={hideInfo}
    >
      {/* Your existing Discord status UI goes here */}
      <span className="h-2 w-2 rounded-full bg-green-500" />

      <span className="text-xs text-gray-400">ONLINE</span>

      <span className="text-gray-500 text-xs">ⓘ</span>

      {/* Info Card */}
      <div ref={infoRef}>
        <Info />
      </div>
    </div>
  );
};

export default AppearInfo;
