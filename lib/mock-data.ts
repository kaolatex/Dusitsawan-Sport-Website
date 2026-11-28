import type { Tables, TablesInsert, TablesUpdate } from '@/lib/supabase/database.types';
import type {
  GalleryImage,
  MatchSchedule,
  NewsItem,
  SportCategory,
  TeamScore,
} from '@/types';
import { mapMatch, mapMedal, mapNews, mapGallery } from '@/lib/supabase/mappers';

/**
 * Portfolio Demo Mode flag.
 * Defaults to `true` so the site runs seamlessly without a live Supabase connection.
 * Set `NEXT_PUBLIC_DEMO_MODE=false` in `.env.local` to reconnect to live Supabase.
 */
export function isDemoMode(): boolean {
  return process.env.NEXT_PUBLIC_DEMO_MODE !== 'false';
}

const DEMO_STORAGE_KEY = 'dusitsawan_demo_store_v1';

// ============================================================================
// INITIAL SEED DATA (PDPA-Compliant Fictional Data)
// ============================================================================

export const MOCK_MEDALS: TeamScore[] = [
  {
    id: 'team-pink',
    name: 'คณะ 2 สีชมพู (ดุสิตสวรรค์)',
    colorName: 'สีชมพู',
    colorHex: '#E6007E',
    gold: 12,
    silver: 8,
    bronze: 5,
    totalPoints: 112,
  },
  {
    id: 'team-blue',
    name: 'คณะ 1 สีฟ้า (นภาลัย)',
    colorName: 'สีฟ้า',
    colorHex: '#0284C7',
    gold: 10,
    silver: 9,
    bronze: 6,
    totalPoints: 99,
  },
  {
    id: 'team-green',
    name: 'คณะ 3 สีเขียว (มรกต)',
    colorName: 'สีเขียว',
    colorHex: '#16A34A',
    gold: 8,
    silver: 7,
    bronze: 9,
    totalPoints: 83,
  },
  {
    id: 'team-gold',
    name: 'คณะ 4 สีทอง (สุวรรณภูมิ)',
    colorName: 'สีทอง',
    colorHex: '#D4AF37',
    gold: 7,
    silver: 8,
    bronze: 8,
    totalPoints: 77,
  },
];

export const MOCK_ATHLETES: Tables<'athletes'>[] = [
  {
    id: 'ath-01',
    sport_id: 'sport-football',
    sub_category_id: 'sub-football-m',
    name: 'นายธนกฤต สมมติ',
    number: '10',
    position: 'กองหน้า (กัปตันทีม)',
    team: 'คณะ 2 สีชมพู',
    avatar_url: null,
    is_pinned: true,
    pinned_order: 6,
    created_at: '2026-08-10T08:00:00Z',
  },
  {
    id: 'ath-02',
    sport_id: 'sport-football',
    sub_category_id: 'sub-football-m',
    name: 'นายภาคิน จินตนาการ',
    number: '1',
    position: 'ผู้รักษาประตู',
    team: 'คณะ 2 สีชมพู',
    avatar_url: null,
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-10T08:05:00Z',
  },
  {
    id: 'ath-03',
    sport_id: 'sport-football',
    sub_category_id: 'sub-football-m',
    name: 'นายศุภวิชญ์ ตัวอย่าง',
    number: '8',
    position: 'กองกลาง',
    team: 'คณะ 2 สีชมพู',
    avatar_url: null,
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-10T08:10:00Z',
  },
  {
    id: 'ath-04',
    sport_id: 'sport-basketball',
    sub_category_id: 'sub-basket-m',
    name: 'นายณัฐพล นามสมมติ',
    number: '23',
    position: 'Point Guard',
    team: 'คณะ 2 สีชมพู',
    avatar_url: null,
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-10T08:15:00Z',
  },
  {
    id: 'ath-05',
    sport_id: 'sport-basketball',
    sub_category_id: 'sub-basket-f',
    name: 'น.ส.พิชญาดา จำลอง',
    number: '7',
    position: 'Shooting Guard',
    team: 'คณะ 2 สีชมพู',
    avatar_url: null,
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-10T08:20:00Z',
  },
  {
    id: 'ath-06',
    sport_id: 'sport-volleyball',
    sub_category_id: 'sub-volley-f',
    name: 'น.ส.กัญญาภัค ทดสอบ',
    number: '12',
    position: 'ตัวเซต (Setter)',
    team: 'คณะ 2 สีชมพู',
    avatar_url: null,
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-10T08:25:00Z',
  },
  {
    id: 'ath-07',
    sport_id: 'sport-athletics',
    sub_category_id: 'sub-track-100m',
    name: 'นายวรเมธ แสนไว',
    number: '204',
    position: 'วิ่งระยะสั้น 100 ม.',
    team: 'คณะ 2 สีชมพู',
    avatar_url: null,
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-10T08:30:00Z',
  },
  {
    id: 'ath-08',
    sport_id: 'sport-esports',
    sub_category_id: null,
    name: 'นายกิตติพศ สายฟ้า (DemoPlayer)',
    number: '99',
    position: 'Jungle / Shotcaller',
    team: 'คณะ 2 สีชมพู',
    avatar_url: null,
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-10T08:35:00Z',
  },
];

export const MOCK_SUBCATEGORIES: Tables<'sport_subcategories'>[] = [
  {
    id: 'sub-football-m',
    sport_id: 'sport-football',
    name: 'รุ่นมัธยมปลาย ชาย',
    description: 'ตัวแทนนักกีฬาฟุตบอลชายระดับชั้น ม.4 - ม.6',
    rules: ['สวมสนับแข้งและชุดประจำคณะสีครบทุกคน'],
    sort_order: 0,
  },
  {
    id: 'sub-basket-m',
    sport_id: 'sport-basketball',
    name: 'รุ่นทั่วไป ชาย',
    description: 'ประเภททีมชาย 5 คน',
    rules: [],
    sort_order: 0,
  },
  {
    id: 'sub-basket-f',
    sport_id: 'sport-basketball',
    name: 'รุ่นทั่วไป หญิง',
    description: 'ประเภททีมหญิง 5 คน',
    rules: [],
    sort_order: 1,
  },
  {
    id: 'sub-volley-f',
    sport_id: 'sport-volleyball',
    name: 'ประเภททีมหญิง',
    description: 'นักกีฬาวอลเลย์บอลหญิงตัวแทนคณะสี',
    rules: [],
    sort_order: 0,
  },
  {
    id: 'sub-track-100m',
    sport_id: 'sport-athletics',
    name: 'วิ่ง 100 เมตร & ผลัด 4×100 เมตร',
    description: 'ประเภทลู่ความเร็วสูง',
    rules: [],
    sort_order: 0,
  },
];

