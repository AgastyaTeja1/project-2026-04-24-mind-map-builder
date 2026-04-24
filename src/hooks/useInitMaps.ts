'use client';

import { useEffect } from 'react';
import { useMindMapStore } from '@/store/mindMapStore';
import { createMindMap, addChildNode } from '@/lib/mindmap';

export function useInitMaps() {
  const maps = useMindMapStore((s) => s.maps);
  const activeMapId = useMindMapStore((s) => s.activeMapId);
  const setActiveMap = useMindMapStore((s) => s.setActiveMap);

  useEffect(() => {
    if (maps.length === 0) {
      let m = createMindMap('My First Mind Map', 'ocean');
      const root = m.nodes[0];

      m = addChildNode(m, root.id, '💡 Ideas');
      const ideasId = m.nodes[m.nodes.length - 1].id;
      m = addChildNode(m, ideasId, 'Brainstorm freely');
      m = addChildNode(m, ideasId, 'Connect concepts');
      m = addChildNode(m, ideasId, 'Find patterns');

      m = addChildNode(m, root.id, '🚀 Projects');
      const projId = m.nodes[m.nodes.length - 1].id;
      m = addChildNode(m, projId, 'Set clear goals');
      m = addChildNode(m, projId, 'Break into tasks');

      m = addChildNode(m, root.id, '📚 Learning');
      const learnId = m.nodes[m.nodes.length - 1].id;
      m = addChildNode(m, learnId, 'Take notes');
      m = addChildNode(m, learnId, 'Review regularly');

      useMindMapStore.setState({
        maps: [m],
        activeMapId: m.id,
      });
    } else if (!activeMapId && maps.length > 0) {
      setActiveMap(maps[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
