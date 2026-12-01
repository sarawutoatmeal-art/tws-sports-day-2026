// Techawit School Sports Day 2026 - Master Schedule, Rules & Medal Breakdown

const SCHEDULE_PHASES = [
  { id: 'all', time: '08:00 – 12:15', titleTh: 'ตารางทั้งวัน (All Day)', titleEn: 'All Day Schedule', badge: '4 ชม. 15 นาที' },
  { id: '1', time: '08:00 – 08:50', titleTh: 'ช่วง 1: รวมพล & พิธีเปิด', titleEn: 'Phase 1: Assembly & Opening', badge: '3 รายการ' },
  { id: '2', time: '09:00 – 10:00', titleTh: 'ช่วง 2: กรีฑาลู่ (วิ่ง & ผลัด)', titleEn: 'Phase 2: Track Athletics', badge: '138 เหรียญ' },
  { id: '3', time: '10:00 – 10:35', titleTh: 'ช่วง 3: กีฬาคอร์ท (บอล/แชร์บอล/บาส)', titleEn: 'Phase 3: Court Team Sports', badge: '63 เหรียญ' },
  { id: '4', time: '10:35 – 11:50', titleTh: 'ช่วง 4: ครอบครัว & นัดพิเศษ', titleEn: 'Phase 4: Family & Special', badge: '7 กิจกรรม' },
  { id: '5', time: '11:55 – 12:15', titleTh: 'ช่วง 5: พิธีปิด & มอบถ้วย', titleEn: 'Phase 5: Closing Ceremony', badge: 'ถ้วยเกียรติยศ' }
];