export const MOCK_SPORTS: SportCategory[] = [
  {
    id: 'sport-football',
    name: 'ฟุตบอล 7 คน',
    description: 'การแข่งขันฟุตบอล 7 คน สนามหญ้ากลาง แบ่งสายแบบพบกันหมดในรอบแรกและแพ้คัดออกในรอบชิง',
    iconName: 'Trophy',
    rules: [
      'แข่งขันครึ่งละ 15 นาที พักครึ่ง 5 นาที',
      'เปลี่ยนตัวได้ไม่จำกัดจำนวนครั้งแบบเข้า-ออก',
      'หากเสมอกันในรอบชิงชนะเลิศ ให้ตัดสินด้วยการยิงจุดโทษ 3 คน',
    ],
    subCategories: [
      {
        id: 'sub-football-m',
        name: 'รุ่นมัธยมปลาย ชาย',
        description: 'ตัวแทนนักกีฬาฟุตบอลชายระดับชั้น ม.4 - ม.6',
        rules: ['สวมสนับแข้งและชุดประจำคณะสีครบทุกคน'],
        athletes: [
          { id: 'ath-01', name: 'นายธนกฤต สมมติ', number: '10', position: 'กองหน้า (กัปตันทีม)', team: 'คณะ 2 สีชมพู' },
          { id: 'ath-02', name: 'นายภาคิน จินตนาการ', number: '1', position: 'ผู้รักษาประตู', team: 'คณะ 2 สีชมพู' },
          { id: 'ath-03', name: 'นายศุภวิชญ์ ตัวอย่าง', number: '8', position: 'กองกลาง', team: 'คณะ 2 สีชมพู' },
        ],
      },
    ],
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'sport-basketball',
    name: 'บาสเกตบอล',
    description: 'การแข่งขันบาสเกตบอล 5×5 ณ อาคารอเนกประสงค์ ใช้กติกาสากล FIBA ฉบับปรับปรุงสำหรับกีฬาสี',
    iconName: 'Flame',
    rules: [
      'แข่งขัน 4 ควอเตอร์ ควอเตอร์ละ 8 นาที (เวลาไหล ยกเว้น 2 นาทีสุดท้าย)',
      'ฟาวล์บุคคลครบ 5 ครั้ง หมดสิทธิ์ลงเล่นในเกมนั้น',
    ],
    subCategories: [
      {
        id: 'sub-basket-m',
        name: 'รุ่นทั่วไป ชาย',
        description: 'ประเภททีมชาย 5 คน',
        athletes: [
          { id: 'ath-04', name: 'นายณัฐพล นามสมมติ', number: '23', position: 'Point Guard', team: 'คณะ 2 สีชมพู' },
        ],
      },
      {
        id: 'sub-basket-f',
        name: 'รุ่นทั่วไป หญิง',
        description: 'ประเภททีมหญิง 5 คน',
        athletes: [
          { id: 'ath-05', name: 'น.ส.พิชญาดา จำลอง', number: '7', position: 'Shooting Guard', team: 'คณะ 2 สีชมพู' },
        ],
      },
    ],
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'sport-volleyball',
    name: 'วอลเลย์บอล',
    description: 'การแข่งขันวอลเลย์บอลในร่ม ระบบชนะ 2 ใน 3 เซต สนามโรงยิมเนเซียม',
    iconName: 'Award',
    rules: [
      'เซตที่ 1 และ 2 แข่งขัน 25 คะแนน (ดิวซ์ห่าง 2 คะแนน)',
      'เซตตัดสิน (เซตที่ 3) แข่งขัน 15 คะแนน เปลี่ยนแดนเมื่อครบ 8 คะแนน',
    ],
    subCategories: [
      {
        id: 'sub-volley-f',
        name: 'ประเภททีมหญิง',
        description: 'นักกีฬาวอลเลย์บอลหญิงตัวแทนคณะสี',
        athletes: [
          { id: 'ath-06', name: 'น.ส.กัญญาภัค ทดสอบ', number: '12', position: 'ตัวเซต (Setter)', team: 'คณะ 2 สีชมพู' },
        ],
      },
    ],
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'sport-athletics',
    name: 'กรีฑา (ลู่และลาน)',
    description: 'การแข่งขันวิ่งระยะสั้น วิ่งผลัด 4×100 เมตร และวิ่งระยะกลาง ณ สนามกรีฑาหลัก',
    iconName: 'Zap',
    rules: [
      'นักกีฬารายงานตัวที่จุดสตาร์ตล่วงหน้าอย่างน้อย 15 นาที',
      'การออกตัวฟาวล์ครั้งที่ 2 ถือว่าหมดสิทธิ์การแข่งขันในรายการนั้น',
    ],
    subCategories: [
      {
        id: 'sub-track-100m',
        name: 'วิ่ง 100 เมตร & ผลัด 4×100 เมตร',
        description: 'ประเภทลู่ความเร็วสูง',
        athletes: [
          { id: 'ath-07', name: 'นายวรเมธ แสนไว', number: '204', position: 'วิ่งระยะสั้น 100 ม.', team: 'คณะ 2 สีชมพู' },
        ],
      },
    ],
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'sport-esports',
    name: 'อีสปอร์ต (RoV)',
    description: 'การแข่งขันกีฬาอิเล็กทรอนิกส์ Arena of Valor (RoV) ระบบ Tournament Draft Pick 5v5',
    iconName: 'Gamepad2',
    rules: [
      'รอบคัดเลือกใช้ระบบ Best of 1 และรอบชิงชนะเลิศใช้ระบบ Best of 3',
      'อนุญาตให้หยุดเกม (Pause) ได้ทีมละไม่เกิน 2 ครั้ง กรณีเกิดปัญหาทางเทคนิค',
    ],
    athletes: [
      { id: 'ath-08', name: 'นายกิตติพศ สายฟ้า (DemoPlayer)', number: '99', position: 'Jungle / Shotcaller', team: 'คณะ 2 สีชมพู' },
    ],
    isPinned: false,
    pinnedOrder: 0,
  },
];

