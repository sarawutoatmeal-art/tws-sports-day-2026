// Techawit School Sports Day 2026 - Event-First Quota Registration Module
// Focused Slot-Based Athlete Registration with Soft Validation (Red Warning Indicators) & Full Bilingual Support

const EVENT_REG_STATE = {
  selectedColor: 'Green', // Default to Green (Jade Dynasty)
  selectedCategory: 'all', // Default to complete sequential overview ('all', 'sprint', 'relay', 'football', 'chairball', 'basketball', 'family', 'special')
  searchQuery: '',
  activeModalEventCode: null,
  activeModalSlotIndex: null,
  modalSearchQuery: '',
  modalFilterMode: 'all' // 'all', 'eligible_only', 'zero_events'
};

// 36 Comprehensive Competition Events with Complete Rules & Exact Locked Quotas
const EVENT_REGISTRATION_CONFIG = [
  // ==========================================
  // 1. 30-Meter Sprint Heats (E01 to E22)
  // ==========================================
  {
    code: "E01", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.1 ชาย Heat 1", titleEn: "30m Sprint G1 Boys Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก (Main Sprint Track)",
    minGrade: 1, maxGrade: 1, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.1 ชาย • โควตาสีละ 1 คน • ห้ามฟาวล์ออกตัวเกิน 1 ครั้ง",
    rulesEn: "G1 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense • Stay in assigned lane",
    recommendedClass: "G1 Giraffe (ห้อง 1)", recommendedClassEn: "G1 Giraffe (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E02", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.1 ชาย Heat 2", titleEn: "30m Sprint G1 Boys Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 1, maxGrade: 1, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.1 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G1 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G1 Hippo (ห้อง 2)", recommendedClassEn: "G1 Hippo (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },
  {
    code: "E03", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.1 หญิง Heat 1", titleEn: "30m Sprint G1 Girls Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 1, maxGrade: 1, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.1 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G1 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G1 Giraffe (ห้อง 1)", recommendedClassEn: "G1 Giraffe (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E04", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.1 หญิง Heat 2", titleEn: "30m Sprint G1 Girls Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 1, maxGrade: 1, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.1 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G1 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G1 Hippo (ห้อง 2)", recommendedClassEn: "G1 Hippo (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },

  // Grade 2 Heats
  {
    code: "E05", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.2 ชาย Heat 1", titleEn: "30m Sprint G2 Boys Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 2, maxGrade: 2, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.2 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G2 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G2 Zebra (ห้อง 1)", recommendedClassEn: "G2 Zebra (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E06", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.2 ชาย Heat 2", titleEn: "30m Sprint G2 Boys Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 2, maxGrade: 2, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.2 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G2 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G2 Rhino (ห้อง 2)", recommendedClassEn: "G2 Rhino (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },
  {
    code: "E07", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.2 หญิง Heat 1", titleEn: "30m Sprint G2 Girls Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 2, maxGrade: 2, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.2 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G2 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G2 Zebra (ห้อง 1)", recommendedClassEn: "G2 Zebra (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E08", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.2 หญิง Heat 2", titleEn: "30m Sprint G2 Girls Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 2, maxGrade: 2, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.2 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G2 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G2 Rhino (ห้อง 2)", recommendedClassEn: "G2 Rhino (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },

  // Grade 3 Heats
  {
    code: "E09", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.3 ชาย Heat 1", titleEn: "30m Sprint G3 Boys Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 3, maxGrade: 3, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.3 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G3 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G3 Eagle (ห้อง 1)", recommendedClassEn: "G3 Eagle (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E10", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.3 ชาย Heat 2", titleEn: "30m Sprint G3 Boys Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 3, maxGrade: 3, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.3 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G3 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G3 Falcon (ห้อง 2)", recommendedClassEn: "G3 Falcon (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },
  {
    code: "E11", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.3 หญิง Heat 1", titleEn: "30m Sprint G3 Girls Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 3, maxGrade: 3, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.3 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G3 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G3 Eagle (ห้อง 1)", recommendedClassEn: "G3 Eagle (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E12", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.3 หญิง Heat 2", titleEn: "30m Sprint G3 Girls Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 3, maxGrade: 3, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.3 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G3 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G3 Falcon (ห้อง 2)", recommendedClassEn: "G3 Falcon (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },

  // Grade 4 Heats
  {
    code: "E13", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.4 ชาย Heat 1", titleEn: "30m Sprint G4 Boys Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 4, maxGrade: 4, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.4 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G4 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G4 Leopard (ห้อง 1)", recommendedClassEn: "G4 Leopard (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E14", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.4 ชาย Heat 2", titleEn: "30m Sprint G4 Boys Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 4, maxGrade: 4, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.4 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G4 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G4 Panther (ห้อง 2)", recommendedClassEn: "G4 Panther (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },
  {
    code: "E15", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.4 หญิง Heat 1", titleEn: "30m Sprint G4 Girls Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 4, maxGrade: 4, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.4 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G4 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G4 Leopard (ห้อง 1)", recommendedClassEn: "G4 Leopard (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E16", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.4 หญิง Heat 2", titleEn: "30m Sprint G4 Girls Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 4, maxGrade: 4, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.4 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G4 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G4 Panther (ห้อง 2)", recommendedClassEn: "G4 Panther (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },

  // Grade 5 Heats
  {
    code: "E17", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.5 ชาย Heat 1", titleEn: "30m Sprint G5 Boys Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 5, maxGrade: 5, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.5 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G5 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G5 Liger (ห้อง 1)", recommendedClassEn: "G5 Liger (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E18", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.5 ชาย Heat 2", titleEn: "30m Sprint G5 Boys Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 5, maxGrade: 5, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.5 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G5 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G5 Jaguar (ห้อง 2)", recommendedClassEn: "G5 Jaguar (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },
  {
    code: "E19", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.5 หญิง Heat 1", titleEn: "30m Sprint G5 Girls Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 5, maxGrade: 5, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.5 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G5 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G5 Liger (ห้อง 1)", recommendedClassEn: "G5 Liger (Room 1)",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1 - ห้อง 1)"
  },
  {
    code: "E20", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 2,
    title: "วิ่ง 30 ม. ป.5 หญิง Heat 2", titleEn: "30m Sprint G5 Girls Heat 2",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 5, maxGrade: 5, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.5 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G5 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G5 Jaguar (ห้อง 2)", recommendedClassEn: "G5 Jaguar (Room 2)",
    standardEventName: "30m Sprint Heat 2 (วิ่ง 30 ม. Heat 2 - ห้อง 2)"
  },

  // Grade 6 Heats
  {
    code: "E21", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.6 ชาย Heat 1", titleEn: "30m Sprint G6 Boys Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 6, maxGrade: 6, gender: "Boy", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.6 ชาย • โควตาสีละ 1 คน",
    rulesEn: "G6 Boys only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G6 Phoenix", recommendedClassEn: "G6 Phoenix",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1)"
  },
  {
    code: "E22", category: "sprint", categoryLabel: "วิ่ง 30 ม. (เดี่ยว)", heat: 1,
    title: "วิ่ง 30 ม. ป.6 หญิง Heat 1", titleEn: "30m Sprint G6 Girls Heat 1",
    time: "09:00 – 09:45", callTime: "08:50", location: "ลู่วิ่งหลัก",
    minGrade: 6, maxGrade: 6, gender: "Girl", quota: 1,
    medals: "ชิงเหรียญทอง เงิน ทองแดง ประจำรอบทันที",
    medalsEn: "Direct medal heat: 1st Gold, 2nd Silver, 3rd Bronze (3 Medals)",
    rules: "เฉพาะ ป.6 หญิง • โควตาสีละ 1 คน",
    rulesEn: "G6 Girls only • 1 runner per house • 1 false-start warning, disqualified on 2nd offense",
    recommendedClass: "G6 Phoenix", recommendedClassEn: "G6 Phoenix",
    standardEventName: "30m Sprint Heat 1 (วิ่ง 30 ม. Heat 1)"
  },

  // ==========================================
  // 2. 6x30m Shuttle Relays (E23 to E26)
  // ==========================================
  {
    code: "E23", category: "relay", categoryLabel: "วิ่งผลัด (Relay)",
    title: "วิ่งผลัด 6×30 ม. รุ่นเล็ก ชาย (ป.1–ป.3)", titleEn: "6x30m Relay G1–G3 Boys",
    time: "09:45 – 10:00", callTime: "09:35", location: "ลู่วิ่งหลัก",
    minGrade: 1, maxGrade: 3, gender: "Boy", quota: 6,
    slotsConfig: [
      { id: 1, label: "ไม้ 1: ป.1 ชาย", labelEn: "Leg 1: G1 Boy", targetGrades: [1], targetGender: "Boy" },
      { id: 2, label: "ไม้ 2: ป.1 ชาย", labelEn: "Leg 2: G1 Boy", targetGrades: [1], targetGender: "Boy" },
      { id: 3, label: "ไม้ 3: ป.2 ชาย", labelEn: "Leg 3: G2 Boy", targetGrades: [2], targetGender: "Boy" },
      { id: 4, label: "ไม้ 4: ป.2 ชาย", labelEn: "Leg 4: G2 Boy", targetGrades: [2], targetGender: "Boy" },
      { id: 5, label: "ไม้ 5: ป.3 ชาย", labelEn: "Leg 5: G3 Boy", targetGrades: [3], targetGender: "Boy" },
      { id: 6, label: "ไม้ 6: ป.3 ชาย", labelEn: "Leg 6: G3 Boy", targetGrades: [3], targetGender: "Boy" }
    ],
    medals: "ทีมอันดับ 1–3 รับเหรียญครบทั้ง 6 คน (รวม 18 เหรียญ)",
    medalsEn: "Top 3 teams receive medals for all 6 runners (18 Medals total)",
    rules: "ชาย 6 คน (ป.1=2, ป.2=2, ป.3=2) • ส่งคทาในเขตรับส่ง • คทาตกผู้ทำตกต้องเก็บเอง",
    rulesEn: "6 Boys (G1=2, G2=2, G3=2) • Pass baton within exchange zone • Runner who drops baton must retrieve it",
    standardEventName: "6x30m Relay (วิ่งผลัด 6x30 ม.)"
  },
  {
    code: "E24", category: "relay", categoryLabel: "วิ่งผลัด (Relay)",
    title: "วิ่งผลัด 6×30 ม. รุ่นเล็ก หญิง (ป.1–ป.3)", titleEn: "6x30m Relay G1–G3 Girls",
    time: "09:45 – 10:00", callTime: "09:35", location: "ลู่วิ่งหลัก",
    minGrade: 1, maxGrade: 3, gender: "Girl", quota: 6,
    slotsConfig: [
      { id: 1, label: "ไม้ 1: ป.1 หญิง", labelEn: "Leg 1: G1 Girl", targetGrades: [1], targetGender: "Girl" },
      { id: 2, label: "ไม้ 2: ป.1 หญิง", labelEn: "Leg 2: G1 Girl", targetGrades: [1], targetGender: "Girl" },
      { id: 3, label: "ไม้ 3: ป.2 หญิง", labelEn: "Leg 3: G2 Girl", targetGrades: [2], targetGender: "Girl" },
      { id: 4, label: "ไม้ 4: ป.2 หญิง", labelEn: "Leg 4: G2 Girl", targetGrades: [2], targetGender: "Girl" },
      { id: 5, label: "ไม้ 5: ป.3 หญิง", labelEn: "Leg 5: G3 Girl", targetGrades: [3], targetGender: "Girl" },
      { id: 6, label: "ไม้ 6: ป.3 หญิง", labelEn: "Leg 6: G3 Girl", targetGrades: [3], targetGender: "Girl" }
    ],
    medals: "ทีมอันดับ 1–3 รับเหรียญครบทั้ง 6 คน (รวม 18 เหรียญ)",
    medalsEn: "Top 3 teams receive medals for all 6 runners (18 Medals total)",
    rules: "หญิง 6 คน (ป.1=2, ป.2=2, ป.3=2) • ส่งคทาในเขตรับส่ง",
    rulesEn: "6 Girls (G1=2, G2=2, G3=2) • Pass baton within exchange zone • Runner who drops baton must retrieve it",
    standardEventName: "6x30m Relay (วิ่งผลัด 6x30 ม.)"
  },
  {
    code: "E25", category: "relay", categoryLabel: "วิ่งผลัด (Relay)",
    title: "วิ่งผลัด 6×30 ม. รุ่นโต ชาย (ป.4–ป.6)", titleEn: "6x30m Relay G4–G6 Boys",
    time: "09:45 – 10:00", callTime: "09:35", location: "ลู่วิ่งหลัก",
    minGrade: 4, maxGrade: 6, gender: "Boy", quota: 6,
    slotsConfig: [
      { id: 1, label: "ไม้ 1: ป.4 ชาย", labelEn: "Leg 1: G4 Boy", targetGrades: [4], targetGender: "Boy" },
      { id: 2, label: "ไม้ 2: ป.4 ชาย", labelEn: "Leg 2: G4 Boy", targetGrades: [4], targetGender: "Boy" },
      { id: 3, label: "ไม้ 3: ป.5 ชาย", labelEn: "Leg 3: G5 Boy", targetGrades: [5], targetGender: "Boy" },
      { id: 4, label: "ไม้ 4: ป.5 ชาย", labelEn: "Leg 4: G5 Boy", targetGrades: [5], targetGender: "Boy" },
      { id: 5, label: "ไม้ 5: ป.6 ชาย", labelEn: "Leg 5: G6 Boy", targetGrades: [6], targetGender: "Boy" },
      { id: 6, label: "ไม้ 6: ป.6 ชาย", labelEn: "Leg 6: G6 Boy", targetGrades: [6], targetGender: "Boy" }
    ],
    medals: "ทีมอันดับ 1–3 รับเหรียญครบทั้ง 6 คน (รวม 18 เหรียญ)",
    medalsEn: "Top 3 teams receive medals for all 6 runners (18 Medals total)",
    rules: "ชาย 6 คน (ป.4=2, ป.5=2, ป.6=2) • ส่งคทาในเขตรับส่ง",
    rulesEn: "6 Boys (G4=2, G5=2, G6=2) • Pass baton within exchange zone • Runner who drops baton must retrieve it",
    standardEventName: "6x30m Relay (วิ่งผลัด 6x30 ม.)"
  },
  {
    code: "E26", category: "relay", categoryLabel: "วิ่งผลัด (Relay)",
    title: "วิ่งผลัด 6×30 ม. รุ่นโต หญิง (ป.4–ป.6)", titleEn: "6x30m Relay G4–G6 Girls",
    time: "09:45 – 10:00", callTime: "09:35", location: "ลู่วิ่งหลัก",
    minGrade: 4, maxGrade: 6, gender: "Girl", quota: 6,
    slotsConfig: [
      { id: 1, label: "ไม้ 1: ป.4 หญิง", labelEn: "Leg 1: G4 Girl", targetGrades: [4], targetGender: "Girl" },
      { id: 2, label: "ไม้ 2: ป.4 หญิง", labelEn: "Leg 2: G4 Girl", targetGrades: [4], targetGender: "Girl" },
      { id: 3, label: "ไม้ 3: ป.5 หญิง", labelEn: "Leg 3: G5 Girl", targetGrades: [5], targetGender: "Girl" },
      { id: 4, label: "ไม้ 4: ป.5 หญิง", labelEn: "Leg 4: G5 Girl", targetGrades: [5], targetGender: "Girl" },
      { id: 5, label: "ไม้ 5: ป.6 หญิง", labelEn: "Leg 5: G6 Girl", targetGrades: [6], targetGender: "Girl" },
      { id: 6, label: "ไม้ 6: ป.6 หญิง", labelEn: "Leg 6: G6 Girl", targetGrades: [6], targetGender: "Girl" }
    ],
    medals: "ทีมอันดับ 1–3 รับเหรียญครบทั้ง 6 คน (รวม 18 เหรียญ)",
    medalsEn: "Top 3 teams receive medals for all 6 runners (18 Medals total)",
    rules: "หญิง 6 คน (ป.4=2, ป.5=2, ป.6=2) • ส่งคทาในเขตรับส่ง",
    rulesEn: "6 Girls (G4=2, G5=2, G6=2) • Pass baton within exchange zone • Runner who drops baton must retrieve it",
    standardEventName: "6x30m Relay (วิ่งผลัด 6x30 ม.)"
  },

  // ==========================================
  // 3. Football Split-Squad (E27) - 9 PLAYERS
  // ==========================================
  {
    code: "E27",
    category: "football",
    categoryLabel: "ฟุตบอลแบ่งเซต (Football)",
    title: "ฟุตบอลแบ่งเซต Championship (G3–G6)",
    titleEn: "Football Split-Squad Championship (G3–G6)",
    time: "10:00 – 10:15",
    callTime: "09:50",
    location: "สนามโรงยิม (Gymnasium Field Court)",
    minGrade: 3, maxGrade: 6, gender: "Any",
    quota: 9,
    slotsConfig: [
      { id: 1, label: "ชุดแรก (G3–G4) ตัวจริง 1", labelEn: "Set 1 (G3-G4) Player 1", targetGrades: [3, 4], targetGender: "Any", role: "Set 1 Outfield (4 นาทีแรก)", roleEn: "Set 1 Outfield (First 4 mins)" },
      { id: 2, label: "ชุดแรก (G3–G4) ตัวจริง 2", labelEn: "Set 1 (G3-G4) Player 2", targetGrades: [3, 4], targetGender: "Any", role: "Set 1 Outfield (4 นาทีแรก)", roleEn: "Set 1 Outfield (First 4 mins)" },
      { id: 3, label: "ชุดแรก (G3–G4) ตัวจริง 3", labelEn: "Set 1 (G3-G4) Player 3", targetGrades: [3, 4], targetGender: "Any", role: "Set 1 Outfield (4 นาทีแรก)", roleEn: "Set 1 Outfield (First 4 mins)" },
      { id: 4, label: "ชุดแรก (G3–G4) ตัวจริง 4", labelEn: "Set 1 (G3-G4) Player 4", targetGrades: [3, 4], targetGender: "Any", role: "Set 1 Outfield (4 นาทีแรก)", roleEn: "Set 1 Outfield (First 4 mins)" },
      { id: 5, label: "ชุดสอง (G5–G6) ตัวจริง 1", labelEn: "Set 2 (G5-G6) Player 1", targetGrades: [5, 6], targetGender: "Any", role: "Set 2 Outfield (4 นาทีหลัง)", roleEn: "Set 2 Outfield (Last 4 mins)" },
      { id: 6, label: "ชุดสอง (G5–G6) ตัวจริง 2", labelEn: "Set 2 (G5-G6) Player 2", targetGrades: [5, 6], targetGender: "Any", role: "Set 2 Outfield (4 นาทีหลัง)", roleEn: "Set 2 Outfield (Last 4 mins)" },
      { id: 7, label: "ชุดสอง (G5–G6) ตัวจริง 3", labelEn: "Set 2 (G5-G6) Player 3", targetGrades: [5, 6], targetGender: "Any", role: "Set 2 Outfield (4 นาทีหลัง)", roleEn: "Set 2 Outfield (Last 4 mins)" },
      { id: 8, label: "ชุดสอง (G5–G6) ตัวจริง 4", labelEn: "Set 2 (G5-G6) Player 4", targetGrades: [5, 6], targetGender: "Any", role: "Set 2 Outfield (4 นาทีหลัง)", roleEn: "Set 2 Outfield (Last 4 mins)" },
      { id: 9, label: "ผู้รักษาประตู (GK) (G4–G6)", labelEn: "Goalkeeper (GK) (G4–G6)", targetGrades: [4, 5, 6], targetGender: "Any", role: "Goalkeeper (ยืนยาวเต็มเกม 8 นาที)", roleEn: "Goalkeeper (Full 8 mins, no sub)" }
    ],
    medals: "ทีมอันดับ 1–3 รับเหรียญครบทั้ง 9 คน (รวม 27 เหรียญ)",
    medalsEn: "Top 3 teams receive medals for all 9 squad players (27 Medals total)",
    rules: "แบ่งเหมือนบาสเกตบอล รวม 9 คนต่อสี: เซตแรก 4 นาทีแรกใช้ G3–G4 4 คน • เซตหลัง 4 นาทีหลังใช้ G5–G6 4 คน • ผู้รักษาประตูใช้ระดับชั้น ป.4–ป.6 (G4–G6) 1 คน ยืนยาวตลอด 8 นาทีไม่เปลี่ยนตัว • หากเสมอในเวลายิงจุดโทษทันที",
    rulesEn: "Split squad like basketball, 9 players per house: Set 1 (first 4 mins) uses 4 G3–G4 players • Set 2 (last 4 mins) uses 4 G5–G6 players • 1 Goalkeeper from G4–G6 plays full 8 mins without substituting • If tied at full-time, immediate penalty shootout.",
    standardEventName: "Football 5v5 (ฟุตบอล)"
  },

  // ==========================================
  // 4. Primary Chairball G1–G2 (E28) - 6 PLAYERS
  // ==========================================
  {
    code: "E28",
    category: "chairball",
    categoryLabel: "แชร์บอล (Chairball)",
    title: "แชร์บอล G1–G2 ชิงอันดับ 1 และ 3 พร้อมกัน",
    titleEn: "Primary Chairball G1–G2 (Dual Courts)",
    time: "10:15 – 10:25",
    callTime: "10:05",
    location: "สนาม A & B (พร้อมกัน 2 สนาม)",
    minGrade: 1, maxGrade: 2, gender: "Any",
    quota: 6,
    slotsConfig: [
      { id: 1, label: "ผู้เล่นในสนาม 1 (G1–G2)", labelEn: "Court Player 1 (G1-G2)", targetGrades: [1, 2], targetGender: "Any" },
      { id: 2, label: "ผู้เล่นในสนาม 2 (G1–G2)", labelEn: "Court Player 2 (G1-G2)", targetGrades: [1, 2], targetGender: "Any" },
      { id: 3, label: "ผู้เล่นในสนาม 3 (G1–G2)", labelEn: "Court Player 3 (G1-G2)", targetGrades: [1, 2], targetGender: "Any" },
      { id: 4, label: "ผู้เล่นในสนาม 4 (G1–G2)", labelEn: "Court Player 4 (G1-G2)", targetGrades: [1, 2], targetGender: "Any" },
      { id: 5, label: "ผู้เล่นในสนาม 5 (G1–G2)", labelEn: "Court Player 5 (G1-G2)", targetGrades: [1, 2], targetGender: "Any" },
      { id: 6, label: "ผู้ถือตะกร้า (Basket Catcher G1–G2)", labelEn: "Basket Holder (G1-G2)", targetGrades: [1, 2], targetGender: "Any" }
    ],
    medals: "ทีมอันดับ 1–3 รับเหรียญครบทั้ง 6 คน (รวม 18 เหรียญ)",
    medalsEn: "Top 3 teams receive medals for all 6 squad players (18 Medals total)",
    rules: "นักเรียน ป.1–ป.2 ไม่จำกัดเพศ รวม 6 คน (ในสนาม 5 + ผู้ถือตะกร้า 1 คน) • ผู้ถือตะกร้ายืนบนพื้นอย่างปลอดภัย • บอลนิ่ม • แข่ง 6 นาทีไม่มีพักครึ่ง",
    rulesEn: "G1–G2 Open/Co-ed, 6 players per house (5 on court + 1 basket holder) • Basket holder stands safely on floor (no chairs) • Soft ball • 6 mins continuous play",
    standardEventName: "Primary Chairball (แชร์บอล)"
  },

  // ==========================================
  // 5. Basketball 3x3 (E29 & E30) - 6 PLAYERS
  // ==========================================
  {
    code: "E29",
    category: "basketball",
    categoryLabel: "บาสเกตบอล 3x3 (Junior)",
    title: "บาสเกตบอล 3×3 ชุดเล็ก (G3–G4)",
    titleEn: "Basketball 3x3 Junior Squad (G3–G4)",
    time: "10:25 – 10:35",
    callTime: "10:15",
    location: "สนาม A & B",
    minGrade: 3, maxGrade: 4, gender: "Any",
    quota: 3,
    slotsConfig: [
      { id: 1, label: "ตัวจริง 1 (G3–G4)", labelEn: "Player 1 (G3-G4)", targetGrades: [3, 4], targetGender: "Any" },
      { id: 2, label: "ตัวจริง 2 (G3–G4)", labelEn: "Player 2 (G3-G4)", targetGrades: [3, 4], targetGender: "Any" },
      { id: 3, label: "ตัวจริง 3 (G3–G4)", labelEn: "Player 3 (G3-G4)", targetGrades: [3, 4], targetGender: "Any" }
    ],
    medals: "รับเหรียญรวมกับชุดโตทั้ง 6 คน (ทีมอันดับ 1–3 รวม 18 เหรียญ)",
    medalsEn: "Combined medals with Senior squad (all 6 players in Top 3 teams — 18 Medals total)",
    rules: "นักเรียน ป.3–ป.4 ไม่จำกัดเพศ 3 คน • ลงเล่น 3 นาทีแรก • คะแนนนับสะสมต่อเนื่องไปยังชุดโต",
    rulesEn: "G3–G4 Open/Co-ed, 3 players • Plays first 3 minutes • Running score continues directly into Senior squad half",
    standardEventName: "Basketball 3x3 (บาสเกตบอล)"
  },
  {
    code: "E30",
    category: "basketball",
    categoryLabel: "บาสเกตบอล 3x3 (Senior)",
    title: "บาสเกตบอล 3×3 ชุดโต (G5–G6)",
    titleEn: "Basketball 3x3 Senior Squad (G5–G6)",
    time: "10:25 – 10:35",
    callTime: "10:15",
    location: "สนาม A & B",
    minGrade: 5, maxGrade: 6, gender: "Any",
    quota: 3,
    slotsConfig: [
      { id: 1, label: "ตัวจริง 1 (G5–G6)", labelEn: "Player 1 (G5-G6)", targetGrades: [5, 6], targetGender: "Any" },
      { id: 2, label: "ตัวจริง 2 (G5–G6)", labelEn: "Player 2 (G5-G6)", targetGrades: [5, 6], targetGender: "Any" },
      { id: 3, label: "ตัวจริง 3 (G5–G6)", labelEn: "Player 3 (G5-G6)", targetGrades: [5, 6], targetGender: "Any" }
    ],
    medals: "รับเหรียญรวมกับชุดเล็กทั้ง 6 คน (ทีมอันดับ 1–3 รวม 18 เหรียญ)",
    medalsEn: "Combined medals with Junior squad (all 6 players in Top 3 teams — 18 Medals total)",
    rules: "นักเรียน ป.5–ป.6 ไม่จำกัดเพศ 3 คน • ลงเล่น 3 นาทีหลังต่อจากชุดเล็กทันที • แนะนำแยกผู้เล่นจากฟุตบอล",
    rulesEn: "G5–G6 Open/Co-ed, 3 players • Plays final 3 minutes immediately after Junior squad • Recommended to select different players from Football",
    standardEventName: "Basketball 3x3 (บาสเกตบอล)"
  },

  // ==========================================
  // 6. Family Games (E31 to E34)
  // ==========================================
  {
    code: "E31",
    category: "family",
    categoryLabel: "เกมครอบครัว (Family)",
    title: "Fastball Throwing (เด็ก 12 + ผปค. 1)",
    titleEn: "Family Game: Fastball Throwing",
    time: "10:35 – 10:45",
    callTime: "10:25",
    location: "สนามกลาง (Central Arena)",
    minGrade: 1, maxGrade: 6, gender: "Any",
    quota: 12,
    medals: "ชุดขนมรางวัลและคะแนนทีมเชียร์",
    medalsEn: "Snack treat hamper & Kingdom Spirit points",
    rules: "นักเรียน 12 คน (ชาย 1 หญิง 1 ทุกระดับชั้น ป.1–ป.6) + ผู้ปกครอง 1 คนถือตะกร้ายักษ์ • โยนบอลนิ่มเข้าตะกร้าในเวลา 1 นาที 30 วินาที",
    rulesEn: "12 students (1 Boy + 1 Girl from every grade G1–G6) + 1 Parent holding giant basket • Throw soft balls into basket within 1 min 30 sec",
    standardEventName: "Fastball Throwing (Family Game)"
  },
  {
    code: "E32",
    category: "family",
    categoryLabel: "เกมครอบครัว (Family)",
    title: "Hula Hoop Relay (เด็ก 6 + ผปค. 6)",
    titleEn: "Family Game: Hula Hoop Relay",
    time: "10:45 – 10:55",
    callTime: "10:35",
    location: "สนามกลาง (Central Arena)",
    minGrade: 1, maxGrade: 6, gender: "Any",
    quota: 6,
    medals: "ชุดขนมรางวัลและคะแนนทีมเชียร์",
    medalsEn: "Snack treat hamper & Kingdom Spirit points",
    rules: "นักเรียน 6 คน (ป.1–ป.6 ระดับชั้นละ 1 คน) สลับจับมือกับผู้ปกครอง 6 คน (รวมสีละ 12 คน) • ลอดห่วงฮูลาฮูปโดยไม่ปล่อยมือ",
    rulesEn: "6 students (1 per grade G1–G6) alternating hands with 6 Parents (12 total per house) • Pass hula hoop down the line without breaking hands",
    standardEventName: "Hula Hoop Relay (Family Game)"
  },
  {
    code: "E33",
    category: "family",
    categoryLabel: "เกมครอบครัว (Family)",
    title: "เดิน 3 ขา รุ่นเล็ก (ป.1–ป.3 คู่ ผปค.)",
    titleEn: "3-Legged Family Relay (G1–G3 Junior)",
    time: "10:55 – 11:05",
    callTime: "10:40",
    location: "ลู่วิ่งหลัก",
    minGrade: 1, maxGrade: 3, gender: "Any",
    quota: 3,
    medals: "เหรียญรางวัล Junior Family Champ และขนมรางวัล",
    medalsEn: "Junior Family Champ medals & snack hamper",
    rules: "นักเรียน ป.1–ป.3 จำนวน 3 คน จับคู่กับผู้ปกครองตนเองคนละ 1 คู่ (รวม 3 คู่/สี) • เดิน 3 ขาผลัดด้วยสายรัดตีนตุ๊กแกนิ่ม",
    rulesEn: "3 Junior students (G1–G3) paired with their own parent (3 pairs per house) • Shuttle 3-legged relay with soft velcro ankle bands (fast walking only)",
    standardEventName: "3-Legged Race (Family Relay)"
  },
  {
    code: "E34",
    category: "family",
    categoryLabel: "เกมครอบครัว (Family)",
    title: "เดิน 3 ขา รุ่นโต (ป.4–ป.6 คู่ ผปค.)",
    titleEn: "3-Legged Family Relay (G4–G6 Senior)",
    time: "11:05 – 11:15",
    callTime: "10:40",
    location: "ลู่วิ่งหลัก",
    minGrade: 4, maxGrade: 6, gender: "Any",
    quota: 3,
    medals: "เหรียญรางวัล Senior Family Champ และขนมรางวัล",
    medalsEn: "Senior Family Champ medals & snack hamper",
    rules: "นักเรียน ป.4–ป.6 จำนวน 3 คน จับคู่กับผู้ปกครองตนเองคนละ 1 คู่ (รวม 3 คู่/สี) • เดินเร็วเท่านั้นเพื่อความปลอดภัย",
    rulesEn: "3 Senior students (G4–G6) paired with their own parent (3 pairs per house) • Fast walking only with soft velcro bands for safety",
    standardEventName: "3-Legged Race (Family Relay)"
  },

  // ==========================================
  // 7. Special Exhibition Matches (E35 & E36)
  // ==========================================
  {
    code: "E35",
    category: "special",
    categoryLabel: "แมตช์พิเศษ (Special)",
    title: "แชร์บอล คุณแม่ vs ทีมลูก (All-Stars)",
    titleEn: "Moms vs Kids Chairball (Exhibition)",
    time: "11:15 – 11:25",
    callTime: "11:05",
    location: "สนาม A",
    minGrade: 1, maxGrade: 6, gender: "Any",
    quota: 2,
    medals: "เกียรติบัตรและเสียงเชียร์",
    medalsEn: "Commemorative certificates & cheers",
    rules: "นักเรียนตัวแทน All-Stars สีละ 2 คน (รวมทั้งงาน 7–8 คน) พบ ทีมคุณแม่ 6 คน • บอลนิ่ม ตะกร้าวางพื้นอย่างปลอดภัย",
    rulesEn: "2 Student All-Stars per house (7–8 kids total) vs 6 Moms • Soft ball, floor basket (no chair standing), friendly exhibition",
    standardEventName: "Moms vs Kids Chairball (Exhibition)"
  },
  {
    code: "E36",
    category: "special",
    categoryLabel: "แมตช์พิเศษ (Special)",
    title: "ฟุตบอลยักษ์ คุณพ่อ vs ทีมลูก (All-Stars)",
    titleEn: "Dads vs Kids Giant Football (Exhibition)",
    time: "11:25 – 11:35",
    callTime: "11:15",
    location: "สนามโรงยิม",
    minGrade: 1, maxGrade: 6, gender: "Any",
    quota: 2,
    medals: "ถ้วยรางวัล Dad of the Day และขนมรางวัล",
    medalsEn: "Dad of the Day trophy & sweet treats",
    rules: "นักเรียนตัวแทน All-Stars สีละ 2 คน (รวมทั้งงาน 7–8 คน) พบ ทีมคุณพ่อ 5 คน • ลูกบอลยักษ์นิ่ม เดินเร็วเท่านั้น ไม่มีผู้รักษาประตู",
    rulesEn: "2 Student All-Stars per house (7–8 kids total) vs 5 Dads • Oversized soft giant ball, speed-walking only, no goalkeepers",
    standardEventName: "Dads vs Kids Giant Soccer (Exhibition)"
  }
];

// Soft validation checker: checks grade, gender, slot-specific constraints, and dual-sport conflicts
function getStudentSlotWarnings(student, event, slotIndex) {
  const warnings = [];
  if (!student || !event) return warnings;

  const isEn = typeof getLang === 'function' && getLang() === 'en';

  // 1. Grade Checks
  if (event.category === 'football') {
    if (student.grade < 3) {
      warnings.push(isEn ? `Grade Mismatch: Football is for G3–G6 (Student is G${student.grade})` : `ระดับชั้นไม่ตรง: ฟุตบอลเฉพาะ ป.3–ป.6 (น้อง ป.${student.grade})`);
    } else if (slotIndex !== null && slotIndex !== undefined) {
      if (slotIndex >= 0 && slotIndex <= 3 && student.grade > 4) {
        warnings.push(isEn ? `Set 1 Warning: Slots 1–4 are for G3–G4 (Student is G${student.grade})` : `เตือนชุดแรก: ช่อง 1–4 ควรเป็น ป.3–ป.4 (น้อง ป.${student.grade})`);
      } else if (slotIndex >= 4 && slotIndex <= 7 && student.grade < 5) {
        warnings.push(isEn ? `Set 2 Warning: Slots 5–8 are for G5–G6 (Student is G${student.grade})` : `เตือนชุดสอง: ช่อง 5–8 ควรเป็น ป.5–ป.6 (น้อง ป.${student.grade})`);
      } else if (slotIndex === 8 && student.grade < 4) {
        warnings.push(isEn ? `GK Warning: Goalkeeper MUST be G4–G6 (Student is G${student.grade})` : `เตือนผู้รักษาประตู: โกล์ต้องเป็นระดับชั้น ป.4–ป.6 (น้อง ป.${student.grade})`);
      }
    }
  } else if (event.category === 'chairball') {
    if (student.grade > 2) {
      warnings.push(isEn ? `Grade Mismatch: Chairball is for G1–G2 (Student is G${student.grade})` : `ระดับชั้นไม่ตรง: แชร์บอลเฉพาะ ป.1–ป.2 (น้อง ป.${student.grade})`);
    }
  } else if (event.category === 'basketball') {
    if (event.code === 'E29' && (student.grade < 3 || student.grade > 4)) {
      warnings.push(isEn ? `Grade Mismatch: Junior Squad is for G3–G4 (Student is G${student.grade})` : `ระดับชั้นไม่ตรง: บาสเกตบอลชุดเล็กเฉพาะ ป.3–ป.4 (น้อง ป.${student.grade})`);
    } else if (event.code === 'E30' && (student.grade < 5 || student.grade > 6)) {
      warnings.push(isEn ? `Grade Mismatch: Senior Squad is for G5–G6 (Student is G${student.grade})` : `ระดับชั้นไม่ตรง: บาสเกตบอลชุดโตเฉพาะ ป.5–ป.6 (น้อง ป.${student.grade})`);
    }
  } else if (event.category === 'sprint') {
    if (student.grade !== event.minGrade) {
      warnings.push(isEn ? `Grade Mismatch: This heat is for G${event.minGrade} (Student is G${student.grade})` : `ระดับชั้นไม่ตรง: รอบนี้เฉพาะ ป.${event.minGrade} (น้อง ป.${student.grade})`);
    }
  } else if (event.category === 'relay') {
    if (student.grade < event.minGrade || student.grade > event.maxGrade) {
      warnings.push(isEn ? `Grade Mismatch: Relay is for G${event.minGrade}–G${event.maxGrade} (Student is G${student.grade})` : `ระดับชั้นไม่ตรง: วิ่งผลัดรุ่นนี้สำหรับ ป.${event.minGrade}–ป.${event.maxGrade} (น้อง ป.${student.grade})`);
    }
  }

  // 2. Gender Checks
  if (event.gender && event.gender !== 'Any') {
    if (student.gender !== event.gender) {
      const expectedText = event.gender === 'Boy' ? (isEn ? 'Boy' : 'ชาย') : (isEn ? 'Girl' : 'หญิง');
      const actualText = student.gender === 'Boy' ? (isEn ? 'Boy' : 'ชาย') : (isEn ? 'Girl' : 'หญิง');
      warnings.push(isEn ? `Gender Mismatch: Expected ${expectedText} (Student is ${actualText})` : `เพศไม่ตรงเกณฑ์: รอบนี้เฉพาะ ${expectedText} (น้องเป็น ${actualText})`);
    }
  }

  // 3. Dual-Sport Conflicts
  if (student.events && student.events.length > 0) {
    const hasFootball = student.events.some(e => e.includes('Football') || e.includes('ฟุตบอล'));
    const hasBasketball = student.events.some(e => e.includes('Basketball') || e.includes('บาส'));
    if (event.category === 'football' && hasBasketball) {
      warnings.push(isEn ? `Multi-Sport: Already registered in Basketball 3x3` : `ลงกีฬาหลักซ้ำ: มีชื่อในบาสเกตบอล 3x3 แล้ว`);
    }
    if (event.category === 'basketball' && hasFootball) {
      warnings.push(isEn ? `Multi-Sport: Already registered in Football` : `ลงกีฬาหลักซ้ำ: มีชื่อในฟุตบอลแล้ว`);
    }

    if (event.category === 'sprint') {
      const sprintCount = student.events.filter(e => e.includes('30m Sprint') || e.includes('วิ่ง 30 ม.')).length;
      if (sprintCount > 1 || (sprintCount === 1 && !isStudentAssignedToEvent(student, event))) {
        warnings.push(isEn ? `Duplicate Sprint: Already in another 30m heat` : `ลงวิ่ง 30ม. ซ้ำ: มีชื่อในรอบอื่นอยู่แล้ว`);
      }
    }
  }

  return warnings;
}

// Helper: Determine if a single event string on a student matches a specific EVENT_REGISTRATION_CONFIG entry
// Supports BOTH explicit [E##] soft-validation tags AND standard legacy Thai/English event strings
function doesEventStringMatchEvent(eventStr, student, event) {
  if (!eventStr || !student || !event) return false;
  const e = String(eventStr).trim();
  const eLower = e.toLowerCase();

  // 1. Explicit [E##] code tag (used when Soft Validation assigns a cross-grade / cross-gender override)
  const explicitMatch = e.match(/\[(E\d{2})\]/i);
  if (explicitMatch) {
    return explicitMatch[1].toUpperCase() === event.code.toUpperCase();
  }

  // 2. Standard / legacy string matching by category
  switch (event.category) {
    case 'sprint': {
      if (student.grade !== event.minGrade) return false;
      if (student.gender !== event.gender) return false;
      if (!(eLower.includes('30m sprint') || e.includes('วิ่ง 30'))) return false;

      if (student.grade === 6) {
        return true;
      }
      if (eLower.includes(`heat ${event.heat}`)) {
        return true;
      }
      if (!eLower.includes('heat')) {
        const room1Classes = ['G1 Giraffe', 'G2 Zebra', 'G3 Eagle', 'G4 Leopard', 'G5 Liger', 'G6 Phoenix'];
        const defaultHeat = room1Classes.includes(student.class) ? 1 : 2;
        return defaultHeat === event.heat;
      }
      return false;
    }

    case 'relay': {
      if (student.grade < event.minGrade || student.grade > event.maxGrade) return false;
      if (student.gender !== event.gender) return false;
      return eLower.includes('6x30m') || eLower.includes('shuttle relay') || e.includes('วิ่งผลัด');
    }

    case 'football': {
      if (eLower.includes('dads vs kids') || e.includes('พ่อ vs ลูก')) return false;
      return eLower.includes('football') || eLower.includes('soccer') || e.includes('ฟุตบอล');
    }

    case 'chairball': {
      if (eLower.includes('moms vs kids') || e.includes('แม่ vs ลูก')) return false;
      return eLower.includes('chairball') || e.includes('แชร์บอล');
    }

    case 'basketball': {
      if (student.grade < event.minGrade || student.grade > event.maxGrade) return false;
      return eLower.includes('basketball') || e.includes('บาส');
    }

    case 'family': {
      if (event.code === 'E31') return eLower.includes('fastball');
      if (event.code === 'E32') return eLower.includes('hula hoop') || e.includes('ฮูลา');
      if (event.code === 'E33') return student.grade <= 3 && (eLower.includes('3-legged') || e.includes('3 ขา'));
      if (event.code === 'E34') return student.grade >= 4 && (eLower.includes('3-legged') || e.includes('3 ขา'));
      return false;
    }

    case 'special': {
      if (event.code === 'E35') return eLower.includes('moms vs kids') || e.includes('แม่ vs ลูก');
      if (event.code === 'E36') return eLower.includes('dads vs kids') || e.includes('พ่อ vs ลูก');
      return false;
    }

    default:
      return false;
  }
}

// Helper: Determine if a student is assigned to a specific event code (Single Source of Truth across all tabs)
function isStudentAssignedToEvent(student, event) {
  if (!student || !student.events || student.events.length === 0 || !event) return false;
  return student.events.some(e => doesEventStringMatchEvent(e, student, event));
}

// Get all assigned students for an event in a specific color (or all 4 colors if color === 'all')
function getAssignedStudentsForEvent(event, color) {
  if (!APP_STATE || !APP_STATE.students || !event) return [];
  return APP_STATE.students.filter(s => {
    if (color && color !== 'all' && s.color !== color) return false;
    return isStudentAssignedToEvent(s, event);
  });
}

// RENDER THE REDESIGNED EVENT-FIRST VIEW (WITH SEQUENTIAL ALL-SPORTS OVERVIEW & DISTINCT SPORT COLOR THEMES)
function renderEventRegistrationView() {
  const container = document.getElementById('event-registration-content');
  if (!container) return;

  const isEn = typeof getLang === 'function' && getLang() === 'en';
  const color = EVENT_REG_STATE.selectedColor;
  const activeCategory = EVENT_REG_STATE.selectedCategory;
  const searchQuery = (EVENT_REG_STATE.searchQuery || '').trim().toLowerCase();

  // 1. Calculate House Overview Stats
  const houseStudents = APP_STATE.students.filter(s => s.color === color);
  const totalAthletes = houseStudents.length;

  // Category counts
  let sprintFilled = 0;
  let relayFilled = 0;
  let footballFilled = 0;
  let chairballFilled = 0;
  let basketballFilled = 0;
  let familyOnlyFilled = 0;
  let specialOnlyFilled = 0;

  EVENT_REGISTRATION_CONFIG.forEach(ev => {
    const count = getAssignedStudentsForEvent(ev, color).length;
    if (ev.category === 'sprint') sprintFilled += Math.min(count, ev.quota);
    if (ev.category === 'relay') relayFilled += Math.min(count, ev.quota);
    if (ev.category === 'football') footballFilled += Math.min(count, ev.quota);
    if (ev.category === 'chairball') chairballFilled += Math.min(count, ev.quota);
    if (ev.category === 'basketball') basketballFilled += Math.min(count, ev.quota);
    if (ev.category === 'family') familyOnlyFilled += Math.min(count, ev.quota);
    if (ev.category === 'special') specialOnlyFilled += Math.min(count, ev.quota);
  });

  const totalSlotsFilled = sprintFilled + relayFilled + footballFilled + chairballFilled + basketballFilled + familyOnlyFilled + specialOnlyFilled;
  const totalSlotsCapacity = 22 + 24 + 9 + 6 + 6 + 27 + 4; // 98 total slots

  const kingdomThemes = {
    Purple: { name: 'Amethyst Kingdom', thai: 'สีม่วง (Amethyst)', badge: 'bg-purple-600 text-white', border: 'border-purple-300', bg: 'bg-purple-50/50', activeBorder: 'border-purple-600 ring-2 ring-purple-200' },
    Red: { name: 'Crimson Empire', thai: 'สีแดง (Crimson)', badge: 'bg-rose-600 text-white', border: 'border-rose-300', bg: 'bg-rose-50/50', activeBorder: 'border-rose-600 ring-2 ring-rose-200' },
    Yellow: { name: 'Golden Realm', thai: 'สีเหลือง (Golden)', badge: 'bg-amber-500 text-white', border: 'border-amber-300', bg: 'bg-amber-50/50', activeBorder: 'border-amber-500 ring-2 ring-amber-200' },
    Green: { name: 'Jade Dynasty', thai: 'สีเขียว (Jade)', badge: 'bg-emerald-600 text-white', border: 'border-emerald-300', bg: 'bg-emerald-50/50', activeBorder: 'border-emerald-600 ring-2 ring-emerald-200' }
  };

  const theme = kingdomThemes[color] || kingdomThemes.Green;

  // Distinct Sport Color Themes for the 7 Sequential Sport Disciplines
  const SPORT_GROUP_METADATA = {
    sprint: {
      order: 1,
      id: 'sprint',
      icon: '🏃',
      title: isEn ? '1. 30-Meter Sprint (22 Heats • G1–G6)' : 'ลำดับที่ 1: กรีฑาลู่ วิ่ง 30 เมตร (22 รอบ • ป.1–ป.6)',
      shortLabel: isEn ? '1. 30m Sprint' : '1. วิ่ง 30 ม. (22 รอบ)',
      subtitle: isEn ? '09:00 – 09:45 (Call: 08:50) • Main Sprint Track • 1 Runner/Heat' : 'เวลา 09:00 – 09:45 น. (เรียกรวม 08:50 น.) • ลู่วิ่งหลัก • โควตารอบละ 1 คน/สี',
      filled: sprintFilled,
      total: 22,
      pillStyle: 'border-blue-300 bg-blue-50/80 text-blue-900 hover:bg-blue-100',
      pillActive: 'bg-blue-600 text-white border-blue-700 ring-2 ring-blue-300 shadow-sm',
      pillBadge: 'bg-blue-200/80 text-blue-900',
      sectionBanner: 'bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 text-white border-2 border-blue-800',
      sectionContainer: 'border-2 border-blue-200 bg-blue-50/20 rounded-3xl p-4 sm:p-5 space-y-4',
      cardOddBorder: 'border-2 border-blue-400 border-l-[8px] border-l-blue-600 bg-white',
      cardEvenBorder: 'border-2 border-sky-400 border-l-[8px] border-l-sky-500 bg-white',
      cardOddHeader: 'bg-gradient-to-r from-blue-100/90 via-blue-50 to-white border-b border-blue-200',
      cardEvenHeader: 'bg-gradient-to-r from-sky-100/90 via-cyan-50 to-white border-b border-sky-200',
      codeBadgeOdd: 'bg-blue-600 text-white',
      codeBadgeEven: 'bg-sky-600 text-white',
      rulesBar: 'bg-blue-50/60 border-b border-blue-100 text-blue-950'
    },
    relay: {
      order: 2,
      id: 'relay',
      icon: '🤝',
      title: isEn ? '2. 6×30m Shuttle Relay (4 Events • Junior & Senior)' : 'ลำดับที่ 2: วิ่งผลัด 6×30 เมตร (4 รายการ • รุ่นเล็ก & รุ่นโต)',
      shortLabel: isEn ? '2. 6x30m Relay' : '2. วิ่งผลัด 6×30ม. (4 ชุด)',
      subtitle: isEn ? '09:45 – 10:00 (Call: 09:35) • Main Track • 6 Runners/Team' : 'เวลา 09:45 – 10:00 น. (เรียกรวม 09:35 น.) • ลู่วิ่งหลัก • ทีมละ 6 คน (ชั้นละ 2 คน)',
      filled: relayFilled,
      total: 24,
      pillStyle: 'border-indigo-300 bg-indigo-50/80 text-indigo-900 hover:bg-indigo-100',
      pillActive: 'bg-indigo-600 text-white border-indigo-700 ring-2 ring-indigo-300 shadow-sm',
      pillBadge: 'bg-indigo-200/80 text-indigo-900',
      sectionBanner: 'bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 text-white border-2 border-indigo-800',
      sectionContainer: 'border-2 border-indigo-200 bg-indigo-50/20 rounded-3xl p-4 sm:p-5 space-y-4',
      cardOddBorder: 'border-2 border-indigo-400 border-l-[8px] border-l-indigo-600 bg-white',
      cardEvenBorder: 'border-2 border-violet-400 border-l-[8px] border-l-violet-500 bg-white',
      cardOddHeader: 'bg-gradient-to-r from-indigo-100/90 via-indigo-50 to-white border-b border-indigo-200',
      cardEvenHeader: 'bg-gradient-to-r from-violet-100/90 via-purple-50 to-white border-b border-violet-200',
      codeBadgeOdd: 'bg-indigo-600 text-white',
      codeBadgeEven: 'bg-violet-600 text-white',
      rulesBar: 'bg-indigo-50/60 border-b border-indigo-100 text-indigo-950'
    },
    football: {
      order: 3,
      id: 'football',
      icon: '⚽',
      title: isEn ? '3. Football Split-Squad Championship (9 Players • G3–G6)' : 'ลำดับที่ 3: ฟุตบอลแบ่งเซต Championship (9 คน • ป.3–ป.6)',
      shortLabel: isEn ? '3. Football (9)' : '3. ฟุตบอลแบ่งเซต (9 คน)',
      subtitle: isEn ? '10:00 – 10:15 (Call: 09:50) • Gymnasium • 4 Junior + 4 Senior + 1 GK (G4–G6)' : 'เวลา 10:00 – 10:15 น. (เรียกรวม 09:50 น.) • สนามโรงยิม • G3-4 (4 คน) + G5-6 (4 คน) + โกล์ G4-6 (1 คน)',
      filled: footballFilled,
      total: 9,
      pillStyle: 'border-emerald-300 bg-emerald-50/80 text-emerald-900 hover:bg-emerald-100',
      pillActive: 'bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-300 shadow-sm',
      pillBadge: 'bg-emerald-200/80 text-emerald-900',
      sectionBanner: 'bg-gradient-to-r from-emerald-700 via-emerald-600 to-green-600 text-white border-2 border-emerald-800',
      sectionContainer: 'border-2 border-emerald-200 bg-emerald-50/20 rounded-3xl p-4 sm:p-5 space-y-4',
      cardOddBorder: 'border-2 border-emerald-500 border-l-[8px] border-l-emerald-600 bg-white',
      cardEvenBorder: 'border-2 border-emerald-500 border-l-[8px] border-l-emerald-600 bg-white',
      cardOddHeader: 'bg-gradient-to-r from-emerald-100/90 via-emerald-50 to-white border-b border-emerald-200',
      cardEvenHeader: 'bg-gradient-to-r from-emerald-100/90 via-emerald-50 to-white border-b border-emerald-200',
      codeBadgeOdd: 'bg-emerald-600 text-white',
      codeBadgeEven: 'bg-emerald-600 text-white',
      rulesBar: 'bg-emerald-50/60 border-b border-emerald-100 text-emerald-950'
    },
    chairball: {
      order: 4,
      id: 'chairball',
      icon: '🎯',
      title: isEn ? '4. Primary Chairball G1–G2 (6 Players)' : 'ลำดับที่ 4: แชร์บอลรุ่นเล็ก ป.1–ป.2 (6 คน • ในสนาม 5 + ถือตะกร้า 1)',
      shortLabel: isEn ? '4. Chairball (6)' : '4. แชร์บอล ป.1–2 (6 คน)',
      subtitle: isEn ? '10:15 – 10:25 (Call: 10:05) • Courts A & B • G1–G2 Mixed' : 'เวลา 10:15 – 10:25 น. (เรียกรวม 10:05 น.) • สนาม A & B พร้อมกัน • เฉพาะ ป.1–ป.2',
      filled: chairballFilled,
      total: 6,
      pillStyle: 'border-amber-300 bg-amber-50/80 text-amber-900 hover:bg-amber-100',
      pillActive: 'bg-amber-500 text-white border-amber-600 ring-2 ring-amber-300 shadow-sm',
      pillBadge: 'bg-amber-200/80 text-amber-900',
      sectionBanner: 'bg-gradient-to-r from-amber-600 via-orange-500 to-amber-500 text-white border-2 border-amber-700',
      sectionContainer: 'border-2 border-amber-200 bg-amber-50/20 rounded-3xl p-4 sm:p-5 space-y-4',
      cardOddBorder: 'border-2 border-amber-400 border-l-[8px] border-l-amber-500 bg-white',
      cardEvenBorder: 'border-2 border-orange-400 border-l-[8px] border-l-orange-500 bg-white',
      cardOddHeader: 'bg-gradient-to-r from-amber-100/90 via-yellow-50 to-white border-b border-amber-200',
      cardEvenHeader: 'bg-gradient-to-r from-orange-100/90 via-amber-50 to-white border-b border-orange-200',
      codeBadgeOdd: 'bg-amber-600 text-white',
      codeBadgeEven: 'bg-orange-600 text-white',
      rulesBar: 'bg-amber-50/60 border-b border-amber-100 text-amber-950'
    },
    basketball: {
      order: 5,
      id: 'basketball',
      icon: '🏀',
      title: isEn ? '5. Basketball 3×3 Junior & Senior (6 Players • G3–G6)' : 'ลำดับที่ 5: บาสเกตบอล 3×3 ชุดเล็ก & ชุดโต (รวม 6 คน • ป.3–ป.6)',
      shortLabel: isEn ? '5. Basketball (6)' : '5. บาส 3×3 (6 คน)',
      subtitle: isEn ? '10:25 – 10:35 (Call: 10:15) • Courts A & B • 3 Junior + 3 Senior' : 'เวลา 10:25 – 10:35 น. (เรียกรวม 10:15 น.) • สนาม A & B • ชุดเล็ก ป.3-4 (3 คน) + ชุดโต ป.5-6 (3 คน)',
      filled: basketballFilled,
      total: 6,
      pillStyle: 'border-teal-300 bg-teal-50/80 text-teal-900 hover:bg-teal-100',
      pillActive: 'bg-teal-600 text-white border-teal-700 ring-2 ring-teal-300 shadow-sm',
      pillBadge: 'bg-teal-200/80 text-teal-900',
      sectionBanner: 'bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-600 text-white border-2 border-teal-800',
      sectionContainer: 'border-2 border-teal-200 bg-teal-50/20 rounded-3xl p-4 sm:p-5 space-y-4',
      cardOddBorder: 'border-2 border-teal-400 border-l-[8px] border-l-teal-600 bg-white',
      cardEvenBorder: 'border-2 border-cyan-400 border-l-[8px] border-l-cyan-600 bg-white',
      cardOddHeader: 'bg-gradient-to-r from-teal-100/90 via-teal-50 to-white border-b border-teal-200',
      cardEvenHeader: 'bg-gradient-to-r from-cyan-100/90 via-cyan-50 to-white border-b border-cyan-200',
      codeBadgeOdd: 'bg-teal-600 text-white',
      codeBadgeEven: 'bg-cyan-600 text-white',
      rulesBar: 'bg-teal-50/60 border-b border-teal-100 text-teal-950'
    },
    family: {
      order: 6,
      id: 'family',
      icon: '👨‍👩‍👧‍👦',
      title: isEn ? '6. Family Fun Games (4 Events • Fastball, Hula Hoop, 3-Legged)' : 'ลำดับที่ 6: เกมครอบครัวสัมพันธ์ (4 รายการ • โยนบอล, ฮูลาฮูป, เดิน 3 ขา)',
      shortLabel: isEn ? '6. Family Games' : '6. เกมครอบครัว (4 เกม)',
      subtitle: isEn ? '10:35 – 11:15 (Call: 10:25) • Central Arena & Track' : 'เวลา 10:35 – 11:15 น. (เรียกรวม 10:25 น.) • สนามกลางและลู่วิ่งหลัก',
      filled: familyOnlyFilled,
      total: 24,
      pillStyle: 'border-purple-300 bg-purple-50/80 text-purple-900 hover:bg-purple-100',
      pillActive: 'bg-purple-600 text-white border-purple-700 ring-2 ring-purple-300 shadow-sm',
      pillBadge: 'bg-purple-200/80 text-purple-900',
      sectionBanner: 'bg-gradient-to-r from-purple-700 via-purple-600 to-fuchsia-600 text-white border-2 border-purple-800',
      sectionContainer: 'border-2 border-purple-200 bg-purple-50/20 rounded-3xl p-4 sm:p-5 space-y-4',
      cardOddBorder: 'border-2 border-purple-400 border-l-[8px] border-l-purple-600 bg-white',
      cardEvenBorder: 'border-2 border-fuchsia-400 border-l-[8px] border-l-fuchsia-500 bg-white',
      cardOddHeader: 'bg-gradient-to-r from-purple-100/90 via-purple-50 to-white border-b border-purple-200',
      cardEvenHeader: 'bg-gradient-to-r from-fuchsia-100/90 via-pink-50 to-white border-b border-fuchsia-200',
      codeBadgeOdd: 'bg-purple-600 text-white',
      codeBadgeEven: 'bg-fuchsia-600 text-white',
      rulesBar: 'bg-purple-50/60 border-b border-purple-100 text-purple-950'
    },
    special: {
      order: 7,
      id: 'special',
      icon: '⭐',
      title: isEn ? '7. Special Parent vs Kid Exhibition Matches (2 Events)' : 'ลำดับที่ 7: แมตช์พิเศษ คุณแม่/คุณพ่อ vs ทีมลูก All-Stars (2 รายการ)',
      shortLabel: isEn ? '7. Special Match' : '7. แมตช์พิเศษ (2 นัด)',
      subtitle: isEn ? '11:15 – 11:35 (Call: 11:05) • Courts A & Gym • 2 All-Stars/House' : 'เวลา 11:15 – 11:35 น. (เรียกรวม 11:05 น.) • ตัวแทน All-Stars สีละ 2 คน',
      filled: specialOnlyFilled,
      total: 4,
      pillStyle: 'border-rose-300 bg-rose-50/80 text-rose-900 hover:bg-rose-100',
      pillActive: 'bg-rose-600 text-white border-rose-700 ring-2 ring-rose-300 shadow-sm',
      pillBadge: 'bg-rose-200/80 text-rose-900',
      sectionBanner: 'bg-gradient-to-r from-rose-700 via-rose-600 to-pink-600 text-white border-2 border-rose-800',
      sectionContainer: 'border-2 border-rose-200 bg-rose-50/20 rounded-3xl p-4 sm:p-5 space-y-4',
      cardOddBorder: 'border-2 border-rose-400 border-l-[8px] border-l-rose-600 bg-white',
      cardEvenBorder: 'border-2 border-pink-400 border-l-[8px] border-l-pink-500 bg-white',
      cardOddHeader: 'bg-gradient-to-r from-rose-100/90 via-rose-50 to-white border-b border-rose-200',
      cardEvenHeader: 'bg-gradient-to-r from-pink-100/90 via-rose-50 to-white border-b border-pink-200',
      codeBadgeOdd: 'bg-rose-600 text-white',
      codeBadgeEven: 'bg-pink-600 text-white',
      rulesBar: 'bg-rose-50/60 border-b border-rose-100 text-rose-950'
    }
  };

  const orderedSportKeys = ['sprint', 'relay', 'football', 'chairball', 'basketball', 'family', 'special'];

  let html = `
    <!-- Top Kingdom Selector & Overview Banner (คงระบบแยกสี 4 อาณาจักรไว้ตามเดิม) -->
    <div class="rounded-3xl border-2 ${theme.border} ${theme.bg} p-5 sm:p-6 shadow-sm space-y-5">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span class="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${theme.badge} shadow-xs mb-1.5">
            ${isEn ? theme.name : theme.thai} • ${totalAthletes} ${isEn ? 'Athletes' : 'คน'}
          </span>
          <h2 class="text-xl sm:text-2xl font-black font-royal text-[#0B1E36]">
            ${isEn ? 'All-Sports Sequential Registration & Quota Slots' : 'หน้ารวมระบบลงทะเบียนกีฬาแยกตามลำดับและสีประเภทกีฬา'}
          </h2>
          <p class="text-xs sm:text-sm text-slate-600 mt-0.5">
            ${isEn ? 'All 7 sport disciplines arranged in chronological order with distinct color frames so teachers never get confused.' : 'แยกสีประจำบ้าน 4 สี + แยกสีกรอบตามชนิดกีฬาทั้ง 7 ลำดับการแข่งขันอย่างชัดเจน เพื่อไม่ให้คุณครูสับสน'}
          </p>
        </div>

        <!-- 4 House Switcher Buttons (คงไว้ตามเดิม) -->
        <div class="flex items-center gap-2 flex-wrap">
          ${['Purple', 'Red', 'Yellow', 'Green'].map(col => {
            const hStudents = APP_STATE.students.filter(s => s.color === col);
            const partCount = hStudents.filter(s => s.events && s.events.length > 0).length;
            const pct = hStudents.length > 0 ? Math.round((partCount / hStudents.length) * 100) : 0;
            const isActive = col === color;
            const tInfo = kingdomThemes[col];

            return `
              <button 
                onclick="setEventRegColor('${col}')"
                class="px-3.5 py-2.5 rounded-2xl text-xs font-bold transition flex items-center gap-2 border cursor-pointer ${
                  isActive ? tInfo.activeBorder + ' ' + tInfo.badge : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                } shadow-xs"
              >
                <span>${isEn ? tInfo.name.split(' ')[0] : tInfo.thai.split(' ')[0]}</span>
                <span class="px-1.5 py-0.5 rounded-md text-[10px] font-mono ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'}">
                  ${pct}% (${partCount}/${hStudents.length})
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Sport Discipline Filter & Sequential Overview Selector (แยกสีตามชนิดกีฬา 1–7 ชัดเจน) -->
      <div class="pt-4 border-t border-slate-200/80">
        <div class="text-xs font-bold text-slate-700 mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span class="flex items-center gap-1.5">
            <span class="inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#0B1E36] text-[#C59A3F] text-xs font-black">1-7</span>
            <span>${isEn ? 'View All Sports in Chronological Order or Filter by Sport Color:' : 'เลือกดู "หน้ารวมทุกกีฬาเรียงตามลำดับ 1–7" หรือกดเลือกเฉพาะชนิดกีฬา (แยกสีชัดเจน):'}</span>
          </span>
          <span class="text-[11px] font-mono font-bold text-slate-600 bg-white px-2.5 py-1 rounded-full border border-slate-200">
            ${isEn ? 'Total Filled:' : 'ยอดลงชื่อรวมทุกกีฬา:'} ${totalSlotsFilled} / ${totalSlotsCapacity} ${isEn ? 'Slots' : 'ที่นั่ง'}
          </span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          <!-- Button 0: ALL SPORTS IN ORDER (หน้ารวมกีฬาทั้งหมดเรียงตามลำดับ) -->
          <button 
            onclick="setEventRegCategory('all')"
            class="p-2.5 rounded-xl border-2 text-left transition flex flex-col justify-between cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#0B1E36] text-white border-[#C59A3F] shadow-md ring-2 ring-amber-400/50'
                : 'bg-white text-[#0B1E36] border-slate-300 hover:border-[#0B1E36] hover:bg-slate-50'
            }"
          >
            <div class="flex items-center justify-between gap-1 mb-1">
              <span class="text-base">📋</span>
              <span class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                activeCategory === 'all' ? 'bg-[#C59A3F] text-[#0B1E36]' : 'bg-slate-200 text-slate-800'
              }">
                ${isEn ? 'All 1–7' : '1–7 ครบ'}
              </span>
            </div>
            <div class="text-[11px] font-extrabold leading-tight">${isEn ? 'All Sports Overview' : 'หน้ารวมทุกกีฬา (เรียงลำดับ)'}</div>
          </button>

          <!-- Buttons 1 to 7: Color-Coded by Sport Discipline -->
          ${orderedSportKeys.map(k => {
            const meta = SPORT_GROUP_METADATA[k];
            const isCatActive = activeCategory === k;
            return `
              <button 
                onclick="setEventRegCategory('${k}')"
                class="p-2.5 rounded-xl border-2 text-left transition flex flex-col justify-between cursor-pointer ${
                  isCatActive ? meta.pillActive : meta.pillStyle
                }"
              >
                <div class="flex items-center justify-between gap-1 mb-1">
                  <span class="text-base">${meta.icon}</span>
                  <span class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    isCatActive ? 'bg-white/25 text-white' : meta.pillBadge
                  }">
                    ${meta.filled}/${meta.total}
                  </span>
                </div>
                <div class="text-[11px] font-extrabold truncate leading-tight">${meta.shortLabel}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;

  // 2. Search Bar & Quick Jump Index (when in 'all' overview mode)
  html += `
    <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-2">
      <div class="flex items-center gap-2 flex-wrap">
        <span class="text-xs font-extrabold uppercase tracking-wider text-slate-500">
          ${activeCategory === 'all' 
            ? (isEn ? '📌 Sequential All-Sports Overview (Orders 1 to 7):' : '📌 หน้ารวมกีฬาทั้งหมด แยกไล่ลงไปตามลำดับที่ 1 ถึง 7:')
            : (isEn ? '📌 Filtered Sport View:' : '📌 กำลังแสดงเฉพาะหมวดกีฬาที่เลือก:')}
        </span>
        ${activeCategory !== 'all' ? `
          <button 
            onclick="setEventRegCategory('all')" 
            class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-[#0B1E36] text-[#F4E7BD] hover:bg-[#162F52] transition cursor-pointer shadow-2xs"
          >
            <span>${isEn ? '📋 Back to All Sports Overview (1–7)' : '📋 กลับไปดูหน้ารวมทุกกีฬาตามลำดับ (1–7)'}</span>
          </button>
        ` : ''}
      </div>

      <div class="relative w-full md:w-80">
        <input 
          type="text" 
          value="${EVENT_REG_STATE.searchQuery}"
          oninput="setEventRegSearch(this.value)"
          placeholder="${isEn ? 'Search event code, sport, grade, rules...' : 'ค้นหารหัส E01, ชื่อกีฬา, ชั้นเรียน, กติกา...'}"
          class="w-full pl-9 pr-4 py-2 rounded-xl text-xs border-2 border-slate-200 bg-white focus:outline-none focus:border-[#0B1E36] transition shadow-2xs"
        />
        <svg class="w-4 h-4 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
      </div>
    </div>
  `;

  // 3. Determine which Sport Groups to display in chronological order (1 to 7)
  const groupsToRender = activeCategory === 'all'
    ? orderedSportKeys
    : orderedSportKeys.filter(k => k === activeCategory);

  let totalMatchedEvents = 0;
  let sectionsHtml = `<div class="space-y-8">`;

  groupsToRender.forEach(groupKey => {
    const meta = SPORT_GROUP_METADATA[groupKey];
    let groupEvents = EVENT_REGISTRATION_CONFIG.filter(ev => ev.category === groupKey);

    if (searchQuery) {
      groupEvents = groupEvents.filter(ev =>
        ev.title.toLowerCase().includes(searchQuery) ||
        ev.titleEn.toLowerCase().includes(searchQuery) ||
        ev.code.toLowerCase().includes(searchQuery) ||
        ev.location.toLowerCase().includes(searchQuery) ||
        ev.rules.toLowerCase().includes(searchQuery) ||
        (ev.rulesEn || '').toLowerCase().includes(searchQuery) ||
        (ev.medals || '').toLowerCase().includes(searchQuery) ||
        (ev.medalsEn || '').toLowerCase().includes(searchQuery)
      );
    }

    if (groupEvents.length === 0) return;
    totalMatchedEvents += groupEvents.length;

    // Render Sport Discipline Section Wrapper with Distinct Color Banner
    sectionsHtml += `
      <div id="reg-sport-section-${groupKey}" class="${meta.sectionContainer} shadow-sm">
        
        <!-- Sport Section Header Banner (แยกสีตามประเภทกีฬาและลำดับชัดเจน) -->
        <div class="${meta.sectionBanner} rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex items-start sm:items-center gap-3.5">
            <div class="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-2xl shrink-0 shadow-inner">
              ${meta.icon}
            </div>
            <div>
              <div class="flex items-center gap-2 flex-wrap mb-1">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-white text-slate-900 shadow-2xs">
                  ${isEn ? `ORDER #${meta.order}` : `ลำดับที่ ${meta.order} / 7`}
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-black/25 text-white border border-white/20">
                  ${groupEvents.length} ${isEn ? 'Events' : 'รายการย่อย'}
                </span>
              </div>
              <h3 class="text-lg sm:text-xl font-black font-royal tracking-wide text-white">
                ${meta.title}
              </h3>
              <p class="text-xs text-white/90 mt-0.5 font-medium">
                ${meta.subtitle}
              </p>
            </div>
          </div>

          <!-- Progress Counter for this Sport Discipline -->
          <div class="flex items-center gap-3 bg-black/20 backdrop-blur-xs px-4 py-2.5 rounded-2xl border border-white/15 shrink-0 self-start lg:self-center">
            <div class="text-right">
              <div class="text-[10px] uppercase tracking-wider text-white/80 font-bold">
                ${isEn ? 'Squad Slots Filled' : 'ยอดลงชื่อหมวดนี้'}
              </div>
              <div class="text-base sm:text-lg font-black font-mono text-white">
                ${meta.filled} / ${meta.total} <span class="text-xs font-normal text-white/80">${isEn ? 'Slots' : 'คน'}</span>
              </div>
            </div>
            <div class="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs ${
              meta.filled >= meta.total ? 'bg-emerald-400 text-emerald-950' : 'bg-white/20 text-white'
            }">
              ${Math.round((meta.filled / Math.max(1, meta.total)) * 100)}%
            </div>
          </div>
        </div>

        <!-- Events List inside this Sport Section -->
        <div class="space-y-4">
    `;

    let lastSprintGrade = null;

    groupEvents.forEach((ev, idxInGroup) => {
      // If inside 30m Sprint (22 Heats), add a clear Grade Level Sub-Banner whenever grade changes (G1 -> G6)
      if (groupKey === 'sprint' && ev.minGrade !== lastSprintGrade) {
        lastSprintGrade = ev.minGrade;
        const gradeEvents = groupEvents.filter(e => e.minGrade === lastSprintGrade);
        let gradeFilled = 0;
        gradeEvents.forEach(ge => {
          gradeFilled += Math.min(getAssignedStudentsForEvent(ge, color).length, ge.quota);
        });

        sectionsHtml += `
          <div class="pt-2">
            <div class="px-4 py-2.5 rounded-xl bg-[#0B1E36] text-white border-l-4 border-l-[#C59A3F] shadow-xs flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded bg-[#C59A3F] text-[#0B1E36] font-black text-xs">
                  G.${lastSprintGrade}
                </span>
                <span class="text-xs sm:text-sm font-extrabold tracking-wide">
                  ${isEn ? `Grade ${lastSprintGrade} Sprint Heats (${gradeEvents.length} Races)` : `กลุ่มวิ่ง 30 เมตร ระดับชั้นประถมศึกษาปีที่ ${lastSprintGrade} (${gradeEvents.length} รอบ)`}
                </span>
              </div>
              <span class="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                gradeFilled >= gradeEvents.length ? 'bg-emerald-500 text-white' : 'bg-white/15 text-[#F4E7BD]'
              }">
                ${isEn ? 'Filled:' : 'ลงชื่อแล้ว:'} ${gradeFilled}/${gradeEvents.length}
              </span>
            </div>
          </div>
        `;
      }

      const assigned = getAssignedStudentsForEvent(ev, color);
      const isFull = assigned.length >= ev.quota;
      const isOver = assigned.length > ev.quota;
      const isOddInGroup = (idxInGroup % 2 === 0);

      // Status pill styling
      let statusPill = '';
      if (isOver) {
        statusPill = `<span class="px-3 py-1 rounded-full text-xs font-mono font-black bg-rose-100 text-rose-800 border-2 border-rose-300 shadow-2xs">⚠️ ${isEn ? 'Exceeded' : 'เกินโควตา'}: ${assigned.length}/${ev.quota}</span>`;
      } else if (isFull) {
        statusPill = `<span class="px-3 py-1 rounded-full text-xs font-mono font-black bg-emerald-100 text-emerald-800 border-2 border-emerald-400 shadow-2xs">✓ ${isEn ? 'Full Quota' : 'ลงครบแล้ว'}: ${assigned.length}/${ev.quota}</span>`;
      } else {
        statusPill = `<span class="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-100 text-amber-900 border-2 border-amber-300 shadow-2xs">${isEn ? 'Open' : 'ยังว่าง'}: ${assigned.length}/${ev.quota}</span>`;
      }

      // Gender badge for clarity (Boy / Girl / Mixed)
      let genderBadge = '';
      if (ev.gender === 'Boy') {
        genderBadge = `<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-sky-100 text-sky-800 border border-sky-300">👦 ${isEn ? 'Boys' : 'ชาย'}</span>`;
      } else if (ev.gender === 'Girl') {
        genderBadge = `<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-pink-100 text-pink-800 border border-pink-300">👧 ${isEn ? 'Girls' : 'หญิง'}</span>`;
      } else {
        genderBadge = `<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-300">👥 ${isEn ? 'Mixed / Any' : 'ผสม / ไม่จำกัดเพศ'}</span>`;
      }

      const cardBorderClass = isOddInGroup ? meta.cardOddBorder : meta.cardEvenBorder;
      const cardHeaderClass = isOddInGroup ? meta.cardOddHeader : meta.cardEvenHeader;
      const codeBadgeClass = isOddInGroup ? meta.codeBadgeOdd : meta.codeBadgeEven;
      const hasCustomSlots = ev.slotsConfig && Array.isArray(ev.slotsConfig);

      sectionsHtml += `
        <div class="rounded-2xl ${cardBorderClass} shadow-xs overflow-hidden transition hover:shadow-md">
          <!-- Card Header -->
          <div class="p-4 sm:p-5 ${cardHeaderClass} flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2.5 py-0.5 rounded-md text-xs font-mono font-black ${codeBadgeClass} shadow-2xs">${ev.code}</span>
                <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-white/90 text-slate-800 border border-slate-300">
                  ${isEn ? `G${ev.minGrade}` + (ev.maxGrade !== ev.minGrade ? `–G${ev.maxGrade}` : '') : `ป.${ev.minGrade}` + (ev.maxGrade !== ev.minGrade ? `–ป.${ev.maxGrade}` : '')}
                </span>
                ${genderBadge}
                ${ev.recommendedClass ? `
                  <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-50 text-amber-900 border border-amber-300">
                    🏫 ${isEn && ev.recommendedClassEn ? ev.recommendedClassEn : ev.recommendedClass}
                  </span>
                ` : ''}
                <span class="text-slate-400">•</span>
                <span class="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <svg class="w-3.5 h-3.5 text-slate-500 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  ${ev.time} (${isEn ? 'Call' : 'รายงานตัว'}: <strong class="text-rose-700">${ev.callTime}</strong>)
                </span>
              </div>
              <h4 class="text-base sm:text-lg font-black text-[#0B1E36] font-royal pt-0.5">
                ${isEn ? ev.titleEn : ev.title}
              </h4>
            </div>

            <div class="flex items-center gap-3 shrink-0">
              ${statusPill}
            </div>
          </div>

          <!-- Rules & Medals Directives Banner -->
          <div class="px-4 py-2.5 ${meta.rulesBar} text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div class="space-y-0.5">
              <div><strong>${isEn ? 'Rules:' : 'กติกา:'}</strong> ${isEn && ev.rulesEn ? ev.rulesEn : ev.rules}</div>
              <div><strong>${isEn ? 'Medals:' : 'เหรียญรางวัล:'}</strong> ${isEn && ev.medalsEn ? ev.medalsEn : ev.medals}</div>
            </div>
            <div class="text-[11px] shrink-0 font-bold bg-white/80 px-2.5 py-1 rounded-lg border border-slate-200/80">
              ${isEn ? 'Locked Quota:' : 'ล็อกโควตา:'} <strong class="text-[#0B1E36] font-mono">${ev.quota} ${isEn ? 'Athletes' : 'คนต่อสี'}</strong>
            </div>
          </div>

          <!-- Slots Roster Grid -->
          <div class="p-4 sm:p-5 bg-white">
            <div class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>${isEn ? 'Athlete Squad Slots (Exact Locked Count)' : 'ช่องใส่รายชื่อนักกีฬา (ตามจำนวนโควตาที่กำหนด)'}:</span>
              <span class="text-[11px] font-mono font-bold text-slate-600">${assigned.length} / ${ev.quota} filled</span>
            </div>

            <!-- Grid of Slots -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      `;

      // Render Slots: We create locked slots from 0 to ev.quota - 1
      for (let slotIdx = 0; slotIdx < ev.quota; slotIdx++) {
        const student = assigned[slotIdx];
        const slotConfig = hasCustomSlots ? ev.slotsConfig[slotIdx] : null;
        const slotLabel = slotConfig ? (isEn ? slotConfig.labelEn : slotConfig.label) : `${isEn ? 'Slot' : 'ช่องที่'} #${slotIdx + 1}`;

        if (student) {
          // Slot is FILLED -> Run Soft Validation
          const warnings = getStudentSlotWarnings(student, ev, slotIdx);
          const hasWarning = warnings.length > 0;

          sectionsHtml += `
            <div class="rounded-xl p-3 border-2 transition flex flex-col justify-between space-y-2 ${
              hasWarning 
                ? 'border-rose-400 bg-rose-50/70 shadow-2xs' 
                : 'border-emerald-300 bg-emerald-50/40 shadow-2xs'
            }">
              <div class="space-y-1">
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded font-mono ${
                    hasWarning ? 'bg-rose-200 text-rose-900' : 'bg-emerald-200/80 text-emerald-900'
                  }">
                    ${slotLabel}
                  </span>
                  <span class="text-[10px] font-mono font-bold text-slate-400">#${student.id}</span>
                </div>

                <div class="flex items-center gap-1.5 pt-1">
                  <div class="font-bold text-xs text-[#0B1E36] truncate" title="${student.fullName}">
                    ${student.fullName}
                  </div>
                </div>

                <div class="text-[11px] text-slate-600 font-semibold flex items-center gap-2">
                  <span>${isEn ? 'Nickname:' : 'ชื่อเล่น:'} <strong class="text-amber-800">${student.nickname}</strong></span>
                  <span class="text-slate-300">•</span>
                  <span>${student.class} #${student.no}</span>
                  <span class="text-slate-300">•</span>
                  <span>${student.gender === 'Boy' ? (isEn ? 'Boy' : 'ชาย') : (isEn ? 'Girl' : 'หญิง')}</span>
                </div>

                <!-- Soft Validation Warning Badges (ขึ้นสีแดงชัดเจนเมื่อไม่ตรงเกณฑ์ แต่ลงได้) -->
                ${hasWarning ? `
                  <div class="pt-1.5 space-y-1">
                    ${warnings.map(w => `
                      <div class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                        <span>${w}</span>
                      </div>
                    `).join('')}
                  </div>
                ` : `
                  <div class="text-[10px] font-bold text-emerald-700 flex items-center gap-1 pt-0.5">
                    <svg class="w-3 h-3 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                    <span>${isEn ? 'Eligible & Valid' : 'ตรงตามเกณฑ์และกติกา'}</span>
                  </div>
                `}
              </div>

              <!-- Action button: Remove -->
              <div class="pt-2 border-t border-slate-200/60 flex items-center justify-end gap-1.5">
                <button 
                  onclick="removeStudentFromEventPrompt(${student.id}, '${ev.code}')"
                  class="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-rose-600 hover:bg-rose-100 transition flex items-center gap-1 cursor-pointer"
                  title="${isEn ? 'Remove student from this slot' : 'ปลดนักเรียนออกจากช่องนี้'}"
                >
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                  <span>${isEn ? 'Remove' : 'ปลดชื่อ'}</span>
                </button>
              </div>
            </div>
          `;
        } else {
          // Slot is EMPTY -> Render Open Slot with + Select Student button
          sectionsHtml += `
            <div class="rounded-xl p-3 border-2 border-dashed border-slate-300 hover:border-amber-500 bg-slate-50/50 hover:bg-amber-50/30 transition flex flex-col justify-between space-y-3">
              <div class="space-y-1">
                <div class="flex items-center justify-between">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded font-mono bg-slate-200 text-slate-700">
                    ${slotLabel}
                  </span>
                  <span class="text-[10px] font-semibold text-amber-800 bg-amber-100/80 border border-amber-300 px-2 py-0.5 rounded">
                    ${isEn ? 'Empty' : 'ว่าง'}
                  </span>
                </div>
                <div class="text-xs text-slate-500 pt-1 italic">
                  ${slotConfig && (isEn && slotConfig.roleEn ? slotConfig.roleEn : slotConfig.role) ? (isEn && slotConfig.roleEn ? slotConfig.roleEn : slotConfig.role) : (isEn ? 'Click below to assign an athlete' : 'คลิกปุ่มด้านล่างเพื่อเลือกนักเรียนลงช่องนี้')}
                </div>
              </div>

              <div>
                <button 
                  onclick="openAddStudentToEventModal('${ev.code}', ${slotIdx})"
                  class="w-full py-2 px-3 rounded-xl text-xs font-bold bg-[#0B1E36] hover:bg-[#162F52] text-white transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <svg class="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                  <span>${isEn ? '+ Select Athlete' : '+ เลือกนักเรียนลงช่องนี้'}</span>
                </button>
              </div>
            </div>
          `;
        }
      }

      // If there are more students than quota (Over-quota from legacy registrations), render them as extra warning boxes
      if (assigned.length > ev.quota) {
        for (let extraIdx = ev.quota; extraIdx < assigned.length; extraIdx++) {
          const stExtra = assigned[extraIdx];
          sectionsHtml += `
            <div class="rounded-xl p-3 border-2 border-rose-300 bg-rose-50/80 shadow-2xs flex flex-col justify-between space-y-2 col-span-full">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-rose-800">${isEn ? `⚠️ Over-Quota Entry (#${extraIdx + 1} of ${ev.quota} quota)` : `⚠️ รายชื่อเกินโควตา (คนที่ ${extraIdx + 1} จากโควตา ${ev.quota} คน)`}</span>
                <span class="text-xs font-bold text-slate-800">${stExtra.fullName} (${stExtra.nickname} - ${stExtra.class})</span>
                <button 
                  onclick="removeStudentFromEventPrompt(${stExtra.id}, '${ev.code}')"
                  class="px-2.5 py-1 rounded text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white transition cursor-pointer"
                >
                  ${isEn ? 'Remove Extra' : 'ปลดชื่อที่เกินออก'}
                </button>
              </div>
            </div>
          `;
        }
      }

      sectionsHtml += `
            </div>
          </div>
        </div>
      `;
    });

    sectionsHtml += `
        </div>
      </div>
    `;
  });

  sectionsHtml += `</div>`;

  if (totalMatchedEvents === 0) {
    html += `
      <div class="rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-400 text-xs">
        ${isEn ? 'No competition events found matching your search.' : 'ไม่พบรายการแข่งขันที่ตรงกับเงื่อนไขการค้นหา'}
      </div>
    `;
  } else {
    html += sectionsHtml;
  }

  container.innerHTML = html;
}

// Actions
function setEventRegColor(col) {
  EVENT_REG_STATE.selectedColor = col;
  renderEventRegistrationView();
}

function setEventRegCategory(cat) {
  EVENT_REG_STATE.selectedCategory = cat;
  renderEventRegistrationView();
}

function setEventRegSearch(q) {
  EVENT_REG_STATE.searchQuery = q;
  renderEventRegistrationView();
}

// ==========================================
// MODAL: Pick & Assign Student with Soft Validation
// ==========================================
function openAddStudentToEventModal(eventCode, slotIndex = null) {
  EVENT_REG_STATE.activeModalEventCode = eventCode;
  EVENT_REG_STATE.activeModalSlotIndex = slotIndex;
  EVENT_REG_STATE.modalSearchQuery = '';
  EVENT_REG_STATE.modalFilterMode = 'all';

  const modal = document.getElementById('modal-event-student-picker');
  if (!modal) return;

  renderModalStudentList();
  modal.classList.remove('hidden');
}

function closeEventStudentPickerModal() {
  const modal = document.getElementById('modal-event-student-picker');
  if (modal) modal.classList.add('hidden');
  EVENT_REG_STATE.activeModalEventCode = null;
  EVENT_REG_STATE.activeModalSlotIndex = null;
}

function setModalSearch(val) {
  EVENT_REG_STATE.modalSearchQuery = val;
  renderModalStudentList();
}

function setModalFilterMode(mode) {
  EVENT_REG_STATE.modalFilterMode = mode;
  renderModalStudentList();
}

function renderModalStudentList() {
  const listContainer = document.getElementById('modal-student-picker-list');
  const titleEl = document.getElementById('modal-student-picker-title');
  const subtitleEl = document.getElementById('modal-student-picker-subtitle');
  if (!listContainer) return;

  const isEn = typeof getLang === 'function' && getLang() === 'en';
  const eventCode = EVENT_REG_STATE.activeModalEventCode;
  const slotIdx = EVENT_REG_STATE.activeModalSlotIndex;
  const ev = EVENT_REGISTRATION_CONFIG.find(e => e.code === eventCode);
  if (!ev) return;

  const color = EVENT_REG_STATE.selectedColor;
  const slotConfig = ev.slotsConfig && slotIdx !== null && ev.slotsConfig[slotIdx] ? ev.slotsConfig[slotIdx] : null;

  if (titleEl) {
    titleEl.textContent = isEn 
      ? `Assign Athlete: ${ev.titleEn} ${slotConfig ? '(' + slotConfig.labelEn + ')' : ''}`
      : `เลือกนักเรียนลง: ${ev.title} ${slotConfig ? '(' + slotConfig.label + ')' : ''}`;
  }

  if (subtitleEl) {
    subtitleEl.textContent = isEn
      ? `House: ${color} • Target: G${ev.minGrade}–G${ev.maxGrade} • Gender: ${ev.gender} • Soft validation warning applies if mismatched.`
      : `อาณาจักร ${color} • เกณฑ์: ป.${ev.minGrade}–ป.${ev.maxGrade} • เพศ: ${ev.gender === 'Boy' ? 'ชาย' : ev.gender === 'Girl' ? 'หญิง' : 'ไม่จำกัด'} (สามารถเลือกลงได้ หากไม่ตรงเกณฑ์จะขึ้นเตือนสีแดง)`;
  }

  // 1. Get ALL students of this house color (do NOT hard block)
  let students = APP_STATE.students.filter(s => s.color === color);

  // 2. Filter out students already in THIS event
  students = students.filter(s => !isStudentAssignedToEvent(s, ev));

  // 3. Search query
  const q = (EVENT_REG_STATE.modalSearchQuery || '').trim().toLowerCase();
  if (q) {
    students = students.filter(s => 
      s.fullName.toLowerCase().includes(q) ||
      s.nickname.toLowerCase().includes(q) ||
      s.class.toLowerCase().includes(q) ||
      String(s.no).includes(q)
    );
  }

  // 4. Modal Filter Mode
  if (EVENT_REG_STATE.modalFilterMode === 'zero_events') {
    students = students.filter(s => !s.events || s.events.length === 0);
  } else if (EVENT_REG_STATE.modalFilterMode === 'eligible_only') {
    students = students.filter(s => {
      const warnings = getStudentSlotWarnings(s, ev, slotIdx);
      return warnings.length === 0;
    });
  }

  // 5. Partition into 2 Groups: Eligible (Recommended) vs Other (Allowed with Warnings)
  const eligibleGroup = [];
  const otherGroup = [];

  students.forEach(s => {
    const warnings = getStudentSlotWarnings(s, ev, slotIdx);
    if (warnings.length === 0) {
      eligibleGroup.push({ student: s, warnings: [] });
    } else {
      otherGroup.push({ student: s, warnings: warnings });
    }
  });

  // Sort each group: 0 events first, then grade, then class number
  const sortFn = (a, b) => {
    const aEv = a.student.events ? a.student.events.length : 0;
    const bEv = b.student.events ? b.student.events.length : 0;
    if (aEv !== bEv) return aEv - bEv;
    if (a.student.grade !== b.student.grade) return a.student.grade - b.student.grade;
    return a.student.no - b.student.no;
  };

  eligibleGroup.sort(sortFn);
  otherGroup.sort(sortFn);

  if (eligibleGroup.length === 0 && otherGroup.length === 0) {
    listContainer.innerHTML = `
      <div class="p-8 text-center text-slate-400 text-xs">
        ${isEn ? 'No students found matching your search.' : 'ไม่พบรายชื่อนักเรียนสีนี้ตามคำค้นหา'}
      </div>
    `;
    return;
  }

  const renderStudentItem = (item, isRecommended) => {
    const s = item.student;
    const warnings = item.warnings;
    const eventCount = s.events ? s.events.length : 0;

    let badge = '';
    if (eventCount === 0) {
      badge = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">0 Events (${isEn ? 'Priority' : 'ยังไม่มีแข่ง - แนะนำ'})</span>`;
    } else {
      badge = `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">${eventCount} ${isEn ? 'Events' : 'รายการ'}</span>`;
    }

    return `
      <div class="p-3 rounded-xl border transition flex items-center justify-between gap-3 ${
        isRecommended 
          ? 'bg-white hover:bg-emerald-50/30 border-slate-200 hover:border-emerald-300' 
          : 'bg-rose-50/30 hover:bg-rose-50/60 border-rose-200 hover:border-rose-300'
      }">
        <div class="space-y-1 min-w-0 pr-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-bold text-slate-900">${s.fullName}</span>
            <span class="text-xs font-bold text-amber-800">(${s.nickname})</span>
            ${badge}
          </div>

          <div class="text-[11px] text-slate-500">
            ${s.class} #${s.no} • ${s.gender === 'Boy' ? (isEn ? 'Boy' : 'ชาย') : (isEn ? 'Girl' : 'หญิง')}
          </div>

          <!-- Red Warnings if any -->
          ${warnings.length > 0 ? `
            <div class="pt-1 flex flex-wrap gap-1">
              ${warnings.map(w => `
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                  ${w}
                </span>
              `).join('')}
            </div>
          ` : ''}

          ${eventCount > 0 ? `
            <div class="text-[10px] text-slate-400 truncate max-w-md">
              ${isEn ? 'Registered:' : 'รายการที่ลงแล้ว:'} ${s.events.join(', ')}
            </div>
          ` : ''}
        </div>

        <button 
          onclick="executeAssignStudent(${s.id}, '${ev.code}')"
          class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-2xs shrink-0 flex items-center gap-1 ${
            isRecommended
              ? 'bg-[#0B1E36] hover:bg-[#162F52] text-white'
              : 'bg-rose-700 hover:bg-rose-800 text-white'
          }"
        >
          <span>${isEn ? '+ Select' : '+ เลือกลงช่องนี้'}</span>
        </button>
      </div>
    `;
  };

  let listHtml = '';

  // Render Eligible Group
  if (eligibleGroup.length > 0) {
    listHtml += `
      <div class="mb-4">
        <div class="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span>${isEn ? 'Eligible Athletes (Recommended)' : 'นักเรียนที่ตรงตามเกณฑ์และกติกา (แนะนำ)'} (${eligibleGroup.length})</span>
        </div>
        <div class="space-y-2">
          ${eligibleGroup.map(item => renderStudentItem(item, true)).join('')}
        </div>
      </div>
    `;
  }

  // Render Other Group (allowed with red indicators)
  if (otherGroup.length > 0) {
    listHtml += `
      <div class="mt-4 pt-3 border-t border-slate-200">
        <div class="text-xs font-bold text-rose-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <svg class="w-4 h-4 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          <span>${isEn ? 'Other Athletes (Allowed with Red Warning Indicator)' : 'นักเรียนระดับชั้น/เพศอื่น (อนุญาตให้ลงได้ แต่จะแสดงเตือนสีแดง)'} (${otherGroup.length})</span>
        </div>
        <div class="space-y-2">
          ${otherGroup.map(item => renderStudentItem(item, false)).join('')}
        </div>
      </div>
    `;
  }

  listContainer.innerHTML = listHtml;
}

// Assign student (supports native match AND Soft Validation cross-grade/cross-gender overrides via [E##] tag)
function executeAssignStudent(studentId, eventCode) {
  const ev = EVENT_REGISTRATION_CONFIG.find(e => e.code === eventCode);
  if (!ev) return;

  const student = APP_STATE.students.find(s => s.id === studentId);
  if (!student) return;

  if (!student.events) student.events = [];

  // Determine whether student naturally matches this event's grade & gender constraints
  const gradeOk = (student.grade >= ev.minGrade && student.grade <= ev.maxGrade);
  const genderOk = (!ev.gender || ev.gender === 'Any' || student.gender === ev.gender);
  const targetEventName = (gradeOk && genderOk)
    ? ev.standardEventName
    : `${ev.standardEventName} [${ev.code}]`;

  if (!student.events.some(e => doesEventStringMatchEvent(e, student, ev))) {
    student.events.push(targetEventName);
  }

  saveStudentsToStorage();
  if (typeof pushStudentUpdateToCloud === 'function') {
    pushStudentUpdateToCloud(student.id, student.events);
  }

  renderEventRegistrationView();
  if (typeof renderRosterView === 'function') renderRosterView();
  if (typeof renderCallRoomView === 'function') renderCallRoomView();
  if (typeof updateRosterStats === 'function') updateRosterStats();
  if (typeof POPOVER_ROSTER_STATE !== 'undefined' && POPOVER_ROSTER_STATE.activeOrder && typeof openEventRosterPopover === 'function') {
    openEventRosterPopover(POPOVER_ROSTER_STATE.activeOrder, true);
  }

  closeEventStudentPickerModal();
  const isEn = typeof getLang === 'function' && getLang() === 'en';
  showAutoSaveIndicator(isEn ? `Assigned ${student.nickname} to ${ev.code}` : `บันทึก ${student.nickname} ลง ${ev.code} เรียบร้อยแล้ว`);
}

// Remove student ONLY from this specific event (preserves all other registered sports!)
function removeStudentFromEventPrompt(studentId, eventCode) {
  const ev = EVENT_REGISTRATION_CONFIG.find(e => e.code === eventCode);
  if (!ev) return;

  const student = APP_STATE.students.find(s => s.id === studentId);
  if (!student) return;

  const isEn = typeof getLang === 'function' && getLang() === 'en';
  const confirmMsg = isEn 
    ? `Are you sure you want to remove "${student.fullName} (${student.nickname})" from "${ev.titleEn}"?`
    : `คุณต้องการปลด "${student.fullName} (${student.nickname})" ออกจากรายการ "${ev.title}" ใช่หรือไม่?`;

  if (confirm(confirmMsg)) {
    if (!student.events) return;
    student.events = student.events.filter(e => !doesEventStringMatchEvent(e, student, ev));

    saveStudentsToStorage();
    if (typeof pushStudentUpdateToCloud === 'function') {
      pushStudentUpdateToCloud(student.id, student.events);
    }

    renderEventRegistrationView();
    if (typeof renderRosterView === 'function') renderRosterView();
    if (typeof renderCallRoomView === 'function') renderCallRoomView();
    if (typeof updateRosterStats === 'function') updateRosterStats();
    if (typeof POPOVER_ROSTER_STATE !== 'undefined' && POPOVER_ROSTER_STATE.activeOrder && typeof openEventRosterPopover === 'function') {
      openEventRosterPopover(POPOVER_ROSTER_STATE.activeOrder, true);
    }

    showAutoSaveIndicator(isEn ? `Removed ${student.nickname} from ${ev.code}` : `ปลดชื่อ ${student.nickname} เรียบร้อยแล้ว`);
  }
}

// Expose globally
if (typeof window !== 'undefined') {
  window.EVENT_REG_STATE = EVENT_REG_STATE;
  window.EVENT_REGISTRATION_CONFIG = EVENT_REGISTRATION_CONFIG;
  window.renderEventRegistrationView = renderEventRegistrationView;
  window.setEventRegColor = setEventRegColor;
  window.setEventRegCategory = setEventRegCategory;
  window.setEventRegSearch = setEventRegSearch;
  window.openAddStudentToEventModal = openAddStudentToEventModal;
  window.closeEventStudentPickerModal = closeEventStudentPickerModal;
  window.setModalSearch = setModalSearch;
  window.setModalFilterMode = setModalFilterMode;
  window.executeAssignStudent = executeAssignStudent;
  window.removeStudentFromEventPrompt = removeStudentFromEventPrompt;
  window.getStudentSlotWarnings = getStudentSlotWarnings;
  window.doesEventStringMatchEvent = doesEventStringMatchEvent;
  window.isStudentAssignedToEvent = isStudentAssignedToEvent;
  window.getAssignedStudentsForEvent = getAssignedStudentsForEvent;
}
