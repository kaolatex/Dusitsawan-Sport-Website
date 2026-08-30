'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Container from '@/components/ui/container';
import LoadingState, { ErrorState } from '@/components/ui/loading-state';
import { useMedals } from '@/hooks/useData';
import { TeamScore } from '@/types';
import { Trophy, Medal, Star, Crown, Flame, ChevronUp, Info } from 'lucide-react';

// ─── Animated Counter Hook ────────────────────────────────────────────────────
function useAnimatedCounter(target: number, duration = 1200, delay = 0) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => {
      const startTime = performance.now();
      const animate = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, delay);
    return () => clearTimeout(timeout);
  }, [isInView, target, duration, delay]);

  return { value, ref };
}

// ─── AnimatedCounter Component ────────────────────────────────────────────────
function AnimatedCount({ value, delay = 0, className = '' }: { value: number; delay?: number; className?: string }) {
  const { value: animated, ref } = useAnimatedCounter(value, 1000, delay);
  return <span ref={ref} className={className}>{animated}</span>;
}

// ─── Medal Icons ──────────────────────────────────────────────────────────────
const MEDAL_STYLES = {
  gold:   { emoji: '🥇', color: '#D4AF37', glow: 'rgba(212,175,55,0.35)',  label: 'ทอง',    bg: 'rgba(212,175,55,0.08)',  border: 'rgba(212,175,55,0.25)' },
  silver: { emoji: '🥈', color: '#A8A9AD', glow: 'rgba(168,169,173,0.3)', label: 'เงิน',   bg: 'rgba(168,169,173,0.08)', border: 'rgba(168,169,173,0.2)' },
  bronze: { emoji: '🥉', color: '#CD7F32', glow: 'rgba(205,127,50,0.3)',  label: 'ทองแดง', bg: 'rgba(205,127,50,0.08)',  border: 'rgba(205,127,50,0.2)' },
};

const RANK_LABELS: Record<number, { icon: React.ReactNode; label: string; glow: string }> = {
  1: { icon: <Crown size={14} />, label: 'ที่ 1', glow: 'rgba(212,175,55,0.2)' },
  2: { icon: <Medal size={14} />, label: 'ที่ 2', glow: 'rgba(168,169,173,0.15)' },
  3: { icon: <Medal size={14} />, label: 'ที่ 3', glow: 'rgba(205,127,50,0.15)' },
};

// ─── Podium Card ──────────────────────────────────────────────────────────────
interface PodiumCardProps {
  team: TeamScore & { finalScore: number };
  rank: 1 | 2 | 3;
  delay: number;
}

function PodiumCard({ team, rank, delay }: PodiumCardProps) {
  const heights = { 1: 'h-44 md:h-52', 2: 'h-36 md:h-44', 3: 'h-28 md:h-36' };
  const rankColors = {
    1: { ring: '#D4AF37', bg: 'rgba(212,175,55,0.1)', text: '#D4AF37', glow: '0 0 40px rgba(212,175,55,0.25), 0 8px 32px rgba(0,0,0,0.12)' },
    2: { ring: '#A8A9AD', bg: 'rgba(168,169,173,0.08)', text: '#A8A9AD', glow: '0 4px 24px rgba(0,0,0,0.08)' },
    3: { ring: '#CD7F32', bg: 'rgba(205,127,50,0.08)', text: '#CD7F32', glow: '0 4px 24px rgba(0,0,0,0.08)' },
  };

  const style = rankColors[rank];
  const rankEmojis = { 1: '🥇', 2: '🥈', 3: '🥉' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay }}
      className="flex flex-col items-center gap-3"
    >
      {/* Team Info Card */}
      <div className="flex flex-col items-center gap-2 w-full">
        {/* Color Orb */}
        <motion.div
          animate={rank === 1 ? { boxShadow: [`0 0 20px ${style.ring}55`, `0 0 40px ${style.ring}88`, `0 0 20px ${style.ring}55`] } : {}}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-14 h-14 md:w-16 md:h-16 rounded-full border-[3px] flex items-center justify-center shrink-0"
          style={{
            backgroundColor: team.colorHex + '22',
            borderColor: style.ring,
            boxShadow: rank === 1 ? `0 0 20px ${style.ring}55` : undefined,
          }}
        >
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-full" style={{ backgroundColor: team.colorHex }} />
        </motion.div>

        {/* Rank Badge */}
        <span
          className="text-xl leading-none"
          aria-label={`อันดับ ${rank}`}
        >
          {rankEmojis[rank]}
        </span>

        {/* Team Name */}
        <p className="text-xs md:text-sm font-bold text-center leading-tight text-text-primary max-w-[90px] md:max-w-[110px]">
          {team.name}
        </p>

        {/* Score */}
        <div
          className="px-3 py-1 rounded-full text-xs font-black tracking-wide border"
          style={{ backgroundColor: style.bg, color: style.text, borderColor: `${style.ring}50` }}
        >
          <AnimatedCount value={team.finalScore} delay={delay * 1000 + 600} /> pts
        </div>
      </div>

      {/* Podium Platform */}
      <div
        className={`w-full ${heights[rank]} rounded-t-2xl flex flex-col items-center justify-start pt-4 relative overflow-hidden border-t-[1.5px] border-x-[1.5px] border-b-0`}
        style={{
          background: `linear-gradient(to bottom, ${style.ring}28, ${style.ring}10)`,
          borderColor: `${style.ring}55`,
        }}
      >
        {/* Medal counts mini */}
        <div className="flex items-center gap-2 text-[10px] text-text-secondary">
          <span className="flex items-center gap-0.5"><span>🥇</span><span className="font-bold text-text-primary">{team.gold}</span></span>
          <span className="flex items-center gap-0.5"><span>🥈</span><span className="font-bold text-text-primary">{team.silver}</span></span>
          <span className="flex items-center gap-0.5"><span>🥉</span><span className="font-bold text-text-primary">{team.bronze}</span></span>
        </div>

        {/* Rank Number */}
        <span
          className="absolute bottom-3 font-black text-4xl md:text-5xl opacity-10 select-none"
          style={{ color: style.ring }}
        >
          {rank}
        </span>
      </div>
    </motion.div>
  );
}

