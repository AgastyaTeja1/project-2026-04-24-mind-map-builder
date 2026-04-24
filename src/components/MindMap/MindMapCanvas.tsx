'use client';

import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import ReactFlow, {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Panel,
  useReactFlow,
  type NodeTypes,
  type EdgeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { AnimatePresence } from 'framer-motion';
import { useMindMapStore } from '@/store/mindMapStore';
import { THEMES } from '@/lib/themes';
import CustomNode from './CustomNode';
import CustomEdge from './CustomEdge';
import NodePanel from './NodePanel';

const nodeTypes: NodeTypes = { mindMapNode: CustomNode };
const edgeTypes: EdgeTypes = { mindMapEdge: CustomEdge };

export default function MindMapCanvas() {
  const {
    activeMap,
    onNodesChange,
    onEdgesChange,
    onConnect,
    selectedNodeId,
    setSelectedNode,
    setEditingNode,
    addChild,
    addSibling,
    removeNode,
  } = useMindMapStore();

  const map = activeMap();
  const { fitView } = useReactFlow();
  const prevMapId = useRef<string | null>(null);

  useEffect(() => {
    if (map?.id && map.id !== prevMapId.current) {
      prevMapId.current = map.id;
      setTimeout(() => fitView({ padding: 0.2, duration: 600 }), 100);
    }
  }, [map?.id, fitView]);

  const handlePaneClick = useCallback(() => {
    setSelectedNode(null);
    setEditingNode(null);
  }, [setSelectedNode, setEditingNode]);

  const handleNodeClick = useCallback(
    (_: React.MouseEvent, node: { id: string }) => {
      setSelectedNode(node.id);
    },
    [setSelectedNode]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!selectedNodeId) return;
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      if (e.key === 'Tab') {
        e.preventDefault();
        addChild(selectedNodeId);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        addSibling(selectedNodeId);
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        const node = map?.nodes.find((n) => n.id === selectedNodeId);
        if (node?.data.depth === 0) return;
        removeNode(selectedNodeId);
      } else if (e.key === 'Escape') {
        setSelectedNode(null);
        setEditingNode(null);
      }
    },
    [selectedNodeId, addChild, addSibling, removeNode, map, setSelectedNode, setEditingNode]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const theme = map ? THEMES[map.theme] : THEMES.ocean;

  const proOptions = useMemo(() => ({ hideAttribution: true }), []);

  if (!map) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🗺️</div>
          <h2 className="text-white text-xl font-semibold mb-2">No map selected</h2>
          <p className="text-white/40 text-sm">Create a new mind map to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 relative overflow-hidden" id="mindmap-canvas">
      <div
        className="absolute inset-0"
        style={{ background: theme.background }}
      />

      <ReactFlow
        nodes={map.nodes}
        edges={map.edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onPaneClick={handlePaneClick}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        proOptions={proOptions}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.1}
        maxZoom={3}
        deleteKeyCode={null}
        className="!bg-transparent"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1}
          color="rgba(255,255,255,0.07)"
        />
        <Controls
          className="!bg-white/10 !border-white/20 !backdrop-blur-md !rounded-xl !shadow-lg"
          showInteractive={false}
        />
        <MiniMap
          nodeColor={(n) => {
            const node = map.nodes.find((mn) => mn.id === n.id);
            if (node?.data.color) return node.data.color;
            return theme.nodeColors[node?.data.depth ?? 0 % theme.nodeColors.length];
          }}
          maskColor="rgba(0,0,0,0.5)"
          className="!bg-black/40 !border-white/10 !backdrop-blur-md !rounded-xl !shadow-lg"
          pannable
          zoomable
        />

        <Panel position="top-right" className="flex flex-col gap-2 mt-2 mr-2">
          <AnimatePresence>
            {selectedNodeId && <NodePanel nodeId={selectedNodeId} />}
          </AnimatePresence>
        </Panel>
      </ReactFlow>
    </div>
  );
}
