import { useState } from 'react';
import {
  ARCHITECTURE_NODES,
  FLOW_SCENARIOS,
  NodeId,
} from './data/architectureData';
import {
  BUSINESS_NODES,
  BUSINESS_SCENARIOS,
} from './data/businessArchitectureData';
import { CircularArchitectureDiagram } from './components/CircularArchitectureDiagram';
import { StageDetailPanel } from './components/StageDetailPanel';
import {
  ApisView,
  EnvironmentsView,
  FlowAndSecurityView,
} from './components/EnvironmentAndFlowSection';

type ArchitectureDomain = 'technical' | 'business';
type TechnicalSubTab = 'circle' | 'flow' | 'environments' | 'apis';

const DOMAIN_TABS: { id: ArchitectureDomain; label: string }[] = [
  { id: 'business', label: 'Arquitetura do Negócio' },
  { id: 'technical', label: 'Arquitetura Técnica' },
];

const TECHNICAL_SUB_TABS: { id: TechnicalSubTab; label: string }[] = [
  { id: 'circle', label: 'Diagrama Circular' },
  { id: 'flow', label: 'Fluxo & Segurança' },
  { id: 'environments', label: 'Produção vs Local' },
  { id: 'apis', label: 'APIs (/api/*)' },
];

export default function App() {
  const [domain, setDomain] = useState<ArchitectureDomain>('business');
  const [techSubTab, setTechSubTab] = useState<TechnicalSubTab>('circle');

  // Technical state
  const [techNodeId, setTechNodeId] = useState<NodeId>('github');
  const [techScenarioId, setTechScenarioId] = useState<string>('full-cycle');

  // Business state
  const [bizNodeId, setBizNodeId] = useState<NodeId>('github');
  const [bizScenarioId, setBizScenarioId] = useState<string>('biz-full');

  const activeTechScenario =
    FLOW_SCENARIOS.find((s) => s.id === techScenarioId) ?? FLOW_SCENARIOS[0];
  const selectedTechNode =
    ARCHITECTURE_NODES.find((n) => n.id === techNodeId) ?? ARCHITECTURE_NODES[0];

  const activeBizScenario =
    BUSINESS_SCENARIOS.find((s) => s.id === bizScenarioId) ?? BUSINESS_SCENARIOS[0];
  const selectedBizNode =
    BUSINESS_NODES.find((n) => n.id === bizNodeId) ?? BUSINESS_NODES[0];

  const handleSelectTechScenario = (scenarioId: string) => {
    setTechScenarioId(scenarioId);
    const nextScenario = FLOW_SCENARIOS.find((s) => s.id === scenarioId);
    if (nextScenario) {
      setTechNodeId(nextScenario.focusNode);
    }
  };

  const handleSelectBizScenario = (scenarioId: string) => {
    setBizScenarioId(scenarioId);
    const nextScenario = BUSINESS_SCENARIOS.find((s) => s.id === scenarioId);
    if (nextScenario) {
      setBizNodeId(nextScenario.focusNode);
    }
  };

  const handleSelectNodeAndOpenCircle = (id: NodeId) => {
    setTechNodeId(id);
    setTechSubTab('circle');
  };

  return (
    <div className="min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Top Bar: Brand + Architecture Tabs (nothing on the right side) */}
      <header className="shrink-0 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
          <div className="flex items-center gap-6 sm:gap-8">
            <button
              type="button"
              onClick={() => {
                setDomain('business');
                setTechSubTab('circle');
              }}
              className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Arquitetura:
            </button>

            <nav
              aria-label="Tipo de arquitetura"
              className="flex items-center gap-5 sm:gap-6 text-sm font-medium"
            >
              {DOMAIN_TABS.map((tab) => {
                const isActive = domain === tab.id;
                const activeBorder =
                  tab.id === 'technical' ? 'border-orange-600' : 'border-sky-600';
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDomain(tab.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-1 transition-colors cursor-pointer whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 ${
                      isActive
                        ? `${activeBorder} text-slate-900 font-semibold`
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Single-Viewport Stage */}
      <main className="flex-1 min-h-0 w-full px-4 sm:px-6 lg:px-8 py-3 flex flex-col gap-2.5">
        {domain === 'technical' && (
          <div className="shrink-0 flex justify-end">
            <div
              role="tablist"
              aria-label="Visualizações técnicas"
              className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl border border-slate-200 overflow-x-auto max-w-full"
            >
              {TECHNICAL_SUB_TABS.map((sub) => {
                const active = techSubTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTechSubTab(sub.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Content (Full Screen, Zero Scroll) */}
        <div className="flex-1 min-h-0">
          {domain === 'technical' ? (
            <>
              {techSubTab === 'circle' && (
                <div className="h-full min-h-0 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4 lg:gap-5 items-stretch">
                  <div className="min-h-0">
                    <StageDetailPanel
                      selectedNode={selectedTechNode}
                      scenarios={FLOW_SCENARIOS}
                      activeScenario={activeTechScenario}
                      onSelectScenario={handleSelectTechScenario}
                      variant="technical"
                    />
                  </div>
                  <div className="min-h-0">
                    <CircularArchitectureDiagram
                      nodes={ARCHITECTURE_NODES}
                      selectedNodeId={techNodeId}
                      onSelectNode={setTechNodeId}
                      activeScenario={activeTechScenario}
                      variant="technical"
                    />
                  </div>
                </div>
              )}

              {techSubTab === 'flow' && (
                <FlowAndSecurityView
                  selectedNodeId={techNodeId}
                  onSelectNodeAndOpenCircle={handleSelectNodeAndOpenCircle}
                />
              )}

              {techSubTab === 'environments' && <EnvironmentsView />}

              {techSubTab === 'apis' && <ApisView />}
            </>
          ) : (
            <div className="h-full min-h-0 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4 lg:gap-5 items-stretch">
              <div className="min-h-0">
                <StageDetailPanel
                  selectedNode={selectedBizNode}
                  scenarios={BUSINESS_SCENARIOS}
                  activeScenario={activeBizScenario}
                  onSelectScenario={handleSelectBizScenario}
                  variant="business"
                />
              </div>
              <div className="min-h-0">
                <CircularArchitectureDiagram
                  nodes={BUSINESS_NODES}
                  selectedNodeId={bizNodeId}
                  onSelectNode={setBizNodeId}
                  activeScenario={activeBizScenario}
                  variant="business"
                />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