export const MOCK_MATCHES: MatchSchedule[] = [
  {
    id: 'match-01',
    sportId: 'sport-football',
    sportName: 'ฟุตบอล 7 คน (ชาย)',
    stage: 'รอบชิงชนะเลิศ',
    matchType: 'versus',
    teamA: { name: 'คณะ 2 สีชมพู', colorHex: '#E6007E', score: 3 },
    teamB: { name: 'คณะ 1 สีฟ้า', colorHex: '#0284C7', score: 2 },
    status: 'completed',
    date: '15 ส.ค. 2569',
    time: '15:30',
    location: 'สนามฟุตบอลหลัก',
    isPinned: true,
    pinnedOrder: 1,
  },
  {
    id: 'match-02',
    sportId: 'sport-basketball',
    sportName: 'บาสเกตบอล (ชาย)',
    stage: 'รอบชิงชนะเลิศ',
    matchType: 'versus',
    teamA: { name: 'คณะ 2 สีชมพู', colorHex: '#E6007E', score: 42 },
    teamB: { name: 'คณะ 4 สีทอง', colorHex: '#D4AF37', score: 39 },
    status: 'live',
    date: '15 ส.ค. 2569',
    time: '14:00',
    location: 'อาคารอเนกประสงค์',
    isPinned: true,
    pinnedOrder: 2,
  },
  {
    id: 'match-03',
    sportId: 'sport-athletics',
    sportName: 'วิ่ง 100 เมตร ชาย',
    stage: 'รอบชิงชนะเลิศ',
    matchType: 'track',
    teamA: { name: 'คณะ 2 สีชมพู', colorHex: '#E6007E' },
    teamB: { name: 'รวม 4 คณะสี', colorHex: '#0284C7' },
    competitors: [
      { lane: 1, name: 'คณะ 2 สีชมพู', colorHex: '#E6007E', score: 11.42, place: 1 },
      { lane: 2, name: 'คณะ 1 สีฟ้า', colorHex: '#0284C7', score: 11.68, place: 2 },
      { lane: 3, name: 'คณะ 3 สีเขียว', colorHex: '#16A34A', score: 11.95, place: 3 },
      { lane: 4, name: 'คณะ 4 สีทอง', colorHex: '#D4AF37', score: 12.14, place: 4 },
    ],
    status: 'completed',
    date: '15 ส.ค. 2569',
    time: '10:30',
    location: 'ลู่วิ่งสนามกลาง',
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'match-04',
    sportId: 'sport-volleyball',
    sportName: 'วอลเลย์บอล (หญิง)',
    stage: 'รอบรองชนะเลิศ',
    matchType: 'versus',
    teamA: { name: 'คณะ 2 สีชมพู', colorHex: '#E6007E', score: 2 },
    teamB: { name: 'คณะ 3 สีเขียว', colorHex: '#16A34A', score: 0 },
    status: 'completed',
    date: '15 ส.ค. 2569',
    time: '11:15',
    location: 'โรงยิมเนเซียม 1',
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'match-05',
    sportId: 'sport-esports',
    sportName: 'อีสปอร์ต RoV',
    stage: 'รอบชิงชนะเลิศ (Bo3)',
    matchType: 'versus',
    teamA: { name: 'คณะ 2 สีชมพู', colorHex: '#E6007E', score: 1 },
    teamB: { name: 'คณะ 1 สีฟ้า', colorHex: '#0284C7', score: 1 },
    status: 'live',
    date: '15 ส.ค. 2569',
    time: '13:30',
    location: 'หอประชุมใหญ่ (Main Stage)',
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'match-06',
    sportId: 'sport-athletics',
    sportName: 'วิ่งผลัด 4×100 เมตร ผสม',
    stage: 'รอบชิงชนะเลิศ',
    matchType: 'track',
    teamA: { name: 'คณะ 2 สีชมพู', colorHex: '#E6007E' },
    teamB: { name: 'รวม 4 คณะสี', colorHex: '#16A34A' },
    competitors: [
      { lane: 1, name: 'คณะ 1 สีฟ้า', colorHex: '#0284C7', score: 48.12, place: 1 },
      { lane: 2, name: 'คณะ 2 สีชมพู', colorHex: '#E6007E', score: 48.35, place: 2 },
      { lane: 3, name: 'คณะ 4 สีทอง', colorHex: '#D4AF37', score: 49.08, place: 3 },
      { lane: 4, name: 'คณะ 3 สีเขียว', colorHex: '#16A34A', score: 49.64, place: 4 },
    ],
    status: 'completed',
    date: '15 ส.ค. 2569',
    time: '12:00',
    location: 'ลู่วิ่งสนามกลาง',
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'match-07',
    sportId: 'sport-basketball',
    sportName: 'บาสเกตบอล (หญิง)',
    stage: 'รอบชิงชนะเลิศ',
    matchType: 'versus',
    teamA: { name: 'คณะ 2 สีชมพู', colorHex: '#E6007E' },
    teamB: { name: 'คณะ 3 สีเขียว', colorHex: '#16A34A' },
    status: 'upcoming',
    date: '16 ส.ค. 2569',
    time: '09:30',
    location: 'อาคารอเนกประสงค์',
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'match-08',
    sportId: 'sport-athletics',
    sportName: 'วิ่งผลัด 4×400 เมตร ชาย',
    stage: 'รอบชิงชนะเลิศ',
    matchType: 'track',
    teamA: { name: 'คณะ 2 สีชมพู', colorHex: '#E6007E' },
    teamB: { name: 'รวม 4 คณะสี', colorHex: '#D4AF37' },
    competitors: [
      { lane: 1, name: 'คณะ 2 สีชมพู', colorHex: '#E6007E' },
      { lane: 2, name: 'คณะ 1 สีฟ้า', colorHex: '#0284C7' },
      { lane: 3, name: 'คณะ 3 สีเขียว', colorHex: '#16A34A' },
      { lane: 4, name: 'คณะ 4 สีทอง', colorHex: '#D4AF37' },
    ],
    status: 'upcoming',
    date: '16 ส.ค. 2569',
    time: '15:00',
    location: 'ลู่วิ่งสนามกลาง',
    isPinned: false,
    pinnedOrder: 0,
  },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'news-01',
    title: 'คณะ 2 สีชมพู คว้าชัยฟุตบอล 7 คน สุดมันส์ เฉือนชนะสีฟ้า 3-2 คว้าเหรียญทองแรก!',
    excerpt: 'เกมรอบชิงชนะเลิศสุดเดือดที่สนามกลาง ทัพนักกีฬาฟุตบอลดุสิตสวรรค์ยิงประตูชัยช่วงทดเวลาบาดเจ็บ ท่ามกลางเสียงเชียร์กระหึ่มอัฒจันทร์',
    content:
      'การแข่งขันฟุตบอล 7 คน รอบชิงชนะเลิศ ประจำงานดุสิตสวรรค์เกมส์ จบลงด้วยความประทับใจ เมื่อทีมคณะ 2 สีชมพู เอาชนะคณะ 1 สีฟ้า ไปได้อย่างเฉียดฉิว 3-2 ประตู\n\nโดยในครึ่งแรกทั้งสองทีมผลัดกันรุกและรับอย่างสูสี ก่อนที่ช่วงท้ายเกมกัปตันทีมสีชมพูจะซัดประตูชัยปิดกล่อง พาคณะดุสิตสวรรค์คว้าเหรียญทองสำคัญพร้อมเก็บคะแนนรวมขึ้นนำเป็นจ่าฝูงได้สำเร็จ',
    date: '15 ส.ค. 2569',
    category: 'sports',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop',
    isFeatured: true,
    isPinned: true,
    pinnedOrder: 3,
  },
  {
    id: 'news-02',
    title: 'แจ้งจุดรวมพลขบวนพาเหรดและสวัสดิการน้ำดื่ม คณะ 2 สีชมพู',
    excerpt: 'ขอให้นักเรียนและกองเชียร์คณะสีชมพูมารายงานตัวที่ซุ้มดุสิตสวรรค์เวลา 07:30 น. พร้อมรับริบบิ้นและน้ำดื่มฟรีตลอดวัน',
    content:
      'ฝ่ายสวัสดิการคณะ 2 สีชมพู ขอแจ้งกำหนดการรวมพลขบวนพาเหรดในเวลา 07:30 น. ณ ลานกิจกรรมหน้าซุ้มคณะสี โดยเตรียมจุดบริการน้ำดื่ม ผ้าเย็น และจุดปฐมพยาบาลไว้ให้บริการนักกีฬาและกองเชียร์ทุกท่านตลอดทั้งวัน\n\nสามารถตรวจสอบตารางแข่งขันและสนามแข่งได้แบบเรียลไทม์ผ่านหน้าตารางแข่งขันบนเว็บไซต์นี้',
    date: '14 ส.ค. 2569',
    category: 'announcement',
    imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623266013b?q=80&w=1000&auto=format&fit=crop',
    isFeatured: false,
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'news-03',
    title: 'เปิดตัวฟีเจอร์แชร์ผลสกอร์ลง IG Story อัตโนมัติ สำหรับชาวดุสิตสวรรค์!',
    excerpt: 'ร่วมฉลองชัยชนะไปกับนักกีฬาของเราได้ง่ายๆ เพียงกดปุ่มแชร์ที่การ์ดผลการแข่งขัน ระบบจะสร้างภาพความละเอียดสูงพร้อมแชร์ลง Story ทันที',
    content:
      'ทีมพัฒนาเว็บไซต์คณะ 2 สีชมพู เปิดตัวฟีเจอร์ Match Result Card Generator ที่รองรับการสร้างภาพสรุปผลการแข่งขันทั้งแนวตั้ง 9:16 สำหรับ Instagram Story และแนวนอนสำหรับโพสต์โซเชียล โดยเลือกได้ทั้งธีมสว่างและธีมมืด สามารถทดลองกดใช้งานได้ที่หน้าตารางแข่งขันทุกคู่ที่มีผลสกอร์แล้ว',
    date: '14 ส.ค. 2569',
    category: 'activity',
    imageUrl: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=1000&auto=format&fit=crop',
    isFeatured: false,
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'news-04',
    title: 'สรุปเหรียญกรีฑาช่วงเช้า สีชมพูเก็บเพิ่ม 1 ทอง 1 เงิน จากวิ่ง 100 ม. และ 4×100 ม.',
    excerpt: 'ทัพนักกรีฑาคณะ 2 โชว์ฟอร์มยอดเยี่ยม คว้าเหรียญทองวิ่ง 100 เมตรชาย ด้วยสถิติ 11.42 วินาที',
    content:
      'บรรยากาศการแข่งขันกรีฑาช่วงเช้าเป็นไปอย่างคึกคัก โดยตัวแทนนักวิ่งจากคณะ 2 สีชมพู ทำผลงานได้อย่างยอดเยี่ยม คว้าอันดับ 1 ในรายการวิ่ง 100 เมตร ชาย และคว้าเหรียญเงินในรายการวิ่งผลัด 4×100 เมตร ผสม เพิ่มแต้มสำคัญให้กับตารางคะแนนรวมของคณะสี',
    date: '15 ส.ค. 2569',
    category: 'sports',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?q=80&w=1000&auto=format&fit=crop',
    isFeatured: false,
    isPinned: false,
    pinnedOrder: 0,
  },
];

