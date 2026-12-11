interface DockIconSvgProps {
  id: string;
}

export function DockIconSvg({ id }: DockIconSvgProps) {
  switch (id) {
    case 'dock-finder':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]">
          <defs>
            <linearGradient id="finderBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#58b8ff" />
              <stop offset="100%" stopColor="#1473f2" />
            </linearGradient>
            <linearGradient id="finderWhite" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#dbe7f5" />
            </linearGradient>
            <clipPath id="finderClip">
              <rect x="2" y="2" width="60" height="60" rx="14" />
            </clipPath>
          </defs>
          <g clipPath="url(#finderClip)">
            <rect x="2" y="2" width="60" height="60" fill="url(#finderWhite)" />
            <path d="M2 2 H34 C30 16, 28 28, 30 37 H36 C33 46, 33 54, 34 62 H2 Z" fill="url(#finderBlue)" />
            <path d="M34 2 C30 16, 28 28, 30 37 H36 C33 46, 33 54, 34 62" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1.2" />
            <rect x="19" y="20" width="3.8" height="8" rx="1.9" fill="#17243b" />
            <rect x="42" y="20" width="3.8" height="8" rx="1.9" fill="#17243b" />
            <path d="M18 41 C24 48, 40 48, 46 41" fill="none" stroke="#17243b" strokeWidth="3.2" strokeLinecap="round" />
          </g>
          <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        </svg>
      );

    case 'dock-terminal':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.24)]">
          <defs>
            <linearGradient id="termBezel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e5e5ea" />
              <stop offset="100%" stopColor="#8e8e93" />
            </linearGradient>
            <linearGradient id="termScreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2c2c2e" />
              <stop offset="100%" stopColor="#141416" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#termBezel)" />
          <rect x="5.5" y="5.5" width="53" height="53" rx="10.5" fill="url(#termScreen)" />
          <path d="M16 23 L25 30 L16 37" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="29" y1="37" x2="41" y2="37" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
      );

    case 'dock-alert':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_5px_rgba(0,0,0,0.22)]">
          <defs>
            <linearGradient id="warnGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffd426" />
              <stop offset="100%" stopColor="#e6a700" />
            </linearGradient>
          </defs>
          <path
            d="M32 6 C34.5 6 36.8 7.4 38 9.6 L59.5 48.2 C61.4 51.6 58.9 56 55 56 H9 C5.1 56 2.6 51.6 4.5 48.2 L26 9.6 C27.2 7.4 29.5 6 32 6 Z"
            fill="url(#warnGrad)"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="29.4" y="21" width="5.2" height="19" rx="2.6" fill="#ffffff" />
          <circle cx="32" cy="46.5" r="3" fill="#ffffff" />
        </svg>
      );

    case 'dock-notes':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
          <defs>
            <linearGradient id="notesTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffd748" />
              <stop offset="100%" stopColor="#f3b61f" />
            </linearGradient>
            <clipPath id="notesClip">
              <rect x="2" y="2" width="60" height="60" rx="14" />
            </clipPath>
          </defs>
          <g clipPath="url(#notesClip)">
            <rect x="2" y="2" width="60" height="60" fill="#ffffff" />
            <rect x="2" y="2" width="60" height="17" fill="url(#notesTop)" />
            <line x1="2" y1="19" x2="62" y2="19" stroke="#d9a11b" strokeWidth="1" />
            <line x1="2" y1="22" x2="62" y2="22" stroke="#d1d1d6" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="8" y1="32" x2="56" y2="32" stroke="#e5e5ea" strokeWidth="1.4" />
            <line x1="8" y1="42" x2="56" y2="42" stroke="#e5e5ea" strokeWidth="1.4" />
            <line x1="8" y1="52" x2="56" y2="52" stroke="#e5e5ea" strokeWidth="1.4" />
          </g>
          <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
        </svg>
      );

    case 'dock-gallery':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
          <rect x="2" y="2" width="60" height="60" rx="14" fill="#ffffff" />
          <g transform="translate(32, 32)" style={{ mixBlendMode: 'multiply' }}>
            <ellipse cx="0" cy="-12" rx="6.8" ry="12" fill="#ff9f0a" opacity="0.88" />
            <ellipse cx="0" cy="-12" rx="6.8" ry="12" fill="#ffd60a" opacity="0.88" transform="rotate(45)" />
            <ellipse cx="0" cy="-12" rx="6.8" ry="12" fill="#34c759" opacity="0.88" transform="rotate(90)" />
            <ellipse cx="0" cy="-12" rx="6.8" ry="12" fill="#32ade6" opacity="0.88" transform="rotate(135)" />
            <ellipse cx="0" cy="-12" rx="6.8" ry="12" fill="#007aff" opacity="0.88" transform="rotate(180)" />
            <ellipse cx="0" cy="-12" rx="6.8" ry="12" fill="#af52de" opacity="0.88" transform="rotate(225)" />
            <ellipse cx="0" cy="-12" rx="6.8" ry="12" fill="#ff2d55" opacity="0.88" transform="rotate(270)" />
            <ellipse cx="0" cy="-12" rx="6.8" ry="12" fill="#ff3b30" opacity="0.88" transform="rotate(315)" />
          </g>
          <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
        </svg>
      );

    case 'dock-github':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.24)]">
          <defs>
            <linearGradient id="ghBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#323740" />
              <stop offset="100%" stopColor="#16191e" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#ghBg)" />
          <path
            fill="#ffffff"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M32 13C21.5 13 13 21.5 13 32c0 8.4 5.45 15.52 13 18.03.95.18 1.3-.41 1.3-.92 0-.45-.02-1.66-.03-3.26-5.29 1.15-6.4-2.55-6.4-2.55-.86-2.2-2.11-2.78-2.11-2.78-1.73-1.18.13-1.16.13-1.16 1.91.13 2.91 1.96 2.91 1.96 1.7 2.91 4.46 2.07 5.54 1.58.17-1.23.66-2.07 1.21-2.55-4.22-.48-8.66-2.11-8.66-9.4 0-2.08.74-3.77 1.96-5.1-.2-.48-.85-2.42.19-5.04 0 0 1.6-.51 5.23 1.95a18.2 18.2 0 0 1 9.52 0c3.63-2.46 5.22-1.95 5.22-1.95 1.04 2.62.39 4.56.19 5.04 1.22 1.33 1.96 3.02 1.96 5.1 0 7.31-4.45 8.91-8.69 9.38.68.59 1.29 1.75 1.29 3.53 0 2.55-.02 4.6-.02 5.23 0 .51.34 1.11 1.31.92C45.56 47.51 51 40.4 51 32c0-10.5-8.5-19-19-19Z"
          />
          <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        </svg>
      );

    case 'dock-linkedin':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]">
          <defs>
            <linearGradient id="liBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b84e7" />
              <stop offset="100%" stopColor="#0a58a8" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#liBg)" />
          <circle cx="20.5" cy="20.5" r="4" fill="#ffffff" />
          <rect x="17" y="27.5" width="7" height="20.5" rx="1.2" fill="#ffffff" />
          <path
            d="M29 27.5h6.7v3c1.2-2 3.4-3.5 6.8-3.5 5.6 0 8.5 3.6 8.5 9.8V48h-7v-9.9c0-3-1.2-4.8-3.8-4.8-2.7 0-4.2 1.9-4.2 4.9V48h-7V27.5Z"
            fill="#ffffff"
          />
          <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        </svg>
      );

    case 'dock-instagram':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]">
          <defs>
            <radialGradient id="igBg" cx="25%" cy="100%" r="120%">
              <stop offset="0%" stopColor="#ffd65a" />
              <stop offset="28%" stopColor="#ff7c3a" />
              <stop offset="60%" stopColor="#e12b73" />
              <stop offset="100%" stopColor="#5845d9" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#igBg)" />
          <rect x="14" y="14" width="36" height="36" rx="10" fill="none" stroke="#ffffff" strokeWidth="3.6" />
          <circle cx="32" cy="32" r="8.5" fill="none" stroke="#ffffff" strokeWidth="3.6" />
          <circle cx="42.5" cy="21.5" r="2.4" fill="#ffffff" />
        </svg>
      );

    case 'dock-x':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.24)]">
          <defs>
            <linearGradient id="xBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262629" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#xBg)" />
          <path
            d="M36.3 29.1 48.2 15.5h-2.9L35 27.3 26.8 15.5H17l12.5 18L17 48.5h2.9l10.9-12.6 8.7 12.6h9.8L36.3 29.1Zm-4 4.6-1.3-1.8-10.3-14.6h4.4l8.3 11.8 1.3 1.8 10.8 15.4h-4.4l-8.8-12.6Z"
            fill="#ffffff"
          />
          <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        </svg>
      );

    case 'dock-mail':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
          <defs>
            <linearGradient id="mailBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ec2ff" />
              <stop offset="100%" stopColor="#1674f5" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#mailBg)" />
          <rect x="12" y="19" width="40" height="26" rx="3.5" fill="#ffffff" />
          <path d="M13 20.5 L32 35 L51 20.5" fill="none" stroke="#1e80f5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 43.5 L25.5 32.5 M50.5 43.5 L38.5 32.5" fill="none" stroke="#c8dcf7" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'dock-trash':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-[0_3px_5px_rgba(0,0,0,0.22)]">
          <defs>
            <linearGradient id="binBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d8d8dc" />
              <stop offset="35%" stopColor="#f5f5f7" />
              <stop offset="70%" stopColor="#e3e3e8" />
              <stop offset="100%" stopColor="#b8b8bf" />
            </linearGradient>
            <linearGradient id="binRim" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#c7c7cc" />
            </linearGradient>
          </defs>
          {/* Crumpled paper peek inside rim */}
          <path d="M20 14 L26 9 L33 13 L40 9 L45 15 Z" fill="#ffffff" stroke="#d1d1d6" strokeWidth="1" />
          <path d="M24 14 L30 10 L38 14 Z" fill="#f0f0f3" />
          {/* Tapered translucent mesh bin */}
          <path d="M14 14 L19.5 55 C20 58 24 60 32 60 C40 60 44 58 44.5 55 L50 14 Z" fill="url(#binBody)" stroke="rgba(0,0,0,0.16)" strokeWidth="1" />
          <ellipse cx="32" cy="14" rx="18" ry="4.2" fill="url(#binRim)" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
          <ellipse cx="32" cy="14" rx="15.5" ry="2.8" fill="#d1d1d6" opacity="0.65" />
          {/* Subtle vertical mesh ribs */}
          <line x1="23" y1="19" x2="25.5" y2="56" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" />
          <line x1="32" y1="19" x2="32" y2="57" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" />
          <line x1="41" y1="19" x2="38.5" y2="56" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" />
        </svg>
      );
  }
}
