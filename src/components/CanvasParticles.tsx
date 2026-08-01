import React, { useEffect, useRef } from 'react';

interface CanvasParticlesProps {
  type: 'clouds' | 'birds' | 'rain' | 'sparkles' | 'leaves' | 'stars' | 'fireflies' | 'confetti';
}

export const CanvasParticles: React.FC<CanvasParticlesProps> = ({ type }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle item definitions
    const count = type === 'rain' ? 80 : type === 'stars' || type === 'fireflies' ? 40 : 25;
    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;
      angle?: number;
      swaySpeed?: number;
    }> = [];

    const colors = {
      rain: ['rgba(186, 230, 253, 0.6)', 'rgba(125, 211, 252, 0.4)'],
      sparkles: ['#fef08a', '#fde047', '#facc15', '#ffffff'],
      fireflies: ['#fef08a', '#a3e635', '#fde047'],
      leaves: ['#f97316', '#eab308', '#84cc16', '#ef4444'],
      stars: ['#ffffff', '#e0e7ff', '#cbd5e1'],
      birds: ['#334155', '#475569'],
      clouds: ['rgba(255,255,255,0.7)', 'rgba(241,245,249,0.5)'],
      confetti: ['#f43f5e', '#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b']
    };

    for (let i = 0; i < count; i++) {
      const particleColors = colors[type] || colors.sparkles;
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: type === 'rain' ? Math.random() * 15 + 10 : type === 'fireflies' ? Math.random() * 4 + 2 : Math.random() * 6 + 2,
        speedX: type === 'leaves' ? Math.sin(Math.random()) * 1.5 : (Math.random() - 0.5) * 1.5,
        speedY: type === 'rain' ? Math.random() * 8 + 5 : type === 'leaves' ? Math.random() * 1.5 + 1 : (Math.random() - 0.5) * 1.2,
        opacity: Math.random() * 0.7 + 0.3,
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
        angle: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.05 + 0.02
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = p.opacity;

        if (type === 'rain') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2, p.y + p.size);
          ctx.stroke();

          p.y += p.speedY;
          p.x -= 0.5;

          if (p.y > canvas.height) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
        } else if (type === 'fireflies') {
          p.angle! += p.swaySpeed!;
          p.x += Math.sin(p.angle!) * 0.8;
          p.y += Math.cos(p.angle!) * 0.5 - 0.2;

          ctx.shadowBlur = 12;
          ctx.shadowColor = '#fef08a';
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          if (p.y < -10) p.y = canvas.height + 10;
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;
        } else if (type === 'leaves') {
          p.angle! += 0.02;
          p.x += Math.sin(p.angle!) * 1.2;
          p.y += p.speedY;

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size * 1.5, p.size * 0.8, p.angle!, 0, Math.PI * 2);
          ctx.fill();

          if (p.y > canvas.height + 10) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
        } else if (type === 'confetti') {
          p.y += p.speedY + 1;
          p.x += p.speedX;
          p.angle! += 0.05;

          ctx.fillStyle = p.color;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle!);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);

          if (p.y > canvas.height + 10) {
            p.y = -10;
            p.x = Math.random() * canvas.width;
          }
        } else {
          // Sparkles or Stars default
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          p.x += p.speedX;
          p.y += p.speedY;

          if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
          if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [type]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10 w-full h-full"
    />
  );
};
