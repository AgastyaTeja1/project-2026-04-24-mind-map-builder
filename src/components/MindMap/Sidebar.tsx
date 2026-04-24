'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Trash2,
  Edit2,
  Map,
  ChevronRight,
  ChevronLeft,
  Copy,
} from 'lucide-react';
import { useMindMapStore } from '@/store/mindMapStore';
import { THEMES } from '@/lib/themes';
import { cn } from '@/lib/utils';

export default function Sidebar() {
  const {
    maps,
    activeMapId,
    createMap,
    deleteMap,
    renameMap,
    setActiveMap,
    duplicateMap,
    updateMapTheme,
  } = useMindMapStore();

  const [collapsed, setCollapsed] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newMapName, setNewMapName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');

  const handleCreate = () => {
    if (newMapName.trim()) {
      createMap(newMapName.trim());
      setNewMapName('');
      setIsCreating(false);
    }
  };

  const handleRename = (id: string) => {
    if (editingName.trim()) {
      renameMap(id, editingName.trim());
      setEditingId(null);
    }
  };

  const activeMap = maps.find((m) => m.id === activeMapId);

  return (
    <motion.div
      animate={{ width: collapsed ? 52 : 260 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="relative flex flex-col h-full overflow-hidden"
      style={{
        background: 'rgba(8, 12, 28, 0.9)',
        backdropFilter: 'blur(20px)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="flex items-center justify-between p-3 border-b border-white/06">
        {!collapsed && (
          <span className="text-white/50 text-xs font-semibold uppercase tracking-wider">
            My Maps
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white transition-colors ml-auto"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {!collapsed && (
        <>
          <div className="flex-1 overflow-y-auto py-2 px-2 space-y-1">
            <AnimatePresence>
              {maps.map((map) => (
                <motion.div
                  key={map.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className={cn(
                    'group relative rounded-xl p-3 cursor-pointer transition-all',
                    activeMapId === map.id
                      ? 'bg-white/15 border border-white/15'
                      : 'hover:bg-white/8 border border-transparent'
                  )}
                  onClick={() => setActiveMap(map.id)}
                >
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-full transition-all"
                    style={{
                      background:
                        activeMapId === map.id
                          ? THEMES[map.theme]?.accent ?? '#7c3aed'
                          : 'transparent',
                    }}
                  />

                  {editingId === map.id ? (
                    <input
                      autoFocus
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      onBlur={() => handleRename(map.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleRename(map.id);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      className="w-full bg-white/10 rounded px-2 py-0.5 text-white text-sm outline-none border border-white/20"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <div className="flex items-start justify-between">
                      <div className="min-w-0 flex-1">
                        <p className="text-white text-sm font-medium truncate leading-tight">
                          {map.name}
                        </p>
                        <p className="text-white/30 text-xs mt-0.5">
                          {map.nodes.length} nodes
                        </p>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => { e.stopPropagation(); setEditingId(map.id); setEditingName(map.name); }}
                          className="p-1 hover:bg-white/10 rounded-md"
                        >
                          <Edit2 className="w-3 h-3 text-white/50" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); duplicateMap(map.id); }}
                          className="p-1 hover:bg-white/10 rounded-md"
                        >
                          <Copy className="w-3 h-3 text-white/50" />
                        </button>
                        {maps.length > 1 && (
                          <button
                            onClick={(e) => { e.stopPropagation(); deleteMap(map.id); }}
                            className="p-1 hover:bg-red-500/20 rounded-md"
                          >
                            <Trash2 className="w-3 h-3 text-red-400/70" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isCreating ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-2"
              >
                <input
                  autoFocus
                  value={newMapName}
                  onChange={(e) => setNewMapName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCreate();
                    if (e.key === 'Escape') { setIsCreating(false); setNewMapName(''); }
                  }}
                  placeholder="Map name..."
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-white/40 placeholder-white/30"
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={handleCreate}
                    className="flex-1 py-1.5 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-500 transition-colors"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => { setIsCreating(false); setNewMapName(''); }}
                    className="flex-1 py-1.5 bg-white/10 text-white/60 text-xs rounded-lg hover:bg-white/15 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            ) : (
              <button
                onClick={() => setIsCreating(true)}
                className="w-full flex items-center gap-2 p-3 rounded-xl text-white/40 hover:text-white hover:bg-white/8 transition-all text-sm"
              >
                <Plus className="w-4 h-4" />
                New Mind Map
              </button>
            )}
          </div>

          {activeMap && (
            <div className="p-3 border-t border-white/06">
              <p className="text-white/30 text-xs mb-2 font-medium">Theme</p>
              <div className="grid grid-cols-3 gap-1.5">
                {Object.values(THEMES).map((theme) => (
                  <button
                    key={theme.name}
                    onClick={() => updateMapTheme(activeMap.id, theme.name)}
                    className={cn(
                      'h-7 rounded-lg transition-all text-xs font-medium text-white',
                      activeMap.theme === theme.name
                        ? 'ring-2 ring-white/50 scale-105'
                        : 'hover:scale-105 opacity-70 hover:opacity-100'
                    )}
                    style={{ background: theme.nodeColors[0] }}
                    title={theme.label}
                  >
                    {theme.label.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {collapsed && (
        <div className="flex flex-col items-center py-2 gap-2">
          {maps.map((map) => (
            <button
              key={map.id}
              onClick={() => setActiveMap(map.id)}
              title={map.name}
              className={cn(
                'w-8 h-8 rounded-lg flex items-center justify-center transition-all',
                activeMapId === map.id
                  ? 'bg-white/20 text-white'
                  : 'text-white/30 hover:text-white hover:bg-white/10'
              )}
            >
              <Map className="w-4 h-4" />
            </button>
          ))}
          <button
            onClick={() => { setCollapsed(false); setIsCreating(true); }}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 transition-all"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      )}
    </motion.div>
  );
}
