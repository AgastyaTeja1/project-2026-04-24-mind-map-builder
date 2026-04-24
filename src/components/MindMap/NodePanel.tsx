'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Palette, Smile, FileText, Trash2, Plus, GitBranch } from 'lucide-react';
import { useMindMapStore } from '@/store/mindMapStore';
import { EMOJI_LIST, cn } from '@/lib/utils';

const COLORS = [
  '#7c3aed', '#2563eb', '#0891b2', '#059669',
  '#d97706', '#dc2626', '#db2777', '#6d28d9',
  '#0d9488', '#65a30d', '#ea580c', '#9333ea',
];

interface NodePanelProps {
  nodeId: string;
}

export default function NodePanel({ nodeId }: NodePanelProps) {
  const {
    activeMap,
    updateNotes,
    updateColor,
    updateEmoji,
    removeNode,
    addChild,
    addSibling,
    setSelectedNode,
  } = useMindMapStore();

  const [tab, setTab] = useState<'notes' | 'color' | 'emoji'>('notes');
  const map = activeMap();
  const node = map?.nodes.find((n) => n.id === nodeId);
  const isRoot = node?.data.depth === 0;

  if (!node) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="w-72 flex flex-col"
      style={{
        background: 'rgba(15, 20, 40, 0.85)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
      }}
    >
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h3 className="text-white font-semibold text-sm truncate max-w-[180px]">
          {node.data.emoji && <span className="mr-1">{node.data.emoji}</span>}
          {node.data.label}
        </h3>
        <button
          onClick={() => setSelectedNode(null)}
          className="p-1 hover:bg-white/10 rounded-lg transition-colors"
        >
          <X className="w-4 h-4 text-white/60" />
        </button>
      </div>

      <div className="flex gap-1 p-2 border-b border-white/10">
        {([
          { id: 'notes', icon: FileText, label: 'Notes' },
          { id: 'color', icon: Palette, label: 'Color' },
          { id: 'emoji', icon: Smile, label: 'Emoji' },
        ] as const).map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              'flex-1 flex flex-col items-center gap-1 py-2 rounded-lg text-xs transition-all',
              tab === id
                ? 'bg-white/20 text-white'
                : 'text-white/40 hover:text-white/60 hover:bg-white/5'
            )}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <AnimatePresence mode="wait">
          {tab === 'notes' && (
            <motion.div
              key="notes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <textarea
                value={node.data.notes ?? ''}
                onChange={(e) => updateNotes(nodeId, e.target.value)}
                placeholder="Add notes for this node..."
                className="w-full h-32 bg-white/5 border border-white/10 rounded-lg p-3 text-white text-sm resize-none focus:outline-none focus:border-white/30 placeholder-white/30"
              />
            </motion.div>
          )}

          {tab === 'color' && (
            <motion.div
              key="color"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <p className="text-white/50 text-xs">Pick a custom color:</p>
              <div className="grid grid-cols-6 gap-2">
                {COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => updateColor(nodeId, color)}
                    className={cn(
                      'w-8 h-8 rounded-lg transition-all hover:scale-110 active:scale-95',
                      node.data.color === color ? 'ring-2 ring-white ring-offset-1 ring-offset-transparent' : ''
                    )}
                    style={{ background: color }}
                  />
                ))}
              </div>
              {node.data.color && (
                <button
                  onClick={() => updateColor(nodeId, '')}
                  className="text-white/40 text-xs hover:text-white/70 transition-colors"
                >
                  Reset to default
                </button>
              )}
            </motion.div>
          )}

          {tab === 'emoji' && (
            <motion.div
              key="emoji"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <p className="text-white/50 text-xs">Add an emoji:</p>
              <div className="grid grid-cols-6 gap-2">
                {EMOJI_LIST.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => updateEmoji(nodeId, emoji)}
                    className={cn(
                      'text-xl hover:scale-125 transition-all active:scale-95 p-1 rounded-lg',
                      node.data.emoji === emoji ? 'bg-white/20' : 'hover:bg-white/10'
                    )}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              {node.data.emoji && (
                <button
                  onClick={() => updateEmoji(nodeId, '')}
                  className="text-white/40 text-xs hover:text-white/70 transition-colors"
                >
                  Remove emoji
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-white/10 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => addChild(nodeId)}
            className="flex items-center justify-center gap-1.5 py-2 bg-blue-600/80 hover:bg-blue-600 text-white text-xs rounded-lg transition-all active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Child
          </button>
          <button
            onClick={() => addSibling(nodeId)}
            className="flex items-center justify-center gap-1.5 py-2 bg-purple-600/80 hover:bg-purple-600 text-white text-xs rounded-lg transition-all active:scale-95"
          >
            <GitBranch className="w-3.5 h-3.5" />
            Add Sibling
          </button>
        </div>
        {!isRoot && (
          <button
            onClick={() => { removeNode(nodeId); setSelectedNode(null); }}
            className="w-full flex items-center justify-center gap-1.5 py-2 bg-red-600/30 hover:bg-red-600/60 border border-red-500/30 text-red-300 text-xs rounded-lg transition-all active:scale-95"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete Node
          </button>
        )}
      </div>
    </motion.div>
  );
}
