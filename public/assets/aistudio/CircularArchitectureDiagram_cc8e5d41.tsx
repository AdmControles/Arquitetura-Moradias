import React from 'react';
import {
  GitBranch,
  Globe,
  Monitor,
  ServerCog,
  Database,
  FileSpreadsheet,
  UserPlus,
  SlidersHorizontal,
  Zap,
  BellRing,
  CheckCircle2,
  CheckSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
  Lock,
} from 'lucide-react';
import {
  ArchitectureNode,
  FlowScenario,
  NodeId,
} from '../data/architectureData';

export type CircuitVariant = 'technical' | 'business';

interface CircularArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  selectedNodeId: NodeId;
  onSelectNode: (id: NodeId) => void;
  activeScenario: FlowScenario;
  variant?: CircuitVariant;
}

const TECHNICAL_ICONS: Record<
  NodeId,
  React.ComponentType<{ className?: string; x?: number; y?: number; width?: number; height?: number }>
> = {
  github: GitBranch,
  pages: Globe,
  browser: Monitor,
  functions: ServerCog,
  d1: Database,
  logs: FileSpreadsheet,
};

const BUSINESS_ICONS: Record<
  NodeId,
  React.ComponentType<{ className?: string; x?: number; y?: number; width?: number; height?: number }>
> = {
  github: UserPlus,
  pages: SlidersHorizontal,
  browser: Zap,
  functions: BellRing,
  d1: CheckSquare,
  logs: Settings,
};

const CENTER_X = 420;
const CENTER_Y = 375;
const RING_RADIUS = 254;
const NODE_WIDTH = 200;
const NODE_HEIGHT = 76;