export const MOCK_GALLERY: GalleryImage[] = [
  {
    id: 'gal-01',
    title: 'จังหวะทำประตูชัย รอบชิงฟุตบอล 7 คน',
    sportName: 'ฟุตบอล 7 คน',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=900&auto=format&fit=crop',
    date: '15 ส.ค. 2569',
    aspectRatio: 'landscape',
    isPinned: true,
    pinnedOrder: 4,
  },
  {
    id: 'gal-02',
    title: 'บรรยากาศการออกตัววิ่ง 100 เมตร ชาย',
    sportName: 'กรีฑา',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?q=80&w=900&auto=format&fit=crop',
    date: '15 ส.ค. 2569',
    aspectRatio: 'landscape',
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'gal-03',
    title: 'จังหวะเลย์อัพสุดสวย ศึกบาสเกตบอลรอบชิง',
    sportName: 'บาสเกตบอล',
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=900&auto=format&fit=crop',
    date: '15 ส.ค. 2569',
    aspectRatio: 'portrait',
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'gal-04',
    title: 'ลูกตบหน้าเนต วอลเลย์บอลหญิงรอบรองฯ',
    sportName: 'วอลเลย์บอล',
    imageUrl: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=900&auto=format&fit=crop',
    date: '15 ส.ค. 2569',
    aspectRatio: 'landscape',
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'gal-05',
    title: 'พลังเสียงเชียร์จากอัฒจันทร์คณะสีชมพู',
    sportName: 'กองเชียร์',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=900&auto=format&fit=crop',
    date: '15 ส.ค. 2569',
    aspectRatio: 'landscape',
    isPinned: false,
    pinnedOrder: 0,
  },
  {
    id: 'gal-06',
    title: 'บรรยากาศการแข่งขันอีสปอร์ต RoV บนเวทีหลัก',
    sportName: 'อีสปอร์ต',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=900&auto=format&fit=crop',
    date: '15 ส.ค. 2569',
    aspectRatio: 'landscape',
    isPinned: false,
    pinnedOrder: 0,
  },
];

export const MOCK_STAFF: Tables<'staff'>[] = [
  {
    id: 'staff-01',
    name: 'นายปุณณวิช สมมติฐาน',
    position: 'ประธานคณะสี 2 (สีชมพู)',
    department: 'คณะกรรมการบริหาร',
    contact_info: null,
    display_order: 1,
    image_url: null,
    type: 'คณะกรรมการบริหาร',
    is_pinned: false,
    pinned_order: 0,
    frame_style: 'gold-glow',
    card_size: 'lg',
    highlight_priority: true,
    contact_type: 'none',
    created_at: '2026-08-01T00:00:00Z',
  },
  {
    id: 'staff-02',
    name: 'น.ส.ณัชชา จำลองข้อมูล',
    position: 'รองประธานคณะสี ฝ่ายกิจกรรม',
    department: 'คณะกรรมการบริหาร',
    contact_info: null,
    display_order: 2,
    image_url: null,
    type: 'คณะกรรมการบริหาร',
    is_pinned: false,
    pinned_order: 0,
    frame_style: 'pink-gradient',
    card_size: 'md',
    highlight_priority: false,
    contact_type: 'none',
    created_at: '2026-08-01T00:00:00Z',
  },
  {
    id: 'staff-03',
    name: 'นายรพีภัทร นามสมมติ',
    position: 'หัวหน้าฝ่ายกีฬาและจัดตารางแข่ง',
    department: 'ฝ่ายกีฬาและสวัสดิการ',
    contact_info: null,
    display_order: 3,
    image_url: null,
    type: 'ฝ่ายกีฬาและสวัสดิการ',
    is_pinned: false,
    pinned_order: 0,
    frame_style: 'silver',
    card_size: 'md',
    highlight_priority: false,
    contact_type: 'none',
    created_at: '2026-08-01T00:00:00Z',
  },
  {
    id: 'staff-04',
    name: 'น.ส.ชุติมา ตัวอย่างดี',
    position: 'หัวหน้าฝ่ายสวัสดิการและปฐมพยาบาล',
    department: 'ฝ่ายกีฬาและสวัสดิการ',
    contact_info: null,
    display_order: 4,
    image_url: null,
    type: 'ฝ่ายกีฬาและสวัสดิการ',
    is_pinned: false,
    pinned_order: 0,
    frame_style: 'normal',
    card_size: 'md',
    highlight_priority: false,
    contact_type: 'none',
    created_at: '2026-08-01T00:00:00Z',
  },
  {
    id: 'staff-05',
    name: 'นายก้องภพ พัฒนาระบบ (Demo Dev)',
    position: 'ผู้พัฒนาเว็บแอปพลิเคชันและระบบหลังบ้าน',
    department: 'ฝ่ายเทคโนโลยีและประชาสัมพันธ์',
    contact_info: null,
    display_order: 5,
    image_url: null,
    type: 'ฝ่ายเทคโนโลยีและประชาสัมพันธ์',
    is_pinned: false,
    pinned_order: 0,
    frame_style: 'pink-gradient',
    card_size: 'md',
    highlight_priority: true,
    contact_type: 'none',
    created_at: '2026-08-01T00:00:00Z',
  },
  {
    id: 'staff-06',
    name: 'น.ส.อภิชญา สื่อสร้างสรรค์',
    position: 'หัวหน้าฝ่ายถ่ายภาพและกราฟิก',
    department: 'ฝ่ายเทคโนโลยีและประชาสัมพันธ์',
    contact_info: null,
    display_order: 6,
    image_url: null,
    type: 'ฝ่ายเทคโนโลยีและประชาสัมพันธ์',
    is_pinned: false,
    pinned_order: 0,
    frame_style: 'normal',
    card_size: 'sm',
    highlight_priority: false,
    contact_type: 'none',
    created_at: '2026-08-01T00:00:00Z',
  },
];

