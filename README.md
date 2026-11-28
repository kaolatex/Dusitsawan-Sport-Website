# 🏆 ดุสิตสวรรค์เกมส์ — เว็บแอปพลิเคชันบริหารจัดการการแข่งขันกีฬาสี
### Dusitsawan Sport Website (คณะ 2 สีชมพู — ดุสิตสวรรค์ธัญมหาปราสาท)

[![Live Demo](https://img.shields.io/badge/Live_Demo-dusitsawan.vercel.app-E6007E?style=for-the-badge&logo=vercel&logoColor=white)](https://dusitsawan.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## 1. ภาพรวมโปรเจกต์และลิงก์ใช้งานจริง (Project Overview & Live Demo)

**Dusitsawan Sport Website** คือเว็บแอปพลิเคชันแบบ Full-Stack สำหรับบริหารจัดการและประชาสัมพันธ์ข้อมูลการแข่งขันกีฬาสีประจำปีของ **คณะ 2 สีชมพู (ดุสิตสวรรค์ธัญมหาปราสาท)** โดยถูกออกแบบมาเพื่อแก้ปัญหาการสื่อสารข้อมูลการแข่งขันแบบดั้งเดิมที่มักกระจัดกระจายอยู่ในแชตกลุ่มหรือบอร์ดกระดาษ ให้กลายเป็นศูนย์กลางข้อมูลแบบ Real-time ที่นักเรียน นักกีฬา และกองเชียร์สามารถเข้าถึงได้ทันทีผ่านสมาร์ตโฟน

- 🌐 **ลิงก์ใช้งานจริง (Live Demo — Portfolio Mode):** [https://dusitsawan.vercel.app](https://dusitsawan.vercel.app)
- 🎬 **คลิปวิดีโอโปรโมทช่วงเปิดใช้งานจริง (Instagram Reel):** [ชมคลิปโปรโมทงานกีฬาสีจริงบน Instagram](https://www.instagram.com/reel/DbmgRmkSUmU/?bqrl=MXJqbGNycWpkOHBhZg==)
- 📦 **Source Code:** [https://github.com/kaolatex/Dusitsawan-Sport-Website](https://github.com/kaolatex/Dusitsawan-Sport-Website)

> **📌 หมายเหตุสำคัญสำหรับผู้ตรวจ Portfolio (Real-World Usage & Mock Data Notice):**  
> เว็บแอปพลิเคชันนี้ **เคยถูกนำไปเปิดใช้งานจริงในงานกีฬาสีของโรงเรียนมาแล้ว** (สามารถรับชมคลิปวิดีโอโปรโมทช่วงเปิดใช้งานจริงได้จาก [Instagram Reel ด้านบน](https://www.instagram.com/reel/DbmgRmkSUmU/?bqrl=MXJqbGNycWpkOHBhZg==))  
> หลังจากจบการแข่งขัน ผู้พัฒนาได้พักการให้บริการฐานข้อมูลหลัก (Supabase Paused) และนำรายชื่อรวมถึงข้อมูลส่วนบุคคลจริงของนักเรียนออกทั้งหมดตามหลัก **PDPA** ดังนั้น **ข้อมูลทั้งหมดที่แสดงผลบนเว็บไซต์ในขณะนี้เป็นข้อมูลจำลอง (Mock Data)** ที่จัดทำขึ้นเพื่อให้ผู้ตรวจ Portfolio สามารถทดลองกดใช้งานทุกฟีเจอร์ของระบบได้เหมือนหน้างานจริงครับ

### ขอบเขตฟีเจอร์หลักของระบบ
- **ศูนย์กลางข้อมูลการแข่งขัน:** ตารางแข่งขันและผลสกอร์แบบ Real-time รองรับทั้งกีฬาประเภททีมปะทะกัน (`versus`) และกีฬากรีฑา/ลู่วิ่งหลายลู่ (`track`), ตารางสรุปเหรียญรางวัลและคะแนนรวม, รายชื่อชนิดกีฬาพร้อมกติกาและทำเนียบนักกีฬา
- **พื้นที่ประชาสัมพันธ์และชุมชน:** ข่าวสารและประกาศด่วน (Announcement Banner), แกลเลอรีภาพทางการ, **Photo Wall** สำหรับให้กองเชียร์อัปโหลดภาพบรรยากาศ, และ **Cheer Wall** กำแพงส่งข้อความให้กำลังใจ
- **ฟีเจอร์แชร์ผลแข่งขันลงโซเชียล:** ระบบสร้างการ์ดสรุปผลการแข่งขันความละเอียดสูงสำหรับแชร์ลง Instagram Story อัตโนมัติบน Browser
- **ระบบหลังบ้านและการมอนิเตอร์:** หน้า Admin CMS สำหรับคณะทำงานจัดการข้อมูลทั้งหมด และ Developer Telemetry Console (`/dev`) สำหรับติดตามสถานะระบบและผู้ใช้งานออนไลน์แบบ Real-time

### 🧪 คู่มือทดลองใช้งานระบบ (Portfolio Demo Mode — Admin & God Mode)

> เว็บไซต์ที่ Deploy อยู่บน [https://dusitsawan.vercel.app](https://dusitsawan.vercel.app) เปิดทำงานใน **Portfolio Demo Mode** โดยอัตโนมัติ (เนื่องจากโปรเจกต์ Supabase ถูก Pause หลังจบงานและนำข้อมูลนักเรียนจริงออกตามหลัก PDPA) ข้อมูลจำลองทั้งหมดถูกเชื่อมโยงผ่าน `sessionStorage` ทำให้การแก้ไขในหน้า Admin หรือ God Mode จะแสดงผลเชื่อมถึงหน้าเว็บหลักทันทีภายใน Session เดียวกัน

#### 1) ระบบจัดการหลังบ้าน — Admin CMS (`/admin`)
- **วิธีเข้าใช้งาน:**
  1. ไปที่ [https://dusitsawan.vercel.app/admin](https://dusitsawan.vercel.app/admin) (หรือคลิกลิงก์ **ผู้ดูแลระบบ** ที่ส่วนท้ายเว็บไซต์)
  2. เข้าสู่ระบบด้วยบัญชีทดลอง (หรือกดปุ่ม **"กรอกอัตโนมัติ"** ในหน้าต่างล็อกอิน):
     - **Email:** `admin@gmail.com`
     - **Password:** `admin`
- **ใช้ทำอะไรได้บ้าง:**
  - **จัดการเนื้อหาครบ 12 แท็บ:** เพิ่ม / แก้ไข / ลบ ข้อมูลตารางแข่งขันและอัปเดตผลสกอร์ (`matches`), แก้ไขตารางเหรียญรางวัล (`medals`), จัดการชนิดกีฬาและประเภทย่อย (`sports` / `sport_subcategories`), ข่าวสาร (`news`), แกลเลอรี (`gallery`), นักกีฬา (`athletes`) และทำเนียบคณะทำงาน (`staff`)
  - **Pinning & Drag-and-Drop:** ปักหมุดและลากจัดลำดับรายการเด่นเพื่อนำไปแสดงบนหน้าแรก (`/`) รวมถึงแก้ไขข้อความประกาศด่วน (Announcement Banner)
  - **Content Moderation:** กดอนุมัติ / ปฏิเสธ / ซ่อนข้อความและรูปภาพที่กองเชียร์ส่งเข้ามาบน **Cheer Wall** และ **Photo Wall**

#### 2) โหมดนักพัฒนา — God Mode / Omniscience Console (`/dev`)
- **วิธีเข้าใช้งาน (Easter Egg Trigger):**
  1. จากหน้าใดก็ได้บนเว็บไซต์ ให้ **คลิกหรือแตะที่โลโก้ดุสิตสวรรค์มุมซ้ายบนของแถบเมนู (Navbar) ติดต่อกัน 10 ครั้ง**
  2. หน้าต่างป้อนรหัสลับ (`Authentication Required`) จะเด้งขึ้นมา ให้กรอกรหัส Passcode: **`1234`** เพื่อเข้าสู่หน้า `/dev`
- **ใช้ทำอะไรได้บ้าง:**
  - **OVERVIEW:** ดูสถานะสุขภาพระบบ (`SYSTEM HEALTH`), จำนวนผู้ใช้งานออนไลน์, Peak Users, ค่า DB Latency, พื้นที่จัดเก็บ และดู Live Activity / Incident Timeline
  - **SYSTEM:** ตรวจสอบประสิทธิภาพ API (`API Performance Ranking`), สถานะ WebSocket Channels และ Error Heatmap / Unresolved Logs
  - **AUDIENCE:** ดูรายการ Active Sessions ของผู้ใช้งานที่กำลังเปิดเว็บอยู่ พร้อมระบุหน้าที่กำลังเปิด อุปกรณ์ เบราว์เซอร์ และค่า Ping
  - **COMMAND (Crowd Control & Emergency Controls):**
    - ทดลองยิงเอฟเฟกต์ Broadcast แบบ Real-time ไปยังหน้าจอผู้ใช้ เช่น **💖 Heart Burst**, **🎉 Confetti**, **📺 Glitch Screen**, **💥 Shake Screens**, **🌑 Stand By Blackout** และส่งข้อความ **Popup Toast**
    - ควบคุมระบบฉุกเฉิน: **Panic Mode** (กดค้าง 1 วินาทีเพื่อปิดเอฟเฟกต์ทั้งหมด), **Maintenance Mode** (ล็อกหน้าเว็บหลักเข้าสู่หน้าปิดปรับปรุงทันที — กด `← EXIT` มุมขวาบนเพื่อดูผล), **Global Announcement**, **Purge Next.js Cache** และ **Show Debug Pill**

---

## 2. สถาปัตยกรรมระบบและจุดเด่นทางเทคนิค (Architecture & Technical Highlights)

### 2.1 Tech Stack ที่เลือกใช้

| เลเยอร์ | เทคโนโลยีที่ใช้งาน | บทบาทหน้าที่ในระบบ |
| :--- | :--- | :--- |
| **Frontend & Routing** | Next.js 16 (App Router), React 19, TypeScript 5 | โครงสร้างเว็บแอปพลิเคชัน, Routing และ API Routes |
| **UI & Animation** | Tailwind CSS v4, Framer Motion, Lucide React, `next-themes`, `canvas-confetti` | ออกแบบ Responsive UI, รองรับ Dark/Light Mode, แอนิเมชันและ Drag-and-Drop |
| **Client State & Caching** | SWR (`swr` v2), Next.js Route Handler Caching | จัดการ Cache ฝั่ง Client, Request Deduplication และ Revalidation |
| **Backend & Database** | Supabase (PostgreSQL, Auth, Storage, Realtime) | ฐานข้อมูลเชิงสัมพันธ์, ระบบยืนยันตัวตนแอดมิน, เก็บไฟล์ภาพ และ WebSocket Realtime |
| **Hosting & Observability** | Vercel, `@vercel/analytics`, Custom Telemetry Provider | Deploy ระบบ Production และติดตามสถิติการใช้งานจริง |

### 2.2 โครงสร้างโฟลเดอร์ (Repository Structure)

```text
dusitsawan/
├── app/                          # Next.js App Router (Pages & API Routes)
│   ├── page.tsx                  # หน้าแรก (Dynamic Pinned Content, Countdown, สรุปเหรียญ)
│   ├── schedule/                 # ตารางการแข่งขัน ผลสกอร์ และปุ่มแชร์ผลลง IG Story
│   ├── scoreboard/               # ตารางสรุปเหรียญรางวัลและคะแนนรวมแต่ละคณะสี
│   ├── sports/                   # ประเภทกีฬา ประเภทย่อย กติกา และทำเนียบนักกีฬา
│   ├── cheer/                    # กำแพงส่งกำลังใจ (Cheer Wall) แบบ Real-time
│   ├── gallery/                  # แกลเลอรีภาพทางการและ Community Photo Wall
│   ├── news/ & about/            # ข่าวประชาสัมพันธ์ และทำเนียบคณะทำงาน (Staff)
│   ├── admin/                    # ระบบจัดการเนื้อหาหลังบ้าน (Admin CMS 12 แท็บ)
│   ├── dev/                      # Omniscience Developer Console (Telemetry & Crowd Control)
│   └── api/cache/                # Server-side Cache API (revalidate 60s) & Cache Purge Endpoint
├── components/
│   ├── presence-provider.tsx     # Single Persistent Realtime Channel (Presence, Latency, Broadcast)
│   ├── admin/                    # Modal ล็อกอินสำหรับผู้ดูแลระบบ (Supabase Auth)
│   └── ui/                       # คอมโพเนนต์หลัก (match-share-modal, photo-wall, countdown-splash ฯลฯ)
├── hooks/
│   ├── useAuth.ts                # จัดการ Session และสิทธิ์ผู้ดูแลระบบผ่าน Supabase Auth
│   ├── useData.ts                # Data Hooks แยกกลยุทธ์ระหว่าง Cached API กับ Realtime DB
│   ├── useSupabaseData.ts        # Core Hook ผสาน SWR เข้ากับ Supabase Postgres Changes
│   └── useDeviceDetect.ts        # วิเคราะห์ User-Agent เพื่อเก็บ Telemetry อุปกรณ์ผู้ใช้
├── lib/supabase/
│   ├── client.ts                 # Singleton Supabase Client
│   ├── database.types.ts         # Type Definitions ที่ตรงกับ Schema ฐานข้อมูลทุกตาราง
│   ├── mappers.ts                # Data Mapping Layer (แปลง snake_case -> camelCase & Nested Join)
│   └── services.ts               # ศูนย์รวมฟังก์ชัน Query, Mutation, Storage Upload และ RPC
└── supabase/                     # ไฟล์ SQL Schema, Performance Indexes และ Migration
```

### 2.3 จุดเด่นทางวิศวกรรมซอฟต์แวร์และการแก้ปัญหาเชิงเทคนิค

#### 1) กลยุทธ์ Hybrid Data Fetching & Multi-Layer Caching (ประหยัดโควตาและรองรับการใช้งานพร้อมกัน)
เพื่อให้ระบบทำงานได้รวดเร็วและไม่ชนขีดจำกัดของ Supabase Free Plan เมื่อมีนักเรียนเข้าใช้งานพร้อมกันเป็นจำนวนมาก ระบบจึงถูกออกแบบให้แยกเส้นทางการดึงข้อมูลใน `hooks/useData.ts` และ `hooks/useSupabaseData.ts` ออกเป็น 2 โหมดตามธรรมชาติของข้อมูล:
- **ข้อมูลที่อ่านบ่อยแต่เปลี่ยนไม่ถี่ (Read-Heavy Data):** เช่น ชนิดกีฬา, ตารางแข่ง, ข่าวสาร, แกลเลอรี, เหรียญรางวัล, นักกีฬา และคณะทำงาน จะถูกดึงผ่าน Next.js API Route (`/api/cache?type=...`) ที่ตั้งค่า Server-Side Cache (`export const revalidate = 60`) ผสานกับ **SWR** ฝั่ง Client เพื่อทำ Request Deduplication และ Stale-While-Revalidate พร้อมมี Endpoint `/api/cache/purge` (`revalidatePath('/', 'layout')`) สำหรับสั่งล้าง Cache ทันทีเมื่อต้องการอัปเดตด่วน
- **ข้อมูลที่ต้องการความสดใหม่ทันที (Realtime Data):** เช่น `cheer_wall`, `photo_wall`, `site_settings` รวมถึงหน้า Admin จะเชื่อมต่อตรงกับ Supabase และ Subscribe Event `postgres_changes` ผ่าน WebSocket เพื่อสั่ง `mutate()` ใน SWR อัตโนมัติทันทีที่ฐานข้อมูลเปลี่ยน

#### 2) การออกแบบฐานข้อมูลเชิงสัมพันธ์ 11 ตาราง, Data Mapping Layer และ Performance Indexing
- **Relational + Flexible JSONB Schema (`master_migration_fixed.sql`):** ออกแบบฐานข้อมูลบน PostgreSQL ครบ 11 ตาราง ได้แก่ `sports`, `sport_subcategories`, `athletes`, `matches`, `news`, `gallery`, `medals`, `staff`, `cheer_wall`, `photo_wall` และ `site_settings`
- **รองรับการแข่งขันหลายรูปแบบ:** ตาราง `matches` ออกแบบให้รองรับทั้งการแข่งแบบทีมปะทะทีม (`versus`) และการแข่งกรีฑาหลายลู่ (`track`) โดยจัดเก็บรายละเอียดลู่วิ่งและอันดับในคอลัมน์ `competitors` แบบ `JSONB`
- **ลด Waterfall Queries ด้วย Parallel Fetching:** ใน `lib/supabase/services.ts` ใช้ `Promise.all` ดึงตาราง `sports`, `sport_subcategories` และ `athletes` พร้อมกัน แล้วนำมาประกอบเป็นโครงสร้างแบบ Nested ผ่านฟังก์ชัน `assembleSports()` ใน `lib/supabase/mappers.ts`
- **Database Indexing & Atomic RPC:** สร้าง Index เพิ่มเติมใน `supabase/indexes.sql` ครอบคลุมทั้ง Foreign Keys และคอลัมน์ `ORDER BY` ที่ถูก Query บ่อย พร้อมใช้ PostgreSQL RPC Functions (`SECURITY DEFINER`) เช่น `increment_page_view()` และ `increment_photo_like()` เพื่อป้องกันปัญหา Race Condition เวลามีคนกดถูกใจหรือเข้าชมพร้อมกัน

#### 3) ระบบสิทธิ์แอดมิน (Admin CMS) และ Content Moderation Workflow
- **Authentication & Authorization (`hooks/useAuth.ts` & `app/admin/page.tsx`):** แยกสิทธิ์ผู้ดูแลระบบด้วย **Supabase Auth** (Email/Password Session พร้อม Auto-Refresh Token) ครอบคลุม 12 แท็บการบริหารจัดการ เช่น การปักหมุดเนื้อหาขึ้นหน้าแรก (Pinning), การจัดลำดับแบบ Drag-and-Drop ด้วย `Reorder` ของ Framer Motion, การอัปโหลดรูปภาพเข้า Supabase Storage และการสลับ Feature Flags ของเว็บไซต์
- **User-Generated Content Moderation:** สำหรับฟีเจอร์ที่เปิดรับข้อมูลจากนักเรียนทั่วไปอย่าง `photo_wall` และ `cheer_wall` ระบบออกแบบสถานะการกลั่นกรอง (`pending`, `approved`, `rejected`, `flagged`) พร้อม Row Level Security (RLS) เพื่อป้องกันเนื้อหาไม่เหมาะสมหลุดขึ้นหน้าเว็บไซต์หลัก

#### 4) การประมวลผลสื่อและกราฟิกฝั่ง Client (Client-Side Media Processing)
- **HTML5 Canvas Match Result Generator (`components/ui/match-share-modal.tsx`):** สร้างการ์ดสรุปผลการแข่งขันความละเอียดสูง (`1080×1920` สำหรับ IG Story และ `1080×680` สำหรับแชร์แนวนอน) พร้อมเลือกธีม Dark/Light และวาดแสง Ambient Glow ตามรหัสสีประจำคณะสีแบบไดนามิกด้วย Canvas API ฝั่ง Client 100% ทำให้ไม่ต้องเสียทรัพยากร Server ในการ Render รูปภาพ
- **Client-Side WebP Compression (`components/ui/photo-wall/upload-sheet.tsx`):** ก่อนอัปโหลดภาพขึ้น Photo Wall ระบบจะย่อขนาดภาพด้านที่ยาวที่สุดให้ไม่เกิน `1200px` และแปลงเป็นไฟล์ `.webp` (Quality `0.7`) ผ่าน Canvas บนอุปกรณ์ของผู้ใช้โดยตรง ช่วยลดขนาดไฟล์ ลดการใช้ Bandwidth บนเครือข่ายมือถือ และประหยัดพื้นที่ Supabase Storage พร้อมบันทึกสถานะรูปที่รอตรวจสอบลง `localStorage` เพื่อให้ผู้ใช้ติดตามสถานะรูปของตนเองได้ทันที

#### 5) Realtime Presence & Developer Telemetry (`PresenceProvider` & `/dev`)
- ออกแบบ `components/presence-provider.tsx` ให้ถือ **Single Persistent Realtime Channel (`global_presence`)** เพียงช่องทางเดียวตลอด Lifecycle ของแอปพลิเคชัน (ไม่สร้างใหม่ทุกครั้งที่เปลี่ยนหน้า) เพื่อติดตามจำนวนผู้ใช้งานออนไลน์ (Online Users), หน้าที่กำลังเปิดดู, ประเภทอุปกรณ์ (`useDeviceDetect`) และดักจับค่า Fetch Latency แบบ Real-time
- เชื่อมต่อกับหน้า `/dev` (ป้องกันการเข้าถึงด้วย Passcode แยกต่างหาก) เพื่อใช้ตรวจสอบ Database Ping, Error Log, Storage Usage และควบคุมเหตุการณ์หน้างานได้ทันที เช่น การเปิด **Persistent Maintenance Mode** ผ่าน `site_settings` หรือการ Broadcast ประกาศแจ้งเตือนและเอฟเฟกต์เชียร์ไปยังทุกหน้าจอที่เปิดเว็บอยู่พร้อมกัน

---

## 3. บทเรียนจากการใช้งานจริงและการวิเคราะห์เชิงลึก (In-Depth Post-Mortem & Real-World Reflections)

การพัฒนาซอฟต์แวร์ไม่ได้จบลงที่การ Deploy โค้ดขึ้น Production แต่จุดวัดผลที่แท้จริงคือ **สิ่งที่เกิดขึ้นเมื่อระบบไปอยู่ในมือของผู้ใช้งานจริงท่ามกลางข้อจำกัดของโลกความจริง** ส่วนนี้คือการทบทวนและวิเคราะห์บทเรียน (Post-Mortem) อย่างตรงไปตรงมาจากรอบการใช้งานจริงในงานกีฬาสี

### 3.1 บริบทการบุกเบิกและข้อจำกัดของพื้นที่ (Grassroots Pioneer & Regional Context)
- **เว็บแอปพลิเคชันแรกในประวัติศาสตร์ของโรงเรียน:** โปรเจกต์นี้ถือเป็นเว็บแอปพลิเคชันด้านการบริหารจัดการกิจกรรมนักเรียนตัวแรกที่ถูกสร้างและนำมาใช้งานจริงในโรงเรียน ซึ่งเป็นโรงเรียนระดับจังหวัดในเมืองลพบุรี บริบททางเทคโนโลยีในพื้นที่ทำให้ความคุ้นชินและความตื่นตัวของนักเรียนในการใช้งานเว็บแอปพลิเคชันเฉพาะกิจยังมีจำกัดเมื่อเทียบกับโซเชียลมีเดียกระแสหลัก
- **พัฒนาแบบ Grassroots โดยผู้พัฒนาเพียงคนเดียวร่วมกับ AI Agent (Solo Developer + AI-Assisted Development):** ระบบทั้งหมดถูกริเริ่ม ออกแบบ วางสถาปัตยกรรม และพัฒนาขึ้นเองทั้งหมดโดย **นักเรียนเพียงคนเดียว** โดยมี **AI Agent (Antigravity)** เป็นผู้ช่วยในกระบวนการเขียนโค้ด วางโครงสร้างระบบ และแก้ปัญหาเชิงเทคนิค ส่วนการอัปเดตและคีย์ข้อมูลหน้างานจริงได้รับความช่วยเหลือจาก **ประธานคณะสี (คณะ 2 สีชมพู)** ที่เข้ามาช่วยจัดการข้อมูลผ่านระบบ Admin CMS ที่ออกแบบไว้ โดยโปรเจกต์นี้ทำขึ้นเพื่อใช้งานภายใน **คณะสีเดียว** แบบ **ไม่มีงบประมาณสนับสนุน ไม่มีการบังคับใช้งาน และไม่ได้รับการประชาสัมพันธ์จากส่วนกลางของโรงเรียนหรือสภานักเรียน** ข้อจำกัดนี้ทำให้ระบบต้องพึ่งพาตัวเองทั้งในด้านโครงสร้างพื้นฐาน (Zero-Budget Architecture บน Free Tier) และการเข้าถึงผู้ใช้งาน

### 3.2 พฤติกรรมผู้ใช้จริงและตัวเลขจากการทดสอบ (User Adoption & Engagement Reality)
- **ยอดผู้เข้าชมจริงประมาณ ~80 คน:** แม้จะถูกจำกัดการประชาสัมพันธ์อยู่เพียงระดับปากต่อปากภายในคณะสีเดียว แต่ช่วงเปิดใช้งานจริงมีผู้เข้าชมทะลุเข้ามาประมาณ **~80 คน** ซึ่งถือเป็นตัวเลขที่มีนัยสำคัญและพิสูจน์ได้ว่ามีความต้องการเข้าถึงข้อมูลการแข่งขันแบบออนไลน์อยู่จริง
- **ช่องว่างระหว่าง Passive Consumption กับ Active Participation:** จากการสังเกตข้อมูลในฐานข้อมูลและพฤติกรรมการใช้งานจริง พบรูปแบบที่ชัดเจนมากคือ ผู้ใช้งานส่วนใหญ่เข้ามาในลักษณะ **Passive Consumption** (เข้ามาเพื่อ "ดูข้อมูล" เช่น เช็กตารางแข่งขัน ดูผลสกอร์ และดูตารางสรุปเหรียญรางวัล) แต่ฟีเจอร์กลุ่ม **Community / Active Participation** อย่าง **Cheer Wall** หรือการส่งข้อความให้กำลังใจ กลับมีคนร่วมพิมพ์คอมเมนต์น้อยมากจนแทบไม่มีความเคลื่อนไหว

### 3.3 การวิเคราะห์หาสาเหตุที่แท้จริง (Root Cause Analysis)

เมื่อนำข้อมูลหน้างานมาวิเคราะห์เชิงระบบ พบว่าปัญหาการมีส่วนร่วมต่ำไม่ได้เกิดจากบั๊กทางเทคนิค แต่เกิดจากคอขวด 3 ประการที่ซ้อนทับกัน:

1. **Distribution & Awareness Bottleneck (คอขวดด้านการรับรู้และช่องทางกระจายข่าว):**
   เนื่องจากขาดกระบอกเสียงระดับโรงเรียนหรือช่องทางประกาศกลาง นักเรียนจำนวนมากไม่รู้ด้วยซ้ำว่ามีเว็บไซต์นี้อยู่ การโปรโมตทำได้เพียงการบอกต่อในกลุ่มเพื่อนและแชตย่อย ทำให้กลุ่มผู้ใช้กระจุกตัวอยู่เฉพาะคนใกล้ชิดกับผู้พัฒนา ประธานคณะสี และนักกีฬาบางส่วน
2. **The Cold-Start Problem (ปัญหาความว่างเปล่าในช่วงเริ่มต้น):**
   ฟีเจอร์ประเภท Community อย่าง Cheer Wall ต้องการ "มวลวิกฤตของเนื้อหา" (Critical Mass) เพื่อสร้างความรู้สึกมีส่วนร่วม เมื่อผู้ใช้กลุ่มแรกๆ เปิดเข้ามาแล้วเห็นหน้าบอร์ดข้อความว่างเปล่าหรือมีข้อความอยู่น้อยมาก จะเกิดความลังเลทางจิตวิทยา (Social Hesitation) และไม่กล้าเป็นคนแรกที่พิมพ์ข้อความทิ้งไว้ในพื้นที่สาธารณะ
3. **High Interaction Friction ในสภาพแวดล้อมจริง (แรงเสียดทานในการใช้งานหน้างาน):**
   บริบทการใช้งานจริงในงานกีฬาสีแตกต่างจากการนั่งทดสอบหน้าคอมพิวเตอร์อย่างสิ้นเชิง ผู้ใช้ส่วนใหญ่อยู่กลางแจ้งท่ามกลางแสงแดดจ้า ยืนหรือนั่งเบียดกันบนอัฒจันทร์ ถือมือถือเพียงมือเดียว และกำลังจดจ่อกับการเชียร์กีฬาอยู่ตรงหน้า การต้องมานั่งพิมพ์ URL เพื่อเข้าเว็บไซต์เอง รวมถึงการต้องกดเปิดฟอร์ม พิมพ์ชื่อ และพิมพ์ข้อความยาวๆ บนคีย์บอร์ดมือถือ กลายเป็น **แรงเสียดทาน (Interaction Friction)** ที่สูงเกินไป จนผู้ใช้เลือกที่จะ "ดูแล้วปิด" มากกว่า "ลงมือมีส่วนร่วม"

### 3.4 แนวทางการแก้ปัญหาและการพัฒนาต่อยอดเชิง Product (Engineering & Product Pivots)

จากบทเรียนข้างต้น ทำให้มุมมองในการพัฒนาเปลี่ยนจากการคิดแบบ *"สร้างฟีเจอร์ให้ครบ"* ไปสู่การคิดแบบ **Product Engineering** ที่ออกแบบระบบให้สอดคล้องกับพฤติกรรมมนุษย์และสภาพแวดล้อมจริง โดยมี 3 แนวทางหลักที่ได้ลงมือทำแล้วและวางแผนต่อยอดในรอบถัดไป:

1. **เปลี่ยนจาก Top-Down เป็น Product-Led Growth (PLG):**
   ในเมื่อไม่สามารถพึ่งพาการประชาสัมพันธ์จากส่วนกลาง (Top-Down) ได้ ตัวผลิตภัณฑ์จึงต้องสามารถกระจายตัวได้ด้วยตัวเอง จึงพัฒนาฟีเจอร์ **สร้างการ์ดสรุปผลการแข่งขันเพื่อแชร์ลง Instagram Story อัตโนมัติ** (`components/ui/match-share-modal.tsx`) ที่มีดีไซน์สวยงามและฝังชื่อ/ลิงก์เว็บไซต์ติดไปกับภาพ เพื่อกระตุ้นให้นักกีฬาและกองเชียร์อยากแชร์ผลการแข่งขันของคณะสีตนเองลงโซเชียลมีเดียที่นักเรียนใช้งานอยู่ทุกวัน สร้างวงจรการบอกต่อแบบ **Peer-to-Peer Organic Loop**
2. **ลดแรงเสียดทานในการใช้งานให้เหลือต่ำที่สุด (Frictionless UX):**
   วางแผนปรับปรุงฟีเจอร์ฝั่ง Community ให้เข้ากับบริบทการใช้มือถือมือเดียวกลางแจ้ง เช่น การเพิ่มปุ่มกดส่ง **One-Tap Reaction / Sticker** หรือการกดส่งหัวใจรัวๆ แบบแตะครั้งเดียวบนหน้า Cheer Wall แทนการบังคับให้ต้องพิมพ์ข้อความยาวๆ เพื่อทลายกำแพงทั้ง High Interaction Friction และ Cold-Start Problem พร้อมกัน
3. **กลยุทธ์เชื่อมต่อโลกจริงสู่โลกออนไลน์ (Offline-to-Online / O2O):**
   เตรียมจัดทำป้าย **QR Code** ขนาดใหญ่ที่สแกนง่าย ติดตั้งตามจุดยุทธศาสตร์หน้างาน เช่น ซุ้มคณะสี ข้างสนามแข่งขัน และอัฒจันทร์เชียร์ เพื่อตัดขั้นตอนการจำและพิมพ์ URL ออกทั้งหมด พาผู้ใช้เข้าสู่หน้าตารางแข่งหรือหน้าเชียร์ได้ภายในไม่กี่วินาทีหลังสแกน

> **สรุปบทเรียนสำคัญที่สุด:** ซอฟต์แวร์ที่ดีไม่ได้วัดกันที่ความซับซ้อนของสถาปัตยกรรมเพียงอย่างเดียว แต่วัดกันที่ความเข้าใจบริบทของผู้ใช้งานจริง การได้เจอปัญหา Cold-Start, Distribution Bottleneck และ UX Friction ด้วยตัวเองในงานกีฬาสีครั้งนี้ ทำให้เข้าใจแก่นของงานวิศวกรรมซอฟต์แวร์มากขึ้นว่า **"โค้ดที่ยอดเยี่ยมต้องถูกออกแบบมาเพื่อรับใช้พฤติกรรมจริงของมนุษย์ในสภาพแวดล้อมจริง"**

---

## 4. วิธีการติดตั้งและรันโปรเจกต์บนเครื่อง (Getting Started)

### ข้อกำหนดเบื้องต้น (Prerequisites)
- **Node.js** เวอร์ชัน `20.x` ขึ้นไป และ `npm`
- บัญชีและโปรเจกต์ **Supabase** (สำหรับฐานข้อมูล PostgreSQL, Auth และ Storage)

### ขั้นตอนการติดตั้ง

1. **Clone Repository ลงบนเครื่อง**
   ```bash
   git clone https://github.com/kaolatex/Dusitsawan-Sport-Website.git
   cd Dusitsawan-Sport-Website
   ```

2. **ติดตั้ง Dependencies**
   ```bash
   npm install
   ```

3. **ตั้งค่า Environment Variables**
   สร้างไฟล์ `.env.local` ที่โฟลเดอร์หลักของโปรเจกต์ แล้วระบุค่าการเชื่อมต่อ Supabase ของคุณ:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **ตั้งค่าฐานข้อมูลบน Supabase**
   เปิด **SQL Editor** ในหน้า Dashboard ของ Supabase แล้วรันสคริปต์ตามลำดับต่อไปนี้:
   - รันไฟล์ `master_migration_fixed.sql` เพื่อสร้างตารางทั้ง 11 ตาราง, RLS Policies, Storage Bucket (`photo_wall`), RPC Function และข้อมูลเริ่มต้น
   - รันไฟล์ `supabase/indexes.sql` เพื่อสร้าง Index เพิ่มประสิทธิภาพการ Query
   - *(สำหรับใช้งานหน้า `/admin`)* สร้างบัญชีผู้ใช้งานในเมนู **Authentication > Users** บน Supabase Dashboard

5. **รันโปรเจกต์ในโหมดพัฒนา (Development Server)**
   ```bash
   npm run dev
   ```
   จากนั้นเปิดเบราว์เซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

### คำสั่งอื่นๆ ที่ใช้งานบ่อย
```bash
npm run build   # สร้าง Production Build
npm run start   # รัน Production Server
npm run lint    # ตรวจสอบมาตรฐานโค้ดด้วย ESLint
```

---

## 📸 ภาพหน้าจอระบบ (Screenshots)

> *พื้นที่สำหรับแนบภาพหน้าจอระบบจริง (แนะนำให้เก็บภาพไว้ในโฟลเดอร์ `public/screenshots/` แล้วเชื่อมลิงก์ด้านล่าง)*

| หน้าแรก & ตารางสรุปเหรียญรางวัล | ตารางแข่งขัน & การ์ดแชร์ลง IG Story |
| :---: | :---: |
| ![Home & Medals](./public/screenshots/home-preview.png) | ![Schedule & IG Story Card](./public/screenshots/match-share-preview.png) |
| *หน้าแรกแสดงข้อมูลที่ปักหมุดและสรุปเหรียญรางวัล* | *ตารางแข่งและการ์ดผลสกอร์ที่สร้างด้วย HTML5 Canvas* |

| Cheer Wall & Photo Wall | ระบบหลังบ้าน Admin CMS (`/admin`) |
| :---: | :---: |
| ![Cheer & Photo Wall](./public/screenshots/community-preview.png) | ![Admin Dashboard](./public/screenshots/admin-preview.png) |
| *พื้นที่ชุมชนและระบบกลั่นกรองภาพจากกองเชียร์* | *ระบบจัดการข้อมูล 12 แท็บ พร้อม Drag-and-Drop* |

---

<p align="center">
  พัฒนาโดยผู้พัฒนาเพียงคนเดียวร่วมกับ AI Agent (Antigravity) พร้อมความช่วยเหลือด้านการคีย์ข้อมูลหน้างานจากประธานคณะ 2 สีชมพู (ดุสิตสวรรค์ธัญมหาปราสาท) 💗
</p>
