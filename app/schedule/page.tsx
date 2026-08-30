'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/ui/container';
import SectionTitle from '@/components/ui/section-title';
import LoadingState, { ErrorState } from '@/components/ui/loading-state';
import MatchShareModal from '@/components/ui/match-share-modal';
import { useMatches } from '@/hooks/useData';
import { MatchSchedule, MatchStatus } from '@/types';
import { Calendar, Clock, MapPin, Play, Search, Share2 } from 'lucide-react';

export default function SchedulePage() {
  const [statusFilter, setStatusFilter] = useState<'all' | MatchStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedShareMatch, setSelectedShareMatch] = useState<MatchSchedule | null>(null);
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

  const getStatusBadge = (status: MatchStatus) => {
    switch (status) {
      case 'live':
        return (
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-[11px] font-bold tracking-wide uppercase animate-pulse shadow-sm">
            <Play size={10} className="fill-red-500" />
            กำลังแข่งขัน
          </span>
        );
      case 'upcoming':
        return (
          <span className="px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-[11px] font-bold tracking-wide shadow-sm">
            เร็วๆ นี้
          </span>
        );
      case 'completed':
        return (
          <span className="px-3 py-1 rounded-full bg-surface-card border border-border/60 text-text-secondary text-[11px] font-bold tracking-wide shadow-sm">
            แข่งขันเสร็จสิ้น
          </span>
        );
    }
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

        {/* Tab Filters - Horizontal scroll on mobile */}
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
              filteredMatches.map(match => (
                <div
                  key={match.id}
                  className="bg-surface-card border border-border/40 rounded-2xl p-5 md:p-6 shadow-xs hover:border-primary/10 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex flex-col gap-2 min-w-[200px]">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-extrabold text-text-primary text-base md:text-lg tracking-tight">{match.stage}</h3>
                      {getStatusBadge(match.status)}
                      {match.status === 'completed' && (
                        <button
                          onClick={() => setSelectedShareMatch(match)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-95 text-white shadow-xs hover:shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                          title="แชร์ผลการแข่งขันลง IG Story"
                        >
                          <Share2 size={11} />
                          <span>แชร์ Story IG</span>
                        </button>
                      )}
                    </div>
                    <span className="text-sm font-semibold text-primary/90 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/70"></span>
                      {match.sportName}
                    </span>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-text-secondary">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {match.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {match.time} น.</span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> {match.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center bg-surface/50 border border-border/30 rounded-2xl p-4 md:px-8 md:py-4.5 w-full md:w-[460px] shrink-0">
                    {match.matchType === 'track' && match.competitors ? (
                      <div className="w-full flex flex-col gap-2">
                        {/* Track Events - Lane View */}
                        {[...match.competitors].sort((a, b) => {
                          if (match.status === 'completed') {
                            return (a.place || 99) - (b.place || 99);
                          }
                          return a.lane - b.lane;
                        }).map((comp, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs sm:text-sm py-0.5">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] text-text-secondary w-5 text-center bg-surface border border-border/40 rounded-sm">
                                L{comp.lane}
                              </span>
                              <div className="w-3 h-3 rounded-full shrink-0 border border-black/10" style={{ backgroundColor: comp.colorHex }} />
                              <span className="font-bold text-text-primary truncate max-w-[120px] sm:max-w-[180px]">{comp.name}</span>
                            </div>
                            {match.status === 'completed' ? (
                              <div className="flex items-center gap-3 font-mono">
                                <span className="font-bold text-primary">{comp.score ?? '-'}</span>
                                {comp.place && (
                                  <span className={`text-[10px] px-1.5 py-0.5 rounded-sm font-bold ${
                                    comp.place === 1 ? 'bg-accent-gold/20 text-accent-gold' :
                                    comp.place === 2 ? 'bg-slate-300/20 text-slate-500' :
                                    comp.place === 3 ? 'bg-amber-700/20 text-amber-700' :
                                    'bg-surface text-text-secondary'
                                  }`}>
                                    #{comp.place}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-[10px] text-text-secondary">-</span>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between w-full">
                        {/* Versus Match View */}
                        <div className="flex items-center gap-3 w-[42%] text-right justify-end">
                          <span className="font-bold text-text-primary text-xs sm:text-sm truncate">{match.teamA?.name}</span>
                          <span
                            className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10"
                            style={{ backgroundColor: match.teamA?.colorHex || '#ccc' }}
                          />
                        </div>

                        <div className="flex flex-col items-center justify-center px-4 shrink-0">
                          {match.status === 'completed' ? (
                            <div className="flex items-center gap-2">
                              <span className={`text-base md:text-xl font-bold font-mono ${match.teamA?.score !== undefined && match.teamB?.score !== undefined && match.teamA.score > match.teamB.score ? 'text-primary' : 'text-text-secondary'}`}>
                                {match.teamA?.score}
                              </span>
                              <span className="text-border text-xs">-</span>
                              <span className={`text-base md:text-xl font-bold font-mono ${match.teamA?.score !== undefined && match.teamB?.score !== undefined && match.teamB.score > match.teamA.score ? 'text-primary' : 'text-text-secondary'}`}>
                                {match.teamB?.score}
                              </span>
                            </div>
                          ) : (
                            <span className="text-[10px] font-bold text-text-secondary tracking-widest px-2.5 py-0.5 bg-surface border border-border/40 rounded-md">VS</span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 w-[42%] text-left justify-start">
                          <span
                            className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/10"
                            style={{ backgroundColor: match.teamB?.colorHex || '#ccc' }}
                          />
                          <span className="font-bold text-text-primary text-xs sm:text-sm truncate">{match.teamB?.name}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))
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

