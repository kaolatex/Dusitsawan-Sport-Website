'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/container';
import SectionTitle from '@/components/ui/section-title';
import LoadingState, { ErrorState } from '@/components/ui/loading-state';
import { useMedals } from '@/hooks/useData';
import { Trophy, Medal } from 'lucide-react';

export default function ScoreboardPage() {
  const { data: teams, loading, error } = useMedals();

  const computedTeams = (teams ?? []).map(team => {
    // Calculate total score from medals (Gold x 5, Silver x 3, Bronze x 1)
    const calculatedScore = (team.gold * 5) + (team.silver * 3) + (team.bronze * 1);
    // Add any extra base points from totalPoints if it's larger than the medal calculation, 
    // or just use the calculated score directly as requested to avoid 0 points issue.
    const finalScore = Math.max(calculatedScore, team.totalPoints);
    return { ...team, finalScore };
  });

  const sortedTeams = computedTeams.sort((a, b) => {
    if (b.finalScore !== a.finalScore) return b.finalScore - a.finalScore;
    if (b.gold !== a.gold) return b.gold - a.gold;
    if (b.silver !== a.silver) return b.silver - a.silver;
    return b.bronze - a.bronze;
  });

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Page Background Aura (Neutral) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[800px] bg-gradient-to-b from-slate-100/50 via-slate-50/10 to-transparent dark:from-zinc-900/30 dark:via-zinc-900/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <Container className="pt-28 md:pt-36 pb-16 relative z-10 min-h-[70vh] flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-zinc-200 dark:border-zinc-700">
            <Trophy size={40} className="text-zinc-400 dark:text-zinc-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tight mb-4">ตารางคะแนนรวม</h1>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 font-medium">เร็วๆ นี้... รอติดตามผลการแข่งขันได้ที่นี่</p>
        </motion.div>
      </Container>
    </div>
  );
}

