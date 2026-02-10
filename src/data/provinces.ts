export interface ProvinceDefinition {
  id: number;
  nameEn: string;
  nameTh: string;
  regionId: string;
  path: string; // SVG Path data
  centerX: number;
  centerY: number;
}

// Helper to create simple polygons (placeholder for complex shapes)
// In a real app, these would be precise GeoJSON -> SVG paths
const createHex = (x: number, y: number, r: number) => {
  return `M${x},${y-r} L${x+r*0.866},${y-r*0.5} L${x+r*0.866},${y+r*0.5} L${x},${y+r} L${x-r*0.866},${y+r*0.5} L${x-r*0.866},${y-r*0.5} Z`;
};

// Schematic representation of 77 provinces
// Coordinates are roughly aligned to the 600x1000 viewBox
export const THAI_PROVINCES: ProvinceDefinition[] = [
  // --- NORTH ---
  { id: 1, nameEn: 'Chiang Mai', nameTh: 'เชียงใหม่', regionId: 'north', path: "M100,50 L160,40 L180,100 L120,130 L80,100 Z", centerX: 130, centerY: 80 },
  { id: 2, nameEn: 'Chiang Rai', nameTh: 'เชียงราย', regionId: 'north', path: "M160,40 L220,30 L240,80 L200,90 L180,100 Z", centerX: 200, centerY: 60 },
  { id: 3, nameEn: 'Mae Hong Son', nameTh: 'แม่ฮ่องสอน', regionId: 'north', path: "M40,60 L80,50 L100,100 L80,160 L30,120 Z", centerX: 60, centerY: 100 },
  { id: 4, nameEn: 'Phayao', nameTh: 'พะเยา', regionId: 'north', path: "M200,90 L240,80 L250,120 L210,130 Z", centerX: 225, centerY: 105 },
  { id: 5, nameEn: 'Nan', nameTh: 'น่าน', regionId: 'north', path: "M240,80 L280,90 L270,160 L230,140 Z", centerX: 255, centerY: 115 },
  { id: 6, nameEn: 'Lamphun', nameTh: 'ลำพูน', regionId: 'north', path: createHex(140, 140, 15), centerX: 140, centerY: 140 },
  { id: 7, nameEn: 'Lampang', nameTh: 'ลำปาง', regionId: 'north', path: createHex(170, 150, 20), centerX: 170, centerY: 150 },
  { id: 8, nameEn: 'Phrae', nameTh: 'แพร่', regionId: 'north', path: createHex(200, 160, 18), centerX: 200, centerY: 160 },
  { id: 9, nameEn: 'Uttaradit', nameTh: 'อุตรดิตถ์', regionId: 'north', path: createHex(210, 190, 20), centerX: 210, centerY: 190 },

  // --- NORTHEAST (ISAN) ---
  { id: 10, nameEn: 'Loei', nameTh: 'เลย', regionId: 'northeast', path: createHex(260, 190, 25), centerX: 260, centerY: 190 },
  { id: 11, nameEn: 'Nong Khai', nameTh: 'หนองคาย', regionId: 'northeast', path: "M280,140 L350,130 L340,160 L290,170 Z", centerX: 310, centerY: 150 },
  { id: 12, nameEn: 'Bueng Kan', nameTh: 'บึงกาฬ', regionId: 'northeast', path: "M350,130 L400,140 L390,170 L340,160 Z", centerX: 370, centerY: 150 },
  { id: 13, nameEn: 'Nakhon Phanom', nameTh: 'นครพนม', regionId: 'northeast', path: createHex(440, 180, 20), centerX: 440, centerY: 180 },
  { id: 14, nameEn: 'Sakon Nakhon', nameTh: 'สกลนคร', regionId: 'northeast', path: createHex(400, 180, 22), centerX: 400, centerY: 180 },
  { id: 15, nameEn: 'Udon Thani', nameTh: 'อุดรธานี', regionId: 'northeast', path: createHex(330, 180, 25), centerX: 330, centerY: 180 },
  { id: 16, nameEn: 'Nong Bua Lamphu', nameTh: 'หนองบัวลำภู', regionId: 'northeast', path: createHex(290, 200, 15), centerX: 290, centerY: 200 },
  { id: 17, nameEn: 'Khon Kaen', nameTh: 'ขอนแก่น', regionId: 'northeast', path: createHex(340, 230, 25), centerX: 340, centerY: 230 },
  { id: 18, nameEn: 'Kalasin', nameTh: 'กาฬสินธุ์', regionId: 'northeast', path: createHex(380, 220, 18), centerX: 380, centerY: 220 },
  { id: 19, nameEn: 'Mukdahan', nameTh: 'มุกดาหาร', regionId: 'northeast', path: createHex(430, 220, 18), centerX: 430, centerY: 220 },
  { id: 20, nameEn: 'Chaiyaphum', nameTh: 'ชัยภูมิ', regionId: 'northeast', path: createHex(290, 250, 25), centerX: 290, centerY: 250 },
  { id: 21, nameEn: 'Maha Sarakham', nameTh: 'มหาสารคาม', regionId: 'northeast', path: createHex(380, 250, 18), centerX: 380, centerY: 250 },
  { id: 22, nameEn: 'Roi Et', nameTh: 'ร้อยเอ็ด', regionId: 'northeast', path: createHex(420, 250, 20), centerX: 420, centerY: 250 },
  { id: 23, nameEn: 'Yasothon', nameTh: 'ยโสธร', regionId: 'northeast', path: createHex(450, 260, 15), centerX: 450, centerY: 260 },
  { id: 24, nameEn: 'Amnat Charoen', nameTh: 'อำนาจเจริญ', regionId: 'northeast', path: createHex(480, 260, 15), centerX: 480, centerY: 260 },
  { id: 25, nameEn: 'Ubon Ratchathani', nameTh: 'อุบลราชธานี', regionId: 'northeast', path: "M450,280 L520,280 L540,330 L470,330 Z", centerX: 490, centerY: 300 },
  { id: 26, nameEn: 'Si Sa Ket', nameTh: 'ศรีสะเกษ', regionId: 'northeast', path: createHex(440, 310, 20), centerX: 440, centerY: 310 },
  { id: 27, nameEn: 'Surin', nameTh: 'สุรินทร์', regionId: 'northeast', path: createHex(400, 310, 20), centerX: 400, centerY: 310 },
  { id: 28, nameEn: 'Buriram', nameTh: 'บุรีรัมย์', regionId: 'northeast', path: createHex(360, 310, 20), centerX: 360, centerY: 310 },
  { id: 29, nameEn: 'Nakhon Ratchasima', nameTh: 'นครราชสีมา', regionId: 'northeast', path: "M280,300 L360,280 L360,340 L280,330 Z", centerX: 320, centerY: 310 },

  // --- CENTRAL + WEST ---
  { id: 30, nameEn: 'Sukhothai', nameTh: 'สุโขทัย', regionId: 'central', path: createHex(200, 230, 20), centerX: 200, centerY: 230 },
  { id: 31, nameEn: 'Phitsanulok', nameTh: 'พิษณุโลก', regionId: 'central', path: createHex(240, 230, 20), centerX: 240, centerY: 230 },
  { id: 32, nameEn: 'Phichit', nameTh: 'พิจิตร', regionId: 'central', path: createHex(230, 260, 15), centerX: 230, centerY: 260 },
  { id: 33, nameEn: 'Kamphaeng Phet', nameTh: 'กำแพงเพชร', regionId: 'central', path: createHex(190, 260, 20), centerX: 190, centerY: 260 },
  { id: 34, nameEn: 'Phetchabun', nameTh: 'เพชรบูรณ์', regionId: 'central', path: createHex(260, 260, 20), centerX: 260, centerY: 260 },
  { id: 35, nameEn: 'Nakhon Sawan', nameTh: 'นครสวรรค์', regionId: 'central', path: createHex(210, 290, 22), centerX: 210, centerY: 290 },
  { id: 36, nameEn: 'Uthai Thani', nameTh: 'อุทัยธานี', regionId: 'central', path: createHex(180, 300, 18), centerX: 180, centerY: 300 },
  { id: 37, nameEn: 'Chainat', nameTh: 'ชัยนาท', regionId: 'central', path: createHex(210, 320, 12), centerX: 210, centerY: 320 },
  { id: 38, nameEn: 'Sing Buri', nameTh: 'สิงห์บุรี', regionId: 'central', path: createHex(225, 330, 10), centerX: 225, centerY: 330 },
  { id: 39, nameEn: 'Lopburi', nameTh: 'ลพบุรี', regionId: 'central', path: createHex(250, 320, 18), centerX: 250, centerY: 320 },
  { id: 40, nameEn: 'Ang Thong', nameTh: 'อ่างทอง', regionId: 'central', path: createHex(225, 345, 10), centerX: 225, centerY: 345 },
  { id: 41, nameEn: 'Saraburi', nameTh: 'สระบุรี', regionId: 'central', path: createHex(260, 345, 15), centerX: 260, centerY: 345 },
  { id: 42, nameEn: 'Ayutthaya', nameTh: 'พระนครศรีอยุธยา', regionId: 'central', path: createHex(240, 360, 15), centerX: 240, centerY: 360 },
  { id: 43, nameEn: 'Nonthaburi', nameTh: 'นนทบุรี', regionId: 'central', path: createHex(240, 375, 8), centerX: 240, centerY: 375 },
  { id: 44, nameEn: 'Pathum Thani', nameTh: 'ปทุมธานี', regionId: 'central', path: createHex(255, 365, 10), centerX: 255, centerY: 365 },
  { id: 45, nameEn: 'Bangkok', nameTh: 'กรุงเทพมหานคร', regionId: 'central', path: "M245,390 L265,390 L265,375 L245,375 Z", centerX: 255, centerY: 382 }, // Special shape
  { id: 46, nameEn: 'Samut Prakan', nameTh: 'สมุทรปราการ', regionId: 'central', path: createHex(265, 395, 10), centerX: 265, centerY: 395 },
  { id: 47, nameEn: 'Nakhon Nayok', nameTh: 'นครนายก', regionId: 'central', path: createHex(280, 355, 12), centerX: 280, centerY: 355 },
  { id: 48, nameEn: 'Prachinburi', nameTh: 'ปราจีนบุรี', regionId: 'east', path: createHex(310, 370, 18), centerX: 310, centerY: 370 },
  { id: 49, nameEn: 'Sa Kaeo', nameTh: 'สระแก้ว', regionId: 'east', path: createHex(350, 380, 18), centerX: 350, centerY: 380 },
  { id: 50, nameEn: 'Chachoengsao', nameTh: 'ฉะเชิงเทรา', regionId: 'east', path: createHex(310, 395, 18), centerX: 310, centerY: 395 },
  { id: 51, nameEn: 'Chonburi', nameTh: 'ชลบุรี', regionId: 'east', path: createHex(310, 420, 18), centerX: 310, centerY: 420 },
  { id: 52, nameEn: 'Rayong', nameTh: 'ระยอง', regionId: 'east', path: createHex(310, 445, 15), centerX: 310, centerY: 445 },
  { id: 53, nameEn: 'Chanthaburi', nameTh: 'จันทบุรี', regionId: 'east', path: createHex(350, 440, 18), centerX: 350, centerY: 440 },
  { id: 54, nameEn: 'Trat', nameTh: 'ตราด', regionId: 'east', path: "M370,460 L400,470 L390,500 L370,490 Z", centerX: 380, centerY: 480 },

  // --- WEST ---
  { id: 55, nameEn: 'Tak', nameTh: 'ตาก', regionId: 'west', path: "M100,200 L160,220 L150,280 L90,260 Z", centerX: 125, centerY: 240 },
  { id: 56, nameEn: 'Kanchanaburi', nameTh: 'กาญจนบุรี', regionId: 'west', path: "M100,300 L160,320 L140,380 L80,350 Z", centerX: 120, centerY: 340 },
  { id: 57, nameEn: 'Suphan Buri', nameTh: 'สุพรรณบุรี', regionId: 'central', path: createHex(210, 350, 18), centerX: 210, centerY: 350 },
  { id: 58, nameEn: 'Nakhon Pathom', nameTh: 'นครปฐม', regionId: 'central', path: createHex(220, 370, 12), centerX: 220, centerY: 370 },
  { id: 59, nameEn: 'Samut Sakhon', nameTh: 'สมุทรสาคร', regionId: 'central', path: createHex(230, 390, 10), centerX: 230, centerY: 390 },
  { id: 60, nameEn: 'Samut Songkhram', nameTh: 'สมุทรสงคราม', regionId: 'central', path: createHex(215, 395, 8), centerX: 215, centerY: 395 },
  { id: 61, nameEn: 'Ratchaburi', nameTh: 'ราชบุรี', regionId: 'west', path: createHex(180, 380, 20), centerX: 180, centerY: 380 },
  { id: 62, nameEn: 'Phetchaburi', nameTh: 'เพชรบุรี', regionId: 'west', path: createHex(190, 420, 15), centerX: 190, centerY: 420 },
  { id: 63, nameEn: 'Prachuap Khiri Khan', nameTh: 'ประจวบคีรีขันธ์', regionId: 'west', path: "M160,450 L200,450 L190,550 L160,540 Z", centerX: 180, centerY: 500 },

  // --- SOUTH ---
  { id: 64, nameEn: 'Chumphon', nameTh: 'ชุมพร', regionId: 'south', path: createHex(170, 580, 20), centerX: 170, centerY: 580 },
  { id: 65, nameEn: 'Ranong', nameTh: 'ระนอง', regionId: 'south', path: createHex(140, 590, 15), centerX: 140, centerY: 590 },
  { id: 66, nameEn: 'Surat Thani', nameTh: 'สุราษฎร์ธานี', regionId: 'south', path: "M140,620 L200,610 L210,660 L130,650 Z", centerX: 170, centerY: 635 },
  { id: 67, nameEn: 'Phang Nga', nameTh: 'พังงา', regionId: 'south', path: createHex(130, 670, 15), centerX: 130, centerY: 670 },
  { id: 68, nameEn: 'Phuket', nameTh: 'ภูเก็ต', regionId: 'south', path: createHex(120, 700, 10), centerX: 120, centerY: 700 }, // Island
  { id: 69, nameEn: 'Krabi', nameTh: 'กระบี่', regionId: 'south', path: createHex(160, 690, 15), centerX: 160, centerY: 690 },
  { id: 70, nameEn: 'Nakhon Si Thammarat', nameTh: 'นครศรีธรรมราช', regionId: 'south', path: createHex(200, 680, 25), centerX: 200, centerY: 680 },
  { id: 71, nameEn: 'Trang', nameTh: 'ตรัง', regionId: 'south', path: createHex(170, 730, 18), centerX: 170, centerY: 730 },
  { id: 72, nameEn: 'Phatthalung', nameTh: 'พัทลุง', regionId: 'south', path: createHex(200, 730, 15), centerX: 200, centerY: 730 },
  { id: 73, nameEn: 'Satun', nameTh: 'สตูล', regionId: 'south', path: createHex(180, 770, 15), centerX: 180, centerY: 770 },
  { id: 74, nameEn: 'Songkhla', nameTh: 'สงขลา', regionId: 'south', path: createHex(230, 760, 20), centerX: 230, centerY: 760 },
  { id: 75, nameEn: 'Pattani', nameTh: 'ปัตตานี', regionId: 'south', path: createHex(260, 780, 15), centerX: 260, centerY: 780 },
  { id: 76, nameEn: 'Yala', nameTh: 'ยะลา', regionId: 'south', path: createHex(260, 810, 18), centerX: 260, centerY: 810 },
  { id: 77, nameEn: 'Narathiwat', nameTh: 'นราธิวาส', regionId: 'south', path: createHex(290, 800, 15), centerX: 290, centerY: 800 },
];
