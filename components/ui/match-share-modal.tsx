'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  Share2,
  Copy,
  Check,
  Trophy,
  Smartphone,
  Monitor,
  Flame,
  Sun,
  Moon,
} from 'lucide-react';
import { MatchSchedule } from '@/types';
import { CONTACT_INFO } from '@/constants';

interface MatchShareModalProps {
  match: MatchSchedule | null;
  isOpen: boolean;
  onClose: () => void;
}

type CardTheme = 'dark' | 'light';

export default function MatchShareModal({ match, isOpen, onClose }: MatchShareModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [cardTheme, setCardTheme] = useState<CardTheme>('dark');
  const [cardLayout, setCardLayout] = useState<'horizontal' | 'vertical'>('vertical');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Generate Match summary text for social sharing
  const getMatchSummaryText = useCallback(() => {
    if (!match) return '';
    const school = CONTACT_INFO.schoolName;
    let resultText = '';

    if (match.matchType === 'track' && match.competitors) {
      const sorted = [...match.competitors].sort((a, b) => (a.place || 99) - (b.place || 99));
      resultText = sorted
        .map(
          (c) =>
            `${c.place ? `#${c.place} ` : ''}${c.name} (${c.score !== undefined ? c.score : '-'})`
        )
        .join('\n');
    } else {
      const scoreA = match.teamA?.score ?? 0;
      const scoreB = match.teamB?.score ?? 0;
      const winner =
        scoreA > scoreB
          ? `🏆 ชนะเลิศ: ${match.teamA?.name}`
          : scoreB > scoreA
            ? `🏆 ชนะเลิศ: ${match.teamB?.name}`
            : '🤝 ผลการแข่งขัน: เสมอกัน';

      resultText = `${match.teamA?.name} ${scoreA} - ${scoreB} ${match.teamB?.name}\n${winner}`;
    }

    return `🏆 ผลการแข่งขัน: ${match.sportName} (${match.stage})\n📅 วันที่: ${match.date} เวลา ${match.time} น. @ ${match.location}\n\n${resultText}\n\n✨ ติดตามผลกีฬาสีและตารางแข่งขันได้ที่เว็บ ${school}\n${typeof window !== 'undefined' ? window.location.origin + '/schedule' : ''}`;
  }, [match]);

  // Render Framed Card on Transparent PNG Canvas
  const drawCardCanvas = useCallback(
    async (theme: CardTheme, layout: 'horizontal' | 'vertical'): Promise<HTMLCanvasElement | null> => {
      if (!match) return null;
      const canvas = document.createElement('canvas');
      const isVertical = layout === 'vertical';
      canvas.width = 1080;
      canvas.height = isVertical ? 1920 : 680;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const isDark = theme === 'dark';
      const fontPrimary = '"IBM Plex Sans Thai", "Prompt", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      const isVersus = match.matchType !== 'track' || !match.competitors;

      const roundRect = (
        x: number, y: number, w: number, h: number,
        radius: number, fill?: string | CanvasGradient,
        stroke?: string, strokeWidth = 2
      ) => {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + w - radius, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
        ctx.lineTo(x + w, y + h - radius);
        ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
        ctx.lineTo(x + radius, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
        if (fill) {
          ctx.fillStyle = fill;
          ctx.fill();
        }
        if (stroke) {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = strokeWidth;
          ctx.stroke();
        }
      };

      let cardX = 30;
      let cardY = 30;
      let cardW = 1020;
      let cardH = 620;

      if (isVertical) {
        // IG Story Native Layout: Beautiful Blurred Background
        ctx.fillStyle = isDark ? '#09090B' : '#F4F4F5';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const drawGlow = (cx: number, cy: number, color: string, radius: number) => {
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
          grad.addColorStop(0, color + (isDark ? '55' : '33'));
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        };

        const colorA = match.teamA?.colorHex || '#E6007E';
        const colorB = match.teamB?.colorHex || '#3B82F6';
        const colorTrack = match.competitors?.[0]?.colorHex || '#8B5CF6';

        if (isVersus) {
          drawGlow(1080 * 0.1, 1920 * 0.15, colorA, 900);
          drawGlow(1080 * 0.9, 1920 * 0.85, colorB, 900);
        } else {
          drawGlow(1080 * 0.5, 1920 * 0.2, colorTrack, 1000);
          drawGlow(1080 * 0.5, 1920 * 0.8, '#E6007E', 1000);
        }

        // Adjust card layout to be a floating widget in the center
        cardW = 960;
        cardH = 620; 
        cardX = (1080 - cardW) / 2;
        cardY = (1920 - cardH) / 2;
        
        // Subtle header for the story
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.5)';
        ctx.font = `bold 32px ${fontPrimary}`;
        ctx.textAlign = 'center';
        ctx.fillText('ดุสิตสวรรค์เกมส์ 2026', 1080 / 2, cardY - 60);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      // Main Framed Card (Both Horizontal and Vertical)
      const cardRadius = 32;
      ctx.save();
      ctx.shadowColor = isDark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(0, 0, 0, 0.18)';
      ctx.shadowBlur = isVertical ? 60 : 25;
      ctx.shadowOffsetY = isVertical ? 30 : 10;

      if (isDark) {
        roundRect(cardX, cardY, cardW, cardH, cardRadius, '#181822', 'rgba(255, 255, 255, 0.16)', 2.5);
      } else {
        roundRect(cardX, cardY, cardW, cardH, cardRadius, '#FFFFFF', '#E4E4E7', 2.5);
      }
      ctx.restore();

      const headerY = cardY + 30;
      let contentY = 0;

      // Header Inside Card
      ctx.fillStyle = isDark ? '#FFFFFF' : '#09090B';
      ctx.font = `900 30px ${fontPrimary}`;
      ctx.textAlign = 'left';
      ctx.fillText('ดุสิตสวรรค์เกมส์ 2026', cardX + 35, headerY + 29);

      ctx.fillStyle = isDark ? '#A1A1AA' : '#71717A';
      ctx.font = `600 18px ${fontPrimary}`;
      ctx.fillText(`•  ${CONTACT_INFO.schoolName}`, cardX + 345, headerY + 28);

      const sportPillW = 180;
      const sportPillX = cardX + cardW - 35 - sportPillW;
      const pillGrad = ctx.createLinearGradient(sportPillX, 0, sportPillX + sportPillW, 0);
      pillGrad.addColorStop(0, '#E6007E');
      pillGrad.addColorStop(1, '#8B5CF6');
      roundRect(sportPillX, headerY - 2, sportPillW, 40, 20, pillGrad, 'rgba(255, 255, 255, 0.3)', 1.5);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 18px ${fontPrimary}`;
      ctx.textAlign = 'center';
      ctx.fillText(match.sportName, sportPillX + sportPillW / 2, headerY + 25);

      const tagW = 165;
      const tagX = sportPillX - 12 - tagW;
      const tagBg = isDark ? 'rgba(255, 255, 255, 0.08)' : '#F4F4F5';
      const tagBorder = isDark ? 'rgba(255, 255, 255, 0.15)' : '#E4E4E7';
      roundRect(tagX, headerY - 2, tagW, 40, 20, tagBg, tagBorder, 1.5);

      ctx.fillStyle = isDark ? '#FFB2D9' : '#E11D48';
      ctx.font = `bold 14px ${fontPrimary}`;
      ctx.textAlign = 'center';
      ctx.fillText('⚡ MATCH RESULT', tagX + tagW / 2, headerY + 24);

      const metaY = headerY + 68;
      ctx.fillStyle = isDark ? '#F4F4F5' : '#18181B';
      ctx.font = `bold 24px ${fontPrimary}`;
      ctx.textAlign = 'left';
      ctx.fillText(match.stage, cardX + 35, metaY);

      ctx.fillStyle = isDark ? '#9CA3AF' : '#71717A';
      ctx.font = `500 18px ${fontPrimary}`;
      ctx.textAlign = 'right';
      ctx.fillText(`📅 ${match.date}  •  ⏰ ${match.time} น.  •  📍 ${match.location}`, cardX + cardW - 35, metaY);

      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.1)' : '#E4E4E7';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cardX + 35, metaY + 20);
      ctx.lineTo(cardX + cardW - 35, metaY + 20);
      ctx.stroke();

      contentY = metaY + 38;

      if (isVersus) {
        const scoreA = match.teamA?.score ?? 0;
        const scoreB = match.teamB?.score ?? 0;
        const isWinnerA = scoreA > scoreB;
        const isWinnerB = scoreB > scoreA;
        const isDraw = scoreA === scoreB;

        const teamCardW = (cardW - 70 - 90) / 2;
        const teamCardH = 265;

        const teamAX = cardX + 35;
        const bgA = isDark ? (isWinnerA ? 'rgba(230, 0, 126, 0.18)' : 'rgba(255, 255, 255, 0.04)') : (isWinnerA ? '#FFF1F5' : '#F8FAFC');
        const borderA = isDark ? (isWinnerA ? '#E6007E' : 'rgba(255, 255, 255, 0.1)') : (isWinnerA ? '#FDA4AF' : '#E2E8F0');
        roundRect(teamAX, contentY, teamCardW, teamCardH, 24, bgA, borderA, isWinnerA ? 2.5 : 1.5);

        ctx.beginPath();
        ctx.arc(teamAX + 45, contentY + 60, 22, 0, Math.PI * 2);
        ctx.fillStyle = match.teamA?.colorHex || '#E6007E';
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = isDark ? '#FFFFFF' : '#09090B';
        ctx.font = `bold 32px ${fontPrimary}`;
        ctx.textAlign = 'left';
        ctx.fillText(match.teamA?.name || 'ทีม A', teamAX + 80, contentY + 68);

        if (isWinnerA) {
          roundRect(teamAX + 80, contentY + 92, 135, 30, 15, isDark ? 'rgba(212, 175, 55, 0.2)' : '#FEF3C7', isDark ? 'rgba(212, 175, 55, 0.8)' : '#F59E0B', 1.5);
          ctx.fillStyle = isDark ? '#FFD700' : '#D97706';
          ctx.font = `bold 15px ${fontPrimary}`;
          ctx.textAlign = 'center';
          ctx.fillText('👑 WINNER', teamAX + 147, contentY + 113);
        }

        ctx.fillStyle = isWinnerA ? (isDark ? '#FF2A93' : '#E11D48') : (isDark ? '#FFFFFF' : '#09090B');
        ctx.font = `900 88px ${fontPrimary}`;
        ctx.textAlign = 'center';
        ctx.fillText(`${scoreA}`, teamAX + teamCardW / 2, contentY + 215);

        const midX = teamAX + teamCardW + 45;
        const midY = contentY + teamCardH / 2;
        const vsBg = isDark ? '#22222D' : '#F4F4F5';
        const vsBorder = isDark ? 'rgba(255, 255, 255, 0.2)' : '#E4E4E7';
        roundRect(midX - 32, midY - 32, 64, 64, 32, vsBg, vsBorder, 1.5);
        ctx.fillStyle = isDark ? '#9CA3AF' : '#71717A';
        ctx.font = `bold 20px ${fontPrimary}`;
        ctx.textAlign = 'center';
        ctx.fillText('VS', midX, midY + 7);

        const teamBX = midX + 45;
        const bgB = isDark ? (isWinnerB ? 'rgba(230, 0, 126, 0.18)' : 'rgba(255, 255, 255, 0.04)') : (isWinnerB ? '#FFF1F5' : '#F8FAFC');
        const borderB = isDark ? (isWinnerB ? '#E6007E' : 'rgba(255, 255, 255, 0.1)') : (isWinnerB ? '#FDA4AF' : '#E2E8F0');
        roundRect(teamBX, contentY, teamCardW, teamCardH, 24, bgB, borderB, isWinnerB ? 2.5 : 1.5);

        ctx.beginPath();
        ctx.arc(teamBX + 45, contentY + 60, 22, 0, Math.PI * 2);
        ctx.fillStyle = match.teamB?.colorHex || '#3B82F6';
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = isDark ? '#FFFFFF' : '#09090B';
        ctx.font = `bold 32px ${fontPrimary}`;
        ctx.textAlign = 'left';
        ctx.fillText(match.teamB?.name || 'ทีม B', teamBX + 80, contentY + 68);

        if (isWinnerB) {
          roundRect(teamBX + 80, contentY + 92, 135, 30, 15, isDark ? 'rgba(212, 175, 55, 0.2)' : '#FEF3C7', isDark ? 'rgba(212, 175, 55, 0.8)' : '#F59E0B', 1.5);
          ctx.fillStyle = isDark ? '#FFD700' : '#D97706';
          ctx.font = `bold 15px ${fontPrimary}`;
          ctx.textAlign = 'center';
          ctx.fillText('👑 WINNER', teamBX + 147, contentY + 113);
        }

        ctx.fillStyle = isWinnerB ? (isDark ? '#FF2A93' : '#E11D48') : (isDark ? '#FFFFFF' : '#09090B');
        ctx.font = `900 88px ${fontPrimary}`;
        ctx.textAlign = 'center';
        ctx.fillText(`${scoreB}`, teamBX + teamCardW / 2, contentY + 215);

        const ribbonY = contentY + teamCardH + 16;
        const ribbonW = cardW - 70;
        const ribbonBg = isDark ? 'rgba(255, 255, 255, 0.05)' : '#F4F4F5';
        const ribbonBorder = isDark ? 'rgba(255, 255, 255, 0.08)' : '#E4E4E7';
        roundRect(cardX + 35, ribbonY, ribbonW, 44, 12, ribbonBg, ribbonBorder, 1);

        ctx.fillStyle = isDraw ? (isDark ? '#E2E8F0' : '#52525B') : (isDark ? '#FCD34D' : '#D97706');
        ctx.font = `bold 18px ${fontPrimary}`;
        ctx.textAlign = 'center';
        if (isDraw) {
          ctx.fillText('🤝 ผลการแข่งขันเสร็จสิ้น: เสมอกัน', cardX + cardW / 2, ribbonY + 28);
        } else {
          const winName = isWinnerA ? match.teamA?.name : match.teamB?.name;
          ctx.fillText(`🏆 ชนะเลิศ: ${winName}`, cardX + cardW / 2, ribbonY + 28);
        }
      } else {
        const sorted = [...(match.competitors || [])].sort((a, b) => (a.place || 99) - (b.place || 99));
        const colW = (cardW - 70 - 20) / 2;
        const rowH = 78;

        sorted.slice(0, 6).forEach((comp, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);

          const itemX = cardX + 35 + col * (colW + 20);
          const itemY = contentY + row * (rowH + 10);
          const isWinner = comp.place === 1;

          const rowBg = isDark ? (isWinner ? 'rgba(212, 175, 55, 0.16)' : 'rgba(255, 255, 255, 0.04)') : (isWinner ? '#FEF3C7' : '#F8FAFC');
          const rowBorder = isDark ? (isWinner ? 'rgba(212, 175, 55, 0.6)' : 'rgba(255, 255, 255, 0.08)') : (isWinner ? '#F59E0B' : '#E4E4E7');

          roundRect(itemX, itemY, colW, rowH, 16, rowBg, rowBorder, isWinner ? 2 : 1);

          let medalText = `#${comp.place || idx + 1}`;
          let medalColor = isDark ? '#9CA3AF' : '#71717A';
          if (comp.place === 1) {
            medalText = '🥇 ที่ 1';
            medalColor = isDark ? '#FBBF24' : '#D97706';
          } else if (comp.place === 2) {
            medalText = '🥈 ที่ 2';
            medalColor = isDark ? '#E2E8F0' : '#475569';
          } else if (comp.place === 3) {
            medalText = '🥉 ที่ 3';
            medalColor = isDark ? '#CD7F32' : '#C2410C';
          }

          ctx.fillStyle = medalColor;
          ctx.font = `bold 20px ${fontPrimary}`;
          ctx.textAlign = 'left';
          ctx.fillText(medalText, itemX + 18, itemY + 47);

          roundRect(itemX + 105, itemY + 22, 48, 34, 8, isDark ? 'rgba(255,255,255,0.08)' : '#E4E4E7');
          ctx.fillStyle = isDark ? '#CBD5E1' : '#52525B';
          ctx.font = `bold 16px ${fontPrimary}`;
          ctx.textAlign = 'center';
          ctx.fillText(`L${comp.lane}`, itemX + 129, itemY + 45);

          ctx.beginPath();
          ctx.arc(itemX + 175, itemY + 39, 12, 0, Math.PI * 2);
          ctx.fillStyle = comp.colorHex || '#FF1493';
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = isDark ? '#FFFFFF' : '#09090B';
          ctx.font = `bold 20px ${fontPrimary}`;
          ctx.textAlign = 'left';
          ctx.fillText(comp.name, itemX + 200, itemY + 46);

          ctx.fillStyle = isWinner ? (isDark ? '#FBBF24' : '#D97706') : (isDark ? '#F4F4F5' : '#09090B');
          ctx.font = `bold 24px ${fontPrimary}`;
          ctx.textAlign = 'right';
          ctx.fillText(comp.score !== undefined ? `${comp.score}` : '-', itemX + colW - 18, itemY + 47);
        });
      }

      const footerY = cardY + cardH - 36;
      ctx.fillStyle = isDark ? '#71717A' : '#A1A1AA';
      ctx.font = `500 15px ${fontPrimary}`;
      ctx.textAlign = 'left';
      ctx.fillText('🏆 ติดตามผลการแข่งขันและตารางสด', cardX + 35, footerY);

      ctx.fillStyle = isDark ? '#FFB2D9' : '#E11D48';
      ctx.font = `bold 15px ${fontPrimary}`;
      ctx.textAlign = 'right';
      ctx.fillText('dusitsawan.vercel.app  •  IG: @dusitsawan', cardX + cardW - 35, footerY);

      return canvas;
    },
    [match]
  );
  //
  const handleDownloadImage = async () => {
    if (!match) return;
    try {
      setIsGenerating(true);
      const canvas = await drawCardCanvas(cardTheme, cardLayout);
      if (!canvas) throw new Error('Cannot create canvas');

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `dusitsawan-match-${match.sportName}-${match.stage}-${cardTheme}.png`;
      link.href = dataUrl;
      link.click();
      showToast('📸 บันทึกรูปการ์ด PNG โปร่งใสเรียบร้อยแล้ว!');
    } catch (err) {
      console.error(err);
      showToast('❌ ไม่สามารถบันทึกรูปภาพได้');
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle Web Share API
  const handleShareToApps = async () => {
    if (!match) return;
    try {
      setIsGenerating(true);
      const canvas = await drawCardCanvas(cardTheme, cardLayout);
      if (!canvas) throw new Error('Cannot create canvas');

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png')
      );

      const summaryText = getMatchSummaryText();

      if (blob && navigator.canShare) {
        const file = new File([blob], `match-result-${match.id}.png`, { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `ผลการแข่งขัน: ${match.sportName} (${match.stage})`,
            text: summaryText,
            files: [file],
          });
          showToast('🚀 เปิดหน้าต่างแชร์เรียบร้อย');
          return;
        }
      }

      if (navigator.share) {
        await navigator.share({
          title: `ผลการแข่งขัน: ${match.sportName} (${match.stage})`,
          text: summaryText,
          url: window.location.href,
        });
      } else {
        handleDownloadImage();
      }
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        console.error(err);
        handleDownloadImage();
      }
    } finally {
      setIsGenerating(false);
    }
  };

  // Copy Link
  const handleCopyLink = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      showToast('🔗 คัดลอกลิงก์ตารางแข่งขันแล้ว');
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      showToast('❌ คัดลอกไม่สำเร็จ');
    }
  };

  if (!match) return null;

  const isVersus = match.matchType !== 'track' || !match.competitors;
  const scoreA = match.teamA?.score ?? 0;
  const scoreB = match.teamB?.score ?? 0;
  const winnerA = isVersus && scoreA > scoreB;
  const winnerB = isVersus && scoreB > scoreA;
  const isDark = cardTheme === 'dark';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Toast Notification */}
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                className="fixed top-6 z-[120] bg-zinc-900 border border-primary/40 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-2"
              >
                <Flame size={16} className="text-primary animate-pulse" />
                <span>{toastMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-surface-card border border-border/80 rounded-3xl shadow-2xl overflow-hidden z-10 my-auto flex flex-col"
          >
            {/* Header with Theme Toggle */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/60 bg-surface/50">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-xs">
                  <Smartphone size={16} />
                </div>
                <div>
                  <h3 className="font-extrabold text-text-primary text-sm sm:text-base leading-tight">
                    แชร์ผลการแข่งขัน
                  </h3>
                  <p className="text-[11px] text-text-secondary">
                    แชร์ผลการแข่งขันไปยังโซเชียลมีเดียของคุณ
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex p-0.5 bg-surface border border-border/70 rounded-xl gap-0.5 mr-2">
                  <button
                    type="button"
                    onClick={() => setCardLayout('vertical')}
                    className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${cardLayout === 'vertical'
                        ? (isDark ? 'bg-zinc-800 text-white shadow-xs' : 'bg-white text-zinc-900 shadow-xs border border-zinc-200')
                        : 'text-text-secondary hover:text-text-primary'
                      }`}
                    title="IG Story (9:16)"
                  >
                    <Smartphone size={14} />
                    <span className="hidden sm:inline text-[11px]">IG Story</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardLayout('horizontal')}
                    className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${cardLayout === 'horizontal'
                        ? (isDark ? 'bg-zinc-800 text-white shadow-xs' : 'bg-white text-zinc-900 shadow-xs border border-zinc-200')
                        : 'text-text-secondary hover:text-text-primary'
                      }`}
                    title="แนวนอน"
                  >
                    <Monitor size={14} />
                    <span className="hidden sm:inline text-[11px]">แนวนอน</span>
                  </button>
                </div>
                {/* Theme Switcher: Dark vs White */}
                <div className="inline-flex p-0.5 bg-surface border border-border/70 rounded-xl gap-0.5">
                  <button
                    type="button"
                    onClick={() => setCardTheme('dark')}
                    className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${isDark
                        ? 'bg-zinc-800 text-white shadow-xs'
                        : 'text-text-secondary hover:text-text-primary'
                      }`}
                    title="โหมดมืด (Dark)"
                  >
                    <Moon size={14} />
                    <span className="hidden sm:inline text-[11px]">มืด</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardTheme('light')}
                    className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${!isDark
                        ? 'bg-white text-zinc-900 shadow-xs border border-zinc-200'
                        : 'text-text-secondary hover:text-text-primary'
                      }`}
                    title="โหมดสว่าง (White)"
                  >
                    <Sun size={14} />
                    <span className="hidden sm:inline text-[11px]">ขาว</span>
                  </button>
                </div>

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-surface text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
                  title="ปิด"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body: Framed Card Preview on Transparent Checkerboard */}
            <div className="p-4 sm:p-5 flex flex-col items-center space-y-4">
              {/* Outer Transparent Checkerboard Area */}
              <div
                className="w-full relative rounded-2xl p-2.5 sm:p-3 flex justify-center items-center overflow-hidden border border-border/40"
                style={
                  cardLayout === 'vertical'
                    ? {
                        aspectRatio: '9/16',
                        maxHeight: '55vh',
                        margin: '0 auto',
                        background: isDark ? '#09090B' : '#F4F4F5',
                      }
                    : {
                        backgroundImage:
                          'radial-gradient(circle, #555 10%, transparent 11%), radial-gradient(circle, #555 10%, transparent 11%)',
                        backgroundSize: '16px 16px',
                        backgroundPosition: '0 0, 8px 8px',
                        backgroundColor: 'rgba(0,0,0,0.35)',
                      }
                }
              >
                {/* Simulated Glow for Vertical Preview */}
                {cardLayout === 'vertical' && (
                  <div 
                    className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none" 
                    style={{
                      background: `radial-gradient(circle at 10% 15%, ${match.teamA?.colorHex || '#E6007E'} 0%, transparent 60%), radial-gradient(circle at 90% 85%, ${match.teamB?.colorHex || '#3B82F6'} 0%, transparent 60%)`
                    }} 
                  />
                )}

                {/* The Framed Card Itself */}
                <div
                  style={{ aspectRatio: '16/9', maxHeight: cardLayout === 'vertical' ? 'auto' : '55vh', margin: '0 auto', width: cardLayout === 'vertical' ? '90%' : '100%', zIndex: 10 }}
                  className={`w-full rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all select-none border shadow-2xl overflow-hidden ${isDark
                      ? 'bg-[#181822] border-white/15 text-white'
                      : 'bg-white border-zinc-200 text-zinc-900'
                    }`}
                >
                  {/* Card Top: Event Title on Left, Grouped Capsules on Right */}
                  <div
                    className="flex items-center justify-between border-b pb-3 gap-3 flex-wrap"
                    style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#E4E4E7' }}
                  >
                    {/* Left: Event Title & School */}
                    <div className="min-w-0 flex flex-col">
                      <h4 className="font-black text-sm sm:text-base tracking-tight truncate leading-tight">
                        ดุสิตสวรรค์เกมส์ 2026
                      </h4>
                      <p
                        className={`text-[10px] sm:text-[11px] truncate ${isDark ? 'text-zinc-400' : 'text-zinc-500'
                          }`}
                      >
                        {CONTACT_INFO.schoolName}
                      </p>
                    </div>

                    {/* Right: Grouped Capsules */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-wider ${isDark
                            ? 'bg-white/10 text-pink-300 border border-white/15'
                            : 'bg-rose-50 text-rose-600 border border-rose-200'
                          }`}
                      >
                        ⚡ MATCH RESULT
                      </span>
                      <div className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#E6007E] to-[#8B5CF6] text-white font-bold text-[10px] sm:text-xs shadow-xs">
                        {match.sportName}
                      </div>
                    </div>
                  </div>

                  {/* Card Middle: Stage, Date/Venue & Scores */}
                  <div className="my-3 space-y-2.5">
                    <div className="flex items-center justify-between text-[10px] sm:text-xs">
                      <span className="font-bold text-xs sm:text-sm">{match.stage}</span>
                      <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>
                        📅 {match.date}  •  ⏰ {match.time} น.
                      </span>
                    </div>

                    {isVersus ? (
                      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
                        {/* Team A */}
                        <div
                          className={`p-2.5 rounded-xl border flex items-center justify-between transition-all ${winnerA
                              ? isDark
                                ? 'bg-primary/15 border-primary/50'
                                : 'bg-rose-50 border-rose-300'
                              : isDark
                                ? 'bg-white/5 border-white/10'
                                : 'bg-zinc-50 border-zinc-200'
                            }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/40 shadow-xs"
                              style={{ backgroundColor: match.teamA?.colorHex || '#E6007E' }}
                            />
                            <div className="min-w-0">
                              <span className="font-bold text-xs sm:text-sm truncate block">
                                {match.teamA?.name}
                              </span>
                              {winnerA && (
                                <span className="text-[8px] sm:text-[9px] font-bold text-amber-500 bg-amber-500/15 px-1 rounded">
                                  WINNER
                                </span>
                              )}
                            </div>
                          </div>
                          <span
                            className={`font-black text-xl sm:text-2xl font-mono ${winnerA
                                ? 'text-primary'
                                : isDark
                                  ? 'text-zinc-200'
                                  : 'text-zinc-800'
                              }`}
                          >
                            {scoreA}
                          </span>
                        </div>

                        {/* VS */}
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-extrabold ${isDark
                              ? 'bg-white/10 text-zinc-400 border border-white/15'
                              : 'bg-zinc-100 text-zinc-500 border border-zinc-200'
                            }`}
                        >
                          VS
                        </div>

                        {/* Team B */}
                        <div
                          className={`p-2.5 rounded-xl border flex items-center justify-between transition-all ${winnerB
                              ? isDark
                                ? 'bg-primary/15 border-primary/50'
                                : 'bg-rose-50 border-rose-300'
                              : isDark
                                ? 'bg-white/5 border-white/10'
                                : 'bg-zinc-50 border-zinc-200'
                            }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/40 shadow-xs"
                              style={{ backgroundColor: match.teamB?.colorHex || '#3B82F6' }}
                            />
                            <div className="min-w-0">
                              <span className="font-bold text-xs sm:text-sm truncate block">
                                {match.teamB?.name}
                              </span>
                              {winnerB && (
                                <span className="text-[8px] sm:text-[9px] font-bold text-amber-500 bg-amber-500/15 px-1 rounded">
                                  WINNER
                                </span>
                              )}
                            </div>
                          </div>
                          <span
                            className={`font-black text-xl sm:text-2xl font-mono ${winnerB
                                ? 'text-primary'
                                : isDark
                                  ? 'text-zinc-200'
                                  : 'text-zinc-800'
                              }`}
                          >
                            {scoreB}
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Track list */
                      <div className="grid grid-cols-2 gap-2">
                        {[...(match.competitors || [])]
                          .sort((a, b) => (a.place || 99) - (b.place || 99))
                          .slice(0, 4)
                          .map((c, i) => (
                            <div
                              key={i}
                              className={`flex items-center justify-between p-1.5 rounded-lg border text-xs ${isDark
                                  ? 'bg-white/5 border-white/10'
                                  : 'bg-zinc-50 border-zinc-200'
                                }`}
                            >
                              <div className="flex items-center gap-1.5 truncate">
                                <span className="font-bold text-amber-500 text-[10px] w-4">
                                  #{c.place || i + 1}
                                </span>
                                <span
                                  className="w-2.5 h-2.5 rounded-full shrink-0"
                                  style={{ backgroundColor: c.colorHex }}
                                />
                                <span className="truncate max-w-[90px] text-[11px] font-semibold">
                                  {c.name}
                                </span>
                              </div>
                              <span className="font-mono font-bold text-[11px]">
                                {c.score ?? '-'}
                              </span>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>

                  {/* Card Bottom: Branding */}
                  <div
                    className="flex items-center justify-between border-t pt-2.5 text-[9px] sm:text-[10px]"
                    style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#E4E4E7' }}
                  >
                    <span className="flex items-center gap-1 font-semibold text-primary">
                      <Trophy size={11} className="text-amber-500" />
                      เช็คตารางแข่ง & ผลสดทั้งหมด
                    </span>
                    <span className={isDark ? 'text-zinc-400 font-mono' : 'text-zinc-500 font-mono'}>
                      dusitsawan.vercel.app
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Share & Save side-by-side */}
              <div className="w-full space-y-2 pt-1">
                <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                  {/* Save PNG Button */}
                  <button
                    onClick={handleDownloadImage}
                    disabled={isGenerating}
                    className="py-3 px-3 rounded-2xl bg-surface border border-border/80 hover:border-primary/40 hover:bg-surface/80 active:scale-[0.98] text-text-primary font-bold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all disabled:opacity-50"
                  >
                    <Download size={16} className="text-primary shrink-0" />
                    <span className="truncate">บันทึกรูป PNG</span>
                  </button>

                  {/* Main Share Button */}
                  <button
                    onClick={handleShareToApps}
                    disabled={isGenerating}
                    className="py-3 px-3 rounded-2xl bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-95 active:scale-[0.98] text-white font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all disabled:opacity-50"
                  >
                    <Share2 size={16} className="shrink-0" />
                    <span className="truncate">แชร์รูปภาพ</span>
                  </button>
                </div>

                {/* Copy Match Page Link */}
                <button
                  onClick={handleCopyLink}
                  className="w-full py-2 px-3 rounded-xl text-text-secondary hover:text-text-primary text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <Check size={12} className="text-emerald-500" />
                  ) : (
                    <Copy size={12} />
                  )}
                  <span>{copiedLink ? 'คัดลอกลิงก์แล้ว' : 'คัดลอกลิงก์หน้าตารางแข่งขัน'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
