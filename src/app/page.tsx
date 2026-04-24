'use client';

import React from 'react';
import { ReactFlowProvider } from 'reactflow';
import Toolbar from '@/components/MindMap/Toolbar';
import Sidebar from '@/components/MindMap/Sidebar';
import MindMapCanvas from '@/components/MindMap/MindMapCanvas';
import StatsBar from '@/components/MindMap/StatsBar';
import { useInitMaps } from '@/hooks/useInitMaps';

function AppContent() {
  useInitMaps();

  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <Toolbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <MindMapCanvas />
      </div>
      <StatsBar />
    </div>
  );
}

export default function Home() {
  return (
    <ReactFlowProvider>
      <AppContent />
    </ReactFlowProvider>
  );
}
