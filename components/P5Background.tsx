"use client";

import { useEffect, useRef } from "react";
import type p5Type from "p5";

export default function P5Background() {
  const containerRef = useRef<HTMLDivElement>(null);
  // useRef persists across React Strict Mode's double-invoke so all
  // event listeners and sketch instances share the same live objects.
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const clicksRef = useRef<{ x: number; y: number }[]>([]);

  useEffect(() => {
    let sketch: p5Type | null = null;
    let cancelled = false;

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    const onClick = (e: MouseEvent) => {
      clicksRef.current.push({ x: e.clientX, y: e.clientY });
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.x = e.touches[0].clientX;
        mouseRef.current.y = e.touches[0].clientY;
      }
    };
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        clicksRef.current.push({
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("click", onClick);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });

    import("p5").then((mod) => {
      if (cancelled || !containerRef.current) return;

      const p5 = mod.default;

      sketch = new p5((p: p5Type) => {
        const LINE_COUNT = 40;
        const POINTS_PER_LINE = 120;
        const MOUSE_RADIUS = 200;
        const MOUSE_AMPLITUDE = 70;
        const RIPPLE_LIFETIME = 100;
        const RIPPLE_SPEED = 7;
        const RIPPLE_FREQ = 0.045;
        const RIPPLE_WIDTH = 80;
        const RIPPLE_AMPLITUDE = 60;

        interface Ripple { x: number; y: number; startFrame: number; }
        const ripples: Ripple[] = [];

        p.setup = () => {
          p.createCanvas(p.windowWidth, p.windowHeight);
          p.strokeWeight(1.5);
          p.noFill();
        };

        p.draw = () => {
          // Consume pending clicks from the shared ref
          while (clicksRef.current.length > 0) {
            const r = clicksRef.current.shift()!;
            ripples.push({ x: r.x, y: r.y, startFrame: p.frameCount });
          }

          p.background(0);

          const now = p.frameCount;
          while (ripples.length > 0 && now - ripples[0].startFrame > RIPPLE_LIFETIME) {
            ripples.shift();
          }

          const t = p.frameCount * 0.008;
          const mx = mouseRef.current.x;
          const my = mouseRef.current.y;

          for (let i = 0; i < LINE_COUNT; i++) {
            const lineRatio = i / (LINE_COUNT - 1);
            const y0 = p.map(i, 0, LINE_COUNT - 1, 0, p.height);
            const bell = 0.25 + 0.75 * p.exp(-p.pow((lineRatio - 0.5) * 3.0, 2));
            const linePhase = i * 0.55;

            p.stroke(255, 255, 255);
            p.beginShape();

            for (let j = 0; j < POINTS_PER_LINE; j++) {
              const xRatio = j / (POINTS_PER_LINE - 1);
              const px = xRatio * p.width;

              // Idle wave
              const idle =
                p.sin(xRatio * 6.0 + t * 1.2 + linePhase) * bell * 18 +
                p.sin(xRatio * 12.5 - t * 0.7 + linePhase * 0.5) * bell * 8;

              // Mouse deflection — Gaussian push, immediate feedback
              const md = p.dist(px, y0, mx, my);
              const mouseDisplace = -MOUSE_AMPLITUDE * p.exp(-(md * md) / (MOUSE_RADIUS * MOUSE_RADIUS));

              // Click ripple
              let rippleDisplace = 0;
              for (const ripple of ripples) {
                const age = now - ripple.startFrame;
                const d = p.dist(px, y0, ripple.x, ripple.y);
                const diff = d - age * RIPPLE_SPEED;
                if (Math.abs(diff) < RIPPLE_WIDTH) {
                  const ageFade = 1 - age / RIPPLE_LIFETIME;
                  const distFade = p.map(p.abs(diff), 0, RIPPLE_WIDTH, 1, 0);
                  rippleDisplace += p.sin(diff * RIPPLE_FREQ) * RIPPLE_AMPLITUDE * ageFade * distFade;
                }
              }

              p.vertex(px, y0 + idle + mouseDisplace + rippleDisplace);
            }

            p.endShape();
          }
        };

        p.windowResized = () => {
          p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
      }, containerRef.current);
    });

    return () => {
      cancelled = true;
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchstart", onTouchStart);
      sketch?.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
    />
  );
}
