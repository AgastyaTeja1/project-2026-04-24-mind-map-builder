import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { MindMap, ThemeName } from '@/types';
import type { Direction } from '@/lib/layout';
import {
  createMindMap,
  addChildNode,
  addSiblingNode,
  updateNodeLabel,
  updateNodeNotes,
  updateNodeColor,
  updateNodeEmoji,
  deleteNode,
  toggleCollapse,
} from '@/lib/mindmap';
import { generateId } from '@/lib/utils';
import type { NodeChange, EdgeChange, Connection } from 'reactflow';
import { applyNodeChanges, applyEdgeChanges, addEdge } from 'reactflow';

interface MindMapStore {
  maps: MindMap[];
  activeMapId: string | null;
  isDarkMode: boolean;
  editingNodeId: string | null;
  selectedNodeId: string | null;
  layoutDirection: Direction;
  isLoading: boolean;

  // Map actions
  createMap: (name: string, theme?: ThemeName) => void;
  deleteMap: (id: string) => void;
  renameMap: (id: string, name: string) => void;
  setActiveMap: (id: string) => void;
  importMap: (map: MindMap) => void;
  duplicateMap: (id: string) => void;
  updateMapTheme: (id: string, theme: ThemeName) => void;

  // Node actions
  addChild: (parentId: string, label?: string) => void;
  addSibling: (nodeId: string) => void;
  updateLabel: (nodeId: string, label: string) => void;
  updateNotes: (nodeId: string, notes: string) => void;
  updateColor: (nodeId: string, color: string) => void;
  updateEmoji: (nodeId: string, emoji: string) => void;
  removeNode: (nodeId: string) => void;
  collapseNode: (nodeId: string) => void;
  setEditingNode: (nodeId: string | null) => void;
  setSelectedNode: (nodeId: string | null) => void;

  // React Flow handlers
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  // UI actions
  toggleDarkMode: () => void;
  setLayoutDirection: (direction: Direction) => void;

  // Computed
  activeMap: () => MindMap | null;
}

