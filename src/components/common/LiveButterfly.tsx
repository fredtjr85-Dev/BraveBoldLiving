import React, { useState, useEffect } from 'react';

interface LiveButterflyProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'teal' | 'gold' | 'iridescent' | 'white';
  flying?: boolean;
  interactive?: boolean;
  showTrail?: boolean;
  className?: string;
  onClick?: () => void;
}

export const LiveButterfly: React.FC<LiveButterflyProps> = ({
  size = 'md',
  variant = 'teal',
  flying = true,
  interactive = true,
  showTrail = true,
  className = '',
  onClick
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [flutterSpeed, setFlutterSpeed] = useState<'normal' | 'fast' | 'glide'>('normal');

  // Random gentle flutter speed variations to simulate organic flight
  useEffect(() => {
    if (!flying) return;
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand > 0.7) {
        setFlutterSpeed('fast');
        setTimeout(() => setFlutterSpeed('normal'), 800);
      } else if (rand < 0.2) {
        setFlutterSpeed('glide');
        setTimeout(() => setFlutterSpeed('normal'), 1200);
      }
    }, 3200);

    return () => clearInterval(interval);
  }, [flying]);

  // Sizing definitions
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
    xl: 'w-32 h-32 md:w-44 md:h-44'
  };

  const wingSpeedClass = isHovered
    ? 'animate-flutter-fast'
    : flutterSpeed === 'fast'
    ? 'animate-flutter-fast'
    : flutterSpeed === 'glide'
    ? 'animate-flutter-glide'
    : 'animate-flutter-normal';

  // Theme Palette gradients
  const getGradients = () => {
    switch (variant) {
      case 'gold':
        return {
          wingGradientStart: '#f5b700',
          wingGradientMid: '#fbbf24',
          wingGradientEnd: '#d97706',
          strokeColor: '#f5b700',
          glowColor: 'rgba(245, 183, 0, 0.4)'
        };
      case 'white':
        return {
          wingGradientStart: '#ffffff',
          wingGradientMid: '#ccfbf1',
          wingGradientEnd: '#99f6e4',
          strokeColor: '#ffffff',
          glowColor: 'rgba(255, 255, 255, 0.6)'
        };
      case 'iridescent':
        return {
          wingGradientStart: '#2dd4bf',
          wingGradientMid: '#008b94',
          wingGradientEnd: '#f5b700',
          strokeColor: '#008b94',
          glowColor: 'rgba(0, 139, 148, 0.5)'
        };
      case 'teal':
      default:
        return {
          wingGradientStart: '#009ca6',
          wingGradientMid: '#008b94',
          wingGradientEnd: '#0d9488',
          strokeColor: '#008b94',
          glowColor: 'rgba(0, 156, 166, 0.45)'
        };
    }
  };

  const grad = getGradients();

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative inline-flex items-center justify-center select-none group perspective-800 ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ perspective: '900px' }}
    >
      {/* Ambient Pulsing Aura / Shadow */}
      <div
        className={`absolute -inset-2 rounded-full blur-xl pointer-events-none transition-all duration-700 ${
          isHovered ? 'opacity-80 scale-125' : 'opacity-40 scale-100'
        }`}
        style={{
          background: `radial-gradient(circle, ${grad.glowColor} 0%, transparent 70%)`
        }}
      />

      {/* Floating & Swaying Flight Body Container */}
      <div
        className={`relative flex items-center justify-center ${sizeMap[size]} ${
          flying ? 'animate-butterfly-flight' : ''
        } ${isHovered ? 'scale-110' : 'scale-100'} transition-transform duration-300`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full overflow-visible drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={`bblTealGrad-${size}-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={grad.wingGradientStart} />
              <stop offset="50%" stopColor={grad.wingGradientMid} />
              <stop offset="100%" stopColor={grad.wingGradientEnd} />
            </linearGradient>

            <linearGradient id={`bblGoldGleam-${size}-${variant}`} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f5b700" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
            </linearGradient>

            {/* Shimmer filter */}
            <filter id={`butterflyGlow-${size}-${variant}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* LEFT WING (Flapping in 3D around right border) */}
          <g
            className={`origin-center ${wingSpeedClass}`}
            style={{
              transformOrigin: '100px 100px',
              animationName: 'wingFlapLeft'
            }}
          >
            {/* Upper Left Wing */}
            <path
              d="M 98 90 C 70 45, 20 20, 22 50 C 24 75, 45 92, 75 102 C 85 105, 96 95, 98 90 Z"
              fill={`url(#bblTealGrad-${size}-${variant})`}
              stroke={grad.strokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Left Wing Decorative Filigree (Monogram B Flourish) */}
            <path
              d="M 96 70 C 65 52, 42 62, 52 82 C 60 98, 88 95, 96 96"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeOpacity="0.75"
              strokeLinecap="round"
            />
            {/* Lower Left Wing Calligraphy Loop */}
            <path
              d="M 98 106 C 70 115, 38 118, 48 145 C 58 170, 88 165, 98 122 Z"
              fill={`url(#bblTealGrad-${size}-${variant})`}
              stroke={grad.strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Lower Left B Cursive Arc */}
            <path
              d="M 96 112 C 72 125, 55 142, 68 152 C 82 162, 94 135, 98 120"
              fill="none"
              stroke={`url(#bblGoldGleam-${size}-${variant})`}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Left Top Wing Tip Gold Accent */}
            <circle cx="28" cy="46" r="3" fill="#f5b700" opacity="0.9" />
          </g>

          {/* RIGHT WING (Flapping in 3D mirrored) */}
          <g
            className={`origin-center ${wingSpeedClass}`}
            style={{
              transformOrigin: '100px 100px',
              animationName: 'wingFlapRight'
            }}
          >
            {/* Upper Right Wing */}
            <path
              d="M 102 90 C 130 45, 180 20, 178 50 C 176 75, 155 92, 125 102 C 115 105, 104 95, 102 90 Z"
              fill={`url(#bblTealGrad-${size}-${variant})`}
              stroke={grad.strokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Right Wing Decorative Filigree (Monogram B Flourish) */}
            <path
              d="M 104 70 C 135 52, 158 62, 148 82 C 140 98, 112 95, 104 96"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeOpacity="0.75"
              strokeLinecap="round"
            />
            {/* Lower Right Wing Calligraphy Loop */}
            <path
              d="M 102 106 C 130 115, 162 118, 152 145 C 142 170, 112 165, 102 122 Z"
              fill={`url(#bblTealGrad-${size}-${variant})`}
              stroke={grad.strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Lower Right B Cursive Arc */}
            <path
              d="M 104 112 C 128 125, 145 142, 132 152 C 118 162, 106 135, 102 120"
              fill="none"
              stroke={`url(#bblGoldGleam-${size}-${variant})`}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Right Top Wing Tip Gold Accent */}
            <circle cx="172" cy="46" r="3" fill="#f5b700" opacity="0.9" />
          </g>

          {/* CENTRAL BODY & ANTENNAE (Stable spine) */}
          <g className="animate-butterfly-body">
            {/* Left Antenna */}
            <path
              d="M 98 75 C 92 60, 84 52, 85 45"
              fill="none"
              stroke={grad.strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="85" cy="45" r="3" fill="#f5b700" />

            {/* Right Antenna */}
            <path
              d="M 102 75 C 108 60, 116 52, 115 45"
              fill="none"
              stroke={grad.strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="115" cy="45" r="3" fill="#f5b700" />

            {/* Center Slender Torso */}
            <path
              d="M 100 70 C 97 78, 96 95, 96 112 C 96 122, 100 135, 100 135 C 100 135, 104 122, 104 112 C 104 95, 103 78, 100 70 Z"
              fill="#ffffff"
              stroke={grad.strokeColor}
              strokeWidth="2.5"
            />

            {/* Gold Central Heart Gleam */}
            <circle cx="100" cy="98" r="2.5" fill="#f5b700" />
          </g>
        </svg>

        {/* Golden Stardust Particles Floating Behind */}
        {showTrail && (
          <div className="absolute inset-0 pointer-events-none">
            <span
              className="absolute w-1.5 h-1.5 rounded-full bg-sunshine-400 animate-stardust-1 opacity-75"
              style={{ top: '20%', left: '15%' }}
            />
            <span
              className="absolute w-1 h-1 rounded-full bg-sunshine-300 animate-stardust-2 opacity-80"
              style={{ top: '75%', right: '20%' }}
            />
            <span
              className="absolute w-2 h-2 rounded-full bg-brave-300 animate-stardust-3 opacity-60"
              style={{ bottom: '10%', left: '30%' }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