// ─── Full Rank Row ─────────────────────────────────────────────────────────────
interface RankRowProps {
  team: TeamScore & { finalScore: number };
  rank: number;
  index: number;
}

function RankRow({ team, rank, index }: RankRowProps) {
  const isFirst = rank === 1;
  const isTop3 = rank <= 3;

  const rankStyle = isFirst
    ? { rowBg: 'rgba(212,175,55,0.05)', rowBorder: 'rgba(212,175,55,0.2)', rankColor: '#D4AF37' }
    : rank === 2
    ? { rowBg: 'rgba(168,169,173,0.04)', rowBorder: 'rgba(168,169,173,0.15)', rankColor: '#A8A9AD' }
    : rank === 3
    ? { rowBg: 'rgba(205,127,50,0.04)', rowBorder: 'rgba(205,127,50,0.15)', rankColor: '#CD7F32' }
    : { rowBg: 'transparent', rowBorder: 'var(--border)', rankColor: 'var(--text-secondary)' };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ x: 4, transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      className="group grid items-center gap-3 px-4 py-3.5 md:px-5 md:py-4 rounded-2xl border transition-all duration-200 cursor-default"
      style={{
        gridTemplateColumns: '2rem 1fr 2.5rem 2.5rem 2.5rem 4rem',
        backgroundColor: rankStyle.rowBg,
        borderColor: rankStyle.rowBorder,
      }}
    >
      {/* Rank Number */}
      <div className="flex items-center justify-center">
        {isTop3 ? (
          <span className="text-base leading-none" role="img" aria-label={`อันดับ ${rank}`}>
            {rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉'}
          </span>
        ) : (
          <span className="text-sm font-bold tabular-nums" style={{ color: rankStyle.rankColor }}>
            {rank}
          </span>
        )}
      </div>

      {/* Team */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className="w-3 h-3 rounded-full shrink-0 border border-black/10 dark:border-white/10"
          style={{ backgroundColor: team.colorHex }}
        />
        <span className="font-semibold text-text-primary text-sm truncate">{team.name}</span>
        {isFirst && (
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="shrink-0"
          >
            <Flame size={12} className="text-primary" />
          </motion.span>
        )}
      </div>

      {/* Gold */}
      <div className="text-center">
        <span className="text-sm font-bold tabular-nums" style={{ color: team.gold > 0 ? MEDAL_STYLES.gold.color : 'var(--text-secondary)' }}>
          <AnimatedCount value={team.gold} delay={index * 60 + 300} />
        </span>
      </div>

      {/* Silver */}
      <div className="text-center">
        <span className="text-sm font-bold tabular-nums" style={{ color: team.silver > 0 ? MEDAL_STYLES.silver.color : 'var(--text-secondary)' }}>
          <AnimatedCount value={team.silver} delay={index * 60 + 400} />
        </span>
      </div>

      {/* Bronze */}
      <div className="text-center">
        <span className="text-sm font-bold tabular-nums" style={{ color: team.bronze > 0 ? MEDAL_STYLES.bronze.color : 'var(--text-secondary)' }}>
          <AnimatedCount value={team.bronze} delay={index * 60 + 500} />
        </span>
      </div>

      {/* Total Score */}
      <div className="text-right">
        <span
          className="text-sm font-black tabular-nums px-2.5 py-1 rounded-full"
          style={{
            background: isFirst ? 'rgba(212,175,55,0.12)' : 'var(--surface)',
            color: isFirst ? '#D4AF37' : 'var(--primary)',
          }}
        >
          <AnimatedCount value={team.finalScore} delay={index * 60 + 600} />
        </span>
      </div>
    </motion.div>
  );
}

// ─── Score Legend ─────────────────────────────────────────────────────────────
function ScoreLegend() {
  const [open, setOpen] = useState(false);

  const items = [
    { ...MEDAL_STYLES.gold,   points: 5 },
    { ...MEDAL_STYLES.silver, points: 3 },
    { ...MEDAL_STYLES.bronze, points: 1 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="w-full max-w-xl mx-auto"
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-2xl border border-border/40 bg-surface-card/60 backdrop-blur-sm hover:border-primary/20 transition-all group"
      >
        <span className="flex items-center gap-2 text-xs font-semibold text-text-secondary group-hover:text-text-primary transition-colors">
          <Info size={13} className="text-primary" />
          เกณฑ์การคำนวณคะแนน
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
          <ChevronUp size={14} className="text-text-secondary" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-2 pb-1 px-1">
              <div className="grid grid-cols-3 gap-2">
                {items.map(item => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center gap-1.5 py-4 rounded-xl text-center border"
                    style={{ backgroundColor: item.bg, borderColor: item.border }}
                  >
                    <span className="text-2xl leading-none">{item.emoji}</span>
                    <span className="text-[11px] font-semibold" style={{ color: item.color }}>{item.label}</span>
                    <span className="text-xs font-black" style={{ color: item.color }}>+{item.points} pts</span>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-text-secondary text-center mt-3 leading-relaxed">
                คะแนนสุดท้าย = (ทอง × 5) + (เงิน × 3) + (ทองแดง × 1)
                <br />หากคะแนนเท่ากัน จะพิจารณาจำนวนเหรียญทองก่อน
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-20 gap-6 text-center"
    >
      <div className="relative">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="w-24 h-24 rounded-full bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center"
        >
          <Trophy size={40} className="text-accent-gold" />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute inset-0 rounded-full border-2 border-accent-gold/30"
        />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-black text-text-primary tracking-tight">กำลังรอผลการแข่งขัน</h2>
        <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
          ตารางคะแนนจะอัปเดตทันทีเมื่อผลการแข่งขันเข้ามา
          ติดตามได้ที่นี่เลย!
        </p>
      </div>

      <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/5 border border-primary/15">
        <Star size={12} className="text-primary animate-pulse" />
        <span className="text-xs font-semibold text-primary">ดุสิตสวรรค์ธัญมหาปราสาท</span>
      </div>
    </motion.div>
  );
}

// ─── Loading Skeleton ─────────────────────────────────────────────────────────
function ScoreboardSkeleton() {
  return (
    <div className="space-y-8">
      {/* Podium skeleton */}
      <div className="flex items-end justify-center gap-3 h-64">
        {[2, 1, 3].map((_, i) => (
          <div key={i} className="flex flex-col items-center gap-3 flex-1 max-w-[110px]">
            <div className="w-14 h-14 rounded-full bg-border/40 animate-pulse" />
            <div className="h-3 w-16 rounded bg-border/40 animate-pulse" />
            <div className={`w-full rounded-t-2xl bg-border/30 animate-pulse ${i === 1 ? 'h-44' : i === 0 ? 'h-36' : 'h-28'}`} />
          </div>
        ))}
      </div>
      {/* Table skeleton */}
      <div className="space-y-2">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-14 rounded-2xl bg-surface-card/60 border border-border/30 animate-pulse" />
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ScoreboardPage() {
  const { data: teams, loading, error } = useMedals();

  const computedTeams = (teams ?? []).map(team => {
    const calculatedScore = (team.gold * 5) + (team.silver * 3) + (team.bronze * 1);
    const finalScore = Math.max(calculatedScore, team.totalPoints);
    return { ...team, finalScore };
  });

  const sortedTeams = [...computedTeams].sort((a, b) => {
    if (b.finalScore !== a.finalScore) return b.finalScore - a.finalScore;
    if (b.gold !== a.gold) return b.gold - a.gold;
    if (b.silver !== a.silver) return b.silver - a.silver;
    return b.bronze - a.bronze;
  });

  const top3 = sortedTeams.slice(0, 3);

  // Podium order: 2nd (left), 1st (center), 3rd (right)
  const podiumOrder: Array<{ team: typeof top3[0]; rank: 1 | 2 | 3; delay: number }> = [];
  if (top3[1]) podiumOrder.push({ team: top3[1], rank: 2, delay: 0.15 });
  if (top3[0]) podiumOrder.push({ team: top3[0], rank: 1, delay: 0 });
  if (top3[2]) podiumOrder.push({ team: top3[2], rank: 3, delay: 0.25 });

  const hasData = sortedTeams.length > 0;

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background ambient glows */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full -z-10 pointer-events-none blur-3xl translate-x-1/3 -translate-y-1/3"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-1/3 left-0 w-[500px] h-[500px] rounded-full -z-10 pointer-events-none blur-3xl -translate-x-1/2"
        style={{ background: 'radial-gradient(circle, rgba(230,0,126,0.07) 0%, transparent 70%)' }}
      />

      <Container className="pt-28 md:pt-36 pb-20 relative z-10">

        {/* ── Page Header ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 md:mb-16 space-y-3"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 350, damping: 22, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-gold/8 border border-accent-gold/20 text-xs font-semibold tracking-wide mb-2"
            style={{ color: '#D4AF37' }}
          >
            <Trophy size={12} />
            ตารางคะแนนสะสม
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-text-primary leading-[1.1]">
            ผลการแข่งขัน
            <br />
            <span className="text-gradient-primary">กีฬาสีสัมพันธ์</span>
          </h1>
          <p className="text-sm md:text-base text-text-secondary max-w-md mx-auto leading-relaxed">
            ติดตามสถิติเหรียญรางวัลและคะแนนสะสมของทุกคณะสีแบบ real-time
          </p>
        </motion.div>

        {/* ── Content ──────────────────────────────────────────── */}
        {loading ? (
          <ScoreboardSkeleton />
        ) : error ? (
          <ErrorState message="เกิดข้อผิดพลาดในการโหลดข้อมูล กรุณาลองใหม่อีกครั้ง" />
        ) : !hasData ? (
          <EmptyState />
        ) : (
          <div className="space-y-10 md:space-y-14">

            {/* ── Section 1: Podium ──────────────────────────── */}
            {podiumOrder.length > 0 && (
              <section aria-labelledby="podium-heading">
                <motion.p
                  id="podium-heading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary text-center mb-8"
                >
                  อันดับสูงสุด
                </motion.p>

                <div className="flex items-end justify-center gap-2 sm:gap-4 max-w-sm sm:max-w-md mx-auto">
                  {podiumOrder.map(({ team, rank, delay }) => (
                    <div key={team.id} className="flex-1">
                      <PodiumCard team={team} rank={rank} delay={delay} />
                    </div>
                  ))}
                </div>

                {/* Podium base line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-sm sm:max-w-md mx-auto h-px bg-gradient-to-r from-transparent via-border to-transparent mt-0"
                />
              </section>
            )}

            {/* ── Section 2: Full Rankings Table ────────────── */}
            <section aria-labelledby="rankings-heading">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="bg-surface-card/60 backdrop-blur-sm border border-border/50 rounded-3xl overflow-hidden shadow-sm"
              >
                {/* Table Header */}
                <div
                  className="grid items-center gap-3 px-4 py-3 md:px-5 border-b border-border/40"
                  style={{ gridTemplateColumns: '2rem 1fr 2.5rem 2.5rem 2.5rem 4rem' }}
                >
                  <div />
                  <p id="rankings-heading" className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-secondary">
                    คณะสี
                  </p>
                  <div className="text-center text-base leading-none" title="เหรียญทอง">🥇</div>
                  <div className="text-center text-base leading-none" title="เหรียญเงิน">🥈</div>
                  <div className="text-center text-base leading-none" title="เหรียญทองแดง">🥉</div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-secondary text-right">คะแนน</p>
                </div>

                {/* Table Body */}
                <div className="p-2 space-y-1">
                  {sortedTeams.map((team, index) => (
                    <RankRow
                      key={team.id}
                      team={team}
                      rank={index + 1}
                      index={index}
                    />
                  ))}
                </div>

                {/* Table Footer */}
                <div className="px-5 py-3 border-t border-border/30 flex items-center justify-between">
                  <span className="text-[10px] text-text-secondary">
                    {sortedTeams.length} คณะสี
                  </span>
                  <span className="text-[10px] text-text-secondary">
                    อัปเดตอัตโนมัติ
                  </span>
                </div>
              </motion.div>
            </section>

            {/* ── Section 3: Score Legend ────────────────────── */}
            <section aria-label="scoring-legend">
              <ScoreLegend />
            </section>

          </div>
        )}
      </Container>
    </div>
  );
}