const EVENT_SCHEDULE = [
  {
    phase: '1',
    phaseTitleTh: "ช่วงที่ 1: พิธีเปิดและรวมพลนักเรียน",
    phaseTitleEn: "Phase 1: Student Assembly & Grand Opening Ceremony",
    time: "08:00 – 08:20",
    callTime: "–",
    title: "Registration & Welcome",
    thaiTitle: "ลงทะเบียนผู้ปกครองและนักเรียน",
    category: "ceremony",
    location: "Main Gymnasium Entrance",
    description: "Parent and student check-in, kingdom sticker and wristband distribution, welcome drink stations.",
    highlight: false
  },
  {
    phase: '1',
    phaseTitleTh: "ช่วงที่ 1: พิธีเปิดและรวมพลนักเรียน",
    phaseTitleEn: "Phase 1: Student Assembly & Grand Opening Ceremony",
    time: "08:20 – 08:30",
    callTime: "08:15",
    title: "Kingdom Assembly",
    thaiTitle: "นักเรียนและครูรวมตามสี ณ โรงยิม",
    category: "ceremony",
    location: "Main Gymnasium Arena",
    description: "Students and teachers assemble by kingdom colors (Amethyst, Crimson, Golden, Jade) in full uniform.",
    highlight: false
  },
  {
    phase: '1',
    phaseTitleTh: "ช่วงที่ 1: พิธีเปิดและรวมพลนักเรียน",
    phaseTitleEn: "Phase 1: Student Assembly & Grand Opening Ceremony",
    time: "08:30 – 08:50",
    callTime: "08:25",
    title: "Grand Opening Ceremony",
    thaiTitle: "พิธีเปิด ประธานกล่าวเปิด ถ่ายภาพทีม และอบอุ่นร่างกาย",
    category: "ceremony",
    location: "Center Stage & Court",
    description: "Arrival of flags, royal kingdom fanfare, Chairman's opening speech, official team photographs, and school-wide warm-up.",
    highlight: true
  },
  {
    phase: '2',
    phaseTitleTh: "ช่วงที่ 2: กรีฑาลู่ วิ่ง 30 เมตร (22 Heats) & ผลัด 6×30ม.",
    phaseTitleEn: "Phase 2: Track Athletics (30m Sprint 22 Heats & 6x30m Relays)",
    time: "09:00 – 09:45",
    callTime: "08:50",
    eventCode: "Events #1–22",
    title: "30-Meter Sprint (G1–G6)",
    thaiTitle: "วิ่ง 30 เมตร G1–G6 รวม 22 รอบ",
    category: "track",
    location: "Main Sprint Track (Lanes 1–4)",
    description: "Individual sprint heats for Grades 1–6 (Boys & Girls). Every heat is a medal race: 1st Gold, 2nd Silver, 3rd Bronze. Total 22 heats, 88 runner slots.",
    rules: "1 runner per color per heat. False start warning on 1st offense, disqualified on 2nd. Runners must remain in assigned lane.",
    medals: "22 Gold, 22 Silver, 22 Bronze (66 Medals)",
    highlight: true
  },
  {
    phase: '2',
    phaseTitleTh: "ช่วงที่ 2: กรีฑาลู่ วิ่ง 30 เมตร (22 Heats) & ผลัด 6×30ม.",
    phaseTitleEn: "Phase 2: Track Athletics (30m Sprint 22 Heats & 6x30m Relays)",
    time: "09:45 – 10:00",
    callTime: "09:35",
    eventCode: "Events #25–28",
    title: "6 × 30m Shuttle Relay",
    thaiTitle: "วิ่งผลัด 6 × 30 เมตร รวม 4 รายการ",
    category: "track",
    location: "Main Sprint Track",
    description: "4 divisions: G1-G3 Boys, G1-G3 Girls, G4-G6 Boys, G4-G6 Girls. 6 runners per team (2 per grade level). Each athlete sprints 30m with baton exchange (Total 180m).",
    rules: "Baton must be passed cleanly within exchange zone. Dropped batons must be retrieved by the runner who dropped it.",
    medals: "24 Gold, 24 Silver, 24 Bronze (72 Medals)",
    highlight: true
  },
  {
    phase: '3',
    phaseTitleTh: "ช่วงที่ 3: กีฬาคอร์ท ฟุตบอลแบ่งเซต 9 คน, แชร์บอล, บาสเกตบอล 3×3",
    phaseTitleEn: "Phase 3: Court Team Sports (Football Split-Squad 9, Chairball, Basketball 3x3)",
    time: "10:00 – 10:15",
    callTime: "09:50",
    eventCode: "Events #29–30",
    title: "Football Split-Squad Championship (G3–G6)",
    thaiTitle: "ฟุตบอลแบ่งเซต G3–G6 ชิงอันดับ 3 และ 1",
    category: "court",
    location: "Gymnasium Field Court",
    description: "9 players per team (4 players G3–G4, 4 players G5–G6, and 1 Goalkeeper from Higher Grade). 1st half (4 mins): G3–G4 squad; 2nd half (4 mins): G5–G6 squad. Goalkeeper plays full 8 minutes without substituting. Immediate penalty shootout if tied at full time.",
    rules: "4 mins 1st set (G3–G4, 4 players) + 4 mins 2nd set (G5–G6, 4 players). 1 Goalkeeper (G5–G6 only) plays the entire match without substitution. No offside. Kick-ins instead of throw-ins. Tied matches proceed directly to sudden-death penalty shootout.",
    medals: "9 Gold, 9 Silver, 9 Bronze (27 Medals)",
    highlight: false
  },
  {
    phase: '3',
    phaseTitleTh: "ช่วงที่ 3: กีฬาคอร์ท ฟุตบอลแบ่งเซต 9 คน, แชร์บอล, บาสเกตบอล 3×3",
    phaseTitleEn: "Phase 3: Court Team Sports (Football Split-Squad 9, Chairball, Basketball 3x3)",
    time: "10:15 – 10:25",
    callTime: "10:05",
    eventCode: "Events #31–32",
    title: "Chairball (G1–G2 Dual Courts)",
    thaiTitle: "แชร์บอล G1–G2 ชิงอันดับ 1 และ 3 พร้อมกัน",
    category: "court",
    location: "Courts A & B",
    description: "6 players per team (5 on court + 1 basket holder). Both 3rd place and Championship matches played simultaneously across two courts. 6 minutes continuous play.",
    rules: "No dribbling or walking with the ball. Defenders must stay at least 1 meter away from chair holder. Safe soft-touch ball used.",
    medals: "6 Gold, 6 Silver, 6 Bronze (18 Medals)",
    highlight: false
  },
  {
    phase: '3',
    phaseTitleTh: "ช่วงที่ 3: กีฬาคอร์ท ฟุตบอลแบ่งเซต 9 คน, แชร์บอล, บาสเกตบอล 3×3",
    phaseTitleEn: "Phase 3: Court Team Sports (Football Split-Squad 9, Chairball, Basketball 3x3)",
    time: "10:25 – 10:35",
    callTime: "10:15",
    eventCode: "Events #33–34",
    title: "Basketball 3×3 (Dual Courts)",
    thaiTitle: "บาส 3 × 3 ชิงอันดับ 1 และ 3 พร้อมกัน",
    category: "court",
    location: "Courts A & B",
    description: "Junior squad (G3–G4, 3 players) plays first 3 minutes; Senior squad (G5–G6, 3 players) plays final 3 minutes. Total 6 minutes continuous running score.",
    rules: "Continuous score tally between squads. Top 3 teams receive medals for all 6 squad members.",
    medals: "6 Gold, 6 Silver, 6 Bronze (18 Medals)",
    highlight: false
  },
  {
    phase: '4',
    phaseTitleTh: "ช่วงที่ 4: เกมสายสัมพันธ์ครอบครัว & นัดพิเศษครู-ผู้ปกครอง",
    phaseTitleEn: "Phase 4: Family Fellowship Games & Special Exhibition Showdowns",
    time: "10:35 – 10:45",
    callTime: "10:25",
    eventCode: "Event #35",
    title: "Family Game: Fastball Throwing",
    thaiTitle: "Fastball Throwing ทั้ง 4 สี",
    category: "family",
    location: "Central Arena",
    description: "All 4 kingdoms compete simultaneously. Per color: 12 students (2 from each grade G1–G6) + 1 parent holding giant basket. 1 minute 30 seconds time limit.",
    rules: "Soft balls only. Students throw sequentially from age-adjusted markings. Parent catches in basket without stepping outside catcher ring.",
    rewards: "Sweet snack treat hamper & Kingdom Spirit points",
    highlight: false
  },
  {
    phase: '4',
    phaseTitleTh: "ช่วงที่ 4: เกมสายสัมพันธ์ครอบครัว & นัดพิเศษครู-ผู้ปกครอง",
    phaseTitleEn: "Phase 4: Family Fellowship Games & Special Exhibition Showdowns",
    time: "10:45 – 10:55",
    callTime: "10:35",
    eventCode: "Event #36",
    title: "Family Game: Hula Hoop Relay",
    thaiTitle: "Hula Hoop Relay ทั้ง 4 สี",
    category: "family",
    location: "Central Arena",
    description: "Per color: 6 students (1 from each grade G1–G6) alternating in line with 6 parents (Total 12 members per color). Passing hoop without letting go of hands. 1 min 30 sec.",
    rules: "Hands must stay linked. Hoop passes over head and under feet. If grip breaks, hoop returns to previous participant.",
    rewards: "Kingdom Spirit ribbons & snack hamper",
    highlight: false
  },
  {
    phase: '4',
    phaseTitleTh: "ช่วงที่ 4: เกมสายสัมพันธ์ครอบครัว & นัดพิเศษครู-ผู้ปกครอง",
    phaseTitleEn: "Phase 4: Family Fellowship Games & Special Exhibition Showdowns",
    time: "10:55 – 11:05",
    callTime: "10:45",
    eventCode: "Event #37",
    title: "Family Relay: 3-Legged Race (Junior)",
    thaiTitle: "Family Relay เดิน 3 ขา รุ่นเล็ก (G1–G3)",
    category: "family",
    location: "Sprint Track",
    description: "Junior Division (G1–G3): 3 student-parent pairs per kingdom (Total 12 pairs across 4 colors). Shuttle relay style with soft velcro bands.",
    rules: "Walking pace only (no sprint leaping). Next pair departs only after previous pair crosses finish boundary.",
    rewards: "Junior Family Champ Medals & snack hamper",
    highlight: false
  },
  {
    phase: '4',
    phaseTitleTh: "ช่วงที่ 4: เกมสายสัมพันธ์ครอบครัว & นัดพิเศษครู-ผู้ปกครอง",
    phaseTitleEn: "Phase 4: Family Fellowship Games & Special Exhibition Showdowns",
    time: "11:05 – 11:15",
    callTime: "10:55",
    eventCode: "Event #38",
    title: "Family Relay: 3-Legged Race (Senior)",
    thaiTitle: "Family Relay เดิน 3 ขา รุ่นโต (G4–G6)",
    category: "family",
    location: "Sprint Track",
    description: "Senior Division (G4–G6): 3 student-parent pairs per kingdom (Total 12 pairs across 4 colors). Shuttle relay style.",
    rules: "Soft velcro ankle wraps. Fast walking only; if a pair loses balance, stop and re-adjust before continuing.",
    rewards: "Senior Family Champ Medals & snack hamper",
    highlight: false
  },
  {
    phase: '4',
    phaseTitleTh: "ช่วงที่ 4: เกมสายสัมพันธ์ครอบครัว & นัดพิเศษครู-ผู้ปกครอง",
    phaseTitleEn: "Phase 4: Family Fellowship Games & Special Exhibition Showdowns",
    time: "11:15 – 11:25",
    callTime: "11:05",
    eventCode: "Special #38B",
    title: "Special Match: Moms vs Kids Chairball",
    thaiTitle: "แชร์บอล คุณแม่ vs ทีมลูก",
    category: "special",
    location: "Court A",
    description: "Mother All-Stars (6 Moms) vs Student All-Stars (8 Students). 6 minutes match with giant floor basket and ultra-soft ball.",
    rules: "Non-contact exhibition match. No ball stripping from hands. Basket holder stands safely on ground (no chair standing).",
    rewards: "Commemorative certificates & huge cheers",
    highlight: true
  },
  {
    phase: '4',
    phaseTitleTh: "ช่วงที่ 4: เกมสายสัมพันธ์ครอบครัว & นัดพิเศษครู-ผู้ปกครอง",
    phaseTitleEn: "Phase 4: Family Fellowship Games & Special Exhibition Showdowns",
    time: "11:25 – 11:35",
    callTime: "11:15",
    eventCode: "Special #39",
    title: "Special Match: Dads vs Kids Giant Soccer",
    thaiTitle: "ฟุตบอลยักษ์ คุณพ่อ vs ทีมลูก",
    category: "special",
    location: "Field Court",
    description: "Father All-Stars (5 Dads) vs Student All-Stars (7 Students). 6 minutes friendly match played with a massive oversized soft soccer ball.",
    rules: "Speed-walking only for dads; no hard kicking or slide tackles. Fun-first, comedy-filled match!",
    rewards: "Dad of the Day trophies & sweet treats",
    highlight: true
  },
  {
    phase: '4',
    phaseTitleTh: "ช่วงที่ 4: เกมสายสัมพันธ์ครอบครัว & นัดพิเศษครู-ผู้ปกครอง",
    phaseTitleEn: "Phase 4: Family Fellowship Games & Special Exhibition Showdowns",
    time: "11:35 – 11:50",
    callTime: "11:25",
    eventCode: "Special #40–41",
    title: "Exhibition: Giant Volleyball Clashes",
    thaiTitle: "วอลเลย์บอลยักษ์ แม่ vs ครูหญิง แล้วพ่อ vs ครูชาย",
    category: "special",
    location: "Volleyball Court",
    description: "Two 5-minute showdowns: Match 1 (#40): Moms vs Female Teachers (6 vs 6); Match 2 (#41): Dads vs Male Teachers (6 vs 6). Giant lightweight beach ball.",
    rules: "Catch and toss allowed. Must pass to at least 1 teammate before sending ball over net. 3-second hold limit. No jumping spikes.",
    rewards: "Teacher-Parent Fellowship trophy",
    highlight: true
  },
  {
    phase: '5',
    phaseTitleTh: "ช่วงที่ 5: พิธีปิดและมอบถ้วยรางวัลเกียรติยศ",
    phaseTitleEn: "Phase 5: Grand Closing Ceremony & Championship Trophies",
    time: "11:55 – 12:15",
    callTime: "11:55",
    title: "Grand Closing Ceremony & Trophies",
    thaiTitle: "พิธีปิด และพิธีมอบถ้วยรางวัลเกียรติยศ",
    category: "ceremony",
    location: "Center Stage",
    description: "Parade of champions, awarding of the Kingdom Games Overall Champions Cup, Cheering Spirit Award, Thank-you address by School Administration.",
    rules: "All students and teachers return to their Kingdom seating zones for final photo and award celebrations.",
    highlight: true
  }
];

