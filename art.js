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
magnet: `${sh(50)}<circle cy="-54" r="52" fill="#5A1A66"/><circle cy="-54" r="42" fill="#E5435A" stroke-width="2.5"/><circle cy="-54" r="33" fill="#FFF3D6" stroke-width="2.5"/>
 <path d="M-14,-68C-24,-92 -2,-96 -2,-74Z M2,-74C2,-96 24,-92 14,-68Z" fill="#E9DDFB" stroke-width="2.5"/>
 <ellipse cx="0" cy="-50" rx="23" ry="17" fill="#FFC93C" stroke-width="3"/><path d="M-9,-65.500V-34.500M3,-66.500V-33.500" stroke-width="5.500"/><path d="M14,-63A23 17 0 0 1 14,-37Z" fill="${INK}" stroke-width="2"/>
 <path d="M23,-50H28" stroke-width="3"/><circle cx="-12" cy="-54" r="1" fill="${INK}" stroke="none"/>${star(-52, -104, 9, '#FFD35C')}${star(54, -100, 8, '#fff')}`,
eraser: `${sh(54)}<g transform="translate(-22 -6) rotate(-10)"><rect x="-26" y="-42" width="52" height="42" rx="7" fill="#fff"/><path d="M-26,-28H26V-14H-26Z" fill="#E5435A" stroke="none"/><path d="M-26,-35a7 7 0 0 1 7,-7H19a7 7 0 0 1 7,7V-28H-26Z" fill="#E5435A" stroke="none"/><rect x="-26" y="-42" width="52" height="42" rx="7" fill="none"/>${star(-12, -35, 5, '#fff')}</g>
 <g transform="translate(24 -2) rotate(8)"><rect x="-26" y="-42" width="52" height="42" rx="7" fill="#2E6FD1"/><path d="M-26,-30H26V-12H-26Z" fill="#FFD35C" stroke="none"/><rect x="-26" y="-42" width="52" height="42" rx="7" fill="none"/><circle cx="0" cy="-21" r="6" fill="#2FA36B" stroke-width="2"/></g>`,
pencil: `${sh(56)}<g transform="translate(0 -40) rotate(-30)"><path d="M-62,-11H38V11H-62Z" fill="#FFC93C"/><path d="M-62,-3.500H38M-62,3.500H38" stroke-width="2"/><path d="M38,-11L64,0L38,11Z" fill="#F6D3A8"/><path d="M56,-3.400L64,0L56,3.400Z" fill="${INK}" stroke-width="2"/>
 <rect x="-74" y="-11" width="14" height="22" rx="2" fill="#C9CBD6"/><path d="M-90,-11H-72V11H-90a6 6 0 0 1 -6,-6V-5a6 6 0 0 1 6,-6Z" fill="#FF8FB0"/></g>`,
notebook: `${sh(52)}<rect x="-40" y="-102" width="84" height="100" rx="8" fill="#5A1A66" transform="translate(6 2)"/><rect x="-42" y="-104" width="84" height="100" rx="8" fill="#FF6FA0"/><rect x="-26" y="-88" width="54" height="30" rx="5" fill="#FFF3D6" stroke-width="2.5"/><path d="M-17,-78H19M-17,-68H9" stroke-width="2.5"/>
 ${[-92, -76, -60, -44, -28].map(y => `<path d="M-50,${y}H-34" stroke-width="5"/>`).join('')}${flower(14, -28, 11, '#FFD35C', '#AD540A')}`,
none: `${flower(0, -52, 46, '#FF9DB8', '#B3184F')}`
};
/* mat = panel and slice colour, band = its name tag */
export const LOOK = { grand: ['#FFD98A', '#AD540A'], mini: ['#FFC9BC', '#B03A22'], bag: ['#B4E6C0', '#1D7348'], torch: ['#AFE1F8', '#14639A'], magnet: ['#D8C4F9', '#6531B4'], eraser: ['#BFE3FF', '#1F5FAD'], pencil: ['#FFE08F', '#94600A'], notebook: ['#FFC6DB', '#A3195B'], none: ['#FFFAF3', '#5A1A66'] };
export const PIN = `<path d="M0,0C-9,-18 -31,-32 -31,-56a31 31 0 0 1 62 0C31,-32 9,-18 0,0Z" fill="#E5286B"/><circle cy="-56" r="20" fill="#FFF8EF" stroke-width="3"/><g stroke-width="2">${flower(0, -55, 17, '#FF5B8E', '#7B1440')}</g>`;
