'use client';

interface AvatarWithSkill {
  avatarStyle: string;
  gender: string;
  skill: string;
}

interface AvatarGridProps {
  avatars: AvatarWithSkill[];
  count: number;
}

export default function AvatarGrid({ avatars, count }: AvatarGridProps) {
  if (!avatars.length) return null;

  return (
    <div className="flex -space-x-2">
      {avatars.slice(0, 6).map((avatar, i) => (
        <div
          key={i}
          className="w-10 h-10 rounded-full border-2 border-dark-800 bg-dark-700 flex items-center justify-center overflow-hidden"
          title={avatar.skill}
        >
          <svg viewBox="0 0 44 50" className="w-6 h-7">
            <rect width="44" height="50" rx="8" fill={avatar.gender === 'FEMALE' ? '#6b2d6e' : '#16213e'} opacity="0.3"/>
            <path d={avatar.gender === 'FEMALE'
              ? 'M02,24 C02,12 08,04 22,04 C36,04 42,12 42,24 C42,32 38,36 32,38 C36,42 34,46 28,46 C26,48 18,48 16,46 C10,46 08,42 12,38 C06,36 02,32 02,24 Z'
              : 'M02,22 C02,12 12,05 22,05 C32,05 42,12 42,22 L42,28 L02,28 Z'
            } fill={avatar.gender === 'FEMALE' ? '#4a0e4e' : '#1a1a2e'}/>
            <path d="M08,18 C08,08 14,02 22,02 C30,02 36,08 36,18 L36,32 C36,42 30,48 22,48 C14,48 08,42 08,32 Z" fill="#f0c8a0"/>
            <path d="M14,22 C14,20 16,18 18,18 C20,18 22,20 22,22 M26,22 C26,20 28,18 30,18 C32,18 34,20 34,22" fill="none" stroke="#333" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
        </div>
      ))}
      {count > 6 && (
        <div className="w-10 h-10 rounded-full border-2 border-dark-800 bg-dark-700 flex items-center justify-center text-xs text-primary-500 font-medium">
          +{count - 6}
        </div>
      )}
    </div>
  );
}
