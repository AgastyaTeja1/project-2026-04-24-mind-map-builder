'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Layout,
  Download,
  Upload,
  Moon,
  Sun,
  Zap,
  Copy,
  Check,
  Map,
  ChevronDown,
} from 'lucide-react';
import { useMindMapStore } from '@/store/mindMapStore';
import { exportToJSON, exportToMarkdown, copyMarkdownToClipboard } from '@/lib/export';
import { applyDagreLayout, type Direction } from '@/lib/layout';
import { cn } from '@/lib/utils';

const DIRECTIONS: { value: Direction; label: string }[] = [
  { value: 'LR', label: '→ Left to Right' },
  { value: 'TB', label: '↓ Top to Bottom' },
  { value: 'RL', label: '← Right to Left' },
  { value: 'BT', label: '↑ Bottom to Top' },
];

export default function Toolbar() {
  const {
    activeMap,
    importMap,
    isDarkMode,
    toggleDarkMode,
    layoutDirection,
    setLayoutDirection,
    onNodesChange,
  } = useMindMapStore();

  const [showExport, setShowExport] = useState(false);
  const [showLayout, setShowLayout] = useState(false);
  const [copied, setCopied] = useState(false);
  const map = activeMap();

  const handleAutoLayout = useCallback(() => {
    if (!map) return;
    const layouted = applyDagreLayout(map.nodes, map.edges, layoutDirection);
    const changes = layouted.map((node) => ({
      type: 'position' as const,
      id: node.id,
      position: node.position,
    }));
    onNodesChange(changes);
    setShowLayout(false);
  }, [map, layoutDirection, onNodesChange]);

  const handleExportJSON = useCallback(() => {
    if (map) { exportToJSON(map); setShowExport(false); }
  }, [map]);

  const handleExportMarkdown = useCallback(() => {
    if (map) { exportToMarkdown(map); setShowExport(false); }
  }, [map]);

  const handleCopyMarkdown = useCallback(async () => {
    if (!map) return;
    await copyMarkdownToClipboard(map);
    setCopied(true);
    setShowExport(false);
    setTimeout(() => setCopied(false), 2000);
  }, [map]);

  const handleImport = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const text = await file.text();
      try {
        const { importFromJSON } = await import('@/lib/export');
        const imported = importFromJSON(text);
        importMap(imported);
      } catch {
        alert('Invalid mind map file');
      }
    };
    input.click();
  }, [importMap]);

  return (
    <div
      className="flex items-center gap-2 px-4 py-2.5"
      style={{
        background: 'rgba(10, 14, 30, 0.9)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="flex items-center gap-1.5 mr-2">
        <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
          <Map className="w-4 h-4 text-white" />
        </div>
        <span className="text-white font-bold text-sm hidden sm:block">MindFlow</span>
      </div>

      <div className="h-6 w-px bg-white/10 mx-1" />

      <div className="relative">
        <button
          onClick={() => { setShowLayout(!showLayout); setShowExport(false); }}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
            'bg-white/8 border border-white/10 text-white/70 hover:text-white hover:bg-white/15',
            showLayout && 'bg-white/15 text-white'
          )}
        >
          <Layout className="w-3.5 h-3.5" />
          Layout
          <ChevronDown className="w-3 h-3" />
        </button>

        {showLayout && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full mt-2 left-0 z-50 min-w-[180px] rounded-xl overflow-hidden"
            style={{
              background: 'rgba(15, 20, 40, 0.95)',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            }}
          >
            <div className="p-2 space-y-0.5">
              {DIRECTIONS.map((dir) => (
                <button
                  key={dir.value}
                  onClick={() => setLayoutDirection(dir.value)}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg text-xs transition-colors',
                    layoutDirection === dir.value
                      ? 'bg-blue-600/60 text-white'
                      : 'text-white/60 hover:bg-white/10 hover:text-white'
                  )}
                >
                  {dir.label}
                </button>
              ))}
              <div className="border-t border-white/10 my-1" />
              <button
                onClick={handleAutoLayout}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs bg-purple-600/40 text-purple-300 hover:bg-purple-600/60 transition-colors"
              >
                <Zap className="w-3.5 h-3.5" />
                Apply Auto-Layout
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <div className="relative">
        <button
          onClick={() => { setShowExport(!showExport); setShowLayout(false); }}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
            'bg-white/8 border border-white/10 text-white/70 hover:text-white hover:bg-white/15',
            showExport && 'bg-white/15 text-white'
          )}
        >
          <Download className="w-3.5 h-3.5" />
          Export
          <ChevronDown className="w-3 h-3" />
        </button>

        {showExport && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full mt-2 left-0 z-50 min-w-[180px] rounded-xl overflow-hidden"
            style={{
              background: 'rgba(15, 20, 40, 0.95)',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
            }}
          >
            <div className="p-2 space-y-0.5">
              <button
                onClick={handleExportJSON}
                className="w-full text-left px-3 py-2 rounded-lg text-xs text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                📄 Export as JSON
              </button>
              <button
                onClick={handleExportMarkdown}
                className="w-full text-left px-3 py-2 rounded-lg text-xs text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                📝 Export as Markdown
              </button>
              <button
                onClick={handleCopyMarkdown}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy as Markdown'}
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <button
        onClick={handleImport}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white/8 border border-white/10 text-white/70 hover:text-white hover:bg-white/15 transition-all"
      >
        <Upload className="w-3.5 h-3.5" />
        Import
      </button>

      <div className="ml-auto flex items-center gap-2">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg bg-white/8 border border-white/10 text-white/70 hover:text-white hover:bg-white/15 transition-all"
          title="Toggle dark/light mode"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {(showExport || showLayout) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setShowExport(false); setShowLayout(false); }}
        />
      )}
    </div>
  );
}
