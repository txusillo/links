"use client";

import { useEffect, useRef } from "react";
import type p5Type from "p5";

export default function P5Background() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let sketch: p5Type | null = null;

    import("p5").then((mod) => {
      const p5 = mod.default;

      sketch = new p5((p: p5Type) => {
        const COLS = 30;
        const ROWS = 20;
        let phases: number[][] = [];

        interface DriftLine {
          x: number;
          speed: number;
          alpha: number;
          targetAlpha: number;
        }
        const lines: DriftLine[] = [];

        p.setup = () => {
          p.createCanvas(p.windowWidth, p.windowHeight);
          p.noStroke();

          phases = Array.from({ length: ROWS }, () =>
            Array.from({ length: COLS }, () => p.random(p.TWO_PI))
          );

          for (let i = 0; i < 10; i++) {
            lines.push({
              x: p.random(p.width),
              speed: p.random(0.05, 0.25),
              alpha: 0,
              targetAlpha: p.random(30, 60),
            });
          }
        };

        p.draw = () => {
          p.clear(0, 0, 0, 0);

          const cellW = p.width / COLS;
          const cellH = p.height / ROWS;
          const t = p.frameCount * 0.012;

          p.noStroke();
          p.fill(70, 70, 70);
          for (let row = 0; row < ROWS; row++) {
            for (let col = 0; col < COLS; col++) {
              const phase = phases[row][col];
              const pulse = p.map(p.sin(t + phase), -1, 1, 1.0, 3.0);
              const x = cellW * col + cellW / 2;
              const y = cellH * row + cellH / 2;
              p.ellipse(x, y, pulse, pulse);
            }
          }

          for (const line of lines) {
            line.x += line.speed;
            if (line.x > p.width) {
              line.x = 0;
              line.targetAlpha = p.random(30, 60);
            }
            line.alpha += (line.targetAlpha - line.alpha) * 0.02;

            p.stroke(22, 163, 74, line.alpha);
            p.strokeWeight(1);
            p.line(line.x, 0, line.x, p.height);
            p.noStroke();
          }
        };

        p.windowResized = () => {
          p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
      }, containerRef.current!);
    });

    return () => {
      sketch?.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}