export const useMindMapStore = create<MindMapStore>()(
  devtools(
    persist(
      (set, get) => ({
        maps: [],
        activeMapId: null,
        isDarkMode: true,
        editingNodeId: null,
        selectedNodeId: null,
        layoutDirection: 'LR',
        isLoading: false,

        createMap: (name, theme = 'ocean') => {
          const newMap = createMindMap(name, theme);
          set((state) => ({
            maps: [...state.maps, newMap],
            activeMapId: newMap.id,
          }));
        },

        deleteMap: (id) => {
          set((state) => {
            const maps = state.maps.filter((m) => m.id !== id);
            const activeMapId =
              state.activeMapId === id ? (maps[0]?.id ?? null) : state.activeMapId;
            return { maps, activeMapId };
          });
        },

        renameMap: (id, name) => {
          set((state) => ({
            maps: state.maps.map((m) =>
              m.id === id ? { ...m, name, updatedAt: new Date().toISOString() } : m
            ),
          }));
        },

        setActiveMap: (id) => {
          set({ activeMapId: id, selectedNodeId: null, editingNodeId: null });
        },

        importMap: (map) => {
          const newMap = { ...map, id: generateId(), updatedAt: new Date().toISOString() };
          set((state) => ({
            maps: [...state.maps, newMap],
            activeMapId: newMap.id,
          }));
        },

        duplicateMap: (id) => {
          const map = get().maps.find((m) => m.id === id);
          if (!map) return;
          const duplicate: MindMap = {
            ...map,
            id: generateId(),
            name: `${map.name} (copy)`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          set((state) => ({
            maps: [...state.maps, duplicate],
            activeMapId: duplicate.id,
          }));
        },

        updateMapTheme: (id, theme) => {
          set((state) => ({
            maps: state.maps.map((m) =>
              m.id === id ? { ...m, theme, updatedAt: new Date().toISOString() } : m
            ),
          }));
        },

        addChild: (parentId, label = 'New Node') => {
          const active = get().activeMap();
          if (!active) return;
          const updated = addChildNode(active, parentId, label);
          const newNode = updated.nodes[updated.nodes.length - 1];
          set((state) => ({
            maps: state.maps.map((m) => (m.id === active.id ? updated : m)),
            editingNodeId: newNode.id,
            selectedNodeId: newNode.id,
          }));
        },

        addSibling: (nodeId) => {
          const active = get().activeMap();
          if (!active) return;
          const updated = addSiblingNode(active, nodeId);
          const newNode = updated.nodes[updated.nodes.length - 1];
          set((state) => ({
            maps: state.maps.map((m) => (m.id === active.id ? updated : m)),
            editingNodeId: newNode.id,
            selectedNodeId: newNode.id,
          }));
        },

        updateLabel: (nodeId, label) => {
          const active = get().activeMap();
          if (!active) return;
          const updated = updateNodeLabel(active, nodeId, label);
          set((state) => ({
            maps: state.maps.map((m) => (m.id === active.id ? updated : m)),
          }));
        },

        updateNotes: (nodeId, notes) => {
          const active = get().activeMap();
          if (!active) return;
          const updated = updateNodeNotes(active, nodeId, notes);
          set((state) => ({
            maps: state.maps.map((m) => (m.id === active.id ? updated : m)),
          }));
        },

        updateColor: (nodeId, color) => {
          const active = get().activeMap();
          if (!active) return;
          const updated = updateNodeColor(active, nodeId, color);
          set((state) => ({
            maps: state.maps.map((m) => (m.id === active.id ? updated : m)),
          }));
        },

        updateEmoji: (nodeId, emoji) => {
          const active = get().activeMap();
          if (!active) return;
          const updated = updateNodeEmoji(active, nodeId, emoji);
          set((state) => ({
            maps: state.maps.map((m) => (m.id === active.id ? updated : m)),
          }));
        },

        removeNode: (nodeId) => {
          const active = get().activeMap();
          if (!active) return;
          const updated = deleteNode(active, nodeId);
          set((state) => ({
            maps: state.maps.map((m) => (m.id === active.id ? updated : m)),
            selectedNodeId: null,
            editingNodeId: null,
          }));
        },

        collapseNode: (nodeId) => {
          const active = get().activeMap();
          if (!active) return;
          const updated = toggleCollapse(active, nodeId);
          set((state) => ({
            maps: state.maps.map((m) => (m.id === active.id ? updated : m)),
          }));
        },

        setEditingNode: (nodeId) => set({ editingNodeId: nodeId }),
        setSelectedNode: (nodeId) => set({ selectedNodeId: nodeId }),

        onNodesChange: (changes) => {
          const active = get().activeMap();
          if (!active) return;
          const updatedNodes = applyNodeChanges(changes, active.nodes);
          set((state) => ({
            maps: state.maps.map((m) =>
              m.id === active.id
                ? { ...m, nodes: updatedNodes, updatedAt: new Date().toISOString() }
                : m
            ),
          }));
        },

        onEdgesChange: (changes) => {
          const active = get().activeMap();
          if (!active) return;
          const updatedEdges = applyEdgeChanges(changes, active.edges);
          set((state) => ({
            maps: state.maps.map((m) =>
              m.id === active.id
                ? { ...m, edges: updatedEdges, updatedAt: new Date().toISOString() }
                : m
            ),
          }));
        },

        onConnect: (connection) => {
          const active = get().activeMap();
          if (!active) return;
          const updatedEdges = addEdge(
            { ...connection, type: 'mindMapEdge' },
            active.edges
          );
          set((state) => ({
            maps: state.maps.map((m) =>
              m.id === active.id
                ? { ...m, edges: updatedEdges, updatedAt: new Date().toISOString() }
                : m
            ),
          }));
        },

        toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

        setLayoutDirection: (direction) => set({ layoutDirection: direction }),

        activeMap: () => {
          const { maps, activeMapId } = get();
          return maps.find((m) => m.id === activeMapId) ?? null;
        },
      }),
      {
        name: 'mind-map-builder',
        partialize: (state) => ({
          maps: state.maps,
          activeMapId: state.activeMapId,
          isDarkMode: state.isDarkMode,
          layoutDirection: state.layoutDirection,
        }),
      }
    )
  )
);
