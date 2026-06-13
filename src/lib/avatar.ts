const MALE_COLORS = [
  ['#1a1a2e', '#16213e', '#0f3460'],
  ['#2d2d2d', '#4a4a4a', '#2c3e50'],
  ['#1b4332', '#2d6a4f', '#40916c'],
  ['#3d2e1e', '#5c4033', '#8b6914'],
  ['#1a1a1a', '#333333', '#4d4d4d'],
];

const FEMALE_COLORS = [
  ['#4a0e4e', '#6b2d6e', '#8e448d'],
  ['#5c1a3e', '#7d2d5e', '#9e407e'],
  ['#2d1b4a', '#4a2d6e', '#6b4091'],
  ['#3e1a2d', '#5e2d4a', '#7e4068'],
  ['#4a2d1a', '#6e402d', '#915440'],
];

const HAIR_STYLES_MALE = [
  'M02,22 C02,12 12,05 22,05 C32,05 42,12 42,22 L42,28 L02,28 Z',
  'M02,22 C02,15 10,08 22,08 C34,08 42,15 42,22 L42,30 L02,30 Z',
  'M04,20 C04,10 12,03 22,03 C32,03 40,10 40,20 L40,28 L04,28 Z',
  'M02,24 C02,14 10,06 22,06 C34,06 42,14 42,24 L42,30 L02,30 Z',
  'M04,22 C04,12 14,04 22,04 C30,04 40,12 40,22 L40,28 L04,28 Z',
];

const HAIR_STYLES_FEMALE = [
  'M02,24 C02,12 08,04 22,04 C36,04 42,12 42,24 C42,32 38,36 32,38 C36,42 34,46 28,46 C26,48 18,48 16,46 C10,46 08,42 12,38 C06,36 02,32 02,24 Z',
  'M02,22 C02,10 10,02 22,02 C34,02 42,10 42,22 C42,30 36,34 30,38 L28,44 L16,44 L14,38 C08,34 02,30 02,22 Z',
  'M04,22 C04,08 12,02 22,02 C32,02 40,08 40,22 L40,26 L04,26 Z',
  'M02,24 C02,14 08,04 22,04 C36,04 42,14 42,24 C42,34 38,38 32,40 L34,46 L10,46 L12,40 C06,38 02,34 02,24 Z',
  'M04,20 C04,08 12,02 22,02 C32,02 40,08 40,20 L40,28 C40,36 34,40 28,42 L24,48 L20,48 L16,42 C10,40 04,36 04,28 Z',
];

const FACE_PATH = 'M08,18 C08,08 14,02 22,02 C30,02 36,08 36,18 L36,32 C36,42 30,48 22,48 C14,48 08,42 08,32 Z';

const EYES_PATH = 'M14,22 C14,20 16,18 18,18 C20,18 22,20 22,22 M26,22 C26,20 28,18 30,18 C32,18 34,20 34,22';

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function svgToDataUri(svg: string): string {
  const encoded = Buffer.from(svg).toString('base64');
  return `data:image/svg+xml;base64,${encoded}`;
}

export function generateAvatar(gender: string): { dataUri: string; style: string } {
  const isFemale = gender === 'FEMALE';
  const colors = getRandomItem(isFemale ? FEMALE_COLORS : MALE_COLORS);
  const hairPath = getRandomItem(isFemale ? HAIR_STYLES_FEMALE : HAIR_STYLES_MALE);
  const hairColor = colors[0];
  const skinColor = '#f0c8a0';
  const eyeColor = colors[2];
  const bgColor = colors[1];
  const styleId = `${isFemale ? 'F' : 'M'}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 50" width="100" height="114">
    <rect width="44" height="50" rx="8" fill="${bgColor}" opacity="0.15"/>
    <path d="${hairPath}" fill="${hairColor}"/>
    <path d="${FACE_PATH}" fill="${skinColor}"/>
    <path d="${EYES_PATH}" fill="none" stroke="${eyeColor}" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M16,30 Q22,36 28,30" fill="none" stroke="#c4876a" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="12" cy="20" r="0.8" fill="${eyeColor}"/>
    <circle cx="32" cy="20" r="0.8" fill="${eyeColor}"/>
  </svg>`;

  return {
    dataUri: svgToDataUri(svg),
    style: styleId,
  };
}