export const MOCK_CHEER_WALL: Tables<'cheer_wall'>[] = [
  {
    id: 'cheer-demo-1',
    author_name: 'กองเชียร์สีชมพู #01',
    message: 'ยินดีกับแชมป์ฟุตบอล 7 คนด้วยนะ! เล่นกันสุดยอดมาก ช่วงท้ายเกมลุ้นแทบหยุดหายใจ 💗⚽',
    sticker_id: 'trophy',
    is_anonymous: false,
    status: 'approved',
    is_pinned: true,
    pinned_order: 5,
    created_at: '2026-08-15T08:45:00Z',
  },
  {
    id: 'cheer-demo-2',
    author_name: 'กองเชียร์นิรนาม',
    message: 'ส่งกำลังใจให้ทีมบาสชายและทีม RoV รอบชิงชนะเลิศ สู้ให้เต็มที่ ดุสิตสวรรค์ไม่แพ้ใคร!',
    sticker_id: 'fire',
    is_anonymous: true,
    status: 'approved',
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-15T07:30:00Z',
  },
  {
    id: 'cheer-demo-3',
    author_name: 'ศิษย์เก่าจำลอง',
    message: 'เว็บสวยและใช้งานง่ายมากครับ เช็กผลสกอร์ได้ทันทีไม่ต้องรอถามในกลุ่มแชต สุดยอด!',
    sticker_id: 'heart',
    is_anonymous: false,
    status: 'approved',
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-15T06:20:00Z',
  },
  {
    id: 'cheer-demo-4',
    author_name: 'ทีมสแตนด์เชียร์ฝั่งซ้าย',
    message: 'แดดจะร้อนแค่ไหนเสียงเชียร์สีชมพูก็ไม่มีตก ทีมกรีฑาวิ่งเร็วมาก 100 เมตรเหรียญทอง!',
    sticker_id: 'runner',
    is_anonymous: false,
    status: 'approved',
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-15T05:10:00Z',
  },
  {
    id: 'cheer-demo-5',
    author_name: 'กองเชียร์วอลเลย์บอล',
    message: 'ทีมวอลเลย์หญิงเก่งมาก ชนะ 2 เซตรวด รอเชียร์รอบชิงพรุ่งนี้นะครับ 🎉',
    sticker_id: 'party',
    is_anonymous: false,
    status: 'approved',
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-15T04:15:00Z',
  },
  {
    id: 'cheer-demo-6',
    author_name: 'ฝ่ายสวัสดิการสีชมพู',
    message: 'นักกีฬาคนไหนเหนื่อยแวะมารับน้ำเย็นๆ กับผ้าเย็นที่ซุ้มคณะ 2 ได้ตลอดเลยนะ สู้ๆ!',
    sticker_id: 'cheer',
    is_anonymous: false,
    status: 'approved',
    is_pinned: false,
    pinned_order: 0,
    created_at: '2026-08-15T03:00:00Z',
  },
];

export const MOCK_PHOTO_WALL: Tables<'photo_wall'>[] = [
  {
    id: 'pw-demo-1',
    image_url: 'https://images.unsplash.com/photo-1517649763962-0c623266013b?q=80&w=800&auto=format&fit=crop',
    uploader_name: 'กองเชียร์สีชมพู #01',
    caption: 'บรรยากาศเช้าวันเปิดงาน คณะ 2 สีชมพูพร้อมลุยเต็มร้อย!',
    status: 'approved',
    likes_count: 28,
    is_pinned: true,
    created_at: '2026-08-15T08:30:00Z',
  },
  {
    id: 'pw-demo-2',
    image_url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop',
    uploader_name: 'ช่างภาพจำเป็น',
    caption: 'โมเมนต์แห่งชัยชนะ ฟุตบอล 7 คน เหรียญทองของชาวดุสิตสวรรค์ 🏆',
    status: 'approved',
    likes_count: 34,
    is_pinned: false,
    created_at: '2026-08-15T07:50:00Z',
  },
  {
    id: 'pw-demo-3',
    image_url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop',
    uploader_name: 'ทีมเชียร์ข้างสนาม',
    caption: 'บาสเกตบอลรอบชิงเดือดมาก แต้มเบียดกันสุดๆ!',
    status: 'approved',
    likes_count: 19,
    is_pinned: false,
    created_at: '2026-08-15T07:10:00Z',
  },
  {
    id: 'pw-demo-4',
    image_url: 'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?q=80&w=800&auto=format&fit=crop',
    uploader_name: 'นักวิ่งจำลอง',
    caption: 'ก่อนลงสนามวิ่งผลัด 4×100 เมตร แดดแรงแต่ใจสู้ 🏃‍♂️💨',
    status: 'approved',
    likes_count: 22,
    is_pinned: false,
    created_at: '2026-08-15T06:00:00Z',
  },
  {
    id: 'pw-demo-5',
    image_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop',
    uploader_name: 'สายเกมเมอร์สีชมพู',
    caption: 'กองเชียร์หน้าเวที RoV แน่นหอประชุมเลยครับเกมนี้',
    status: 'approved',
    likes_count: 16,
    is_pinned: false,
    created_at: '2026-08-15T05:25:00Z',
  },
  {
    id: 'pw-demo-6',
    image_url: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=800&auto=format&fit=crop',
    uploader_name: 'แฟนคลับวอลเลย์หญิง',
    caption: 'ตบไม่ยั้ง ชนะ 2 เซตรวด สุดยอดไปเลย!',
    status: 'approved',
    likes_count: 25,
    is_pinned: false,
    created_at: '2026-08-15T04:40:00Z',
  },
  {
    id: 'pw-demo-pending-1',
    image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop',
    uploader_name: 'กองเชียร์ทดลองส่งรูป',
    caption: 'ภาพบรรยากาศสแตนด์เชียร์ (ตัวอย่างรูปรออนุมัติในหน้า Admin)',
    status: 'pending',
    likes_count: 0,
    is_pinned: false,
    created_at: '2026-08-15T08:55:00Z',
  },
];

export const MOCK_SITE_SETTINGS: Tables<'site_settings'> = {
  id: 'main_settings',
  announcement_text:
    '✨ โหมดสาธิตระบบ (Portfolio Demo Mode) — ข้อมูลทั้งหมดเป็นข้อมูลจำลองเพื่อการทดสอบฟีเจอร์และคุ้มครองความเป็นส่วนตัวตามหลัก PDPA',
  is_announcement_active: true,
  event_date: '2026-08-15T08:30:00',
  is_countdown_active: false,
  show_countdown_on_home: false,
  show_medals_on_home: true,
  show_cheer_on_home: true,
  is_photo_wall_paused: false,
  is_wave_mode_active: false,
  is_heart_counter_active: false,
  is_lucky_draw_active: false,
  is_maintenance_mode: false,
  page_views: 1284,
  updated_at: '2026-08-15T09:00:00Z',
};

// ============================================================================
// CONNECTED RUNTIME STORE (Shared between /admin, /dev, and all Public pages)
// Persisted in sessionStorage so edits survive page navigation & refreshes.
// ============================================================================

interface DemoStore {
  sports: SportCategory[];
  subcategories: Tables<'sport_subcategories'>[];
  athletes: Tables<'athletes'>[];
  matches: MatchSchedule[];
  news: NewsItem[];
  gallery: GalleryImage[];
  medals: TeamScore[];
  staff: Tables<'staff'>[];
  cheerWall: Tables<'cheer_wall'>[];
  photoWall: Tables<'photo_wall'>[];
  siteSettings: Tables<'site_settings'>;
}

