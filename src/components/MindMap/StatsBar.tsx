'use client';

import React from 'react';
import { useMindMapStore } from '@/store/mindMapStore';
import { getStats } from '@/lib/mindmap';
import { formatDate } from '@/lib/utils';

export default function StatsBar() {
  const { activeMap } = useMindMapStore();
  const map = activeMap();
  if (!map) return null;

  const stats = getStats(map);

  return (
    <div
      className="flex items-center gap-6 px-4 py-2 text-xs"
      style={{
        background: 'rgba(8, 12, 28, 0.85)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <span className="text-white/30">
        <span className="text-white/60 font-medium">{stats.totalNodes}</span> nodes
      </span>
      <span className="text-white/30">
        <span className="text-white/60 font-medium">{stats.leafNodes}</span> leaves
      </span>
      <span className="text-white/30">
        Depth <span className="text-white/60 font-medium">{stats.maxDepth}</span>
      </span>
      <span className="text-white/30 ml-auto">
        Saved {formatDate(map.updatedAt)}
      </span>
      <div className="hidden sm:flex items-center gap-4 text-white/20">
        <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-white/40 font-mono">Tab</kbd>
        <span>child</span>
        <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-white/40 font-mono">Enter</kbd>
        <span>sibling</span>
        <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-white/40 font-mono">Del</kbd>
        <span>delete</span>
        <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-white/40 font-mono">Dbl-click</kbd>
        <span>edit</span>
      </div>
    </div>
  );
}