const MEDAL_STATS = [
  { sport: "30-Meter Sprint", gold: 22, silver: 22, bronze: 22, total: 66, note: "G1–G5 (4 heats/grade) + G6 (2 heats) = 22 heats" },
  { sport: "6 × 30m Shuttle Relay", gold: 24, silver: 24, bronze: 24, total: 72, note: "4 divisions × 6 runners per team" },
  { sport: "Football Split-Squad (G3–G6)", gold: 9, silver: 9, bronze: 9, total: 27, note: "Top 3 teams (9 squad members: 4 G3-G4 + 4 G5-G6 + 1 GK)" },
  { sport: "Chairball (G1–G2)", gold: 6, silver: 6, bronze: 6, total: 18, note: "Top 3 teams (6 squad members each including basket holder)" },
  { sport: "Basketball 3×3 (G3–G6)", gold: 6, silver: 6, bronze: 6, total: 18, note: "Top 3 teams (6 squad members each)" }
];

const TOTAL_MEDALS = {
  gold: 67,
  silver: 67,
  bronze: 67,
  overall: 201
};

// Complete Line-by-Line Master Table of All 41 Activities (From 1st Sprint Race #1 to Final Closing #41)
// Structure per row: Roll Call -> Activity/Competition -> Awarding
const MASTER_ALL_ACTIVITIES_TIMELINE = [
  // Track: 30m Sprint (22 Heats: #1 - #22)
  { order: 1,  code: "E01", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.1 ชาย (Heat 1)",  titleEn: "30m Sprint — G1 Boys (Heat 1)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 2,  code: "E02", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.1 ชาย (Heat 2)",  titleEn: "30m Sprint — G1 Boys (Heat 2)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 3,  code: "E03", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.1 หญิง (Heat 1)", titleEn: "30m Sprint — G1 Girls (Heat 1)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 4,  code: "E04", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.1 หญิง (Heat 2)", titleEn: "30m Sprint — G1 Girls (Heat 2)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 5,  code: "E05", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.2 ชาย (Heat 1)",  titleEn: "30m Sprint — G2 Boys (Heat 1)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 6,  code: "E06", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.2 ชาย (Heat 2)",  titleEn: "30m Sprint — G2 Boys (Heat 2)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 7,  code: "E07", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.2 หญิง (Heat 1)", titleEn: "30m Sprint — G2 Girls (Heat 1)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 8,  code: "E08", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.2 หญิง (Heat 2)", titleEn: "30m Sprint — G2 Girls (Heat 2)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 9,  code: "E09", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.3 ชาย (Heat 1)",  titleEn: "30m Sprint — G3 Boys (Heat 1)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 10, code: "E10", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.3 ชาย (Heat 2)",  titleEn: "30m Sprint — G3 Boys (Heat 2)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 11, code: "E11", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.3 หญิง (Heat 1)", titleEn: "30m Sprint — G3 Girls (Heat 1)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 12, code: "E12", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.3 หญิง (Heat 2)", titleEn: "30m Sprint — G3 Girls (Heat 2)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 13, code: "E13", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.4 ชาย (Heat 1)",  titleEn: "30m Sprint — G4 Boys (Heat 1)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 14, code: "E14", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.4 ชาย (Heat 2)",  titleEn: "30m Sprint — G4 Boys (Heat 2)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 15, code: "E15", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.4 หญิง (Heat 1)", titleEn: "30m Sprint — G4 Girls (Heat 1)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 16, code: "E16", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.4 หญิง (Heat 2)", titleEn: "30m Sprint — G4 Girls (Heat 2)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 17, code: "E17", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.5 ชาย (Heat 1)",  titleEn: "30m Sprint — G5 Boys (Heat 1)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 18, code: "E18", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.5 ชาย (Heat 2)",  titleEn: "30m Sprint — G5 Boys (Heat 2)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 19, code: "E19", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.5 หญิง (Heat 1)", titleEn: "30m Sprint — G5 Girls (Heat 1)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 20, code: "E20", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.5 หญิง (Heat 2)", titleEn: "30m Sprint — G5 Girls (Heat 2)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 21, code: "E21", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.6 ชาย (Heat 1)",  titleEn: "30m Sprint — G6 Boys (Heat 1)",  venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 22, code: "E22", phase: "2", category: "sprint",  rollCall: "08:50", time: "09:00 – 09:45", titleTh: "วิ่ง 30 เมตร ป.6 หญิง (Heat 1)", titleEn: "30m Sprint — G6 Girls (Heat 1)", venue: "ลู่วิ่งหลัก (Track)", quota: "1 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },

  // Track: 6x30m Shuttle Relays (4 Events: #23 - #26)
  { order: 23, code: "E23", phase: "2", category: "relay",   rollCall: "09:35", time: "09:45 – 10:00", titleTh: "วิ่งผลัด 6×30 ม. รุ่นเล็ก ชาย (ป.1–ป.3)",   titleEn: "6×30m Shuttle Relay — G1–G3 Boys",  venue: "ลู่วิ่งหลัก (Track)", quota: "6 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 24, code: "E24", phase: "2", category: "relay",   rollCall: "09:35", time: "09:45 – 10:00", titleTh: "วิ่งผลัด 6×30 ม. รุ่นเล็ก หญิง (ป.1–ป.3)",  titleEn: "6×30m Shuttle Relay — G1–G3 Girls", venue: "ลู่วิ่งหลัก (Track)", quota: "6 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 25, code: "E25", phase: "2", category: "relay",   rollCall: "09:35", time: "09:45 – 10:00", titleTh: "วิ่งผลัด 6×30 ม. รุ่นโต ชาย (ป.4–ป.6)",    titleEn: "6×30m Shuttle Relay — G4–G6 Boys",  venue: "ลู่วิ่งหลัก (Track)", quota: "6 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 26, code: "E26", phase: "2", category: "relay",   rollCall: "09:35", time: "09:45 – 10:00", titleTh: "วิ่งผลัด 6×30 ม. รุ่นโต หญิง (ป.4–ป.6)",   titleEn: "6×30m Shuttle Relay — G4–G6 Girls", venue: "ลู่วิ่งหลัก (Track)", quota: "6 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },

  // Court Sports: Football, Chairball, Basketball (6 Matches: #27 - #32)
  { order: 27, code: "E27A", phase: "3", category: "court",  rollCall: "09:50", time: "10:00 – 10:08", titleTh: "ฟุตบอลแบ่งเซต ป.3–ป.6 (ชิงอันดับ 3)",       titleEn: "Football Split-Squad (3rd Place Match)",   venue: "สนามโรงยิม (Gym Field)", quota: "9 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 28, code: "E27B", phase: "3", category: "court",  rollCall: "09:50", time: "10:08 – 10:15", titleTh: "ฟุตบอลแบ่งเซต ป.3–ป.6 (ชิงชนะเลิศ)",        titleEn: "Football Split-Squad (Championship Final)", venue: "สนามโรงยิม (Gym Field)", quota: "9 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 29, code: "E28A", phase: "3", category: "court",  rollCall: "10:05", time: "10:15 – 10:25", titleTh: "แชร์บอล ป.1–ป.2 (ชิงอันดับ 3 • สนาม B)",    titleEn: "Primary Chairball G1–G2 (3rd Place • Court B)", venue: "สนาม B (Court B)", quota: "6 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 30, code: "E28B", phase: "3", category: "court",  rollCall: "10:05", time: "10:15 – 10:25", titleTh: "แชร์บอล ป.1–ป.2 (ชิงชนะเลิศ • สนาม A)",     titleEn: "Primary Chairball G1–G2 (Final • Court A)", venue: "สนาม A (Court A)", quota: "6 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 31, code: "E29A", phase: "3", category: "court",  rollCall: "10:15", time: "10:25 – 10:35", titleTh: "บาสเกตบอล 3×3 ป.3–ป.6 (ชิงอันดับ 3 • สนาม B)", titleEn: "Basketball 3×3 Split-Squad (3rd Place • Court B)", venue: "สนาม B (Court B)", quota: "6 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 32, code: "E29B", phase: "3", category: "court",  rollCall: "10:15", time: "10:25 – 10:35", titleTh: "บาสเกตบอล 3×3 ป.3–ป.6 (ชิงชนะเลิศ • สนาม A)",  titleEn: "Basketball 3×3 Split-Squad (Final • Court A)", venue: "สนาม A (Court A)", quota: "6 คน/สี", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },

  // Family Games (4 Events: #33 - #36)
  { order: 33, code: "E31", phase: "4", category: "family",  rollCall: "10:25", time: "10:35 – 10:45", titleTh: "เกมครอบครัว: Fastball Throwing (ทั้ง 4 สี)",   titleEn: "Family Game: Fastball Throwing (All 4 Houses)", venue: "สนามกลาง (Central Arena)", quota: "เด็ก 12 + ผปค. 1", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 34, code: "E32", phase: "4", category: "family",  rollCall: "10:35", time: "10:45 – 10:55", titleTh: "เกมครอบครัว: Hula Hoop Relay (ทั้ง 4 สี)",     titleEn: "Family Game: Hula Hoop Relay (All 4 Houses)",   venue: "สนามกลาง (Central Arena)", quota: "เด็ก 6 + ผปค. 6",  awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 35, code: "E33", phase: "4", category: "family",  rollCall: "10:45", time: "10:55 – 11:05", titleTh: "เกมครอบครัว: เดิน 3 ขา รุ่นเล็ก (ป.1–ป.3)",    titleEn: "Family Relay: 3-Legged Race (Junior G1–G3)",    venue: "ลู่วิ่งหลัก (Track)",       quota: "3 คู่/สี",          awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 36, code: "E34", phase: "4", category: "family",  rollCall: "10:55", time: "11:05 – 11:15", titleTh: "เกมครอบครัว: เดิน 3 ขา รุ่นโต (ป.4–ป.6)",     titleEn: "Family Relay: 3-Legged Race (Senior G4–G6)",    venue: "ลู่วิ่งหลัก (Track)",       quota: "3 คู่/สี",          awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },

  // Special Exhibition Matches (4 Matches: #37 - #40)
  { order: 37, code: "S01", phase: "4", category: "special", rollCall: "11:05", time: "11:15 – 11:25", titleTh: "แมตช์พิเศษ: แชร์บอล คุณแม่ vs ทีมลูก",         titleEn: "Special Match: Moms vs Kids Chairball",         venue: "สนาม A (Court A)",        quota: "All-Stars", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 38, code: "S02", phase: "4", category: "special", rollCall: "11:15", time: "11:25 – 11:35", titleTh: "แมตช์พิเศษ: ฟุตบอลยักษ์ คุณพ่อ vs ทีมลูก",      titleEn: "Special Match: Dads vs Kids Giant Soccer",      venue: "สนามโรงยิม (Gym Field)",  quota: "All-Stars", awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 39, code: "S03", phase: "4", category: "special", rollCall: "11:25", time: "11:35 – 11:42", titleTh: "แมตช์พิเศษ: วอลเลย์บอลยักษ์ คุณแม่ vs ครูหญิง", titleEn: "Special Match: Moms vs Female Teachers Volley", venue: "สนามวอลเลย์บอล (Volley)", quota: "6 vs 6",    awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },
  { order: 40, code: "S04", phase: "4", category: "special", rollCall: "11:25", time: "11:42 – 11:50", titleTh: "แมตช์พิเศษ: วอลเลย์บอลยักษ์ คุณพ่อ vs ครูชาย",  titleEn: "Special Match: Dads vs Male Teachers Volley",   venue: "สนามวอลเลย์บอล (Volley)", quota: "6 vs 6",    awardingTh: "Awarding (เวที)", awardingEn: "Awarding (Stage)" },

  // Closing Ceremony (#41)
  { order: 41, code: "END", phase: "5", category: "ceremony", rollCall: "11:50", time: "11:55 – 12:15", titleTh: "พิธีปิด และมอบถ้วยรางวัลเกียรติยศรวม 4 สี",     titleEn: "Grand Closing Ceremony & Overall Championship Trophies", venue: "เวทีหลัก (Main Stage)", quota: "ทุกสี", awardingTh: "Trophy Awarding", awardingEn: "Trophy Awarding" }
];

if (typeof window !== 'undefined') {
  window.SCHEDULE_PHASES = SCHEDULE_PHASES;
  window.EVENT_SCHEDULE = EVENT_SCHEDULE;
  window.MEDAL_STATS = MEDAL_STATS;
  window.TOTAL_MEDALS = TOTAL_MEDALS;
  window.MASTER_ALL_ACTIVITIES_TIMELINE = MASTER_ALL_ACTIVITIES_TIMELINE;
}

if (typeof module !== 'undefined') {
  module.exports = { SCHEDULE_PHASES, EVENT_SCHEDULE, MEDAL_STATS, TOTAL_MEDALS, MASTER_ALL_ACTIVITIES_TIMELINE };
}
