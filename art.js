/* Drawings, in the same style as the event map. Origin (0,0) = the floor under the middle of the object. */
export const INK = '#3B1046';
const sh = (rx, ry = 9, y = 0) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="${INK}" opacity=".18" stroke="none"/>`;
export const star = (x, y, r, c) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0,-10C1.2,-3 3,-1.2 10,0C3,1.2 1.2,3 0,10C-1.2,3 -3,1.2 -10,0C-3,-1.2 -1.2,-3 0,-10Z" fill="${c}" stroke="none"/>`;
export const flower = (x, y, r, c, d) => `<g transform="translate(${x} ${y}) scale(${r / 20})">` + [0, 72, 144, 216, 288].map(a => `<path d="M0,0C-13,-7 -11,-23 0,-24C11,-23 13,-7 0,0Z" fill="${c}" transform="rotate(${a})"/>`).join('') + [0, 72, 144, 216, 288].map(a => `<path d="M0,-4V-13" stroke="${d}" stroke-width="2" transform="rotate(${a})"/>`).join('') + `<circle r="4.5" fill="#FFD35C" stroke="none"/></g>`;
export const HAND = `<path d="M-5,2V-13a4.500 4.500 0 0 1 9 0V-3l9,2.200q5.500,1.600 4.700,7l-1.600,8q-1,4.800 -6,4.800h-8q-3.500,0 -5.500,-3l-7.600,-10q-2.400,-3.600 .400,-5.400q2.600,-1.400 5.600,1.400z"/>`;
export const ICON = {
grand: `${sh(64)}<path d="M-25,-80V-92a13 13 0 0 1 13,-13H12a13 13 0 0 1 13,13V-80H13V-90a4 4 0 0 0 -4,-4H-9a4 4 0 0 0 -4,4V-80Z" fill="#FFD35C"/>
 <rect x="-60" y="-84" width="120" height="84" rx="13" fill="#2FA36B"/><path d="M-60,-22H60V-13a13 13 0 0 1 -13,13H-47a13 13 0 0 1 -13,-13Z" fill="#1D7348" stroke="none"/><rect x="-60" y="-84" width="120" height="84" rx="13" fill="none"/>
 <path d="M-60,-62H-35M35,-62H60" /><rect x="-51" y="-70" width="13" height="17" rx="4" fill="#FFD35C"/><rect x="38" y="-70" width="13" height="17" rx="4" fill="#FFD35C"/>
 <circle cy="-42" r="31" fill="#FFF8EF"/><path d="M-7,-61H7V-49H19V-35H7V-23H-7V-35H-19V-49H-7Z" fill="#2FA36B" stroke-width="2.5"/>`,
mini: `${sh(44)}<path d="M-15,-58V-66a7 7 0 0 1 7,-7H8a7 7 0 0 1 7,7V-58" fill="none" stroke-width="10"/><path d="M-15,-58V-66a7 7 0 0 1 7,-7H8a7 7 0 0 1 7,7V-58" fill="none" stroke="#FFD35C" stroke-width="4.5"/>
 <rect x="-42" y="-60" width="84" height="60" rx="18" fill="#FF8A73"/><path d="M-42,-18H42a18 18 0 0 1 -18,18H-24a18 18 0 0 1 -18,-18Z" fill="#DD5C47" stroke="none"/><rect x="-42" y="-60" width="84" height="60" rx="18" fill="none"/>
 <path d="M-35,-49H30" stroke-dasharray="4 5"/><path d="M-33,-49l-4,10" stroke="#FFD35C" stroke-width="6"/><circle cy="-25" r="19" fill="#FFF8EF"/><path d="M-4.500,-37H4.500V-29.500H12V-20.500H4.500V-13H-4.500V-20.500H-12V-29.500H-4.500Z" fill="#2FA36B" stroke-width="2"/>`,
bag: `${sh(52)}<path d="M-38,-58C-46,-124 46,-124 38,-58" fill="none" stroke-width="13"/><path d="M-38,-58C-46,-124 46,-124 38,-58" fill="none" stroke="#58A9DB" stroke-width="7"/><rect x="21" y="-101" width="17" height="13" rx="3" transform="rotate(48 30 -94)" fill="#FFD35C"/>
 <path d="M-50,-62Q-50,-70 -42,-70H42Q50,-70 50,-62L54,-16Q54,0 40,0H-40Q-54,0 -54,-16Z" fill="#8FD8F7"/><path d="M30,-69H42Q50,-69 50,-62L54,-16Q54,0 40,0H24Q38,-30 30,-69Z" fill="#58A9DB" stroke="none"/><path d="M-50,-62Q-50,-70 -42,-70H42Q50,-70 50,-62L54,-16Q54,0 40,0H-40Q-54,0 -54,-16Z" fill="none"/>
 <path d="M-38,-56H34" stroke-dasharray="5 5"/><path d="M34,-56l7,9" stroke="#FFD35C" stroke-width="6"/><path d="M-35,-40H35V-20Q35,-11 26,-11H-26Q-35,-11 -35,-20Z" fill="#FFF8EF"/>${flower(0, -25, 13, '#FF5B8E', '#7B1440')}`,
torch: `${sh(50)}<g transform="translate(4 -50) rotate(-38)"><path d="M34,-22L78,-44V44L34,22Z" fill="#FFE27A" opacity=".95" stroke="none"/><path d="M46,-16L70,-27M46,0H74M46,16L70,27" stroke="#FFF8EF" stroke-width="4"/>
 <path d="M-34,14V30H-12" fill="none" stroke-width="6"/><circle cx="-8" cy="30" r="8" fill="#FFD35C"/>
 <rect x="-66" y="-16" width="78" height="32" rx="9" fill="#E5286B"/><path d="M-66,4H12V7a9 9 0 0 1 -9,9H-57a9 9 0 0 1 -9,-9Z" fill="#B3184F" stroke="none"/><rect x="-66" y="-16" width="78" height="32" rx="9" fill="none"/><circle cx="-34" cy="0" r="8.500" fill="#FFF8EF"/><rect x="-14" y="-11" width="16" height="9" rx="4" fill="#FFD35C" stroke-width="2.500"/>
 <path d="M10,-16L30,-28V28L10,16Z" fill="#FF7F8F"/><rect x="28" y="-30" width="11" height="60" rx="4" fill="#7B5AA6"/></g>`,
magnet: `${sh(46)}<g transform="translate(0 -4) rotate(0)"><path d="M-46,0V-50a46 46 0 0 1 92,0V0H18V-50a18 18 0 0 0 -36,0V0Z" fill="#E5286B"/><path d="M33,-82A46 46 0 0 1 46,-50V0H33Z" fill="#B3184F" stroke="none"/><path d="M-46,-22H-18V0H-46ZM18,-22H46V0H18Z" fill="#FFF8EF"/><path d="M-46,0V-50a46 46 0 0 1 92,0V0H18V-50a18 18 0 0 0 -36,0V0Z" fill="none"/><path d="M-34,-52a34 34 0 0 1 17,-28" stroke="#FFC9D6" stroke-width="5" fill="none"/></g>${star(-60, -92, 11, '#FFD35C')}${star(60, -88, 9, '#fff')}${star(0, -18, 9, '#FFD35C')}`,
none: `${flower(0, -52, 46, '#FF9DB8', '#B3184F')}`
};
/* mat = panel and slice colour, band = its name tag */
export const LOOK = { grand: ['#FFD98A', '#AD540A'], mini: ['#FFC9BC', '#B03A22'], bag: ['#B4E6C0', '#1D7348'], torch: ['#AFE1F8', '#14639A'], magnet: ['#D8C4F9', '#6531B4'], none: ['#FFFAF3', '#5A1A66'] };
export const PIN = `<path d="M0,0C-9,-18 -31,-32 -31,-56a31 31 0 0 1 62 0C31,-32 9,-18 0,0Z" fill="#E5286B"/><circle cy="-56" r="20" fill="#FFF8EF" stroke-width="3"/><g stroke-width="2">${flower(0, -55, 17, '#FF5B8E', '#7B1440')}</g>`;
