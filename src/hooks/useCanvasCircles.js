import { useEffect, useRef } from 'react';

export function useCanvasCircles(isDarkMode, circleCount = 5) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();

    window.addEventListener('resize', resizeCanvas);

    const circles = Array.from({ length: circleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 20 + 5,
      dx: (Math.random() - 0.5) * 2,
      dy: (Math.random() - 0.5) * 2,
    }));

    const fillColor = isDarkMode
      ? 'rgba(200, 200, 200, 0.08)'
      : 'rgba(50, 70, 100, 0.08)';

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      circles.forEach((c) => {
        c.x += c.dx;
        c.y += c.dy;

        // bounce off edges
        if (c.x - c.radius < 0 || c.x + c.radius > canvas.width) c.dx *= -1;
        if (c.y - c.radius < 0 || c.y + c.radius > canvas.height) c.dy *= -1;

        ctx.beginPath();
        ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
        ctx.fillStyle = fillColor;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, [isDarkMode, circleCount]);

  return canvasRef;
}
