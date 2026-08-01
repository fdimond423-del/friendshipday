import React from 'react';

interface CartoonCharacterProps {
  name: string;
  pose?: 'standing' | 'waving' | 'hugging' | 'sitting' | 'running' | 'guitar';
  expression?: 'happy' | 'excited' | 'emotional' | 'talking' | 'surprised';
  colorTheme?: 'fenil' | 'friend';
  className?: string;
  style?: React.CSSProperties;
}

export const CartoonCharacter: React.FC<CartoonCharacterProps> = ({
  name,
  pose = 'standing',
  expression = 'happy',
  colorTheme = 'fenil',
  className = '',
  style,
}) => {
  const isFenil = colorTheme === 'fenil';

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`} style={style}>
      
      {/* 2D Cartoon Anime Character SVG */}
      <div className="relative w-28 h-36 sm:w-36 sm:h-44 transition-transform duration-500 hover:scale-105">
        <svg
          viewBox="0 0 160 200"
          className="w-full h-full drop-shadow-xl overflow-visible"
        >
          <defs>
            <linearGradient id={`shirt-${colorTheme}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isFenil ? '#38bdf8' : '#f43f5e'} />
              <stop offset="100%" stopColor={isFenil ? '#0284c7' : '#e11d48'} />
            </linearGradient>
            <linearGradient id={`skin-${colorTheme}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffedd5" />
              <stop offset="100%" stopColor="#fed7aa" />
            </linearGradient>
            <linearGradient id={`hair-${colorTheme}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isFenil ? '#1e293b' : '#451a03'} />
              <stop offset="100%" stopColor={isFenil ? '#0f172a' : '#292524'} />
            </linearGradient>
          </defs>

          {/* Body / Hoodie */}
          <path
            d="M45 130 C45 105, 115 105, 115 130 L125 190 L35 190 Z"
            fill={`url(#shirt-${colorTheme})`}
            stroke="#0f172a"
            strokeWidth="3.5"
          />

          {/* Hoodie Collar / Stripes */}
          <path
            d="M60 115 Q80 135 100 115"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Hands / Arms based on Pose */}
          {pose === 'waving' ? (
            <>
              {/* Left arm waving */}
              <path
                d="M40 120 Q20 90 25 70"
                fill="none"
                stroke={`url(#shirt-${colorTheme})`}
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Hand */}
              <circle cx="25" cy="65" r="10" fill={`url(#skin-${colorTheme})`} stroke="#0f172a" strokeWidth="3" />
            </>
          ) : (
            <>
              {/* Standing arms */}
              <path
                d="M40 125 Q25 145 35 165"
                fill="none"
                stroke={`url(#shirt-${colorTheme})`}
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M120 125 Q135 145 125 165"
                fill="none"
                stroke={`url(#shirt-${colorTheme})`}
                strokeWidth="14"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Character Head */}
          <circle
            cx="80"
            cy="70"
            r="42"
            fill={`url(#skin-${colorTheme})`}
            stroke="#0f172a"
            strokeWidth="4"
          />

          {/* Anime Hair Style (Doraemon/Nobita Inspired Spiky Hair) */}
          {isFenil ? (
            <path
              d="M38 65 Q45 25 80 25 Q115 25 122 65 Q110 35 80 38 Q50 35 38 65 Z"
              fill="url(#hair-fenil)"
              stroke="#0f172a"
              strokeWidth="3.5"
            />
          ) : (
            /* Friend's Stylish Cap/Hair */
            <path
              d="M36 68 Q40 20 80 18 Q120 20 124 68 Q100 28 80 32 Q60 28 36 68 Z"
              fill="url(#hair-friend)"
              stroke="#0f172a"
              strokeWidth="3.5"
            />
          )}

          {/* Big Cartoon Eyes (Doraemon style) */}
          <g>
            {/* Left Eye */}
            <ellipse cx="63" cy="68" rx="8" ry="11" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
            <ellipse cx="65" cy="69" rx="4" ry="6" fill="#0f172a" />
            <circle cx="67" cy="66" r="2" fill="#ffffff" />

            {/* Right Eye */}
            <ellipse cx="97" cy="68" rx="8" ry="11" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
            <ellipse cx="95" cy="69" rx="4" ry="6" fill="#0f172a" />
            <circle cx="97" cy="66" r="2" fill="#ffffff" />
          </g>

          {/* Blushed Cheeks */}
          <circle cx="52" cy="80" r="6" fill="#f43f5e" opacity="0.4" />
          <circle cx="108" cy="80" r="6" fill="#f43f5e" opacity="0.4" />

          {/* Expression Mouth (Talking / Big Smile Animation) */}
          {expression === 'talking' ? (
            <path
              d="M68 85 Q80 102 92 85 Z"
              fill="#e11d48"
              stroke="#0f172a"
              strokeWidth="2.5"
              className="animate-pulse"
            />
          ) : expression === 'excited' ? (
            <path
              d="M66 84 Q80 108 94 84 Z"
              fill="#be123c"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
          ) : (
            <path
              d="M68 85 Q80 96 92 85"
              fill="none"
              stroke="#0f172a"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          )}

          {/* Eyebrows */}
          <path d="M56 52 Q63 47 70 52" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          <path d="M90 52 Q97 47 104 52" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />

        </svg>
      </div>

      {/* Cartoon Name Tag Badge */}
      <div className="mt-1 px-3 py-0.5 rounded-full bg-white/95 text-slate-900 font-cartoon font-bold text-xs shadow-md border border-slate-300">
        {name}
      </div>

    </div>
  );
};
