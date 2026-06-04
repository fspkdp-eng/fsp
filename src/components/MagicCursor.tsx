import { useEffect, useRef } from "react";

class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  type: "star" | "circle";
  angle: number;
  spin: number;

  constructor(x: number, y: number, isBurst = false, isHovering = false) {
    this.x = x;
    this.y = y;

    // Spread sparkles naturally
    const angle = Math.random() * Math.PI * 2;
    const speed = isBurst
      ? Math.random() * 4 + 1
      : isHovering
        ? Math.random() * 2 + 0.5
        : Math.random() * 0.5 + 0.1;

    this.vx = Math.cos(angle) * speed;
    this.vy = isBurst ? Math.sin(angle) * speed : Math.random() * -1 - 0.5; // float up by default

    // Duration: 0.8s to 1.5s = roughly 48 to 90 frames at 60fps
    this.maxLife = Math.random() * 40 + (isHovering ? 50 : 40);
    if (isBurst) this.maxLife = Math.random() * 20 + 30; // slightly shorter for burst
    this.life = this.maxLife;

    // Size scaling
    this.size = isBurst
      ? Math.random() * 3 + 1.5
      : isHovering
        ? Math.random() * 2.5 + 1
        : Math.random() * 2 + 0.5;

    // Luxury branding colors: Gold, Warm White, Soft Cream, Light Champagne
    const colors = ["#D4A24C", "#E6C17A", "#FFF8E7", "#FDF5E6", "#FBE5B5"];
    this.color = colors[Math.floor(Math.random() * colors.length)];

    // Mix of stars and soft dots
    this.type = Math.random() > 0.6 ? "star" : "circle";
    this.angle = Math.random() * Math.PI * 2;
    this.spin = (Math.random() - 0.5) * 0.15;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life--;
    this.angle += this.spin;

    // Gentle friction
    this.vx *= 0.95;
    this.vy *= 0.95;

    // Float upwards subtly
    this.vy -= 0.03;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();

    // Fade out based on remaining life
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;

    // Scale down smoothly towards the end of life
    const currentSize = this.size * alpha;

    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    if (this.type === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, currentSize, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      // Draw a 4-point star
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.lineTo(currentSize * 2, 0);
        ctx.lineTo(currentSize * 0.4, currentSize * 0.4);
      }
      ctx.closePath();
      ctx.fill();

      // Render subtle glow for stars
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
    }

    ctx.restore();
  }
}

export function MagicCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Disable entirely on mobile/touch interfaces to preserve performance
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;
    let isHovering = false;

    // Pixel ratio for crisp rendering on retina displays
    const dpr = window.devicePixelRatio || 1;

    const handleResize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      // CSS sizing
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.scale(dpr, dpr);
    };
    handleResize();

    // Add visual breathing space so resizing doesn't spam layout
    let resizeTimer: number;
    const debouncedResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(handleResize, 100);
    };
    window.addEventListener("resize", debouncedResize);

    let lastX = 0;
    let lastY = 0;
    let isMoving = false;
    let moveTimeout: number;

    const handleMouseMove = (e: MouseEvent) => {
      isMoving = true;
      window.clearTimeout(moveTimeout);
      moveTimeout = window.setTimeout(() => (isMoving = false), 100);

      const x = e.clientX;
      const y = e.clientY;

      // Calculate distance for interpolation (fixes gaps when mouse moves fast)
      const dx = x - lastX;
      const dy = y - lastY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Particles per event based on hover state
      const spawnCount = isHovering ? 5 : 2;

      if (lastX !== 0 && distance > 5 && distance < 200) {
        // Interpolate points between last frame and this frame
        const steps = Math.min(Math.floor(distance / 10), 10);
        for (let i = 0; i < steps; i++) {
          const px = lastX + dx * (i / steps);
          const py = lastY + dy * (i / steps);

          // Random offset so it's not a perfectly straight line
          const offsetX = (Math.random() - 0.5) * 10;
          const offsetY = (Math.random() - 0.5) * 10;

          if (Math.random() > 0.3) {
            particles.push(
              new Particle(px + offsetX, py + offsetY, false, isHovering),
            );
          }
        }
      } else {
        for (let i = 0; i < spawnCount; i++) {
          particles.push(new Particle(x, y, false, isHovering));
        }
      }

      lastX = x;
      lastY = y;
    };

    const handleMouseDown = (e: MouseEvent) => {
      // Golden explosion burst!
      for (let i = 0; i < 25; i++) {
        particles.push(new Particle(e.clientX, e.clientY, true));
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[role="button"]') ||
        target.tagName.toLowerCase() === "input" ||
        target.closest(".group") // Often used for our luxury cards
      ) {
        isHovering = true;
      }
    };

    const handleMouseOut = () => {
      isHovering = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mouseout", handleMouseOut, { passive: true });

    // 60FPS animation loop
    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw(ctx);

        if (p.life <= 0) {
          particles.splice(i, 1);
        }
      }

      // Auto-spawn ambient particles occasionally if hovering
      if (
        isHovering &&
        isMoving &&
        Math.random() > 0.8 &&
        particles.length < 150
      ) {
        particles.push(
          new Particle(
            lastX + (Math.random() - 0.5) * 20,
            lastY + (Math.random() - 0.5) * 20,
            false,
            true,
          ),
        );
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", debouncedResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
    />
  );
}
