import { useState } from 'react';
import { SYSTEM_DESIGN_DATA } from '../../data/appsData';

const EDGES: Array<{ from: string; to: string; x1: number; y1: number; x2: number; y2: number; label: string }> = [
  { from: 'client', to: 'nginx', x1: 174, y1: 66, x2: 242, y2: 66, label: 'HTTPS' },
  { from: 'nginx', to: 'api', x1: 400, y1: 66, x2: 468, y2: 66, label: 'Proxy' },
  { from: 'api', to: 'auth', x1: 468, y1: 88, x2: 400, y2: 160, label: 'AuthN' },
  { from: 'auth', to: 'db', x1: 400, y1: 182, x2: 468, y2: 182, label: 'Scoped' },
  { from: 'api', to: 'db', x1: 552, y1: 98, x2: 552, y2: 150, label: 'Prisma' },
  { from: 'infra', to: 'nginx', x1: 150, y1: 150, x2: 274, y2: 98, label: 'Docker' },
];

export default function SystemDesignWindow() {
  const [selectedNodeId, setSelectedNodeId] = useState(SYSTEM_DESIGN_DATA.nodes[0].id);
  const [activeTopicId, setActiveTopicId] = useState(SYSTEM_DESIGN_DATA.topics[0].id);

  const activeNode =
    SYSTEM_DESIGN_DATA.nodes.find((n) => n.id === selectedNodeId) ??
    SYSTEM_DESIGN_DATA.nodes[0];
  const activeTopic =
    SYSTEM_DESIGN_DATA.topics.find((t) => t.id === activeTopicId) ??
    SYSTEM_DESIGN_DATA.topics[0];

  return (
    <div className="macos-scroll selectable-text h-full overflow-y-auto bg-[#ececeb] px-[15px] py-[13px] text-[13px] text-[#1d1d1f]">
      {/* Header */}
      <div className="flex items-center gap-[12px] pb-[10px] border-b border-black/[0.09]">
        <img
          src={encodeURI('/assets/SYSTEM DESIGN.webp')}
          onError={(e) => {
            e.currentTarget.src = encodeURI('/assets/SYSTEM DESIGN.jpg');
          }}
          alt="System Design"
          className="h-[44px] w-[57px] shrink-0 rounded-[2px] object-cover shadow-sm"
        />
        <div>
          <h3 className="text-[14.5px] font-bold text-[#1d1d1f]">
            System Design — MeroPharma Architecture Case Study
          </h3>
          <p className="text-[12px] text-[#55555a]">
            Multi-tenant SaaS, database modeling, auth boundaries &amp; Docker infrastructure
          </p>
        </div>
      </div>

      <p className="mt-[10px] rounded-[2px] bg-white px-[12px] py-[9px] text-[12.5px] leading-[1.55] text-[#48484a] shadow-[0_0_0_0.5px_rgba(0,0,0,0.06)]">
        {SYSTEM_DESIGN_DATA.intro}
      </p>

      {/* Interactive SVG Architecture Blueprint */}
      <div className="mt-[12px] rounded-[3px] border border-black/10 bg-[#fafaf8] p-[10px]">
        <div className="mb-[6px] flex flex-wrap items-center justify-between gap-2">
          <span
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[10.5px] font-semibold uppercase tracking-wider text-[#6e6e73]"
          >
            Interactive Request &amp; Data Flow — Click Any Node to Inspect
          </span>
          <span
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[10.5px] text-[#0a60ff]"
          >
            Selected: {activeNode.label}
          </span>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 652 238"
            className="w-full min-w-[520px] h-auto select-none"
            role="img"
            aria-label="MeroPharma Multi-Tenant SaaS Architecture Diagram"
          >
            <defs>
              <pattern id="bpGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="#000000"
                  strokeOpacity="0.045"
                  strokeWidth="0.7"
                />
              </pattern>
              <marker
                id="arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
              </marker>
              <marker
                id="arrowActive"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0a60ff" />
              </marker>
            </defs>

            <rect width="652" height="238" fill="url(#bpGrid)" />

            {/* Edges */}
            {EDGES.map((edge, idx) => {
              const isRelated =
                edge.from === activeNode.id || edge.to === activeNode.id;
              const mx = (edge.x1 + edge.x2) / 2;
              const my = (edge.y1 + edge.y2) / 2;
              return (
                <g key={idx}>
                  <line
                    x1={edge.x1}
                    y1={edge.y1}
                    x2={edge.x2}
                    y2={edge.y2}
                    stroke={isRelated ? '#0a60ff' : '#94a3b8'}
                    strokeWidth={isRelated ? 1.8 : 1.2}
                    strokeDasharray={edge.from === 'infra' ? '4 3' : undefined}
                    markerEnd={isRelated ? 'url(#arrowActive)' : 'url(#arrow)'}
                  />
                  <rect
                    x={mx - 22}
                    y={my - 14}
                    width="44"
                    height="12"
                    rx="2"
                    fill="#fafaf8"
                    fillOpacity="0.92"
                  />
                  <text
                    x={mx}
                    y={my - 5}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontFamily="var(--font-mono)"
                    fill={isRelated ? '#0a60ff' : '#64748b'}
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Clickable nodes */}
            {SYSTEM_DESIGN_DATA.nodes.map((node) => {
              const selected = node.id === activeNode.id;
              return (
                <g
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedNodeId(node.id);
                    }
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx="4"
                    fill={selected ? '#eef4ff' : '#ffffff'}
                    stroke={selected ? '#0a60ff' : '#cbd5e1'}
                    strokeWidth={selected ? 1.8 : 1}
                  />
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 27}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fill={selected ? '#0a45b5' : '#1d1d1f'}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + 44}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="var(--font-mono)"
                    fill="#64748b"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected node inspector panel */}
        <div className="mt-[8px] border-t border-black/[0.08] pt-[9px]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-[13px] font-bold text-[#1d1d1f]">{activeNode.label}</h4>
            <span
              style={{ fontFamily: 'var(--font-mono)' }}
              className="text-[11px] text-[#6e6e73]"
            >
              {activeNode.sublabel}
            </span>
          </div>
          <p className="mt-[4px] text-[12px] leading-[1.5] text-[#3a3a3c]">
            {activeNode.summary}
          </p>
          <ul className="mt-[6px] space-y-[3px] pl-[16px] list-disc text-[12px] text-[#48484a]">
            {activeNode.details.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Architectural decision notes tabs */}
      <div className="mt-[12px]">
        <div className="flex flex-wrap gap-[4px]">
          {SYSTEM_DESIGN_DATA.topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setActiveTopicId(topic.id)}
              className={`rounded-[3px] px-[9px] py-[4px] text-[11.5px] font-semibold transition-colors cursor-pointer ${
                activeTopic.id === topic.id
                  ? 'bg-[#1d1d1f] text-white'
                  : 'bg-white text-[#3a3a3c] shadow-[0_0_0_0.5px_rgba(0,0,0,0.1)] hover:bg-[#f6f6f4]'
              }`}
            >
              {topic.title}
            </button>
          ))}
        </div>

        <div className="mt-[6px] rounded-[2px] bg-white px-[12px] py-[10px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.08)]">
          <ul className="space-y-[5px] pl-[15px] list-disc text-[12.5px] leading-[1.5] text-[#3a3a3c]">
            {activeTopic.points.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
