/* ALL THE WORDS ON THE WHEEL SCREEN. en English, zh Chinese, ms Malay, ta Tamil. \n = new line. */
export const PRIZE = {
  grand:  { en: ['Large First Aid Kit', 'Large\nFirst Aid Kit'], zh: ['大号急救箱', '大号\n急救箱'], ms: ['Peti Pertolongan Cemas Besar', 'Peti Cemas\nBesar'], ta: ['பெரிய முதலுதவிப் பெட்டி', 'பெரிய\nமுதலுதவி'] },
  mini:   { en: ['Mini First Aid Kit', 'Mini\nFirst Aid Kit'], zh: ['迷你急救包', '迷你\n急救包'], ms: ['Peti Pertolongan Cemas Mini', 'Peti Cemas\nMini'], ta: ['சிறிய முதலுதவிப் பெட்டி', 'சிறிய\nமுதலுதவி'] },
  bag:    { en: ['Sling Bag', 'Sling Bag'], zh: ['斜挎包', '斜挎包'], ms: ['Beg Sandang', 'Beg Sandang'], ta: ['தோள் பை', 'தோள் பை'] },
  torch:  { en: ['Hand-powered Torchlight', 'Torchlight'], zh: ['手动发电手电筒', '手电筒'], ms: ['Lampu Suluh Kuasa Tangan', 'Lampu Suluh'], ta: ['கையால் இயங்கும் கைவிளக்கு', 'கைவிளக்கு'] },
  magnet: { en: ['Magnet', 'Magnet'], zh: ['磁铁', '磁铁'], ms: ['Magnet', 'Magnet'], ta: ['காந்தம்', 'காந்தம்'] },
  eraser: { en: ['2 Country Erasers', 'Erasers'], zh: ['国家橡皮擦 2个', '橡皮擦'], ms: ['2 Pemadam Negara', 'Pemadam'], ta: ['2 நாட்டு அழிப்பான்கள்', 'அழிப்பான்'] },
  pencil: { en: ['Pencil', 'Pencil'], zh: ['铅笔', '铅笔'], ms: ['Pensel', 'Pensel'], ta: ['பென்சில்', 'பென்சில்'] },
  notebook: { en: ['2 Mini Notepads', 'Mini Notepad'], zh: ['迷你记事本 2本', '迷你记事本'], ms: ['2 Buku Nota Mini', 'Buku Nota Mini'], ta: ['2 சிறிய குறிப்பேடுகள்', 'சிறிய குறிப்பேடு'] },
  none:   { en: ['Thank you for playing!', 'Thank you!'], zh: ['谢谢参与！', '谢谢参与'], ms: ['Terima kasih kerana bermain!', 'Terima kasih'], ta: ['விளையாடியதற்கு நன்றி!', 'நன்றி!'] }
};
export const WORDS = {
  en: { title: 'Lucky\nSpin', hint: 'Tap the wheel to spin!', spin: 'SPIN', sign: 'Prizes left today', sign2: 'Prizes to win', left: n => `${n} left`, sets: n => `${n} sets left`, gone: 'All won!', star: 'Grand prize',
    chance: 'The more there are of a prize, the higher the chance of winning it.', won: 'You won!', big: 'You won the grand prize!', collect: 'Show this screen to our crew to collect your prize.', none: 'No prize this time. Have fun at the other booths!',
    next: 'Hold for next player', out: 'All prizes won today!', outLong: 'All of today’s prizes have been won. Thank you!', wait: 'Connecting…', ai: 'Translations are done by AI and may contain inaccuracies.' },
  zh: { title: '幸运\n转盘', hint: '点一下转盘，转一转！', spin: '转一转', sign: '今日剩余奖品', sign2: '奖品', left: n => `剩 ${n} 份`, sets: n => `剩 ${n} 套`, gone: '已全部送出', star: '大奖',
    chance: '数量越多的奖品，抽中的机会越高。', won: '您中奖了！', big: '恭喜您赢得大奖！', collect: '请向工作人员出示此画面，领取奖品。', none: '这次没有中奖，欢迎到其他摊位玩！',
    next: '按住，换下一位', out: '今日奖品已全部送出！', outLong: '今天的奖品已全部送出，谢谢大家！', wait: '正在连接…', ai: '翻译由人工智能（AI）完成，可能有不准确之处。' },
  ms: { title: 'Putaran\nBertuah', hint: 'Sentuh roda untuk memutar!', spin: 'PUTAR', sign: 'Baki hadiah hari ini', sign2: 'Hadiah', left: n => `${n} lagi`, sets: n => `${n} set lagi`, gone: 'Sudah habis', star: 'Hadiah utama',
    chance: 'Lebih banyak sesuatu hadiah, lebih tinggi peluang memenanginya.', won: 'Anda menang!', big: 'Anda menang hadiah utama!', collect: 'Tunjukkan skrin ini kepada petugas kami untuk menerima hadiah anda.', none: 'Tiada hadiah kali ini. Selamat mencuba gerai lain!',
    next: 'Tekan lama: pemain seterusnya', out: 'Hadiah hari ini sudah habis!', outLong: 'Semua hadiah hari ini telah dimenangi. Terima kasih!', wait: 'Menyambung…', ai: 'Terjemahan dilakukan oleh AI dan mungkin terdapat ketidaktepatan.' },
  ta: { title: 'அதிர்ஷ்டச்\nசுழற்சி', hint: 'சக்கரத்தைத் தொட்டுச் சுழற்றுங்கள்!', spin: 'சுழற்று', sign: 'இன்று மீதமுள்ள பரிசுகள்', sign2: 'பரிசுகள்', left: n => `${n} மீதம்`, sets: n => `${n} செட் மீதம்`, gone: 'முடிந்துவிட்டது', star: 'முதன்மைப் பரிசு',
    chance: 'ஒரு பரிசு அதிகமாக இருந்தால், அதை வெல்லும் வாய்ப்பும் அதிகம்.', won: 'நீங்கள் வென்றீர்கள்!', big: 'முதன்மைப் பரிசை வென்றீர்கள்!', collect: 'பரிசைப் பெற இந்தத் திரையை எங்கள் ஊழியரிடம் காட்டுங்கள்.', none: 'இம்முறை பரிசு இல்லை. மற்ற கூடங்களையும் கண்டு மகிழுங்கள்!',
    next: 'அடுத்தவருக்கு அழுத்திப் பிடிக்கவும்', out: 'இன்றைய பரிசுகள் முடிந்தன!', outLong: 'இன்றைய பரிசுகள் அனைத்தும் வெல்லப்பட்டன. நன்றி!', wait: 'இணைக்கிறது…', ai: 'மொழிபெயர்ப்புகள் AI மூலம் செய்யப்பட்டவை; தவறுகள் இருக்கலாம்.' }
};