function polarToCartesian(cx: number, cy: number, radius: number, angleDegClockwiseFromTop: number) {
  const rad = ((angleDegClockwiseFromTop - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeClockwiseArc(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, endAngle);
  let diff = endAngle - startAngle;
  if (diff < 0) diff += 360;
  const largeArcFlag = diff > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

function describeShortcutCurve(
  cx: number,
  cy: number,
  radius: number,
  angleA: number,
  angleB: number
) {
  const start = polarToCartesian(cx, cy, radius, angleA);
  const end = polarToCartesian(cx, cy, radius, angleB);
  let diff = angleB - angleA;
  if (diff < 0) diff += 360;
  const midAngle = (angleA + diff / 2) % 360;
  const ctrlFactor = diff === 180 ? 1.24 : 0.64;
  const ctrl = polarToCartesian(cx, cy, radius * ctrlFactor, midAngle);
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} Q ${ctrl.x.toFixed(2)} ${ctrl.y.toFixed(2)} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export const CircularArchitectureDiagram: React.FC<CircularArchitectureDiagramProps> = ({
  nodes,
  selectedNodeId,
  onSelectNode,
  activeScenario,
  variant = 'technical',
}) => {
  const selectedIndex = nodes.findIndex((n) => n.id === selectedNodeId);
  const selectedNode = nodes[selectedIndex] ?? nodes[0];
  const activeDetails = selectedNode.production;

  const isTech = variant === 'technical';
  const iconsMap = isTech ? TECHNICAL_ICONS : BUSINESS_ICONS;

  const accentHex = isTech ? '#EA580C' : '#0284C7';
  const accentSoftHex = isTech ? '#FFF7ED' : '#F0F9FF';
  const accentBorderHex = isTech ? '#FDBA74' : '#7DD3FC';
  const hubTextHex = isTech ? '#C2410C' : '#0369A1';

  const handleStep = (delta: number) => {
    const nextIndex = (selectedIndex + delta + nodes.length) % nodes.length;
    onSelectNode(nodes[nextIndex].id);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      handleStep(-1);
    }
  };

  const pulsePos = polarToCartesian(CENTER_X, CENTER_Y, RING_RADIUS, selectedNode.angleDeg);
  const midAngles = [30, 90, 150, 210, 270, 330];

  const activeNodeSet = new Set(activeScenario.activeNodes);
  const activeOuterSegments = new Set<number>();
  const shortcutCurves: { key: string; d: string }[] = [];

  for (let i = 0; i < activeScenario.activeNodes.length - 1; i++) {
    const aId = activeScenario.activeNodes[i];
    const bId = activeScenario.activeNodes[i + 1];
    const idxA = nodes.findIndex((n) => n.id === aId);
    const idxB = nodes.findIndex((n) => n.id === bId);
    if (idxA === -1 || idxB === -1) continue;

    if ((idxA + 1) % nodes.length === idxB) {
      activeOuterSegments.add(idxA);
    } else if ((idxB + 1) % nodes.length === idxA) {
      activeOuterSegments.add(idxB);
    } else {
      shortcutCurves.push({
        key: `shortcut-${aId}-${bId}`,
        d: describeShortcutCurve(
          CENTER_X,
          CENTER_Y,
          RING_RADIUS,
          nodes[idxA].angleDeg,
          nodes[idxB].angleDeg
        ),
      });
    }
  }

  if (activeScenario.activeNodes.length === nodes.length) {
    activeOuterSegments.add(nodes.length - 1);
  }

  return (
    <div
      className="relative h-full min-h-0 flex flex-col items-center justify-between bg-white border border-slate-200 rounded-2xl p-2.5 sm:p-4"
      onKeyDown={handleKeyDown}
    >
      {/* Descrição clara da etapa ACIMA do círculo */}
      <div className="w-full mb-1.5 px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 shrink-0 space-y-0.5">
        <p className="text-xs font-semibold text-slate-900 leading-snug">
          <span
            className={`font-mono mr-1.5 ${
              isTech ? 'text-orange-700' : 'text-sky-700'
            }`}
          >
            {selectedNode.order}
          </span>
          {activeDetails.oneLiner}
        </p>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
          <CheckCircle2
            className={`w-3.5 h-3.5 shrink-0 ${
              isTech ? 'text-orange-600' : 'text-sky-600'
            }`}
          />
          <span>{activeDetails.ruleShort}</span>
        </div>
      </div>

      {/* Full-space responsive Circular SVG */}
      <div className="flex-1 min-h-0 w-full flex items-center justify-center">
        <svg
          viewBox="0 0 840 755"
          role="img"
          aria-label={
            isTech
              ? 'Diagrama circular da arquitetura técnica'
              : 'Diagrama circular da arquitetura do negócio'
          }
          className={`w-full h-full select-none ${
            isTech ? 'lg:max-h-[calc(100dvh-15rem)]' : 'lg:max-h-[calc(100dvh-13.5rem)]'
          }`}
        >
          <defs>
            <filter id="nodeShadow" x="-12%" y="-12%" width="124%" height="130%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#0F172A" floodOpacity="0.06" />
            </filter>
            <filter id="activeNodeShadow" x="-16%" y="-16%" width="132%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor={accentHex} floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Subtle blueprint rings */}
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r={RING_RADIUS + 44}
            fill="none"
            stroke="#F1F5F9"
            strokeWidth="1.25"
          />
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r={RING_RADIUS - 38}
            fill="none"
            stroke="#F1F5F9"
            strokeWidth="1.25"
          />

          {/* Base outer track */}
          <circle
            cx={CENTER_X}
            cy={CENTER_Y}
            r={RING_RADIUS}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="3"
          />

          {/* Highlighted Scenario Outer Arcs */}
          {nodes.map((node, idx) => {
            const nextNode = nodes[(idx + 1) % nodes.length];
            const isSegmentActive = activeOuterSegments.has(idx);

            const arcPath = describeClockwiseArc(
              CENTER_X,
              CENTER_Y,
              RING_RADIUS,
              node.angleDeg,
              nextNode.angleDeg === 0 ? 360 : nextNode.angleDeg
            );

            return (
              <path
                key={`arc-${node.id}`}
                d={arcPath}
                fill="none"
                stroke={isSegmentActive ? accentHex : '#E2E8F0'}
                strokeWidth={isSegmentActive ? '4.5' : '2'}
                strokeOpacity={isSegmentActive ? 0.85 : 0.45}
                strokeLinecap="round"
              />
            );
          })}

          {/* Dynamic Shortcut Curves for non-adjacent scenario jumps */}
          {shortcutCurves.map((curve) => (
            <path
              key={curve.key}
              d={curve.d}
              fill="none"
              stroke={accentHex}
              strokeWidth="3"
              strokeDasharray="6 5"
              strokeOpacity="0.8"
              strokeLinecap="round"
            />
          ))}

          {/* Clockwise Arrows at Midpoints */}
          <g aria-hidden="true">
            {midAngles.map((angle, idx) => {
              const pos = polarToCartesian(CENTER_X, CENTER_Y, RING_RADIUS, angle);
              const isActive = activeOuterSegments.has(idx);

              return (
                <g
                  key={`arrow-${angle}`}
                  transform={`translate(${pos.x}, ${pos.y}) rotate(${angle})`}
                  opacity={isActive ? 1 : 0.55}
                >
                  <circle
                    r="12"
                    fill="#FFFFFF"
                    stroke={isActive ? accentBorderHex : '#E2E8F0'}
                    strokeWidth="1.75"
                  />
                  <path
                    d="M -3 -4 L 4 0 L -3 4"
                    fill="none"
                    stroke={isActive ? accentHex : '#94A3B8'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              );
            })}
          </g>

          {/* Clear "INÍCIO" Marker at Top (12 o'clock) */}
          <g aria-hidden="true">
            <text
              x={CENTER_X}
              y={26}
              textAnchor="middle"
              className="font-display"
              fill={accentHex}
              fontSize="15"
              fontWeight="800"
              letterSpacing="0.06em"
            >
              INÍCIO
            </text>
            <line
              x1={CENTER_X}
              y1={36}
              x2={CENTER_X}
              y2={68}
              stroke={accentHex}
              strokeWidth="2.25"
            />
            <path
              d={`M ${CENTER_X - 5.5} 62 L ${CENTER_X} 70 L ${CENTER_X + 5.5} 62`}
              fill="none"
              stroke={accentHex}
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Inner Bridge Chord (positioned cleanly between hub and bottom boxes) */}
          {isTech ? (
            <g aria-hidden="true">
              <line
                x1={308}
                y1={502}
                x2={532}
                y2={502}
                stroke="#FCA5A5"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <rect
                x={CENTER_X - 96}
                y={488}
                width={192}
                height={28}
                rx={8}
                fill="#FEF2F2"
                stroke="#FECACA"
                strokeWidth="1.25"
              />
              <g color="#DC2626">
                <Lock x={CENTER_X - 83} y={495} width={13} height={13} />
              </g>
              <text
                x={CENTER_X + 8}
                y={506}
                textAnchor="middle"
                fill="#B91C1C"
                fontSize="11.5"
                fontWeight="700"
              >
                Acesso direto bloqueado
              </text>
            </g>
          ) : (
            <g aria-hidden="true">
              <line
                x1={306}
                y1={502}
                x2={534}
                y2={502}
                stroke="#7DD3FC"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <rect
                x={CENTER_X - 107}
                y={488}
                width={214}
                height={28}
                rx={8}
                fill="#F0F9FF"
                stroke="#BAE6FD"
                strokeWidth="1.25"
              />
              <g color="#0284C7">
                <BellRing x={CENTER_X - 94} y={495.5} width={13} height={13} />
              </g>
              <text
                x={CENTER_X + 8}
                y={506}
                textAnchor="middle"
                fill="#0369A1"
                fontSize="11"
                fontWeight="700"
              >
                Focal muda → Notifica Dev
              </text>
            </g>
          )}

          {/* Center Architectural Hub */}
          <g>
            <circle
              cx={CENTER_X}
              cy={CENTER_Y - 18}
              r={98}
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1.5"
              filter="url(#nodeShadow)"
            />
            <text
              x={CENTER_X}
              y={CENTER_Y - 66}
              textAnchor="middle"
              fill={accentHex}
              fontSize="12"
              fontWeight="700"
              className="font-mono"
            >
              {selectedNode.order} · {selectedNode.layerLabel.toUpperCase()}
            </text>
            <text
              x={CENTER_X}
              y={CENTER_Y - 37}
              textAnchor="middle"
              fill="#0F172A"
              fontSize="18"
              fontWeight="800"
              className="font-display"
            >
              {activeDetails.shortTitle}
            </text>
            <text
              x={CENTER_X}
              y={CENTER_Y - 16}
              textAnchor="middle"
              fill="#64748B"
              fontSize="11.5"
              fontWeight="500"
            >
              {activeDetails.roleTag}
            </text>

            <rect
              x={CENTER_X - 80}
              y={CENTER_Y}
              width={160}
              height={28}
              rx={6}
              fill="#F8FAFC"
              stroke="#E2E8F0"
              strokeWidth="1"
            />
            <text
              x={CENTER_X}
              y={CENTER_Y + 18}
              textAnchor="middle"
              fill="#334155"
              fontSize="11"
              fontWeight="600"
              className={isTech ? 'font-mono' : 'font-sans'}
            >
              {activeDetails.runtimePath}
            </text>

            <text
              x={CENTER_X}
              y={CENTER_Y + 49}
              textAnchor="middle"
              fill={hubTextHex}
              fontSize="11"
              fontWeight="600"
            >
              {isTech ? 'Cloudflare Edge' : 'Fluxo da Ferramenta'}
            </text>
          </g>

          {/* Active Ring Halo */}
          <circle
            cx={pulsePos.x}
            cy={pulsePos.y}
            r={46}
            fill="none"
            stroke={accentHex}
            strokeOpacity="0.16"
            strokeWidth="2.5"
            pointerEvents="none"
          />

          {/* 6 Interactive Circular Nodes */}
          {nodes.map((node: ArchitectureNode) => {
            const pos = polarToCartesian(CENTER_X, CENTER_Y, RING_RADIUS, node.angleDeg);
            const nodeX = pos.x - NODE_WIDTH / 2;
            const nodeY = pos.y - NODE_HEIGHT / 2;
            const isSelected = node.id === selectedNodeId;
            const isInScenario = activeNodeSet.has(node.id);
            const info = node.production;
            const IconComponent = iconsMap[node.id];

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.order}: ${info.title}`}
                aria-pressed={isSelected}
                onClick={() => onSelectNode(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectNode(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
                opacity={isInScenario || isSelected ? 1 : 0.35}
              >
                <rect
                  x={nodeX}
                  y={nodeY}
                  width={NODE_WIDTH}
                  height={NODE_HEIGHT}
                  rx={14}
                  fill={isSelected ? accentSoftHex : '#FFFFFF'}
                  stroke={isSelected ? accentHex : isInScenario ? accentBorderHex : '#CBD5E1'}
                  strokeWidth={isSelected ? '2.5' : isInScenario ? '1.75' : '1.25'}
                  filter={isSelected ? 'url(#activeNodeShadow)' : 'url(#nodeShadow)'}
                />

                <rect
                  x={nodeX + 12}
                  y={nodeY + 18}
                  width={40}
                  height={40}
                  rx={10}
                  fill={isSelected ? accentHex : isInScenario ? accentSoftHex : '#F1F5F9'}
                />

                <g color={isSelected ? '#FFFFFF' : isInScenario ? accentHex : '#475569'}>
                  <IconComponent x={nodeX + 22} y={nodeY + 28} width={20} height={20} />
                </g>

                <text
                  x={nodeX + 60}
                  y={nodeY + 29}
                  fill={isSelected ? accentHex : '#64748B'}
                  fontSize="10"
                  fontWeight="700"
                  className="font-mono"
                >
                  {node.order} · {info.roleTag}
                </text>

                <text
                  x={nodeX + 60}
                  y={nodeY + 51}
                  fill="#0F172A"
                  fontSize="14"
                  fontWeight="700"
                  className="font-display"
                >
                  {info.shortTitle}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Subtle Bottom Navigation */}
      <div className="w-full flex items-center justify-between gap-4 pt-2 border-t border-slate-100 shrink-0">
        <button
          type="button"
          onClick={() => handleStep(-1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Anterior</span>
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Etapas do ciclo">
          {nodes.map((node) => {
            const active = node.id === selectedNodeId;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Etapa ${node.order}`}
                onClick={() => onSelectNode(node.id)}
                className={`h-2 rounded-full transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  active
                    ? isTech
                      ? 'w-6 bg-orange-600'
                      : 'w-6 bg-sky-600'
                    : 'w-2 bg-slate-200 hover:bg-slate-300'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handleStep(1)}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <span>Próxima</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
