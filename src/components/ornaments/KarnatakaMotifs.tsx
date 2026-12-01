import React from 'react';

interface MotifProps {
  className?: string;
}

/**
 * Auspicious Sri Ganesha line-art emblem in traditional Karnataka wedding card style.
 */
export const GaneshEmblem: React.FC<MotifProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Aura ring */}
    <circle cx="60" cy="60" r="54" stroke="#B58A45" strokeWidth="1.5" strokeDasharray="3 3" />
    <circle cx="60" cy="60" r="48" stroke="#8C2637" strokeWidth="1.5" />
    {/* Mukuta (Crown) */}
    <path
      d="M46 34 L52 22 L60 15 L68 22 L74 34 Z"
      fill="#B64C55"
      stroke="#651C2B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M48 34 H72" stroke="#B58A45" strokeWidth="2.5" strokeLinecap="round" />
    {/* Ears */}
    <path
      d="M44 38 C32 35, 25 46, 30 58 C34 65, 42 62, 44 56"
      fill="#FFF8F0"
      stroke="#8C2637"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M76 38 C88 35, 95 46, 90 58 C86 65, 78 62, 76 56"
      fill="#FFF8F0"
      stroke="#8C2637"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Head & Forehead Tilak */}
    <path
      d="M44 40 C44 31, 76 31, 76 40 C78 52, 73 65, 62 68"
      stroke="#8C2637"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="#FFF8F0"
    />
    <path d="M55 39 Q60 42 65 39" stroke="#B58A45" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="60" cy="36" r="1.8" fill="#8C2637" />
    {/* Eyes */}
    <path d="M50 47 Q53 45 56 47" stroke="#651C2B" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M64 47 Q67 45 70 47" stroke="#651C2B" strokeWidth="1.8" strokeLinecap="round" />
    {/* Trunk curving gracefully left */}
    <path
      d="M57 52 C56 64, 52 75, 44 77 C39 78, 36 74, 39 70 C41 68, 44 69, 44 71"
      stroke="#8C2637"
      strokeWidth="3.2"
      strokeLinecap="round"
      fill="none"
    />
    {/* Belly & Lotus seat */}
    <path
      d="M40 76 C38 88, 48 95, 60 95 C72 95, 82 88, 80 76"
      stroke="#B64C55"
      strokeWidth="2"
      fill="#FFF8F0"
    />
    <path
      d="M36 98 Q48 92 60 98 Q72 92 84 98 Q72 104 60 101 Q48 104 36 98 Z"
      fill="#B64C55"
      opacity="0.85"
    />
  </svg>
);

/**
 * Traditional Purna Kalasha with coconut and mango leaves (seen on both invitation cards).
 */
export const KalashaMotif: React.FC<MotifProps> = ({ className = 'w-14 h-16' }) => (
  <svg
    viewBox="0 0 100 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Mango leaves */}
    <path d="M50 38 C42 22, 30 16, 22 20 C27 30, 38 38, 50 42 Z" fill="#B58A45" opacity="0.85" />
    <path d="M50 38 C58 22, 70 16, 78 20 C73 30, 62 38, 50 42 Z" fill="#B58A45" opacity="0.85" />
    <path d="M50 36 C36 28, 22 30, 16 36 C25 42, 38 44, 50 44 Z" fill="#C97B7E" opacity="0.8" />
    <path d="M50 36 C64 28, 78 30, 84 36 C75 42, 62 44, 50 44 Z" fill="#C97B7E" opacity="0.8" />
    {/* Coconut */}
    <ellipse cx="50" cy="34" rx="13" ry="15" fill="#8C2637" stroke="#651C2B" strokeWidth="1.8" />
    <path d="M44 26 Q50 22 56 26" stroke="#B58A45" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="50" cy="34" r="2.2" fill="#FFF8F0" />
    {/* Kalasha Neck */}
    <path
      d="M34 46 H66 L61 55 H39 L34 46 Z"
      fill="#B64C55"
      stroke="#651C2B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Kalasha Pot */}
    <path
      d="M39 55 C24 62, 22 86, 36 96 H64 C78 86, 76 62, 61 55 Z"
      fill="#B64C55"
      stroke="#651C2B"
      strokeWidth="1.8"
    />
    {/* Decorative Kumkum / Haldi bands on pot */}
    <path d="M30 72 Q50 80 70 72" stroke="#FFF8F0" strokeWidth="2" fill="none" />
    <path d="M32 78 Q50 86 68 78" stroke="#B58A45" strokeWidth="1.6" fill="none" />
    {/* Swastik / Auspicious mark */}
    <circle cx="50" cy="65" r="3.5" fill="#FFF8F0" />
    <circle cx="50" cy="65" r="1.5" fill="#8C2637" />
    {/* Base stand */}
    <path d="M34 96 H66 L69 104 H31 L34 96 Z" fill="#8C2637" stroke="#651C2B" strokeWidth="1.5" />
  </svg>
);

