import React from 'react';
import { Gender } from '../types/game';

interface AvatarPortraitProps {
  age: number;
  gender: Gender;
  happiness: number;
  health: number;
  inPrison: boolean;
  fame: number;
  alive: boolean;
  size?: number;
}

export const AvatarPortrait: React.FC<AvatarPortraitProps> = ({
  age,
  gender,
  happiness,
  health,
  inPrison,
  fame,
  alive,
  size = 58,
}) => {
  if (!alive) {
    return (
      <div
        className="avatar-frame avatar-dead"
        style={{ width: size, height: size }}
        aria-label="Bia mộ"
      >
        <svg viewBox="0 0 64 64" width={size} height={size}>
          <rect width="64" height="64" rx="18" fill="#dfe5e2" />
          <path
            d="M18 52V28c0-8 6.3-14 14-14s14 6 14 14v24H18z"
            fill="#6c7c76"
          />
          <rect x="14" y="50" width="36" height="5" rx="2" fill="#495752" />
          <path d="M32 22v14M26 28h12" stroke="#eef2f0" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  const isBaby = age <= 3;
  const isElder = age >= 62;
  const isMiddle = age >= 40 && age < 62;

  const bgFill = inPrison
    ? '#fbe9e7'
    : fame >= 55
      ? '#fef5dc'
      : gender === 'male'
        ? '#e3f3ee'
        : '#fceaf0';

  const hairColor = isElder ? '#cbd5e1' : isMiddle ? '#475569' : '#1e293b';
  const skinColor = health < 30 ? '#e8dfd5' : '#fbd3b4';
  const shirtColor = inPrison
    ? '#ea580c'
    : gender === 'male'
      ? '#0d8a6a'
      : '#d83b66';

  const mouthPath =
    happiness >= 65
      ? 'M26 39 Q32 44 38 39'
      : happiness >= 35
        ? 'M27 40 L37 40'
        : 'M26 42 Q32 37 38 42';

  return (
    <div
      className={`avatar-frame ${inPrison ? 'avatar-prison' : ''} ${fame >= 55 ? 'avatar-famous' : ''}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label="Chân dung nhân vật">
        <rect width="64" height="64" rx="18" fill={bgFill} />

        {/* Back long hair for female */}
        {!isBaby && gender === 'female' && (
          <path
            d="M16 27c0-10 7-16 16-16s16 6 16 16v18c0 2-2 4-4 4H20c-2 0-4-2-4-4V27z"
            fill={hairColor}
          />
        )}

        {/* Shoulders / Shirt */}
        <path d="M14 62c1-10 8-15 18-15s17 5 18 15H14z" fill={shirtColor} />
        {inPrison && (
          <>
            <path d="M18 54h28M16 59h32" stroke="#ffffff" strokeWidth="2.2" opacity="0.85" />
          </>
        )}

        {/* Head */}
        <circle cx="32" cy={isBaby ? 34 : 31} r={isBaby ? 14 : 13.5} fill={skinColor} />

        {/* Ears */}
        <circle cx="18.5" cy="32" r="2.6" fill={skinColor} />
        <circle cx="45.5" cy="32" r="2.6" fill={skinColor} />

        {/* Top Hair */}
        {isBaby ? (
          <path
            d="M30 20c2-4 6-3 5 0"
            stroke={hairColor}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        ) : gender === 'male' ? (
          <path
            d="M18.5 28c0-8.5 6-14 13.5-14s13.5 5.5 13.5 14c-3-3-7-4.5-13.5-4.5S21.5 25 18.5 28z"
            fill={hairColor}
          />
        ) : (
          <path
            d="M18 29c1-9 6.5-14.5 14-14.5S45 20 46 29c-3-3.5-7.5-5-14-5s-11 1.5-14 5z"
            fill={hairColor}
          />
        )}

        {/* Eyes */}
        <circle cx="27" cy={isBaby ? 33 : 30.5} r="1.8" fill="#13201c" />
        <circle cx="37" cy={isBaby ? 33 : 30.5} r="1.8" fill="#13201c" />

        {/* Glasses for elders */}
        {isElder && (
          <g stroke="#475569" strokeWidth="1.4" fill="none">
            <circle cx="27" cy="30.5" r="4" />
            <circle cx="37" cy="30.5" r="4" />
            <line x1="31" y1="30.5" x2="33" y2="30.5" />
          </g>
        )}

        {/* Rosy cheeks */}
        {happiness >= 60 && (
          <>
            <circle cx="23.2" cy="35" r="2.2" fill="#f472b6" opacity="0.32" />
            <circle cx="40.8" cy="35" r="2.2" fill="#f472b6" opacity="0.32" />
          </>
        )}

        {/* Mouth */}
        <path
          d={isBaby ? 'M29 39 Q32 42 35 39' : mouthPath}
          stroke="#13201c"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />

        {/* Prison bars subtle badge or Star badge */}
        {fame >= 55 && !inPrison && (
          <circle cx="52" cy="12" r="7" fill="#c88719" />
        )}
      </svg>
    </div>
  );
};