function createInitialStore(): DemoStore {
  return {
    sports: JSON.parse(JSON.stringify(MOCK_SPORTS)),
    subcategories: JSON.parse(JSON.stringify(MOCK_SUBCATEGORIES)),
    athletes: JSON.parse(JSON.stringify(MOCK_ATHLETES)),
    matches: JSON.parse(JSON.stringify(MOCK_MATCHES)),
    news: JSON.parse(JSON.stringify(MOCK_NEWS)),
    gallery: JSON.parse(JSON.stringify(MOCK_GALLERY)),
    medals: JSON.parse(JSON.stringify(MOCK_MEDALS)),
    staff: JSON.parse(JSON.stringify(MOCK_STAFF)),
    cheerWall: JSON.parse(JSON.stringify(MOCK_CHEER_WALL)),
    photoWall: JSON.parse(JSON.stringify(MOCK_PHOTO_WALL)),
    siteSettings: JSON.parse(JSON.stringify(MOCK_SITE_SETTINGS)),
  };
}

let memoryStore: DemoStore | null = null;

function getStore(): DemoStore {
  if (typeof window !== 'undefined') {
    try {
      const saved = sessionStorage.getItem(DEMO_STORAGE_KEY);
      if (saved) {
        memoryStore = JSON.parse(saved) as DemoStore;
        return memoryStore;
      }
    } catch {
      // Ignore storage errors
    }
  }
  if (!memoryStore) {
    memoryStore = createInitialStore();
  }
  return memoryStore;
}

function saveStore(store: DemoStore): void {
  memoryStore = store;
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors
    }
  }
}

// Helper: rebuild SportCategory[] with latest subcategories & athletes so /sports stays synced
function rebuildSportsTree(store: DemoStore): SportCategory[] {
  return store.sports.map((sport) => {
    const subs = store.subcategories
      .filter((sc) => sc.sport_id === sport.id)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

    const directAthletes = store.athletes
      .filter((a) => a.sport_id === sport.id && !a.sub_category_id)
      .map((a) => ({
        id: a.id,
        name: a.name,
        number: a.number ?? undefined,
        position: a.position ?? undefined,
        team: a.team ?? undefined,
        avatarUrl: a.avatar_url ?? undefined,
        isPinned: a.is_pinned,
        pinnedOrder: a.pinned_order,
      }));

    const subCategories = subs.map((sc) => ({
      id: sc.id,
      name: sc.name,
      description: sc.description ?? undefined,
      rules: Array.isArray(sc.rules) ? (sc.rules.filter((r): r is string => typeof r === 'string')) : [],
      athletes: store.athletes
        .filter((a) => a.sub_category_id === sc.id)
        .map((a) => ({
          id: a.id,
          name: a.name,
          number: a.number ?? undefined,
          position: a.position ?? undefined,
          team: a.team ?? undefined,
          avatarUrl: a.avatar_url ?? undefined,
          isPinned: a.is_pinned,
          pinnedOrder: a.pinned_order,
        })),
    }));

    return {
      ...sport,
      athletes: directAthletes.length > 0 ? directAthletes : undefined,
      subCategories: subCategories.length > 0 ? subCategories : undefined,
    };
  });
}

// --- SPORTS ---
export function getMockSports(): SportCategory[] {
  return rebuildSportsTree(getStore());
}

export function upsertMockSport(payload: TablesInsert<'sports'>): void {
  const store = getStore();
  const id = payload.id || `sport-${Date.now()}`;
  const rules = Array.isArray(payload.rules)
    ? payload.rules.filter((r): r is string => typeof r === 'string')
    : [];
  const idx = store.sports.findIndex((s) => s.id === id);
  const existing = idx >= 0 ? store.sports[idx] : null;
  const updated: SportCategory = {
    id,
    name: payload.name,
    description: payload.description ?? existing?.description,
    iconName: payload.icon_name ?? existing?.iconName ?? 'Trophy',
    rules,
    isPinned: payload.is_pinned ?? existing?.isPinned ?? false,
    pinnedOrder: payload.pinned_order ?? existing?.pinnedOrder ?? 0,
  };
  if (idx >= 0) store.sports[idx] = updated;
  else store.sports.push(updated);
  saveStore(store);
}

export function updateMockSport(id: string, payload: TablesUpdate<'sports'>): void {
  const store = getStore();
  const idx = store.sports.findIndex((s) => s.id === id);
  if (idx < 0) return;
  const cur = store.sports[idx];
  store.sports[idx] = {
    ...cur,
    name: payload.name ?? cur.name,
    description: payload.description !== undefined ? (payload.description ?? undefined) : cur.description,
    iconName: payload.icon_name !== undefined ? (payload.icon_name ?? 'Trophy') : cur.iconName,
    rules: Array.isArray(payload.rules)
      ? payload.rules.filter((r): r is string => typeof r === 'string')
      : cur.rules,
    isPinned: payload.is_pinned ?? cur.isPinned,
    pinnedOrder: payload.pinned_order ?? cur.pinnedOrder,
  };
  saveStore(store);
}

export function deleteMockSport(id: string): void {
  const store = getStore();
  store.sports = store.sports.filter((s) => s.id !== id);
  store.subcategories = store.subcategories.filter((sc) => sc.sport_id !== id);
  saveStore(store);
}

export function updateMockSportsOrder(updates: { id: string; sort_order: number }[]): void {
  const store = getStore();
  const orderMap = new Map(updates.map((u) => [u.id, u.sort_order]));
  store.sports.sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
  saveStore(store);
}

// --- SUBCATEGORIES ---
export function getMockSubcategories(sportId?: string): Tables<'sport_subcategories'>[] {
  const store = getStore();
  const list = sportId ? store.subcategories.filter((s) => s.sport_id === sportId) : store.subcategories;
  return [...list].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
}

export function upsertMockSubcategory(payload: TablesInsert<'sport_subcategories'>): void {
  const store = getStore();
  const id = payload.id || `sub-${Date.now()}`;
  const idx = store.subcategories.findIndex((s) => s.id === id);
  const row: Tables<'sport_subcategories'> = {
    id,
    sport_id: payload.sport_id,
    name: payload.name,
    description: payload.description ?? null,
    rules: payload.rules ?? [],
    sort_order: payload.sort_order ?? store.subcategories.length,
  };
  if (idx >= 0) store.subcategories[idx] = row;
  else store.subcategories.push(row);
  saveStore(store);
}

export function deleteMockSubcategory(id: string): void {
  const store = getStore();
  store.subcategories = store.subcategories.filter((s) => s.id !== id);
  saveStore(store);
}

export function updateMockSubcategoriesOrder(updates: { id: string; sort_order: number }[]): void {
  const store = getStore();
  const orderMap = new Map(updates.map((u) => [u.id, u.sort_order]));
  store.subcategories = store.subcategories.map((sc) =>
    orderMap.has(sc.id) ? { ...sc, sort_order: orderMap.get(sc.id)! } : sc
  );
  saveStore(store);
}

// --- MATCHES ---
export function getMockMatches(): MatchSchedule[] {
  return [...getStore().matches];
}

