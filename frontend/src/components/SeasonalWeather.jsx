
import { useEffect, useRef } from "react";

const getSeason = () => {
  const params = new URLSearchParams(window.location.search);
  const preview = params.get("season")?.trim().toLowerCase();

  if (["winter", "monsoon", "spring", "autumn"].includes(preview)) {
    return preview;
  }

  const month = new Date().getMonth() + 1;

  if ([12, 1, 2].includes(month)) return "winter";
  if ([6, 7, 8, 9].includes(month)) return "monsoon";
  if ([3, 4, 5].includes(month)) return "spring";

  return "autumn";
};

const SeasonalWeather = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let animationId;
    let particles = [];
    let width = window.innerWidth;
    let height = window.innerHeight;

    const season = getSeason();

    const particleCount = {
      winter: 75,
      monsoon: 110,
      spring: 35,
      autumn: 45,
    }[season];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticle = (randomY = true) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20,
      size: season === "winter"
        ? Math.random() * 2 + 1.5
        : season === "monsoon"
          ? Math.random() * 1.5 + 1.5
          : Math.random() * 3 + 1,
      speed: Math.random() * 1.5 + 0.5,
      drift: Math.random() * 0.8 - 0.4,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.04,
      opacity: Math.random() * 0.4 + 0.2,
    });

    const initializeParticles = () => {
      particles = Array.from(
        { length: particleCount },
        () => createParticle()
      );
    };

    const drawSnow = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.strokeStyle = `rgba(225,238,255,${p.opacity})`;
      ctx.lineWidth = Math.max(0.55, p.size * 0.22);
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(190,220,255,0.65)";
      ctx.shadowBlur = p.size * 1.2;

      for (let arm = 0; arm < 6; arm += 1) {
        ctx.save();
        ctx.rotate((Math.PI * 2 * arm) / 6);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -p.size * 1.5);
        ctx.moveTo(0, -p.size * 0.75);
        ctx.lineTo(-p.size * 0.4, -p.size * 1.1);
        ctx.moveTo(0, -p.size * 0.75);
        ctx.lineTo(p.size * 0.4, -p.size * 1.1);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    };

    const drawRain = (p) => {
      const radius = p.size;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(-0.16);
      const gradient = ctx.createLinearGradient(0, -radius * 1.7, 0, radius);
      gradient.addColorStop(0, `rgba(235,248,255,${p.opacity})`);
      gradient.addColorStop(0.45, `rgba(125,190,235,${p.opacity * 0.85})`);
      gradient.addColorStop(1, `rgba(75,135,205,${p.opacity * 0.7})`);
      ctx.fillStyle = gradient;
      ctx.strokeStyle = `rgba(220,242,255,${p.opacity * 0.8})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(0, -radius * 1.7);
      ctx.bezierCurveTo(
        radius * 0.25, -radius * 1.05,
        radius * 1.05, -radius * 0.1,
        radius, radius * 0.45
      );
      ctx.bezierCurveTo(
        radius, radius * 1.35,
        -radius, radius * 1.35,
        -radius, radius * 0.45
      );
      ctx.bezierCurveTo(
        -radius * 1.05, -radius * 0.1,
        -radius * 0.25, -radius * 1.05,
        0, -radius * 1.7
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${p.opacity * 0.7})`;
      ctx.beginPath();
      ctx.ellipse(-radius * 0.28, radius * 0.15, radius * 0.12, radius * 0.38, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      ctx.fillStyle = `rgba(230,160,190,${p.opacity})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.2, p.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawLeaf = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      ctx.fillStyle = `rgba(190,115,55,${p.opacity})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.6, p.size * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, index) => {
        if (season === "winter") {
          drawSnow(p);
          p.y += p.speed * 0.7;
          p.x += Math.sin(p.y * 0.01) + p.drift;
          p.rotation += p.rotationSpeed;
        }

        else if (season === "monsoon") {
          drawRain(p);
          p.y += p.speed * 6;
          p.x -= 0.8;
        }

        else if (season === "spring") {
          drawPetal(p);
          p.y += p.speed * 0.5;
          p.x += Math.sin(p.y * 0.02) + p.drift;
          p.rotation += p.rotationSpeed;
        }

        else if (season === "autumn") {
          drawLeaf(p);
          p.y += p.speed * 0.8;
          p.x += Math.sin(p.y * 0.015) + p.drift;
          p.rotation += p.rotationSpeed;
        }

        if (
          p.y > height + 20 ||
          p.y < -20 ||
          p.x > width + 20 ||
          p.x < -20
        ) {
          particles[index] = createParticle(false);
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initializeParticles();
    animate();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 h-full w-full pointer-events-none z-[1]"
      aria-hidden="true"
    />
  );
};

export default SeasonalWeather;
