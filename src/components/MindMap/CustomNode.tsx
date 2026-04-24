'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Handle, Position, type NodeProps } from 'reactflow';
import { motion } from 'framer-motion';
import { Plus, ChevronRight, ChevronDown, Trash2 } from 'lucide-react';
import type { MindMapNodeData } from '@/types';
import { cn } from '@/lib/utils';
import { useMindMapStore } from '@/store/mindMapStore';

const DEPTH_COLORS = [
  'from-purple-600 to-violet-700',
  'from-blue-600 to-blue-700',
  'from-cyan-600 to-teal-700',
  'from-emerald-600 to-green-700',
  'from-amber-600 to-orange-700',
  'from-rose-600 to-red-700',
];

export default function CustomNode({ id, data, selected }: NodeProps<MindMapNodeData>) {
  const {
    addChild,
    addSibling,
    updateLabel,
    removeNode,
    collapseNode,
    setEditingNode,
    setSelectedNode,
    editingNodeId,
    activeMap,
  } = useMindMapStore();

  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isEditing = editingNodeId === id;
  const isRoot = data.depth === 0;
  const map = activeMap();
  const hasChildren = map?.edges.some((e) => e.source === id) ?? false;
  const gradientClass = DEPTH_COLORS[data.depth % DEPTH_COLORS.length];
  const customColor = data.color;

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setSelectedNode(id);
    },
    [id, setSelectedNode]
  );

  const handleDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setEditingNode(id);
    },
    [id, setEditingNode]
  );

  const handleBlur = useCallback(() => {
    setEditingNode(null);
  }, [setEditingNode]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        setEditingNode(null);
        addSibling(id);
      } else if (e.key === 'Tab') {
        e.preventDefault();
        setEditingNode(null);
        addChild(id);
      } else if (e.key === 'Escape') {
        setEditingNode(null);
      }
    },
    [id, setEditingNode, addSibling, addChild]
  );

  const handleLabelChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      updateLabel(id, e.target.value);
    },
    [id, updateLabel]
  );

  const nodeSize = isRoot
    ? 'min-w-[160px] min-h-[52px] px-6 py-3'
    : data.depth === 1
      ? 'min-w-[140px] min-h-[44px] px-5 py-2.5'
      : 'min-w-[120px] min-h-[38px] px-4 py-2';

  const fontSize = isRoot ? 'text-base font-bold' : data.depth === 1 ? 'text-sm font-semibold' : 'text-xs font-medium';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!w-2 !h-2 !bg-white/50 !border-white/30"
        style={{ left: -4 }}
      />

      <div
        onClick={handleClick}
        onDoubleClick={handleDoubleClick}
        className={cn(
          'relative flex items-center justify-center rounded-xl cursor-pointer',
          'transition-all duration-200 ease-out',
          nodeSize,
          selected
            ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent shadow-2xl scale-105'
            : 'hover:scale-102 hover:shadow-xl',
          isHovered && !selected ? 'shadow-lg' : ''
        )}
        style={
          customColor
            ? {
                background: customColor,
                boxShadow: selected
                  ? `0 0 0 2px white, 0 0 20px ${customColor}80`
                  : `0 4px 20px ${customColor}40`,
              }
            : {
                background: isRoot
                  ? 'linear-gradient(135deg, #7c3aed, #4f46e5)'
                  : undefined,
              }
        }
      >
        {!customColor && (
          <div
            className={cn(
              'absolute inset-0 rounded-xl bg-gradient-to-br',
              gradientClass,
              'opacity-90'
            )}
          />
        )}

        <div
          className="absolute inset-0 rounded-xl"
          style={{
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(4px)',
          }}
        />

        {selected && (
          <motion.div
            className="absolute inset-0 rounded-xl"
            animate={{
              boxShadow: [
                '0 0 10px rgba(255,255,255,0.3)',
                '0 0 20px rgba(255,255,255,0.5)',
                '0 0 10px rgba(255,255,255,0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}

        <div className="relative z-10 flex items-center gap-2">
          {data.emoji && <span className="text-lg leading-none">{data.emoji}</span>}
          {isEditing ? (
            <input
              ref={inputRef}
              value={data.label}
              onChange={handleLabelChange}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              className={cn(
                'bg-transparent border-none outline-none text-white text-center',
                fontSize,
                'w-full min-w-[80px]'
              )}
              style={{ caretColor: 'white' }}
            />
          ) : (
            <span
              className={cn('text-white text-center select-none leading-tight', fontSize)}
            >
              {data.label || 'Unnamed'}
            </span>
          )}
        </div>

        {data.notes && (
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-white" />
        )}
      </div>

      {isHovered && !isEditing && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-1 z-20"
        >
          <button
            onClick={(e) => { e.stopPropagation(); addChild(id); }}
            className="p-1.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg hover:bg-white/30 transition-colors group"
            title="Add child (Tab)"
          >
            <Plus className="w-3 h-3 text-white" />
          </button>
          {hasChildren && (
            <button
              onClick={(e) => { e.stopPropagation(); collapseNode(id); }}
              className="p-1.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg hover:bg-white/30 transition-colors"
              title="Collapse/Expand"
            >
              {data.collapsed ? (
                <ChevronRight className="w-3 h-3 text-white" />
              ) : (
                <ChevronDown className="w-3 h-3 text-white" />
              )}
            </button>
          )}
          {!isRoot && (
            <button
              onClick={(e) => { e.stopPropagation(); removeNode(id); }}
              className="p-1.5 bg-red-500/70 backdrop-blur-sm border border-red-400/30 rounded-lg hover:bg-red-500/90 transition-colors"
              title="Delete node"
            >
              <Trash2 className="w-3 h-3 text-white" />
            </button>
          )}
        </motion.div>
      )}

      {data.collapsed && hasChildren && (
        <div className="absolute -right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-5 h-5 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 text-white text-xs font-bold">
          {data.childCount ?? '+'}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Right}
        className="!w-2 !h-2 !bg-white/50 !border-white/30"
        style={{ right: -4 }}
      />
    </motion.div>
  );
}
