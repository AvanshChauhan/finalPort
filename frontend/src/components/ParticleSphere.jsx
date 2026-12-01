import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

const RADIUS = 115;
const PARTICLE_COUNT = 200;

const ParticleSphere = () => {
  const containerRef = useRef(null);
  const tiltRef = useRef(null);
  const sphereRef = useRef(null);
  const particlesRef = useRef([]);
  const ctxRef = useRef(null);

  // Fibonacci sphere points
  const particles = useMemo(() => {
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const nx = Math.cos(theta) * r;
      const nz = Math.sin(theta) * r;

      points.push({
        x: nx * RADIUS,
        y: y * RADIUS,
        z: nz * RADIUS,
        nx,
        ny: y,
        nz, // unit direction from the center, used to scatter outward
        size: 1.5 + ((i * 37) % 100) / 50,
        // nz is -1..1 here (the old code mixed pixels with a unit value)
        opacity: 0.45 + (nz + 1) * 0.275,
      });
    }
    return points;
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.to(sphereRef.current, {
        rotationY: 360,
        duration: 35,
        repeat: -1,
        ease: "none",
      });
      gsap.to(sphereRef.current, {
        rotationX: 360,
        duration: 70,
        repeat: -1,
        ease: "none",
      });
    }, containerRef);
    ctxRef.current = ctx;

    // Billboard: every frame, compute the inverse of the combined tilt and
    // sphere rotation so each particle always faces the camera.
    const updateBillboard = () => {
      if (!tiltRef.current || !sphereRef.current) return;
      const tilt = new DOMMatrix(getComputedStyle(tiltRef.current).transform);
      const sphere = new DOMMatrix(getComputedStyle(sphereRef.current).transform);
      sphereRef.current.style.setProperty(
        "--bb",
        tilt.multiply(sphere).inverse().toString()
      );
    };
    gsap.ticker.add(updateBillboard);

    return () => {
      gsap.ticker.remove(updateBillboard);
      ctx.revert();
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!containerRef.current || !tiltRef.current) return;
    const bounds = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width - 0.5;
    const y = (e.clientY - bounds.top) / bounds.height - 0.5;

    gsap.to(tiltRef.current, {
      rotationY: x * 20,
      rotationX: -y * 20,
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  // Scatter 25% of particles OUTWARD, once. The rest keep the sphere intact.
  const handleMouseEnter = () => {
    if (!ctxRef.current) return;

    ctxRef.current.add(() => {
      particlesRef.current.forEach((el, index) => {
        if (!el || index % 4 !== 0) return;
        if (el.dataset.scattered === "true") return;
        el.dataset.scattered = "true";

        const p = particles[index];
        const push = RADIUS * gsap.utils.random(0.25, 0.7); // extra px beyond the surface
        const tx = p.nx * push + gsap.utils.random(-15, 15);
        const ty = p.ny * push + gsap.utils.random(-15, 15);
        const tz = p.nz * push + gsap.utils.random(-15, 15);

        gsap
          .timeline()
          .to(el, {
            x: tx,
            y: ty,
            z: tz,
            duration: gsap.utils.random(0.8, 1.4),
            ease: "power2.out",
          })
          .to(el, {
            x: tx + gsap.utils.random(-10, 10),
            y: ty + gsap.utils.random(-10, 10),
            z: tz + gsap.utils.random(-10, 10),
            duration: gsap.utils.random(2, 4),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
      });
    });
  };

  // Only the tilt resets. The sphere and scattered particles are never touched.
  const handleMouseLeave = () => {
    gsap.to(tiltRef.current, {
      rotationX: 0,
      rotationY: 0,
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative flex h-[300px] w-[300px] shrink-0 items-center justify-center sm:h-[350px] sm:w-[350px]"
      style={{ perspective: "900px" }}
    >
      <div className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#21b858]/10 blur-[65px]" />

      <div
        ref={tiltRef}
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          ref={sphereRef}
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {particles.map((particle, index) => (
            // 1) fixed position on the sphere
            <div
              key={index}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `translate3d(${particle.x}px, ${particle.y}px, ${particle.z}px)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* 2) GSAP scatter offset */}
              <div
                ref={(el) => {
                  particlesRef.current[index] = el;
                }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* 3) billboard: always faces the camera, never edge-on */}
                <div
                  style={{
                    transform: "var(--bb, none)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div
                    className="rounded-full bg-[#21b858]"
                    style={{
                      width: `${particle.size}px`,
                      height: `${particle.size}px`,
                      opacity: particle.opacity,
                      boxShadow: "0 0 6px #21b858",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute h-16 w-16 rounded-full bg-[#21b858]/5 blur-2xl" />
    </div>
  );
};

export default ParticleSphere;