export function upsertMockMatch(payload: TablesInsert<'matches'>): void {
  const store = getStore();
  const id = payload.id || `match-${Date.now()}`;
  const row: Tables<'matches'> = {
    id,
    sport_id: payload.sport_id ?? null,
    sport_name: payload.sport_name,
    stage: payload.stage,
    match_type: payload.match_type ?? 'versus',
    team_a_name: payload.team_a_name,
    team_a_color_hex: payload.team_a_color_hex,
    team_a_score: payload.team_a_score ?? null,
    team_b_name: payload.team_b_name,
    team_b_color_hex: payload.team_b_color_hex,
    team_b_score: payload.team_b_score ?? null,
    competitors: payload.competitors ?? null,
    status: payload.status,
    date: payload.date,
    time: payload.time,
    location: payload.location,
    is_pinned: payload.is_pinned ?? false,
    pinned_order: payload.pinned_order ?? 0,
    created_at: payload.created_at ?? new Date().toISOString(),
  };
  const mapped = mapMatch(row);
  const idx = store.matches.findIndex((m) => m.id === id);
  if (idx >= 0) store.matches[idx] = mapped;
  else store.matches.unshift(mapped);
  saveStore(store);
}

export function updateMockMatch(id: string, payload: TablesUpdate<'matches'>): void {
  const store = getStore();
  const idx = store.matches.findIndex((m) => m.id === id);
  if (idx < 0) return;
  const cur = store.matches[idx];
  store.matches[idx] = {
    ...cur,
    sportId: payload.sport_id !== undefined ? (payload.sport_id ?? '') : cur.sportId,
    sportName: payload.sport_name ?? cur.sportName,
    stage: payload.stage ?? cur.stage,
    matchType: (payload.match_type as 'versus' | 'track') ?? cur.matchType,
    teamA: {
      name: payload.team_a_name ?? cur.teamA.name,
      colorHex: payload.team_a_color_hex ?? cur.teamA.colorHex,
      score: payload.team_a_score !== undefined ? (payload.team_a_score ?? undefined) : cur.teamA.score,
    },
    teamB: {
      name: payload.team_b_name ?? cur.teamB.name,
      colorHex: payload.team_b_color_hex ?? cur.teamB.colorHex,
      score: payload.team_b_score !== undefined ? (payload.team_b_score ?? undefined) : cur.teamB.score,
    },
    competitors:
      payload.competitors !== undefined
        ? (payload.competitors as unknown as MatchSchedule['competitors'])
        : cur.competitors,
    status: payload.status ?? cur.status,
    date: payload.date ?? cur.date,
    time: payload.time ?? cur.time,
    location: payload.location ?? cur.location,
    isPinned: payload.is_pinned ?? cur.isPinned,
    pinnedOrder: payload.pinned_order ?? cur.pinnedOrder,
  };
  saveStore(store);
}

export function deleteMockMatch(id: string): void {
  const store = getStore();
  store.matches = store.matches.filter((m) => m.id !== id);
  saveStore(store);
}

// --- NEWS ---
export function getMockNews(): NewsItem[] {
  return [...getStore().news];
}

export function upsertMockNews(payload: TablesInsert<'news'>): void {
  const store = getStore();
  const id = payload.id || `news-${Date.now()}`;
  const mapped = mapNews({
    id,
    title: payload.title,
    excerpt: payload.excerpt,
    content: payload.content,
    date: payload.date,
    category: payload.category,
    image_url: payload.image_url ?? null,
    is_featured: payload.is_featured ?? false,
    is_pinned: payload.is_pinned ?? false,
    pinned_order: payload.pinned_order ?? 0,
    created_at: payload.created_at ?? new Date().toISOString(),
  });
  const idx = store.news.findIndex((n) => n.id === id);
  if (idx >= 0) store.news[idx] = mapped;
  else store.news.unshift(mapped);
  saveStore(store);
}

export function updateMockNews(id: string, payload: TablesUpdate<'news'>): void {
  const store = getStore();
  const idx = store.news.findIndex((n) => n.id === id);
  if (idx < 0) return;
  const cur = store.news[idx];
  store.news[idx] = {
    ...cur,
    title: payload.title ?? cur.title,
    excerpt: payload.excerpt ?? cur.excerpt,
    content: payload.content ?? cur.content,
    date: payload.date ?? cur.date,
    category: payload.category ?? cur.category,
    imageUrl: payload.image_url !== undefined ? (payload.image_url ?? undefined) : cur.imageUrl,
    isFeatured: payload.is_featured ?? cur.isFeatured,
    isPinned: payload.is_pinned ?? cur.isPinned,
    pinnedOrder: payload.pinned_order ?? cur.pinnedOrder,
  };
  saveStore(store);
}

export function deleteMockNews(id: string): void {
  const store = getStore();
  store.news = store.news.filter((n) => n.id !== id);
  saveStore(store);
}

// --- GALLERY ---
export function getMockGallery(): GalleryImage[] {
  return [...getStore().gallery];
}

export function upsertMockGallery(payload: TablesInsert<'gallery'>): void {
  const store = getStore();
  const id = payload.id || `gal-${Date.now()}`;
  const mapped = mapGallery({
    id,
    title: payload.title,
    sport_name: payload.sport_name ?? null,
    image_url: payload.image_url,
    date: payload.date,
    aspect_ratio: payload.aspect_ratio ?? 'landscape',
    is_pinned: payload.is_pinned ?? false,
    pinned_order: payload.pinned_order ?? 0,
    created_at: payload.created_at ?? new Date().toISOString(),
  });
  const idx = store.gallery.findIndex((g) => g.id === id);
  if (idx >= 0) store.gallery[idx] = mapped;
  else store.gallery.unshift(mapped);
  saveStore(store);
}

export function updateMockGallery(id: string, payload: TablesUpdate<'gallery'>): void {
  const store = getStore();
  const idx = store.gallery.findIndex((g) => g.id === id);
  if (idx < 0) return;
  const cur = store.gallery[idx];
  store.gallery[idx] = {
    ...cur,
    title: payload.title ?? cur.title,
    sportName: payload.sport_name !== undefined ? (payload.sport_name ?? undefined) : cur.sportName,
    imageUrl: payload.image_url ?? cur.imageUrl,
    date: payload.date ?? cur.date,
    aspectRatio:
      payload.aspect_ratio !== undefined
        ? ((payload.aspect_ratio as GalleryImage['aspectRatio']) ?? undefined)
        : cur.aspectRatio,
    isPinned: payload.is_pinned ?? cur.isPinned,
    pinnedOrder: payload.pinned_order ?? cur.pinnedOrder,
  };
  saveStore(store);
}

export function deleteMockGallery(id: string): void {
  const store = getStore();
  store.gallery = store.gallery.filter((g) => g.id !== id);
  saveStore(store);
}

// --- ATHLETES ---
export function getMockAthletes(): Tables<'athletes'>[] {
  return [...getStore().athletes];
}

export function upsertMockAthlete(payload: TablesInsert<'athletes'>): void {
  const store = getStore();
  const id = payload.id || `ath-${Date.now()}`;
  const row: Tables<'athletes'> = {
    id,
    sport_id: payload.sport_id ?? null,
    sub_category_id: payload.sub_category_id ?? null,
    name: payload.name,
    number: payload.number ?? null,
    position: payload.position ?? null,
    team: payload.team ?? null,
    avatar_url: payload.avatar_url ?? null,
    is_pinned: payload.is_pinned ?? false,
    pinned_order: payload.pinned_order ?? 0,
    created_at: payload.created_at ?? new Date().toISOString(),
  };
  const idx = store.athletes.findIndex((a) => a.id === id);
  if (idx >= 0) store.athletes[idx] = row;
  else store.athletes.unshift(row);
  saveStore(store);
}

