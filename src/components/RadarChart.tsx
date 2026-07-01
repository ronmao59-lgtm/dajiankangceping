/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface RadarChartProps {
  scores: Record<string, number>; // { project: 80, pain: 60, expert: 70, story: 50, conversion: 90, compliance: 40 }
}

export default function RadarChart({ scores }: RadarChartProps) {
  const dimensions = [
    { key: 'project', name: '项目变现力' },
    { key: 'pain', name: '客户痛点强度' },
    { key: 'expert', name: '专家IP化潜力' },
    { key: 'story', name: '短剧故事资产' },
    { key: 'conversion', name: '转化承接能力' },
    { key: 'compliance', name: '合规安全度' },
  ];

  const size = 360;
  const center = size / 2;
  const maxRadius = 120;
  const levels = [20, 40, 60, 80, 100];

  // Helper to compute (x, y) coordinates for a given index and radius scale
  const getCoordinates = (index: number, value: number) => {
    const angle = (index * 2 * Math.PI) / 6 - Math.PI / 2; // Start from top
    const radius = (value / 100) * maxRadius;
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    return { x, y };
  };

  // Generate path coordinates for concentric grid levels (hexagons)
  const renderLevels = levels.map((level, levelIdx) => {
    const points = dimensions.map((_, i) => {
      const { x, y } = getCoordinates(i, level);
      return `${x},${y}`;
    }).join(' ');

    return (
      <g key={`level-${level}`}>
        <polygon
          points={points}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="1"
          strokeDasharray={level === 100 ? 'none' : '3,3'}
        />
        {/* Level Labels on the vertical axis (0 degree) */}
        <text
          x={center + 5}
          y={center - (level / 100) * maxRadius + 4}
          className="text-[9px] font-mono fill-slate-400 select-none"
        >
          {level}
        </text>
      </g>
    );
  });

  // Generate axes lines
  const renderAxes = dimensions.map((_, i) => {
    const { x, y } = getCoordinates(i, 100);
    return (
      <line
        key={`axis-${i}`}
        x1={center}
        y1={center}
        x2={x}
        y2={y}
        stroke="#e2e8f0"
        strokeWidth="1.5"
      />
    );
  });

  // Calculate coordinates for the actual scores path
  const scorePoints = dimensions.map((dim, i) => {
    const score = scores[dim.key] ?? 0;
    const { x, y } = getCoordinates(i, score);
    return { x, y, score, name: dim.name };
  });

  const pointsString = scorePoints.map(p => `${p.x},${p.y}`).join(' ');

  // Position labels carefully so they don't overlap the radar
  const renderLabels = dimensions.map((dim, i) => {
    const { x, y } = getCoordinates(i, 100);
    const angle = (i * 2 * Math.PI) / 6 - Math.PI / 2;
    
    // Fine-tune label offset vectors based on angle
    let dx = 0;
    let dy = 0;
    const offset = 18;

    if (Math.abs(Math.cos(angle)) < 0.1) {
      // Top and Bottom
      dy = Math.sin(angle) > 0 ? offset : -offset + 4;
    } else {
      dx = Math.cos(angle) > 0 ? offset + 12 : -offset - 12;
      dy = Math.sin(angle) > 0 ? 4 : -4;
    }

    return (
      <g key={`label-${i}`} className="select-none">
        <text
          x={x + dx}
          y={y + dy}
          textAnchor={Math.abs(Math.cos(angle)) < 0.1 ? 'middle' : Math.cos(angle) > 0 ? 'start' : 'end'}
          className="text-[11px] md:text-xs font-semibold fill-slate-700 tracking-tight"
        >
          {dim.name}
        </text>
        <text
          x={x + dx}
          y={y + dy + 13}
          textAnchor={Math.abs(Math.cos(angle)) < 0.1 ? 'middle' : Math.cos(angle) > 0 ? 'start' : 'end'}
          className="text-[10px] font-mono fill-emerald-600 font-bold"
        >
          {scores[dim.key] ?? 0}分
        </text>
      </g>
    );
  });

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border border-slate-100 shadow-xs">
      <div className="relative w-full max-w-[360px] aspect-square">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-full overflow-visible"
        >
          <defs>
            {/* Soft high-tech glowing gradient for the filled data polygon */}
            <radialGradient id="radar-gradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.4" />
            </radialGradient>
          </defs>

          {/* Background circles for concentric aesthetic */}
          <circle cx={center} cy={center} r={maxRadius} fill="#fafbfd" opacity="0.4" />

          {/* Concentric Grid Hexagons */}
          {renderLevels}

          {/* Core Radiating Axes */}
          {renderAxes}

          {/* Data Polygon Fill & Stroke */}
          <polygon
            points={pointsString}
            fill="url(#radar-gradient)"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Vertices Highlight Nodes */}
          {scorePoints.map((pt, i) => (
            <g key={`pt-${i}`}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="5"
                fill="#ffffff"
                stroke="#059669"
                strokeWidth="2"
                className="transition-all duration-300 hover:r-7 hover:stroke-emerald-500 cursor-pointer"
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r="2"
                fill="#059669"
              />
            </g>
          ))}

          {/* Outer Labels */}
          {renderLabels}
        </svg>
      </div>

      {/* Grid Quick Legend */}
      <div className="grid grid-cols-3 gap-2 mt-4 w-full text-center">
        {dimensions.map((dim) => {
          const score = scores[dim.key] ?? 0;
          let barColor = 'bg-slate-200';
          let textColor = 'text-slate-600';
          if (score >= 80) {
            barColor = 'bg-emerald-500';
            textColor = 'text-emerald-700 font-medium';
          } else if (score >= 60) {
            barColor = 'bg-teal-500';
            textColor = 'text-teal-700';
          } else if (score >= 40) {
            barColor = 'bg-amber-500';
            textColor = 'text-amber-700';
          } else {
            barColor = 'bg-rose-500';
            textColor = 'text-rose-700 font-bold';
          }

          return (
            <div key={dim.key} id={`legend-${dim.key}`} className="p-2 bg-slate-50 rounded-lg border border-slate-100">
              <div className="text-[10px] text-slate-500 font-sans truncate">{dim.name}</div>
              <div className={`text-sm font-mono mt-0.5 ${textColor}`}>{score}分</div>
              <div className="w-full bg-slate-200 h-1 rounded-full mt-1 overflow-hidden">
                <div className={`h-full ${barColor}`} style={{ width: `${score}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
