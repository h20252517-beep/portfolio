import { useEffect, useState, useRef } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  symbol: string;
  rotation: number;
  opacity: number;
  scale: number;
}

const PASTEL_COLORS = [
  '#FFB7B2', // Cotton candy pink
  '#FFDAC1', // Peach puff
  '#E2F0CB', // Pale tea green
  '#B5EAD7', // Mint cream
  '#C7CEEA', // Soft lavender
  '#FF9AA2', // Sweet pink
  '#FFF2CC', // Creamy banana
];

const SYMBOLS = ['★', '🌸', '✨', '🫧', '🍒', '🌻', '🐾', '♥'];

export default function CuteCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const lastPosition = useRef({ x: 0, y: 0 });
  const particleIdCounter = useRef(0);

  // Track cursor coordinates
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      setPosition({ x, y });

      // Calculate distance traveled to throttle spawning particles
      const dx = x - lastPosition.current.x;
      const dy = y - lastPosition.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 15) {
        // Spawn a cute drifting pastel particle!
        const randomSymbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        const randomColor = PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];
        const randomSize = Math.floor(Math.random() * 12) + 12; // 12px to 24px
        const randomRotation = Math.floor(Math.random() * 360);

        const newParticle: Particle = {
          id: particleIdCounter.current++,
          x,
          y,
          size: randomSize,
          color: randomColor,
          symbol: randomSymbol,
          rotation: randomRotation,
          opacity: 1,
          scale: 1,
        };

        setParticles((prev) => [...prev.slice(-25), newParticle]); // keep max 25 particles
        lastPosition.current = { x, y };
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Track if user is hovering over clickable elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button' ||
          target.style.cursor === 'pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Update particles positions to drift upwards and fade out
  useEffect(() => {
    let animationFrameId: number;
    const updateParticles = () => {
      setParticles((prevParticles) =>
        prevParticles
          .map((p) => ({
            ...p,
            y: p.y - 1.2, // Float upwards slowly
            x: p.x + Math.sin(p.y / 15) * 0.4, // Gentle sway side to side
            opacity: p.opacity - 0.02, // Sweet fade out
            scale: p.scale - 0.015,
            rotation: p.rotation + 1, // Rotate slowly
          }))
          .filter((p) => p.opacity > 0 && p.scale > 0)
      );

      animationFrameId = requestAnimationFrame(updateParticles);
    };

    animationFrameId = requestAnimationFrame(updateParticles);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <>
      {/* Particle trail layers */}
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: 'fixed',
            left: p.x,
            top: p.y,
            fontSize: `${p.size}px`,
            color: p.color,
            opacity: p.opacity,
            transform: `translate(-50%, -50%) rotate(${p.rotation}deg) scale(${p.scale})`,
            pointerEvents: 'none',
            zIndex: 9998,
            userSelect: 'none',
            filter: 'drop-shadow(0 2px 4px rgba(255,182,193,0.3))',
            transition: 'opacity 0.1s linear, transform 0.1s ease-out',
          }}
        >
          {p.symbol}
        </div>
      ))}

      {/* Main adorable custom cursor follower */}
      <div
        className="cursor-trail"
        style={{
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.8 : isHovering ? 1.25 : 1})`,
        }}
      >
        <div className="relative flex items-center justify-center">
          {/* Outer glowing halo */}
          <div className={`absolute w-10 h-10 rounded-full transition-all duration-300 ${
            isClicking ? 'bg-pink-300/40 scale-90' : isHovering ? 'bg-amber-300/30 scale-110 animate-ping' : 'bg-pink-200/20 scale-100'
          }`} />

          {/* Core Face bubble */}
          <div className="w-8 h-8 rounded-full bg-amber-100 border-2 border-amber-300 flex flex-col items-center justify-center shadow-md relative z-10 select-none">
            {/* Cute adorable cheeks */}
            <div className="absolute w-1.5 h-1.5 rounded-full bg-pink-400 opacity-70 left-1 top-4" />
            <div className="absolute w-1.5 h-1.5 rounded-full bg-pink-400 opacity-70 right-1 top-4" />

            {/* Changing expressions */}
            <span className="text-[10px] font-bold text-amber-800 leading-none" style={{ marginTop: '-2px' }}>
              {isClicking ? '≧.≦' : isHovering ? '◕‿◕' : '•‿•'}
            </span>
          </div>

          {/* Tiny companion cherry/flower ribbon accessory on the head */}
          <div className="absolute -top-1.5 -right-1 z-20 text-[11px] animate-bounce">
            {isHovering ? '⚡' : '🌸'}
          </div>
        </div>
      </div>
    </>
  );
}
