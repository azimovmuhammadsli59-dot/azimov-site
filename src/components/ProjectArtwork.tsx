import type { ProjectVisualKey } from '../data/portfolioData';

interface ProjectArtworkProps {
  visualKey: ProjectVisualKey;
  title: string;
}

export function ProjectArtwork({ visualKey, title }: ProjectArtworkProps) {
  return (
    <div
      className="relative w-full aspect-[16/10] bg-[#0a0a0a] border-b border-[#292929] overflow-hidden select-none"
      aria-label={`${title} loyihasi grafik ko‘rinishi`}
    >
      {/* Subtle monochrome coordinate grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #292929 1px, transparent 1px), linear-gradient(to bottom, #292929 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Radial ambient studio light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.08) 0%, rgba(5,5,5,0) 70%)',
        }}
      />

      <div className="relative z-10 w-full h-full flex items-center justify-center p-6 transition-transform duration-500 ease-out group-hover:scale-105">
        {renderMotif(visualKey)}
      </div>

      {/* Subtle corner reticle marks */}
      <span className="absolute top-3 left-3 w-2 h-2 border-t border-l border-[#454545]" aria-hidden="true" />
      <span className="absolute top-3 right-3 w-2 h-2 border-t border-r border-[#454545]" aria-hidden="true" />
      <span className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-[#454545]" aria-hidden="true" />
      <span className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-[#454545]" aria-hidden="true" />
    </div>
  );
}

function renderMotif(key: ProjectVisualKey) {
  switch (key) {
    case 'shaxmat':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <g transform="translate(50 15)">
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const filled = (row + col) % 2 === 0;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={col * 30}
                    y={row * 24}
                    width="30"
                    height="24"
                    fill={filled ? '#1a1a1a' : '#080808'}
                    stroke="#2f2f2f"
                    strokeWidth="0.8"
                  />
                );
              }),
            )}
            <path
              d="M60 82H84L80 73C80 65 76 59 70 55L74 47L66 44L61 52C57 55 55 61 56 67L62 66L60 82Z"
              fill="#ffffff"
              fillOpacity="0.92"
            />
            <circle cx="72" cy="40" r="2.2" fill="#ffffff" />
          </g>
        </svg>
      );

    case 'uz-chess':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <circle cx="110" cy="65" r="46" stroke="#2f2f2f" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="110" cy="65" r="34" stroke="#525252" strokeWidth="1" />
          <path
            d="M110 26V36M105 31H115M98 43C98 38 103 35 110 35C117 35 122 38 122 43C122 49 117 53 115 58L119 88H101L105 58C103 53 98 49 98 43ZM95 94H125"
            stroke="#ffffff"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'my-search':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <rect x="26" y="42" width="168" height="32" rx="16" stroke="#ffffff" strokeWidth="1.4" fill="#111111" />
          <circle cx="48" cy="58" r="6" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M52.5 62.5L57 67" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="68" y1="58" x2="146" y2="58" stroke="#666666" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="44" y="86" width="54" height="4" rx="2" fill="#3a3a3a" />
          <rect x="106" y="86" width="38" height="4" rx="2" fill="#292929" />
          <rect x="64" y="96" width="92" height="4" rx="2" fill="#242424" />
        </svg>
      );

    case 'azimov-gaming':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <path
            d="M66 44H154C166 44 176 55 178 69L181 91C182 99 175 104 168 101L148 87H72L52 101C45 104 38 99 39 91L42 69C44 55 54 44 66 44Z"
            stroke="#ffffff"
            strokeWidth="1.5"
            fill="#121212"
          />
          <path d="M74 59V73M67 66H81" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="142" cy="60" r="2.6" fill="#ffffff" />
          <circle cx="150" cy="67" r="2.6" fill="#a0a0a0" />
          <circle cx="134" cy="67" r="2.6" fill="#a0a0a0" />
          <circle cx="142" cy="74" r="2.6" fill="#ffffff" />
          <line x1="98" y1="65" x2="122" y2="65" stroke="#454545" strokeWidth="1.4" />
        </svg>
      );

    case 'sartaroshxona':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <circle cx="78" cy="84" r="13" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="142" cy="84" r="13" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M87 74L134 26" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M133 74L86 26" stroke="#a0a0a0" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="110" cy="50" r="2.5" fill="#ffffff" />
          <line x1="48" y1="108" x2="172" y2="108" stroke="#2f2f2f" strokeWidth="1" />
        </svg>
      );

    case 'uzbek-soccer':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <rect x="28" y="22" width="164" height="86" stroke="#444444" strokeWidth="1.2" fill="#0d0d0d" />
          <line x1="110" y1="22" x2="110" y2="108" stroke="#444444" strokeWidth="1.2" />
          <circle cx="110" cy="65" r="18" stroke="#666666" strokeWidth="1.2" />
          <rect x="28" y="45" width="22" height="40" stroke="#444444" strokeWidth="1.1" />
          <rect x="170" y="45" width="22" height="40" stroke="#444444" strokeWidth="1.1" />
          <circle cx="110" cy="65" r="8" fill="#ffffff" />
          <polygon points="110,59 114,63 112,68 108,68 106,63" fill="#050505" />
        </svg>
      );

    case 'uz-minecraft':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          {/* Isometric voxel cluster */}
          <g stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round">
            <polygon points="110,22 142,38 110,54 78,38" fill="#262626" />
            <polygon points="78,38 110,54 110,88 78,72" fill="#151515" />
            <polygon points="142,38 142,72 110,88 110,54" fill="#0c0c0c" />
            <polygon points="78,72 110,88 78,104 46,88" fill="#1d1d1d" />
            <polygon points="142,72 174,88 142,104 110,88" fill="#1d1d1d" />
          </g>
        </svg>
      );

    case 'uz-battle':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <circle cx="110" cy="65" r="42" stroke="#333333" strokeWidth="1" />
          <circle cx="110" cy="65" r="28" stroke="#666666" strokeWidth="1.2" strokeDasharray="6 4" />
          <circle cx="110" cy="65" r="12" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="110" y1="15" x2="110" y2="38" stroke="#ffffff" strokeWidth="1.4" />
          <line x1="110" y1="92" x2="110" y2="115" stroke="#ffffff" strokeWidth="1.4" />
          <line x1="60" y1="65" x2="83" y2="65" stroke="#ffffff" strokeWidth="1.4" />
          <line x1="137" y1="65" x2="160" y2="65" stroke="#ffffff" strokeWidth="1.4" />
          <circle cx="110" cy="65" r="2.5" fill="#ffffff" />
        </svg>
      );

    case 'uz-racing':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <path d="M36 96C52 54 90 36 130 46C155 52 172 44 186 28" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <path d="M36 106C58 64 95 48 134 56C158 62 176 54 190 40" stroke="#454545" strokeWidth="1.2" strokeDasharray="5 5" />
          <circle cx="130" cy="46" r="5" fill="#ffffff" />
          <path d="M55 34H96M46 42H80" stroke="#737373" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'azimov-poyga':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <path d="M62 92A50 50 0 1 1 158 92" stroke="#333333" strokeWidth="4" strokeLinecap="round" />
          <path d="M62 92A50 50 0 0 1 146 41" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <line x1="110" y1="76" x2="142" y2="48" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="110" cy="76" r="5" fill="#ffffff" />
          <line x1="86" y1="96" x2="134" y2="96" stroke="#525252" strokeWidth="1.4" />
        </svg>
      );

    case 'shifo-xona':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <rect x="74" y="29" width="72" height="72" rx="12" stroke="#383838" strokeWidth="1.3" fill="#0f0f0f" />
          <path
            d="M110 47V83M92 65H128"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M32 65H60L66 53L72 77L78 65H84"
            stroke="#737373"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M136 65H144L150 55L156 75L162 65H188"
            stroke="#737373"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'parfume-aroma':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <rect x="97" y="22" width="26" height="16" rx="2" stroke="#ffffff" strokeWidth="1.4" fill="#171717" />
          <rect x="103" y="38" width="14" height="8" stroke="#888888" strokeWidth="1.2" />
          <rect x="81" y="46" width="58" height="62" rx="6" stroke="#ffffff" strokeWidth="1.6" fill="#101010" />
          <rect x="92" y="61" width="36" height="28" stroke="#525252" strokeWidth="1.1" />
          <line x1="99" y1="75" x2="121" y2="75" stroke="#ffffff" strokeWidth="1.2" />
        </svg>
      );

    case 'parfume-london':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <circle cx="110" cy="30" r="9" stroke="#ffffff" strokeWidth="1.4" fill="#181818" />
          <rect x="102" y="39" width="16" height="8" stroke="#a0a0a0" strokeWidth="1.2" />
          <polygon
            points="84,47 136,47 146,104 74,104"
            stroke="#ffffff"
            strokeWidth="1.6"
            fill="#101010"
          />
          <polygon points="94,58 126,58 131,92 89,92" stroke="#3a3a3a" strokeWidth="1.1" />
          <circle cx="110" cy="75" r="5" stroke="#ffffff" strokeWidth="1.2" />
        </svg>
      );

    case 'erkak-platforma':
      return (
        <svg viewBox="0 0 220 130" className="w-full h-full max-w-[200px]" fill="none">
          <polygon points="110,20 148,42 148,88 110,110 72,88 72,42" stroke="#ffffff" strokeWidth="1.5" fill="#101010" />
          <polygon points="110,33 136,48 136,82 110,97 84,82 84,48" stroke="#525252" strokeWidth="1.2" />
          <line x1="110" y1="20" x2="110" y2="110" stroke="#2e2e2e" strokeWidth="1" />
          <circle cx="110" cy="65" r="7" fill="#ffffff" />
        </svg>
      );
  }
}
