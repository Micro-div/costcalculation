"use client";

import { useEffect, useRef } from "react";
import { Brand } from "./Brand";

/**
 * Small "magnet" follow effect for the navbar logo. This used to pull in GSAP
 * just for two tweens; a tiny requestAnimationFrame spring does the same job
 * without shipping the animation library to every page.
 */
export function LogoMagnet() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Skip on touch devices
    if (!window.matchMedia("(hover: hover)").matches) return;

    // Skip on reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let velocityX = 0;
    let velocityY = 0;
    let frame = 0;
    let rect = el.getBoundingClientRect();

    const render = () => {
      const stiffness = 0.16;
      const damping = 0.74;

      velocityX = (velocityX + (targetX - x) * stiffness) * damping;
      velocityY = (velocityY + (targetY - y) * stiffness) * damping;
      x += velocityX;
      y += velocityY;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;

      const settled =
        Math.abs(targetX - x) < 0.15 &&
        Math.abs(targetY - y) < 0.15 &&
        Math.abs(velocityX) < 0.15 &&
        Math.abs(velocityY) < 0.15;

      if (settled) {
        x = targetX;
        y = targetY;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        el.style.willChange = "";
        frame = 0;
        return;
      }

      frame = requestAnimationFrame(render);
    };

    const start = () => {
      if (frame) return;
      el.style.willChange = "transform";
      frame = requestAnimationFrame(render);
    };

    const handleMouseEnter = () => {
      rect = el.getBoundingClientRect();
    };

    const handleMouseMove = (event: MouseEvent) => {
      targetX = (event.clientX - (rect.left + rect.width / 2)) * 0.3;
      targetY = (event.clientY - (rect.top + rect.height / 2)) * 0.3;
      start();
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
      start();
    };

    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = "";
      el.style.willChange = "";
    };
  }, []);

  return (
    <div ref={ref} className="logo-magnet inline-flex items-center relative">
      <Brand />
    </div>
  );
}