/**
 * Traditional Karnataka Mangala Vadya (Nadaswaram / Shehnai & Dholak/Sambal + Taala).
 */
export const MangalaVadyaMotif: React.FC<MotifProps & { mirror?: boolean }> = ({
  className = 'w-16 h-14',
  mirror = false,
}) => (
  <svg
    viewBox="0 0 120 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={mirror ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    {/* Dhol / Sambal body */}
    <ellipse cx="48" cy="58" rx="26" ry="18" fill="#B64C55" stroke="#651C2B" strokeWidth="2" />
    <ellipse cx="26" cy="58" rx="7" ry="14" fill="#FFF8F0" stroke="#8C2637" strokeWidth="1.8" />
    <path
      d="M32 45 L42 71 L52 44 L62 71 L70 47"
      stroke="#F8F0E5"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Second smaller percussion */}
    <ellipse cx="76" cy="40" rx="16" ry="11" fill="#8C2637" stroke="#651C2B" strokeWidth="1.8" />
    <ellipse cx="76" cy="31" rx="13" ry="5" fill="#FFF8F0" stroke="#651C2B" strokeWidth="1.5" />
    {/* Nadaswaram / Shehnai */}
    <path
      d="M28 84 L96 18 L104 24 L34 88 Z"
      fill="#B58A45"
      stroke="#651C2B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M94 16 L108 26 L101 30 L91 21 Z" fill="#8C2637" stroke="#651C2B" strokeWidth="1.4" />
    {/* Taala (Brass Cymbals) */}
    <circle cx="92" cy="70" r="9" fill="#B58A45" fillOpacity="0.3" stroke="#B58A45" strokeWidth="2" />
    <circle cx="98" cy="74" r="9" fill="#B58A45" fillOpacity="0.2" stroke="#8C2637" strokeWidth="1.8" />
  </svg>
);

/**
 * Traditional Karnataka Wedding Ritual Motif (Mangalyadharana / Jeerige-Bella blessing).
 */
export const VivahaRitualMotif: React.FC<MotifProps> = ({ className = 'w-28 h-20' }) => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Arch backdrop */}
    <path
      d="M25 104 C25 46, 55 18, 90 18 C125 18, 155 46, 155 104"
      stroke="#B58A45"
      strokeWidth="1.4"
      strokeDasharray="4 3"
    />
    {/* Groom figure (left, traditional Mundasu/Peta & Dhoti) */}
    <circle cx="64" cy="40" r="10" fill="#FFF8F0" stroke="#8C2637" strokeWidth="1.8" />
    {/* Traditional Karnataka Peta / Turban */}
    <path
      d="M52 38 C53 27, 75 27, 76 38 C70 34, 58 34, 52 38 Z"
      fill="#B64C55"
      stroke="#651C2B"
      strokeWidth="1.5"
    />
    <path
      d="M52 54 C52 48, 76 48, 76 54 L80 96 H48 L52 54 Z"
      fill="#FFF8F0"
      stroke="#8C2637"
      strokeWidth="1.8"
    />
    {/* Angavastram */}
    <path d="M56 54 L72 78" stroke="#B64C55" strokeWidth="3" strokeLinecap="round" />

    {/* Bride figure (right, traditional Nauvari/Ilkal saree) */}
    <circle cx="116" cy="44" r="9.5" fill="#FFF8F0" stroke="#8C2637" strokeWidth="1.8" />
    <path d="M107 40 Q116 32 125 40" stroke="#651C2B" strokeWidth="2.5" strokeLinecap="round" />
    <path
      d="M104 56 C106 50, 126 50, 128 56 L134 96 H98 L104 56 Z"
      fill="#B64C55"
      fillOpacity="0.18"
      stroke="#8C2637"
      strokeWidth="1.8"
    />
    <path d="M106 58 L126 84" stroke="#B58A45" strokeWidth="2" strokeLinecap="round" />

    {/* Garland / Akshata arc between bride & groom */}
    <path
      d="M74 60 Q90 74 106 60"
      stroke="#B64C55"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path d="M78 64 Q90 76 102 64" stroke="#B58A45" strokeWidth="1.5" strokeDasharray="2 3" />
    {/* Auspicious Akshata dots */}
    <circle cx="90" cy="30" r="2.2" fill="#B58A45" />
    <circle cx="83" cy="35" r="1.6" fill="#B64C55" />
    <circle cx="97" cy="35" r="1.6" fill="#B64C55" />
    {/* Base ground line */}
    <path d="M30 98 H150" stroke="#8C2637" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Corner red ink floral filigree matching the corners of traditional printed Kannada cards.
 */
