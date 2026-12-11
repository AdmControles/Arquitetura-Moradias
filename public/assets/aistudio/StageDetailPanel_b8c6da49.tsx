import React, { useState } from 'react';
import {
  AppWindow,
  ArrowRight,
  Ban,
  CheckSquare,
  ChevronRight,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  History,
  KeyRound,
  ListTodo,
  Maximize2,
  Monitor,
  PlusCircle,
  ServerCog,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  Users,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import {
  ArchitectureNode,
  FlowScenario,
  NodeId,
} from '../data/architectureData';
import {
  BusinessScenarioWithTutorial,
  BusinessStageVisual,
  QuickGuideIconKind,
} from '../data/businessArchitectureData';
import { CircuitVariant } from './CircularArchitectureDiagram';
import { PracticalTutorialPreview } from './PracticalTutorialPreview';

interface StageDetailPanelProps {
  selectedNode: ArchitectureNode | BusinessStageVisual;
  scenarios: (FlowScenario | BusinessScenarioWithTutorial)[];
  activeScenario: FlowScenario | BusinessScenarioWithTutorial;
  onSelectScenario: (scenarioId: string) => void;
  variant?: CircuitVariant;
}

const TECHNICAL_ICONS: Record<NodeId, React.ComponentType<{ className?: string }>> = {
  github: GitBranch,
  pages: Globe,
  browser: Monitor,
  functions: ServerCog,
  d1: Database,
  logs: FileSpreadsheet,
};

const QUICK_GUIDE_ICONS: Record<QuickGuideIconKind, React.ComponentType<{ className?: string }>> = {
  workflow: Workflow,
  plus: PlusCircle,
  priority: Zap,
  cancel: Ban,
  focal: UserCheck,
  approve: CheckSquare,
  queue: ListTodo,
  history: History,
  key: KeyRound,
  groups: Users,
  shield: ShieldCheck,
};

export const StageDetailPanel: React.FC<StageDetailPanelProps> = ({
  selectedNode,
  scenarios,
  activeScenario,
  onSelectScenario,
  variant = 'technical',
}) => {
  // "Ver na prática" inicia minimizado e abre apenas quando o usuário clicar
  const [isPracticeOpen, setIsPracticeOpen] = useState(false);
  const [isPracticeModalOpen, setIsPracticeModalOpen] = useState(false);

  const details = selectedNode.production;
  const isTech = variant === 'technical';
  const StageIcon = TECHNICAL_ICONS[selectedNode.id];
  const businessScenario =
    !isTech && 'tutorialSteps' in activeScenario ? activeScenario : null;

  const businessScenarios = !isTech
    ? (scenarios as BusinessScenarioWithTutorial[])
    : [];
  const focalScenarios = businessScenarios.filter((s) => s.group === 'focal');
  const devScenarios = businessScenarios.filter((s) => s.group === 'dev');

  if (isTech) {
    return (
      <aside className="h-full min-h-0 flex flex-col bg-white border border-slate-200 rounded-2xl p-4 lg:p-5 gap-4 overflow-y-auto">
        {/* Guia Rápido Técnico */}
        <div className="space-y-2.5 pb-3.5 border-b border-slate-100 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-md bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </div>
              <h3 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 truncate">
                Guia rápido
              </h3>
            </div>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-orange-50 text-orange-800 border border-orange-200 shrink-0">
              {activeScenario.methodTag}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {scenarios.map((scenario) => {
              const isActive = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => onSelectScenario(scenario.id)}
                  className={`text-left px-2.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                    isActive
                      ? 'bg-orange-600 border-orange-600 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <div className="truncate">{scenario.label}</div>
                </button>
              );
            })}
          </div>

          <p
            className="text-xs font-medium text-slate-600 leading-snug pt-0.5"
            title={activeScenario.pathTrace}
          >
            {activeScenario.pathTrace}
          </p>
        </div>

        {/* Etapa Técnica Selecionada */}
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border bg-orange-50 border-orange-200 text-orange-600">
            <StageIcon className="w-5 h-5" />
          </div>
          <p className="text-sm sm:text-[15px] font-semibold leading-snug text-slate-900">
            {details.oneLiner}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="font-display text-sm font-bold text-slate-900">Fluxo visual</div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1.25fr_auto_1fr] items-center gap-2">
            <div className="text-center px-2.5 py-3 bg-slate-50/70 border border-slate-200 rounded-xl">
              <div className="text-[11px] font-medium text-slate-500">Entra</div>
              <div className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900 leading-tight">
                {details.inputLabel}
              </div>
            </div>

            <ArrowRight
              className="w-4 h-4 text-slate-400 shrink-0 mx-auto rotate-90 sm:rotate-0"
              aria-hidden="true"
            />

            <div className="text-center px-2.5 py-3 rounded-xl border bg-orange-50/70 border-orange-300 text-orange-950">
              <div className="text-[11px] font-semibold opacity-75">Executa</div>
              <div className="mt-0.5 font-mono text-xs sm:text-[13px] font-bold truncate">
                {details.runtimePath}
              </div>
            </div>

            <ArrowRight
              className="w-4 h-4 text-slate-400 shrink-0 mx-auto rotate-90 sm:rotate-0"
              aria-hidden="true"
            />

            <div className="text-center px-2.5 py-3 bg-slate-50/70 border border-slate-200 rounded-xl">
              <div className="text-[11px] font-medium text-slate-500">Sai</div>
              <div className="mt-0.5 text-xs sm:text-sm font-semibold text-slate-900 leading-tight">
                {details.outputLabel}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 mt-auto border-t border-slate-100 flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 shrink-0 text-orange-600" />
          <p className="text-xs sm:text-sm font-medium text-slate-700">{details.ruleShort}</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="h-full min-h-0 flex flex-col gap-3 overflow-hidden">
      {/* BLOCO 1: Guia Rápido (Card principal branco com destaque para controlar o circuito) */}
      <section
        aria-label="Guia rápido"
        className="bg-white border border-slate-200 rounded-2xl p-3.5 lg:p-4 shadow-xs space-y-2.5 shrink-0"
      >
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-md bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-sm sm:text-[15px] font-bold text-slate-900 truncate">
                Guia rápido
              </h3>
            </div>
          </div>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200 shrink-0">
            {activeScenario.methodTag}
          </span>
        </div>

        <div className="space-y-2.5">
          {/* Grupo 1: Ações do Ponto Focal */}
          <div className="space-y-1">
            <div className="text-xs font-bold text-slate-800 tracking-tight">
              Ponto Focal
            </div>
            <div className="flex flex-wrap gap-1.5">
              {focalScenarios.map((scenario) => {
                const isActive = scenario.id === activeScenario.id;
                const IconComp = QUICK_GUIDE_ICONS[scenario.iconKind];
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => onSelectScenario(scenario.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                      isActive
                        ? 'bg-sky-600 border-sky-600 text-white shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    <IconComp
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-white' : 'text-slate-500'
                      }`}
                    />
                    <span>{scenario.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grupo 2: Ações do Desenvolvedor */}
          <div className="space-y-1">
            <div className="text-xs font-bold text-slate-800 tracking-tight">
              Desenvolvedor
            </div>
            <div className="flex flex-wrap gap-1.5">
              {devScenarios.map((scenario) => {
                const isActive = scenario.id === activeScenario.id;
                const IconComp = QUICK_GUIDE_ICONS[scenario.iconKind];
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => onSelectScenario(scenario.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                      isActive
                        ? 'bg-sky-600 border-sky-600 text-white shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    <IconComp
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-white' : 'text-slate-500'
                      }`}
                    />
                    <span>{scenario.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p
          className="text-xs font-medium text-slate-600 leading-snug pt-0.5"
          title={activeScenario.pathTrace}
        >
          {activeScenario.pathTrace}
        </p>
      </section>

      {/* BLOCO 2: Ver na prática (Container separado em tom ardósia, claramente um simulador/portal) */}
      {businessScenario &&
        (isPracticeOpen ? (
          <section
            aria-label="Simulado do portal ADM&CO"
            className="flex-1 min-h-0 flex flex-col bg-slate-100/90 border border-slate-300/80 rounded-2xl p-2 gap-1.5"
          >
            {/* Moldura externa deixando claro que é um portal simulado */}
            <div className="shrink-0 flex items-center justify-between gap-2 px-2 py-0.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <Monitor className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span className="text-[11px] font-bold text-slate-600 truncate">
                  Simulação de tela · Portal ADM&amp;CO
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPracticeModalOpen(true)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-[11px] font-semibold text-slate-700 cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>Ampliar</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPracticeOpen(false)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 hover:bg-slate-50 text-[11px] font-semibold text-slate-700 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  <span>Fechar</span>
                </button>
              </div>
            </div>

            <PracticalTutorialPreview
              steps={businessScenario.tutorialSteps}
              scenarioId={businessScenario.id}
            />

            {isPracticeModalOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Simulação ampliada do Portal ADM&CO"
                className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
              >
                <div className="w-full max-w-6xl h-[86vh] flex flex-col bg-slate-100 border border-slate-300 rounded-2xl p-3 gap-2 shadow-xl">
                  <div className="flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <Monitor className="w-4 h-4 text-slate-600" />
                      <span className="text-xs font-bold text-slate-800">
                        Simulação de tela · Gerenciador de Tarefas - ADM&amp;CO ({activeScenario.label})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPracticeModalOpen(false)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Fechar</span>
                    </button>
                  </div>
                  <PracticalTutorialPreview
                    steps={businessScenario.tutorialSteps}
                    scenarioId={businessScenario.id}
                    expanded
                  />
                </div>
              </div>
            )}
          </section>
        ) : (
          <button
            type="button"
            aria-expanded={false}
            onClick={() => setIsPracticeOpen(true)}
            className="w-full shrink-0 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border border-dashed border-slate-300 bg-slate-100/70 hover:bg-sky-50/50 hover:border-sky-300 text-slate-800 transition-colors cursor-pointer group"
          >
            <div className="flex items-center gap-3 min-w-0 text-left">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-600 group-hover:text-sky-600 group-hover:border-sky-200 shrink-0">
                <AppWindow className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-xs sm:text-[13px] font-bold text-slate-800">
                  Ver na prática · Simulação de tela
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  Abrir prévia do portal ADM&amp;CO para {activeScenario.label}
                </div>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 group-hover:text-sky-700 group-hover:border-sky-300 shrink-0">
              <span>Simular tela</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>
        ))}
    </aside>
  );
};
