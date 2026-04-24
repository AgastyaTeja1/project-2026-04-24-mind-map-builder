'use client';

import React from 'react';
import { getSmoothStepPath, type EdgeProps } from 'reactflow';

export default function CustomEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}: EdgeProps) {
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 12,
  });

  return (
    <>
      <path
        id={`${id}-bg`}
        style={{
          stroke: 'rgba(255,255,255,0.08)',
          strokeWidth: 6,
          fill: 'none',
        }}
        d={edgePath}
      />
      <path
        id={id}
        style={{
          stroke: 'rgba(255,255,255,0.4)',
          strokeWidth: 2,
          fill: 'none',
          strokeDasharray: '6,3',
          animation: 'dashdraw 1.5s linear infinite',
          ...style,
        }}
        d={edgePath}
        markerEnd={markerEnd}
      />
      <defs>
        <style>{`
          @keyframes dashdraw {
            from { stroke-dashoffset: 18; }
            to { stroke-dashoffset: 0; }
          }
        `}</style>
      </defs>
    </>
  );
}
