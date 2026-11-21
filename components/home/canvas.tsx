"use client";

import { useEffect, useRef } from "react";

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeObserver = new ResizeObserver(() => {
      const { width, height } = canvas.getBoundingClientRect();

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Внутреннее разрешение
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      // Масштабирование координат рисования
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Рисуем в CSS-пикселях
      ctx.fillStyle = "red";
      ctx.fillRect(0, 0, width, height);
    });

    resizeObserver.observe(canvas);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute w-full top-1/2 left-1/2 -translate-1/2"
    />
  );
}