export function updateMockAthlete(id: string, payload: TablesUpdate<'athletes'>): void {
  const store = getStore();
  const idx = store.athletes.findIndex((a) => a.id === id);
  if (idx < 0) return;
  store.athletes[idx] = { ...store.athletes[idx], ...payload };
  saveStore(store);
}

export function deleteMockAthlete(id: string): void {
  const store = getStore();
  store.athletes = store.athletes.filter((a) => a.id !== id);
  saveStore(store);
}

// --- MEDALS ---
export function getMockMedals(): TeamScore[] {
  return [...getStore().medals].sort((a, b) => b.totalPoints - a.totalPoints);
}

export function upsertMockMedal(payload: TablesInsert<'medals'>): void {
  const store = getStore();
  const id = payload.id || `team-${Date.now()}`;
  const mapped = mapMedal({
    id,
    name: payload.name,
    color_name: payload.color_name,
    color_hex: payload.color_hex,
    gold: payload.gold ?? 0,
    silver: payload.silver ?? 0,
    bronze: payload.bronze ?? 0,
    total_points: payload.total_points ?? 0,
    updated_at: new Date().toISOString(),
  });
  const idx = store.medals.findIndex((m) => m.id === id);
  if (idx >= 0) store.medals[idx] = mapped;
  else store.medals.push(mapped);
  saveStore(store);
}

export function deleteMockMedal(id: string): void {
  const store = getStore();
  store.medals = store.medals.filter((m) => m.id !== id);
  saveStore(store);
}

// --- STAFF ---
export function getMockStaff(): Tables<'staff'>[] {
  return [...getStore().staff].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
}

export function upsertMockStaff(payload: TablesInsert<'staff'>): void {
  const store = getStore();
  const id = payload.id || `staff-${Date.now()}`;
  const row: Tables<'staff'> = {
    id,
    name: payload.name,
    position: payload.position ?? null,
    department: payload.department ?? null,
    contact_info: payload.contact_info ?? null,
    display_order: payload.display_order ?? store.staff.length + 1,
    image_url: payload.image_url ?? null,
    type: payload.type ?? 'คณะทำงาน',
    is_pinned: payload.is_pinned ?? false,
    pinned_order: payload.pinned_order ?? 0,
    frame_style: payload.frame_style ?? 'normal',
    card_size: payload.card_size ?? 'md',
    highlight_priority: payload.highlight_priority ?? false,
    contact_type: payload.contact_type ?? 'none',
    created_at: payload.created_at ?? new Date().toISOString(),
  };
  const idx = store.staff.findIndex((s) => s.id === id);
  if (idx >= 0) store.staff[idx] = row;
  else store.staff.push(row);
  saveStore(store);
}

export function updateMockStaff(id: string, payload: TablesUpdate<'staff'>): void {
  const store = getStore();
  const idx = store.staff.findIndex((s) => s.id === id);
  if (idx < 0) return;
  store.staff[idx] = { ...store.staff[idx], ...payload };
  saveStore(store);
}

export function deleteMockStaff(id: string): void {
  const store = getStore();
  store.staff = store.staff.filter((s) => s.id !== id);
  saveStore(store);
}

export function updateMockStaffOrder(updates: { id: string; display_order: number }[]): void {
  const store = getStore();
  const orderMap = new Map(updates.map((u) => [u.id, u.display_order]));
  store.staff = store.staff.map((s) =>
    orderMap.has(s.id) ? { ...s, display_order: orderMap.get(s.id)! } : s
  );
  saveStore(store);
}

// --- CHEER WALL ---
export function getMockCheerMessages(): Tables<'cheer_wall'>[] {
  return [...getStore().cheerWall];
}

export function addMockCheerMessage(payload: TablesInsert<'cheer_wall'>): Tables<'cheer_wall'> {
  const store = getStore();
  const newItem: Tables<'cheer_wall'> = {
    id: payload.id || `cheer-demo-${Date.now()}`,
    author_name: payload.author_name || 'กองเชียร์สีชมพู',
    message: payload.message,
    sticker_id: payload.sticker_id ?? 'heart',
    is_anonymous: payload.is_anonymous ?? false,
    status: payload.status ?? 'approved',
    is_pinned: payload.is_pinned ?? false,
    pinned_order: payload.pinned_order ?? 0,
    created_at: new Date().toISOString(),
  };
  store.cheerWall = [newItem, ...store.cheerWall];
  saveStore(store);
  return newItem;
}

export function updateMockCheerStatus(id: string, status: 'approved' | 'pending' | 'flagged'): void {
  const store = getStore();
  store.cheerWall = store.cheerWall.map((c) => (c.id === id ? { ...c, status } : c));
  saveStore(store);
}

export function updateMockCheerStatuses(ids: string[], status: 'approved' | 'pending' | 'flagged'): void {
  const store = getStore();
  const set = new Set(ids);
  store.cheerWall = store.cheerWall.map((c) => (set.has(c.id) ? { ...c, status } : c));
  saveStore(store);
}

export function updateMockCheerWall(id: string, payload: TablesUpdate<'cheer_wall'>): void {
  const store = getStore();
  store.cheerWall = store.cheerWall.map((c) => (c.id === id ? { ...c, ...payload } : c));
  saveStore(store);
}

export function deleteMockCheerMessage(id: string): void {
  const store = getStore();
  store.cheerWall = store.cheerWall.filter((c) => c.id !== id);
  saveStore(store);
}

export function deleteMockCheerMessages(ids: string[]): void {
  const store = getStore();
  const set = new Set(ids);
  store.cheerWall = store.cheerWall.filter((c) => !set.has(c.id));
  saveStore(store);
}

// --- PHOTO WALL ---
export function getMockPhotoWall(
  status: 'pending' | 'approved' | 'rejected' = 'approved',
  limit = 50
): Tables<'photo_wall'>[] {
  return getStore()
    .photoWall.filter((p) => p.status === status)
    .slice(0, limit);
}

export function addMockPhotoWallPost(post: Tables<'photo_wall'>): void {
  const store = getStore();
  store.photoWall = [post, ...store.photoWall];
  saveStore(store);
}

export function updateMockPhotoWallStatus(ids: string[], status: 'approved' | 'rejected'): void {
  const store = getStore();
  const set = new Set(ids);
  store.photoWall = store.photoWall.map((p) => (set.has(p.id) ? { ...p, status } : p));
  saveStore(store);
}

export function likeMockPhoto(id: string): void {
  const store = getStore();
  store.photoWall = store.photoWall.map((p) =>
    p.id === id ? { ...p, likes_count: p.likes_count + 1 } : p
  );
  saveStore(store);
}

export function deleteMockPhotoWallPost(ids: string[]): void {
  const store = getStore();
  const set = new Set(ids);
  store.photoWall = store.photoWall.filter((p) => !set.has(p.id));
  saveStore(store);
}

// --- SITE SETTINGS & PAGE VIEWS ---
export function getMockSiteSettings(): Tables<'site_settings'> {
  return { ...getStore().siteSettings };
}

export function upsertMockSiteSettings(payload: TablesInsert<'site_settings'> | TablesUpdate<'site_settings'>): void {
  const store = getStore();
  store.siteSettings = {
    ...store.siteSettings,
    ...payload,
    id: 'main_settings',
    updated_at: new Date().toISOString(),
  };
  saveStore(store);
}

export function getMockPageViews(): number {
  return getStore().siteSettings.page_views;
}

export function incrementMockPageView(): void {
  const store = getStore();
  store.siteSettings.page_views = (store.siteSettings.page_views || 0) + 1;
  saveStore(store);
}
