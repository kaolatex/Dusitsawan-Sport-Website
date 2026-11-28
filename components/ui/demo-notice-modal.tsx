'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, ShieldCheck, Layers, Sparkles, X, Info } from 'lucide-react';

const SESSION_KEY = 'dusitsawan_demo_notice_dismissed';

export default function DemoNoticeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const dismissed = sessionStorage.getItem(SESSION_KEY);
      if (!dismissed) {
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const handleReopen = () => {
    setIsOpen(true);
  };

  if (!mounted) return null;

  return (
    <>
      {/* Floating Demo Mode Badge (bottom-left) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleReopen}
            className="fixed bottom-6 left-6 z-40 flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900/95 border border-zinc-800 hover:border-[#E6007E]/60 text-zinc-100 text-xs font-semibold shadow-xl shadow-black/40 backdrop-blur-md transition-colors cursor-pointer group"
            title="ดูรายละเอียด Portfolio Demo Mode"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E6007E] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E6007E]" />
            </span>
            <span className="tracking-wide">Demo Mode</span>
            <Info size={13} className="text-zinc-400 group-hover:text-[#E6007E] transition-colors" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Daily-Notice Style Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-zinc-900/95 border border-zinc-800 shadow-2xl shadow-black/60 backdrop-blur-md text-zinc-100 overflow-hidden"
            >
              {/* Top Accent Bar */}
              <div className="h-1 w-full bg-gradient-to-r from-[#E6007E] via-pink-500 to-fuchsia-500" />

              {/* Subtle Ambient Glow */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-[#E6007E]/15 blur-3xl" />

              <div className="relative p-6 sm:p-7">
                {/* Close Button */}
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="ปิดหน้าต่าง"
                  className="absolute top-5 right-5 p-2 rounded-full bg-zinc-800/80 hover:bg-zinc-700/80 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>

                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6007E]/15 border border-[#E6007E]/30 text-[#ff5cb3] text-[11px] font-semibold tracking-wide mb-4">
                  <Sparkles size={12} />
                  <span>PORTFOLIO DEMO MODE</span>
                </div>

                {/* Title */}
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-5 pr-8">
                  โหมดสาธิตระบบ{' '}
                  <span className="text-[#E6007E]">(Portfolio Demo Mode)</span>
                </h2>

                {/* Information Items */}
                <div className="space-y-3.5 mb-6">
                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <div className="shrink-0 w-9 h-9 rounded-xl bg-[#E6007E]/15 border border-[#E6007E]/25 flex items-center justify-center text-[#ff5cb3] mt-0.5">
                      <Database size={17} />
                    </div>
                    <div className="text-xs sm:text-[13px] leading-relaxed text-zinc-300">
                      <span className="font-semibold text-white">การเชื่อมต่อฐานข้อมูล: </span>
                      ระบบฐานข้อมูลหลัก (Supabase) ถูกพักการให้บริการชั่วคราว (Paused) หลังสิ้นสุดการแข่งขัน ทำให้ไม่สามารถดึงข้อมูลสดจากเซิร์ฟเวอร์ได้ในขณะนี้
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <div className="shrink-0 w-9 h-9 rounded-xl bg-[#E6007E]/15 border border-[#E6007E]/25 flex items-center justify-center text-[#ff5cb3] mt-0.5">
                      <ShieldCheck size={17} />
                    </div>
                    <div className="text-xs sm:text-[13px] leading-relaxed text-zinc-300">
                      <span className="font-semibold text-white">การคุ้มครองข้อมูลส่วนบุคคล (PDPA): </span>
                      รายชื่อนักเรียน นักกีฬา และข้อมูลส่วนบุคคลจริงทั้งหมดถูกนำออกจากระบบหลังจบงาน เพื่อรักษาความเป็นส่วนตัวตามหลัก PDPA
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-zinc-950/70 border border-zinc-800/80">
                    <div className="shrink-0 w-9 h-9 rounded-xl bg-[#E6007E]/15 border border-[#E6007E]/25 flex items-center justify-center text-[#ff5cb3] mt-0.5">
                      <Layers size={17} />
                    </div>
                    <div className="text-xs sm:text-[13px] leading-relaxed text-zinc-300">
                      <span className="font-semibold text-white">ข้อมูลจำลอง (Mock Data): </span>
                      ตารางแข่งขัน ผลสกอร์ ตารางเหรียญ และข้อมูลที่แสดงผลอยู่ตอนนี้ เป็นข้อมูลจำลองที่สร้างขึ้นเพื่อให้ผู้เข้าชมสามารถทดสอบฟีเจอร์ต่างๆ ของเว็บไซต์ได้อย่างสมบูรณ์
                    </div>
                  </div>
                </div>

                {/* Primary CTA */}
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#E6007E] hover:bg-[#cc0070] active:scale-[0.99] text-white font-bold text-sm tracking-wide shadow-lg shadow-[#E6007E]/25 transition-all cursor-pointer"
                >
                  เข้าใจแล้ว / เข้าชมเว็บไซต์
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
