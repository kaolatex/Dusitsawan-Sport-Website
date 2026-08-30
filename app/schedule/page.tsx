'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/container';
import SectionTitle from '@/components/ui/section-title';
import LoadingState, { ErrorState } from '@/components/ui/loading-state';
import MatchShareModal from '@/components/ui/match-share-modal';
import { useMatches } from '@/hooks/useData';
import { MatchSchedule, MatchStatus } from '@/types';
import { Calendar, Clock, MapPin, Play, Search, Share2, ChevronDown, ChevronUp } from 'lucide-react';

export default function SchedulePage() {
  const [statusFilter, setStatusFilter] = useState<'all' | MatchStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShareMatch, setSelectedShareMatch] = useState<MatchSchedule | null>(null);
  const [expandedTracks, setExpandedTracks] = useState<Set<string>>(new Set());
  const { data: schedule, loading, error } = useMatches();

  const filteredMatches = (schedule ?? []).filter(match => {
    if (statusFilter !== 'all' && match.status !== statusFilter) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const searchString = `${match.sportName} ${match.stage} ${match.location} ${match.teamA?.name || ''} ${match.teamB?.name || ''} ${match.competitors ? match.competitors.map(c => c.name).join(' ') : ''}`.toLowerCase();
      return searchString.includes(query);
    }
    return true;
  });

  const toggleTrackExpand = (id: string) => {
    setExpandedTracks(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const getStatusBadge = (status: MatchStatus) => {
    switch (status) {
      case 'live':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/15 text-red-500 text-[11px] font-bold tracking-wide uppercase animate-pulse border border-red-500/30">
            <Play size={10} className="fill-red-500" />
            กำลังแข่งขัน
          </span>
        );
      case 'upcoming':
        return (
          <span className="px-3 py-1 rounded-full bg-blue-600/10 text-blue-500 text-[11px] font-bold tracking-wide border border-blue-500/25">
            เร็วๆ นี้
          </span>
        );
      case 'completed':
        return (
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[11px] font-bold tracking-wide border border-emerald-500/25">
            เสร็จสิ้น
          </span>
        );
    }
  };

  const getMedalEmoji = (place: number) => {
    if (place === 1) return '🥇';
    if (place === 2) return '🥈';
    if (place === 3) return '🥉';
    return `#${place}`;
  };

  const getSportEmoji = (sportName: string) => {
    const s = sportName.toLowerCase();
    if (s.includes('บาส') || s.includes('basket')) return '🏀';
    if (s.includes('ฟุตบอล') || s.includes('soccer')) return '⚽';
    if (s.includes('วอลเลย์') || s.includes('volley')) return '🏐';
    if (s.includes('ฟุตซอล') || s.includes('futsal')) return '⚽';
    if (s.includes('แบดมินตัน') || s.includes('badminton')) return '🏸';
    if (s.includes('เทเบิลเทนนิส') || s.includes('ปิงปอง') || s.includes('ping')) return '🏓';
    if (s.includes('เปตอง') || s.includes('petanque')) return '🎱';
    if (s.includes('กรีฑา') || s.includes('track') || s.includes('วิ่ง')) return '🏃';
    if (s.includes('ว่ายน้ำ') || s.includes('swim')) return '🏊';
    if (s.includes('อีสปอร์ต') || s.includes('e-sport')) return '🎮';
    if (s.includes('ชักเย่อ') || s.includes('tug')) return '🪢';
    return '🏅';
  };

  return (
    <Container className="py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <SectionTitle
          subtitle="โปรแกรมและผลการแข่งขัน"
          title="ตารางแข่งขันและผลการแข่งขันกีฬาสี"
          highlightWord="ตารางแข่งขัน"
        />

        {/* Search Bar */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={16} className="text-text-secondary" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-card border border-border/50 rounded-2xl py-3.5 pl-11 pr-4 text-sm font-medium text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all shadow-sm"
            placeholder="ค้นหาแมตช์, กีฬา, ทีม, คณะสี, สถานที่..."
          />
        </div>

        {/* Tab Filters */}
        <div className="flex gap-2 mb-10 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
          {[
            { id: 'all', label: 'ทั้งหมด' },
            { id: 'live', label: 'กำลังแข่ง' },
            { id: 'upcoming', label: 'เร็วๆ นี้' },
            { id: 'completed', label: 'แข่งเสร็จแล้ว' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id as typeof statusFilter)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border cursor-pointer shrink-0 ${
                statusFilter === tab.id
                  ? 'bg-primary border-primary text-white shadow-xs'
                  : 'bg-surface-card border-border/40 hover:border-primary/20 text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorState message={error} />
        ) : (
          <div className="space-y-4">
            {filteredMatches.length === 0 ? (
              <div className="text-center py-12 bg-surface-card border border-border/40 rounded-2xl text-text-secondary text-xs">
                ไม่พบการแข่งขันตามสถานะที่เลือก
              </div>
            ) : (
              filteredMatches.map(match => {
                const isTrack = match.matchType === 'track' && !!match.competitors;
                const isExpanded = expandedTracks.has(match.id);
                const sorted = isTrack
                  ? [...(match.competitors || [])].sort((a, b) => {
                      if (match.status === 'completed') return (a.place || 99) - (b.place || 99);
                      return a.lane - b.lane;
                    })
                  : [];
                const visibleTrack = isTrack && match.status === 'completed'
                  ? isExpanded ? sorted : sorted.slice(0, 3)
                  : sorted;

                const scoreA = match.teamA?.score ?? 0;
                const scoreB = match.teamB?.score ?? 0;
                const winnerA = !isTrack && scoreA > scoreB;
                const winnerB = !isTrack && scoreB > scoreA;

                return (
                  <div
                    key={match.id}
                    className="bg-surface-card border border-border/40 rounded-2xl p-5 md:p-6 shadow-xs hover:border-primary/15 hover:shadow-sm transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
                  >
                    {/* Left: info */}
                    <div className="flex flex-col gap-2 min-w-[200px] w-full md:w-auto flex-1">
                      {/* Top Row: Sport Name & Badges */}
                      <div className="flex items-start justify-between w-full gap-4">
                        <h3 className="text-[18px] font-medium text-text-primary leading-tight">
                          {match.sportName}
                        </h3>
                        <div className="flex items-center gap-2 shrink-0">
                          {match.status === 'completed' && (
                            <button
                              onClick={() => setSelectedShareMatch(match)}
                              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
                              title="แชร์ผลการแข่งขันลง IG Story"
                            >
                              <Share2 size={14} />
                              <span className="text-xs font-bold tracking-wide">แชร์ผล</span>
                            </button>
                          )}
                          {getStatusBadge(match.status)}
                        </div>
                      </div>

                      {/* Sub-details Chips */}
                      <div className="flex flex-wrap gap-2 mt-1">
                        <span className="px-2.5 py-1 rounded-md bg-surface border border-border/30 text-[13px] text-text-secondary leading-none">
                          {match.stage}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-surface border border-border/30 text-[13px] text-text-secondary leading-none">
                          {match.date}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-surface border border-border/30 text-[13px] text-text-secondary leading-none">
                          {match.time} น.
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-surface border border-border/30 text-[13px] text-text-secondary leading-none">
                          {match.location}
                        </span>
                      </div>
                    </div>

                    {/* Right: score / competitors */}
                    <div className="flex items-center justify-center bg-surface/60 border border-border/30 rounded-2xl p-4 md:px-8 md:py-5 w-full md:w-[460px] shrink-0">
                      {isTrack ? (
                        <div className="w-full flex flex-col gap-1.5">
                          {visibleTrack.map((comp, idx) => (
                            <div
                              key={idx}
                              className={`flex items-center justify-between py-1.5 px-2 rounded-xl text-xs sm:text-sm ${
                                match.status === 'completed' && comp.place === 1
                                  ? 'bg-amber-500/8 border border-amber-500/20'
                                  : ''
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[11px] text-text-secondary w-6 text-center shrink-0">
                                  {match.status === 'completed' && comp.place
                                    ? getMedalEmoji(comp.place)
                                    : `L${comp.lane}`}
                                </span>
                                <div className="w-3 h-3 rounded-full shrink-0 border border-black/10" style={{ backgroundColor: comp.colorHex }} />
                                <span className="font-bold text-text-primary truncate max-w-[120px] sm:max-w-[180px]">{comp.name}</span>
                              </div>
                              {match.status === 'completed' && (
                                <span className={`font-mono font-bold text-sm ${comp.place === 1 ? 'text-amber-500' : 'text-text-secondary'}`}>
                                  {comp.score ?? '-'}
                                </span>
                              )}
                            </div>
                          ))}

                          {/* Collapse toggle */}
                          {match.status === 'completed' && sorted.length > 3 && (
                            <button
                              onClick={() => toggleTrackExpand(match.id)}
                              className="flex items-center justify-center gap-1.5 w-full mt-0.5 py-1.5 rounded-xl text-[11px] font-semibold text-text-secondary hover:text-primary hover:bg-primary/5 transition-all cursor-pointer border border-dashed border-border/40"
                            >
                              {isExpanded
                                ? <><ChevronUp size={12} /> ย่อ</>
                                : <><ChevronDown size={12} /> ดูทั้งหมด ({sorted.length} คน)</>
                              }
                            </button>
                          )}
                        </div>
                      ) : (
                        /* Versus match */
                        <div className="flex items-center justify-between w-full">
                          {/* Team A */}
                          <div className="flex items-center gap-3 w-[42%] text-right justify-end">
                            <span className="font-bold text-text-primary text-xs sm:text-sm truncate">{match.teamA?.name}</span>
                            <span
                              className="w-4 h-4 rounded-full shrink-0 border border-black/10 shadow-sm"
                              style={{ backgroundColor: match.teamA?.colorHex || '#ccc' }}
                            />
                          </div>

                          {/* Score */}
                          <div className="flex flex-col items-center justify-center px-4 shrink-0 gap-0.5">
                            {match.status === 'completed' ? (
                              <div className="flex items-center gap-3">
                                <span className={`text-3xl md:text-4xl font-black font-mono leading-none ${winnerA ? 'text-primary' : 'text-text-primary/70'}`}>
                                  {scoreA}
                                </span>
                                <span className="text-text-secondary/40 text-sm font-bold">—</span>
                                <span className={`text-3xl md:text-4xl font-black font-mono leading-none ${winnerB ? 'text-primary' : 'text-text-primary/70'}`}>
                                  {scoreB}
                                </span>
                              </div>
                            ) : (
                              <span className="text-[11px] font-black text-text-secondary/60 tracking-widest px-3 py-1 bg-surface border border-border/40 rounded-lg">
                                VS
                              </span>
                            )}
                            {match.status === 'completed' && (winnerA || winnerB) && (
                              <span className="text-[9px] font-bold text-amber-500 tracking-wide">
                                👑 {winnerA ? match.teamA?.name : match.teamB?.name} ชนะ
                              </span>
                            )}
                          </div>

                          {/* Team B */}
                          <div className="flex items-center gap-3 w-[42%] text-left justify-start">
                            <span
                              className="w-4 h-4 rounded-full shrink-0 border border-black/10 shadow-sm"
                              style={{ backgroundColor: match.teamB?.colorHex || '#ccc' }}
                            />
                            <span className="font-bold text-text-primary text-xs sm:text-sm truncate">{match.teamB?.name}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </motion.div>

      {/* IG Story & Social Share Modal */}
      <MatchShareModal
        match={selectedShareMatch}
        isOpen={!!selectedShareMatch}
        onClose={() => setSelectedShareMatch(null)}
      />
    </Container>
  );
}