export const CornerFloralMotif: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
}> = ({ position, className = 'w-12 h-12' }) => {
  const transforms: Record<'tl' | 'tr' | 'bl' | 'br', string> = {
    tl: '',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: transforms[position] }}
      aria-hidden="true"
    >
      <path d="M6 6 H56 M6 6 V56" stroke="#B64C55" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 12 H44 M12 12 V44" stroke="#B58A45" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M12 12 C24 12, 28 24, 18 28 C12 30, 12 20, 12 12 Z"
        fill="#B64C55"
        opacity="0.85"
      />
      <path
        d="M28 12 C38 12, 42 20, 34 24 C28 26, 26 18, 28 12 Z"
        fill="#C97B7E"
        opacity="0.75"
      />
      <path
        d="M12 28 C12 38, 20 42, 24 34 C26 28, 18 26, 12 28 Z"
        fill="#C97B7E"
        opacity="0.75"
      />
      <circle cx="24" cy="24" r="3" fill="#B58A45" />
    </svg>
  );
};

/**
 * Traditional ornamental horizontal divider seen between sections on the printed card.
 */
export const OrnamentalDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 my-4 ${className}`} aria-hidden="true">
    <span className="h-[1.5px] w-14 sm:w-24 bg-gradient-to-r from-transparent via-[#B64C55] to-[#8C2637]" />
    <svg viewBox="0 0 64 24" className="w-12 h-5 shrink-0" fill="none">
      <path d="M4 12 H20 M44 12 H60" stroke="#B58A45" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M32 3 C36 7, 36 17, 32 21 C28 17, 28 7, 32 3 Z"
        fill="#B64C55"
        stroke="#651C2B"
        strokeWidth="1"
      />
      <path
        d="M23 12 C26 8, 29 9, 30 12 C29 15, 26 16, 23 12 Z"
        fill="#B58A45"
      />
      <path
        d="M41 12 C38 8, 35 9, 34 12 C35 15, 38 16, 41 12 Z"
        fill="#B58A45"
      />
    </svg>
    <span className="h-[1.5px] w-14 sm:w-24 bg-gradient-to-l from-transparent via-[#B64C55] to-[#8C2637]" />
  </div>
);

/**
 * Floating subtle jasmine / marigold petal motif for subtle background ambiance.
 */
export const FloralGarlandStrip: React.FC<MotifProps> = ({ className = 'w-full h-7' }) => (
  <svg
    viewBox="0 0 400 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M0 8 Q50 24 100 8 Q150 24 200 8 Q250 24 300 8 Q350 24 400 8"
      stroke="#B58A45"
      strokeWidth="1.5"
      fill="none"
    />
    {[25, 50, 75, 125, 150, 175, 225, 250, 275, 325, 350, 375].map((x, idx) => (
      <g key={x}>
        <circle
          cx={x}
          cy={idx % 2 === 0 ? 15 : 19}
          r="3.2"
          fill={idx % 3 === 0 ? '#B64C55' : '#FFF8F0'}
          stroke="#8C2637"
          strokeWidth="1"
        />
      </g>
    ))}
    {[100, 200, 300].map((x) => (
      <path
        key={x}
        d={`M${x} 8 L${x - 4} 20 L${x} 25 L${x + 4} 20 Z`}
        fill="#B64C55"
      />
    ))}
  </svg>
);
