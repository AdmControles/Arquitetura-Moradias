import React, { useEffect, useState } from 'react';
import {
  Archive,
  ArrowRight,
  ArrowUpDown,
  Ban,
  BellRing,
  Calendar,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  Eye,
  FileEdit,
  History,
  Info,
  KeyRound,
  LayoutGrid,
  ListChecks,
  Lock,
  LogOut,
  PanelLeftClose,
  Paperclip,
  Plus,
  RotateCcw,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  User,
  UserCheck,
  UserCircle2,
  Users,
  Wrench,
} from 'lucide-react';
import { TutorialScreenKind, TutorialStep } from '../data/businessArchitectureData';

interface PracticalTutorialPreviewProps {
  steps: TutorialStep[];
  scenarioId: string;
  expanded?: boolean;
}

type SidebarItemId =
  | 'abrir-forms'
  | 'gerenciador'
  | 'minhas-solicitacoes'
  | 'desenvolvedor'
  | 'logs'
  | 'configuracoes';

const DEVELOPERS = [
  'Miguel Marques',
  'Ramon Pacheco',
  'Gabriel Maciel',
  'Guilherme Pardo',
] as const;

const FORM_STEPS = [
  'Solicitante e Responsáveis',
  'Painel e Categoria',
  'Especificação',
  'Anexos e Envio',
] as const;

const DEMAND_TYPES = ['Novo indicador', 'Correção', 'Melhoria'] as const;

function getSidebarMeta(screenKind: TutorialScreenKind): {
  activeNav: SidebarItemId;
  breadcrumb: string;
  accessRole: 'Ponto Focal' | 'KeyUser' | 'Dev';
  showConfigLock: boolean;
} {
  switch (screenKind) {
    case 'abrir-forms':
      return {
        activeNav: 'abrir-forms',
        breadcrumb: 'Abrir Forms',
        accessRole: 'Dev',
        showConfigLock: true,
      };
    case 'gerenciador':
    case 'muda-prioridade':
    case 'cancela-demanda':
      return {
        activeNav: 'gerenciador',
        breadcrumb: 'Gerenciador',
        accessRole: 'KeyUser',
        showConfigLock: false,
      };
    case 'minhas-solicitacoes':
      return {
        activeNav: 'minhas-solicitacoes',
        breadcrumb: 'Minhas Solicitações',
        accessRole: 'Ponto Focal',
        showConfigLock: true,
      };
    case 'notificacao-dev':
    case 'visao-dev-aprova':
    case 'dev-muda-focal':
      return {
        activeNav: 'desenvolvedor',
        breadcrumb: 'Desenvolvedor',
        accessRole: 'Dev',
        showConfigLock: false,
      };
    case 'historico-painel':
      return {
        activeNav: 'logs',
        breadcrumb: 'Logs de Demanda',
        accessRole: 'Dev',
        showConfigLock: false,
      };
    case 'config-mudar-senha':
    case 'config-grupos-acessos':
    case 'config-senha-portal':
      return {
        activeNav: 'configuracoes',
        breadcrumb: 'Configurações',
        accessRole: 'Dev',
        showConfigLock: false,
      };
  }
}

export const PracticalTutorialPreview: React.FC<PracticalTutorialPreviewProps> = ({
  steps,
  scenarioId,
  expanded = false,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [formSubStep, setFormSubStep] = useState<0 | 1 | 2 | 3>(0);
  const [selectedDev, setSelectedDev] = useState<(typeof DEVELOPERS)[number]>('Miguel Marques');
  const [selectedDemandType, setSelectedDemandType] =
    useState<(typeof DEMAND_TYPES)[number]>('Novo indicador');
  const [priorityAdjusted, setPriorityAdjusted] = useState(false);
  const [adjustPanelOpen, setAdjustPanelOpen] = useState(false);
  const [selectedAccessGroup, setSelectedAccessGroup] = useState<'Ponto Focal' | 'KeyUser' | 'Dev'>(
    'KeyUser'
  );
  const [groups, setGroups] = useState([
    { name: 'Pessoas e Segurança', level: 'Ponto Focal' },
    { name: 'ADM&CO Gestão', level: 'KeyUser' },
    { name: 'Engenharia BI', level: 'Dev' },
  ]);
  const [newGroupName, setNewGroupName] = useState('Financeiro & Controladoria');
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);

  useEffect(() => {
    setActiveStepIndex(0);
    setFormSubStep(0);
    setPriorityAdjusted(false);
    setAdjustPanelOpen(scenarioId === 'biz-priority' || scenarioId === 'biz-cancel');
    setSavedFeedback(null);
  }, [scenarioId]);

  const safeIndex = Math.min(activeStepIndex, Math.max(0, steps.length - 1));
  const currentStep = steps[safeIndex] ?? steps[0];

  const handleNextStep = () => {
    if (steps.length > 1) {
      setActiveStepIndex((prev) => (prev + 1) % steps.length);
      setFormSubStep(0);
    }
  };

  if (!currentStep) return null;

  const { activeNav, breadcrumb, accessRole, showConfigLock } = getSidebarMeta(
    currentStep.screenKind
  );

  const focalItems: {
    id: SidebarItemId;
    label: string;
    sub: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'abrir-forms',
      label: 'Abrir Forms',
      sub: 'Novo indicador ou melhoria',
      icon: FileEdit,
    },
    {
      id: 'gerenciador',
      label: 'Gerenciador',
      sub: 'Painel principal de demandas',
      icon: LayoutGrid,
    },
    {
      id: 'minhas-solicitacoes',
      label: 'Minhas Solicitações',
      sub: 'Relembre o que você pediu',
      icon: ListChecks,
    },
  ];

  const devItems: {
    id: SidebarItemId;
    label: string;
    sub: string;
    icon: React.ComponentType<{ className?: string }>;
    locked?: boolean;
  }[] = [
    {
      id: 'desenvolvedor',
      label: 'Desenvolvedor',
      sub: 'Categorias e aprovações',
      icon: Wrench,
    },
    {
      id: 'logs',
      label: 'Logs de Demanda',
      sub: 'Histórico, edição e exclusão',
      icon: History,
    },
    {
      id: 'configuracoes',
      label: 'Configurações',
      sub: 'Senhas e desenvolvedores',
      icon: Settings,
      locked: showConfigLock,
    },
  ];

  const handleSidebarClick = (itemId: SidebarItemId) => {
    const matchIndex = steps.findIndex((s) => getSidebarMeta(s.screenKind).activeNav === itemId);
    if (matchIndex !== -1) {
      setActiveStepIndex(matchIndex);
      setFormSubStep(0);
    }
  };

  const isGerenciadorScreen =
    currentStep.screenKind === 'gerenciador' ||
    currentStep.screenKind === 'muda-prioridade' ||
    currentStep.screenKind === 'cancela-demanda';

  const handleAddGroup = () => {
    const trimmed = newGroupName.trim();
    if (!trimmed) return;
    setGroups((prev) => [...prev, { name: trimmed, level: selectedAccessGroup }]);
    setNewGroupName('');
    setSavedFeedback('Grupo adicionado com sucesso');
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs">
      {/* Real ADM&CO Application Shell Replica */}
      <div className="flex-1 min-h-0 flex bg-[#F4F7FB] overflow-hidden">
        {/* Left Main Navigation Sidebar (Fidelidade 1:1 ao original) */}
        <div
          className={`hidden sm:flex shrink-0 bg-white border-r border-slate-200 flex-col justify-between select-none ${
            expanded ? 'w-[196px] p-3' : 'w-[136px] xl:w-[148px] p-2'
          }`}
        >
          <div className="space-y-2.5 overflow-y-auto">
            {/* MENU Header + Square Collapse Box */}
            <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-100">
              <span
                className={`font-bold tracking-wider text-slate-700 ${
                  expanded ? 'text-[11px]' : 'text-[9.5px]'
                }`}
              >
                MENU
              </span>
              <span className="p-1 rounded-md border border-slate-200 bg-white text-slate-500">
                <PanelLeftClose className="w-3 h-3" />
              </span>
            </div>

            {/* Ponto Focal Group */}
            <div className="space-y-1">
              <div
                className={`px-1.5 font-semibold text-slate-700 ${
                  expanded ? 'text-[10.5px] mb-1.5' : 'text-[9px]'
                }`}
              >
                Ponto Focal
              </div>
              {focalItems.map((item) => {
                const IconComp = item.icon;
                const isActive = activeNav === item.id;
                const isHighlightedInactive =
                  !isActive && item.id === 'abrir-forms' && activeNav === 'gerenciador';
                const hasStep = steps.some(
                  (s) => getSidebarMeta(s.screenKind).activeNav === item.id
                );
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSidebarClick(item.id)}
                    className={`w-full text-left flex items-start gap-2 rounded-xl transition-colors ${
                      expanded ? 'px-2.5 py-2' : 'px-2 py-1.5'
                    } ${hasStep ? 'cursor-pointer' : 'cursor-default'} ${
                      isActive
                        ? 'bg-[#0D274D] text-white'
                        : isHighlightedInactive
                          ? 'bg-[#F1F5FD] border border-[#DCE6F7] text-[#0D274D]'
                          : hasStep
                            ? 'text-slate-700 hover:bg-slate-100'
                            : 'text-slate-600'
                    }`}
                  >
                    <IconComp
                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                        isActive
                          ? 'text-white'
                          : isHighlightedInactive
                            ? 'text-[#3B629B]'
                            : 'text-slate-500'
                      }`}
                    />
                    <div className="min-w-0 leading-tight">
                      <div
                        className={`font-semibold truncate ${
                          expanded ? 'text-[11.5px]' : 'text-[10px]'
                        }`}
                      >
                        {item.label}
                      </div>
                      <div
                        className={`truncate ${expanded ? 'text-[9.5px]' : 'text-[8px]'} ${
                          isActive ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {item.sub}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Desenvolvedor Group (com linha horizontal ao lado do título, igual ao original) */}
            <div className="space-y-1 pt-1.5">
              <div className="flex items-center gap-2 px-1.5">
                <span
                  className={`font-semibold text-slate-600 whitespace-nowrap ${
                    expanded ? 'text-[10.5px]' : 'text-[9px]'
                  }`}
                >
                  Desenvolvedor
                </span>
                <div className="h-px flex-1 bg-slate-200" />
              </div>
              {devItems.map((item) => {
                const IconComp = item.icon;
                const isActive = activeNav === item.id;
                const hasStep = steps.some(
                  (s) => getSidebarMeta(s.screenKind).activeNav === item.id
                );
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSidebarClick(item.id)}
                    className={`w-full text-left flex items-start gap-2 rounded-xl transition-colors ${
                      expanded ? 'px-2.5 py-2' : 'px-2 py-1.5'
                    } ${hasStep ? 'cursor-pointer' : 'cursor-default'} ${
                      isActive
                        ? 'bg-[#0D274D] text-white'
                        : hasStep
                          ? 'text-slate-700 hover:bg-slate-100'
                          : 'text-slate-600'
                    }`}
                  >
                    <IconComp
                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                        isActive ? 'text-white' : 'text-slate-500'
                      }`}
                    />
                    <div className="min-w-0 flex-1 leading-tight">
                      <div
                        className={`font-semibold truncate ${
                          expanded ? 'text-[11.5px]' : 'text-[10px]'
                        }`}
                      >
                        {item.label}
                      </div>
                      <div
                        className={`truncate ${expanded ? 'text-[9.5px]' : 'text-[8px]'} ${
                          isActive ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {item.sub}
                      </div>
                    </div>
                    {item.locked && <Lock className="w-3 h-3 text-slate-400 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="pt-2 mt-2 border-t border-slate-200 space-y-1.5 px-1">
            <div
              className={`flex items-center gap-1.5 text-slate-600 font-medium ${
                expanded ? 'text-[10.5px]' : 'text-[9px]'
              }`}
            >
              <UserCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">Acesso: {accessRole}</span>
            </div>
            <div
              className={`flex items-center gap-1.5 text-slate-700 font-semibold ${
                expanded ? 'text-[11px]' : 'text-[9.5px]'
              }`}
            >
              <LogOut className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Trocar acesso</span>
            </div>
          </div>
        </div>

        {/* Right Main Area */}
        <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
          {/* Top Breadcrumb Header (Fidelidade 1:1) */}
          <div className="shrink-0 bg-white border-b border-slate-200 px-3.5 py-2 flex items-center justify-between gap-2">
            <div className={`truncate min-w-0 ${expanded ? 'text-xs' : 'text-[10px] sm:text-[11px]'}`}>
              <span className="text-slate-500 font-medium">Gerenciador de Tarefas - ADM&amp;CO</span>
              <span className="text-slate-400 mx-1.5">/</span>
              <span className="font-bold text-[#0D274D]">{breadcrumb}</span>
            </div>
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[9.5px] font-semibold text-slate-700 shrink-0">
              <Sun className="w-3 h-3 text-slate-500" />
              <span>Claro · Gelo</span>
            </div>
          </div>

          {/* Main Content Body + Versão 1.7 stamp */}
          <div className="flex-1 min-h-0 flex overflow-hidden">
            {/* GERENCIADOR SCREEN: Possui a 2ª coluna vertical DESENVOLVEDORES à esquerda, exatamente como o original! */}
            {isGerenciadorScreen ? (
              <div className="flex-1 min-w-0 flex overflow-hidden">
                {/* Second Vertical Sidebar: DESENVOLVEDORES */}
                <div
                  className={`hidden md:flex shrink-0 bg-white border-r border-slate-200 flex-col p-2 gap-2 ${
                    expanded ? 'w-[168px] p-2.5' : 'w-[116px]'
                  }`}
                >
                  <div className="flex items-center justify-between px-1 py-0.5">
                    <span
                      className={`font-bold tracking-wider text-slate-500 truncate ${
                        expanded ? 'text-[10px]' : 'text-[8.5px]'
                      }`}
                    >
                      DESENVOLVEDORES
                    </span>
                    <span className="p-0.5 rounded border border-slate-200 text-slate-400 shrink-0">
                      <PanelLeftClose className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <div className="space-y-1">
                    {DEVELOPERS.map((dev) => {
                      const active = selectedDev === dev;
                      return (
                        <button
                          key={dev}
                          type="button"
                          onClick={() => setSelectedDev(dev)}
                          className={`w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer text-left ${
                            expanded ? 'text-[11px] py-2' : 'text-[9.5px]'
                          } ${
                            active
                              ? 'bg-[#0D274D] text-white'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <User
                            className={`w-3 h-3 shrink-0 ${
                              active ? 'text-white' : 'text-slate-400'
                            }`}
                          />
                          <span className="truncate">{dev}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Gerenciador Table & Toolbar Area */}
                <div className="flex-1 min-w-0 flex flex-col justify-between overflow-y-auto p-2.5 sm:p-3 gap-2">
                  <div className="space-y-2">
                    {/* Mobile/Compact Dev Selector when md sidebar hidden */}
                    <div className="flex md:hidden flex-wrap items-center gap-1 bg-white border border-slate-200 rounded-lg p-1.5">
                      {DEVELOPERS.map((dev) => (
                        <button
                          key={dev}
                          type="button"
                          onClick={() => setSelectedDev(dev)}
                          className={`px-2 py-1 rounded text-[9.5px] font-semibold cursor-pointer ${
                            selectedDev === dev
                              ? 'bg-[#0D274D] text-white'
                              : 'bg-slate-50 text-slate-700'
                          }`}
                        >
                          {dev}
                        </button>
                      ))}
                    </div>

                    {/* Exact Gerenciador Top Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[9.5px] font-semibold text-slate-700 whitespace-nowrap">
                          <Archive className="w-3 h-3 text-slate-500" />
                          <span>Encerrados</span>
                          <span className="text-slate-400">(0)</span>
                        </span>
                        <span className="inline-flex items-center rounded-lg bg-white border border-slate-200 text-[9.5px] font-semibold text-slate-700 whitespace-nowrap overflow-hidden">
                          <span className="px-2 py-1">Concluídos nos 30 dias</span>
                          <span className="px-1.5 py-1 border-l border-slate-200 bg-slate-50/70">
                            <Calendar className="w-3 h-3 text-slate-500" />
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setAdjustPanelOpen((prev) => !prev)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[9.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            currentStep.screenKind === 'muda-prioridade' ||
                            currentStep.screenKind === 'cancela-demanda' ||
                            adjustPanelOpen
                              ? 'bg-[#0D274D] border-[#0D274D] text-white'
                              : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                          }`}
                        >
                          <SlidersHorizontal className="w-3 h-3" />
                          <span>Ajustar Prioridade / Status</span>
                        </button>
                        <span className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500">
                          <RotateCcw className="w-3 h-3" />
                        </span>
                        <span className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500">
                          <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>

                    {/* Interactive Adjustment Drawer */}
                    {(adjustPanelOpen ||
                      currentStep.screenKind === 'muda-prioridade' ||
                      currentStep.screenKind === 'cancela-demanda') && (
                      <div className="p-2 rounded-lg bg-white border border-sky-300 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                        {currentStep.screenKind === 'cancela-demanda' ? (
                          <>
                            <div className="flex items-center gap-1.5 text-slate-800">
                              <Ban className="w-3.5 h-3.5 text-red-600 shrink-0" />
                              <span>
                                Cancelar demanda <strong>#104</strong> de{' '}
                                <strong>{selectedDev}</strong>
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={handleNextStep}
                              className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer whitespace-nowrap"
                            >
                              Confirmar cancelamento
                            </button>
                          </>
                        ) : (
                          <>
                            <div className="flex items-center gap-1.5 text-slate-800">
                              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0D274D] shrink-0" />
                              <span>
                                Demanda <strong>#104</strong> · Prioridade:{' '}
                                <strong
                                  className={priorityAdjusted ? 'text-amber-700' : 'text-slate-900'}
                                >
                                  {priorityAdjusted ? 'Urgente' : 'Normal'}
                                </strong>
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setPriorityAdjusted((prev) => !prev)}
                                className="px-2 py-1 rounded-md bg-[#0D274D] hover:bg-[#163A6F] text-white font-semibold cursor-pointer whitespace-nowrap"
                              >
                                {priorityAdjusted ? 'Voltar Normal' : 'Mudar p/ Urgente'}
                              </button>
                              {steps.length > 1 && (
                                <button
                                  type="button"
                                  onClick={handleNextStep}
                                  className="px-2 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold cursor-pointer whitespace-nowrap"
                                >
                                  Ver aviso →
                                </button>
                              )}
                            </div>
                          </>
                        )}
                      </div>
                    )}

                    {/* Exact 11-Column #0D274D Navy Table */}
                    <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
                      <table className="w-full min-w-[600px] text-left border-collapse text-[9.5px]">
                        <thead>
                          <tr className="bg-[#0D274D] text-white">
                            {[
                              'ID',
                              'Tipo',
                              'Demanda',
                              'Categoria',
                              'Ponto Focal',
                              'Prioridade',
                              'Status',
                              'Criação',
                              'Alt. Status',
                              'Tempo',
                            ].map((col) => (
                              <th key={col} className="px-2 py-1.5 font-semibold whitespace-nowrap">
                                <span className="inline-flex items-center gap-0.5">
                                  <span>{col}</span>
                                  <ArrowUpDown className="w-2.5 h-2.5 opacity-55" />
                                </span>
                              </th>
                            ))}
                            <th className="px-2 py-1.5 font-semibold text-right whitespace-nowrap">
                              Ver
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {selectedDev === 'Gabriel Maciel' ? (
                            <tr>
                              <td
                                colSpan={11}
                                className="px-4 py-6 text-center text-slate-400 font-medium"
                              >
                                Nenhuma atividade na fila de Gabriel Maciel.
                              </td>
                            </tr>
                          ) : (
                            <tr>
                              <td className="px-2 py-2 font-mono font-bold text-slate-700 whitespace-nowrap">
                                #104
                              </td>
                              <td className="px-2 py-2 text-slate-700 whitespace-nowrap">
                                {selectedDemandType}
                              </td>
                              <td className="px-2 py-2 font-semibold text-slate-900 whitespace-nowrap">
                                Painel ADM&amp;CO
                              </td>
                              <td className="px-2 py-2 text-slate-700 whitespace-nowrap">
                                Pessoas
                              </td>
                              <td className="px-2 py-2 text-slate-700 whitespace-nowrap">
                                {scenarioId === 'biz-change-focal'
                                  ? 'Ana Paula'
                                  : 'Maria Oliveira'}
                              </td>
                              <td
                                className={`px-2 py-2 font-semibold whitespace-nowrap ${
                                  priorityAdjusted || currentStep.screenKind === 'muda-prioridade'
                                    ? 'text-amber-700'
                                    : 'text-slate-700'
                                }`}
                              >
                                {priorityAdjusted ? 'Urgente' : 'Normal'}
                              </td>
                              <td
                                className={`px-2 py-2 font-semibold whitespace-nowrap ${
                                  currentStep.screenKind === 'cancela-demanda'
                                    ? 'text-red-700'
                                    : 'text-[#0D274D]'
                                }`}
                              >
                                {currentStep.screenKind === 'cancela-demanda'
                                  ? 'Cancelando'
                                  : 'Na fila'}
                              </td>
                              <td className="px-2 py-2 text-slate-500 whitespace-nowrap">09/12</td>
                              <td className="px-2 py-2 text-slate-500 whitespace-nowrap">09/12</td>
                              <td className="px-2 py-2 text-slate-500 whitespace-nowrap">1d</td>
                              <td className="px-2 py-2 text-right text-slate-500">
                                <Eye className="w-3.5 h-3.5 inline" />
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Versão stamp matching real screenshot */}
                  <div className="text-right text-[8.5px] text-slate-400 pt-1">
                    Versão 1.7 · Publicada em 09/12/2026 às 08:54
                  </div>
                </div>
              </div>
            ) : (
              /* ALL OTHER SCREENS */
              <div className="flex-1 min-w-0 flex flex-col justify-between overflow-y-auto p-2.5 sm:p-3 gap-2">
                <div>
                  {/* 1. ABRIR FORMS (Fidelidade 1:1 ao screenshot image_4c71e75f.png) */}
                  {currentStep.screenKind === 'abrir-forms' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                      <p className="text-[10.5px] text-slate-600">
                        Preencha etapa por etapa para solicitar um novo indicador, melhoria ou
                        manutenção.
                      </p>

                      {/* 4-Step Cards */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {FORM_STEPS.map((label, idx) => {
                          const isActive = idx === formSubStep;
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => setFormSubStep(idx as 0 | 1 | 2 | 3)}
                              className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg border text-left text-[9.5px] font-semibold transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-[#0D274D] border-[#0D274D] text-white'
                                  : 'bg-[#F8FAFC] border-slate-200 text-slate-500 hover:bg-slate-100'
                              }`}
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded flex items-center justify-center shrink-0 ${
                                  isActive ? 'bg-white' : 'bg-slate-200'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    isActive ? 'bg-[#0D274D]' : 'bg-slate-500'
                                  }`}
                                />
                              </span>
                              <span className="truncate">{label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {formSubStep === 0 && (
                        <>
                          {/* Box 1: Solicitante, Área, Focal, Gestor + texto auxiliar exato */}
                          <div className="border border-slate-200 rounded-xl p-2.5 space-y-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <div>
                                <div className="text-[9.5px] font-semibold text-slate-800 mb-0.5">
                                  Nome do Solicitante *
                                </div>
                                <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[9.5px] text-slate-400 bg-white">
                                  EX: João Silva
                                </div>
                              </div>
                              <div>
                                <div className="text-[9.5px] font-semibold text-slate-800 mb-0.5">
                                  E-mail Corporativo
                                </div>
                                <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[9.5px] text-slate-400 bg-white">
                                  joao.silva@empresa.com
                                </div>
                              </div>
                              <div>
                                <div className="text-[9.5px] font-semibold text-slate-800 mb-0.5">
                                  Área de Negócio *
                                </div>
                                <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[9.5px] font-medium text-slate-800 bg-white flex items-center justify-between">
                                  <span className="truncate">Pessoas e Segurança</span>
                                  <ChevronDown className="w-3 h-3 text-slate-500 shrink-0" />
                                </div>
                              </div>
                              <div>
                                <div className="text-[9.5px] font-semibold text-slate-800 mb-0.5">
                                  Ponto Focal para Validação *
                                </div>
                                <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[9.5px] text-slate-400 bg-white">
                                  EX: Maria Oliveira
                                </div>
                              </div>
                            </div>

                            <div>
                              <div className="text-[9.5px] font-semibold text-slate-800 mb-0.5">
                                Gestor Aprovador (Coordenador ou Gerente da Área) *
                              </div>
                              <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[9.5px] text-slate-400 bg-white">
                                EX: Carlos Pereira
                              </div>
                              <p className="mt-1 text-[8.5px] text-slate-500">
                                Informe o nome e sobrenome do coordenador ou gerente que aprova a
                                criação desta solicitação.
                              </p>
                            </div>
                          </div>

                          {/* Box 2: Escolha o Desenvolvedor Responsável */}
                          <div className="border border-slate-200 rounded-xl p-2.5 space-y-1.5">
                            <div className="text-[9.5px] font-semibold text-slate-800">
                              Escolha o Desenvolvedor Responsável *
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                              {DEVELOPERS.map((dev) => {
                                const isSelected = selectedDev === dev;
                                return (
                                  <button
                                    key={dev}
                                    type="button"
                                    onClick={() => setSelectedDev(dev)}
                                    className={`px-2 py-2 rounded-lg border text-[9.5px] font-semibold text-center truncate transition-colors cursor-pointer ${
                                      isSelected
                                        ? 'bg-[#0D274D] border-[#0D274D] text-white'
                                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                                    }`}
                                  >
                                    {dev}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Bottom Divider + CTA */}
                          <div className="pt-2 border-t border-slate-100 flex justify-end">
                            <button
                              type="button"
                              onClick={() => setFormSubStep(1)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white text-[10px] font-semibold transition-colors cursor-pointer"
                            >
                              <span>Continuar para Painel e Categoria</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </>
                      )}

                      {formSubStep === 1 && (
                        <div className="border border-slate-200 rounded-xl p-2.5 space-y-2.5">
                          <div>
                            <div className="text-[9.5px] font-semibold text-slate-800 mb-1">
                              Tipo de Solicitação (Novos, correções ou melhorias) *
                            </div>
                            <div className="grid grid-cols-3 gap-1.5">
                              {DEMAND_TYPES.map((type) => {
                                const active = selectedDemandType === type;
                                return (
                                  <button
                                    key={type}
                                    type="button"
                                    onClick={() => setSelectedDemandType(type)}
                                    className={`py-1.5 px-2 rounded-lg border text-[10px] font-semibold transition-colors cursor-pointer ${
                                      active
                                        ? 'bg-[#0D274D] border-[#0D274D] text-white'
                                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                                    }`}
                                  >
                                    {type}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[9.5px]">
                            <div>
                              <div className="font-semibold text-slate-800 mb-0.5">Painel *</div>
                              <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800">
                                Painel Operacional ADM&amp;CO
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-slate-800 mb-0.5">Categoria *</div>
                              <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800">
                                Indicadores de Pessoas
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => setFormSubStep(0)}
                              className="text-[10px] font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                            >
                              ← Voltar
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormSubStep(2)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white text-[10px] font-semibold transition-colors cursor-pointer"
                            >
                              <span>Continuar para Especificação</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      )}

                      {formSubStep === 2 && (
                        <div className="border border-slate-200 rounded-xl p-2.5 space-y-2">
                          <div className="text-[9.5px] font-semibold text-slate-800">
                            Especificação da Demanda ({selectedDemandType})
                          </div>
                          <div className="px-2.5 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC] text-[9.5px] text-slate-700">
                            Título: Novo indicador de presença · Regra: consolidar dados mensais por
                            área.
                          </div>
                          <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => setFormSubStep(1)}
                              className="text-[10px] font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                            >
                              ← Voltar
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormSubStep(3)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white text-[10px] font-semibold transition-colors cursor-pointer"
                            >
                              <span>Continuar para Anexos e Envio</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      )}

                      {formSubStep === 3 && (
                        <div className="border border-slate-200 rounded-xl p-2.5 space-y-2">
                          <div className="flex items-center gap-1.5 text-[9.5px] font-semibold text-slate-800">
                            <Paperclip className="w-3.5 h-3.5 text-[#0D274D]" />
                            <span>Anexos e Confirmação Final</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-[9.5px] text-slate-700">
                            Tipo: <strong>{selectedDemandType}</strong> · Dev:{' '}
                            <strong>{selectedDev}</strong> · Pronto para entrar na fila do
                            Gerenciador.
                          </div>
                          <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => setFormSubStep(2)}
                              className="text-[10px] font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                            >
                              ← Voltar
                            </button>
                            <button
                              type="button"
                              onClick={handleNextStep}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white text-[10px] font-semibold transition-colors cursor-pointer"
                            >
                              <span>Enviar Solicitação</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* MINHAS SOLICITAÇÕES */}
                  {currentStep.screenKind === 'minhas-solicitacoes' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D274D]">
                          <ListChecks className="w-3.5 h-3.5 text-[#0D274D]" />
                          <span>Minhas Solicitações · Relembre o que você pediu</span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500">Ponto Focal</span>
                      </div>

                      <div className="border border-slate-200 rounded-lg overflow-hidden text-[10px]">
                        <div className="grid grid-cols-[1.4fr_1fr_0.8fr] px-2.5 py-1.5 bg-[#0D274D] text-white font-semibold">
                          <span>Solicitação</span>
                          <span>Dev Responsável</span>
                          <span className="text-right">Status</span>
                        </div>
                        <div className="divide-y divide-slate-100">
                          <div className="grid grid-cols-[1.4fr_1fr_0.8fr] px-2.5 py-2 items-center">
                            <span className="font-semibold text-slate-900 truncate">
                              #104 · {selectedDemandType}
                            </span>
                            <span className="text-slate-600 truncate">{selectedDev}</span>
                            <span className="font-semibold text-[#0D274D] text-right">Na fila</span>
                          </div>
                          <div className="grid grid-cols-[1.4fr_1fr_0.8fr] px-2.5 py-2 items-center bg-slate-50/40">
                            <span className="font-semibold text-slate-900 truncate">
                              #103 · Melhoria
                            </span>
                            <span className="text-slate-600 truncate">Ramon Pacheco</span>
                            <span className="font-semibold text-emerald-700 text-right">
                              Aprovado
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* NOTIFICAÇÃO PARA O DEV */}
                  {currentStep.screenKind === 'notificacao-dev' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D274D]">
                          <BellRing className="w-3.5 h-3.5 text-[#0D274D]" />
                          <span>Categorias e aprovações · Notificação</span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500">Chega ao Dev</span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[#F1F5FD] border border-[#DCE6F7] text-[10.5px]">
                        <div>
                          <div className="font-bold text-[#0D274D]">
                            O Ponto Focal alterou a demanda #104
                          </div>
                          <div className="text-slate-700">
                            Visualize os detalhes e aprove na aba Desenvolvedor.
                          </div>
                        </div>
                        {steps.length > 1 && (
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white text-[10px] font-semibold cursor-pointer whitespace-nowrap"
                          >
                            <span>Abrir</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* VISÃO DO DEV (Apenas aprova) */}
                  {currentStep.screenKind === 'visao-dev-aprova' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D274D]">
                          <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Aprovação do Desenvolvedor</span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500">Acesso: Dev</span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-[10.5px]">
                        <div>
                          <div className="font-bold text-slate-900">
                            Demanda #104 · Painel ADM&amp;CO
                          </div>
                          <div className="text-slate-600">
                            Focal: Maria Oliveira · Dev: {selectedDev}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="px-3 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white text-[10px] font-semibold cursor-pointer whitespace-nowrap"
                        >
                          Aprovar
                        </button>
                      </div>
                    </div>
                  )}

                  {/* DEV MUDA PONTO FOCAL */}
                  {currentStep.screenKind === 'dev-muda-focal' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D274D]">
                          <UserCheck className="w-3.5 h-3.5 text-[#0D274D]" />
                          <span>Alterar Ponto Focal para Validação</span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500">Acesso: Dev</span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-[10.5px]">
                        <div>
                          <div className="text-slate-500">Focal atual</div>
                          <div className="font-semibold text-slate-800">Maria Oliveira</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                        <div>
                          <div className="text-[#0D274D] font-semibold">Novo Focal</div>
                          <div className="font-bold text-slate-900">Ana Paula</div>
                        </div>
                        {steps.length > 1 && (
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="px-2.5 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white text-[10px] font-semibold cursor-pointer whitespace-nowrap"
                          >
                            Atualizar Gerenciador
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* LOGS DE DEMANDA */}
                  {currentStep.screenKind === 'historico-painel' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D274D]">
                          <History className="w-3.5 h-3.5 text-[#0D274D]" />
                          <span>Logs de Demanda</span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500">
                          Histórico, edição e exclusão
                        </span>
                      </div>

                      <div className="border border-slate-200 rounded-lg overflow-hidden text-[10px]">
                        <div className="grid grid-cols-[0.9fr_1.3fr] px-2.5 py-1.5 bg-[#0D274D] text-white font-semibold">
                          <span>Origem</span>
                          <span>Registro</span>
                        </div>
                        <div className="divide-y divide-slate-100">
                          <div className="grid grid-cols-[0.9fr_1.3fr] px-2.5 py-1.5">
                            <span className="font-semibold text-slate-900">Abrir Forms</span>
                            <span className="text-slate-600">Focal cadastrou #104</span>
                          </div>
                          <div className="grid grid-cols-[0.9fr_1.3fr] px-2.5 py-1.5 bg-slate-50/40">
                            <span className="font-semibold text-slate-900">Gerenciador</span>
                            <span className="text-slate-600">Prioridade ajustada</span>
                          </div>
                          <div className="grid grid-cols-[0.9fr_1.3fr] px-2.5 py-1.5">
                            <span className="font-semibold text-slate-900">Desenvolvedor</span>
                            <span className="text-emerald-700 font-semibold">
                              Visualizou e aprovou
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CONFIGURAÇÕES: MUDAR SENHA */}
                  {currentStep.screenKind === 'config-mudar-senha' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D274D]">
                          <KeyRound className="w-3.5 h-3.5 text-[#0D274D]" />
                          <span>Senhas e Desenvolvedores · Mudar Senha</span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500">Ação do Dev</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                        <div>
                          <div className="font-semibold text-slate-700 mb-0.5">Usuário / Perfil</div>
                          <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] font-semibold text-slate-900 truncate">
                            {selectedDev} (Dev)
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-slate-700 mb-0.5">Senha Atual</div>
                          <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-400">
                            ••••••••
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-slate-700 mb-0.5">Nova Senha</div>
                          <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-400">
                            Digite a nova senha
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-slate-700 mb-0.5">Confirmar Senha</div>
                          <div className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-400">
                            Repita a nova senha
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                        <span className="text-[10px] font-semibold text-emerald-700">
                          {savedFeedback ?? ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSavedFeedback('Senha atualizada com sucesso')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white text-[10px] font-semibold cursor-pointer"
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Salvar nova senha</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* CONFIGURAÇÕES: ADICIONAR GRUPOS E ACESSOS */}
                  {currentStep.screenKind === 'config-grupos-acessos' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D274D]">
                          <Users className="w-3.5 h-3.5 text-[#0D274D]" />
                          <span>Adicionar Grupos e Acessos</span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500">Ação do Dev</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                        <input
                          type="text"
                          value={newGroupName}
                          onChange={(e) => setNewGroupName(e.target.value)}
                          placeholder="Nome do grupo ou área"
                          aria-label="Nome do grupo ou área"
                          className="flex-1 min-w-[110px] px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-800 bg-white"
                        />
                        <select
                          value={selectedAccessGroup}
                          onChange={(e) =>
                            setSelectedAccessGroup(
                              e.target.value as 'Ponto Focal' | 'KeyUser' | 'Dev'
                            )
                          }
                          aria-label="Nível de acesso"
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-800 bg-white font-semibold"
                        >
                          <option value="Ponto Focal">Ponto Focal</option>
                          <option value="KeyUser">KeyUser</option>
                          <option value="Dev">Dev</option>
                        </select>
                        <button
                          type="button"
                          onClick={handleAddGroup}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white font-semibold cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Adicionar</span>
                        </button>
                      </div>

                      <div className="border border-slate-200 rounded-lg overflow-hidden text-[10px]">
                        <div className="grid grid-cols-[1.4fr_0.8fr] px-2.5 py-1.5 bg-[#0D274D] text-white font-semibold">
                          <span>Grupo / Área</span>
                          <span className="text-right">Acesso</span>
                        </div>
                        <div className="divide-y divide-slate-100">
                          {groups.map((grp, idx) => (
                            <div
                              key={`${grp.name}-${idx}`}
                              className="grid grid-cols-[1.4fr_0.8fr] px-2.5 py-1.5"
                            >
                              <span className="font-semibold text-slate-900 truncate">
                                {grp.name}
                              </span>
                              <span className="font-semibold text-[#0D274D] text-right">
                                {grp.level}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CONFIGURAÇÕES: SENHA DO PORTAL */}
                  {currentStep.screenKind === 'config-senha-portal' && (
                    <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0D274D]">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#0D274D]" />
                          <span>Senha do Portal · Controle de Acesso</span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-500">Ação do Dev</span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-2 text-[10px]">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="font-semibold text-slate-700">Perfil:</span>
                          <div className="flex items-center gap-1">
                            {(['Ponto Focal', 'KeyUser', 'Dev'] as const).map((role) => (
                              <button
                                key={role}
                                type="button"
                                onClick={() => setSelectedAccessGroup(role)}
                                className={`px-2 py-1 rounded-md border font-semibold cursor-pointer ${
                                  selectedAccessGroup === role
                                    ? 'bg-[#0D274D] border-[#0D274D] text-white'
                                    : 'bg-white border-slate-200 text-slate-700'
                                }`}
                              >
                                {role}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <div className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 flex items-center gap-1.5">
                            <Lock className="w-3 h-3 text-slate-400 shrink-0" />
                            <span className="truncate">Senha do Portal ({selectedAccessGroup})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setSavedFeedback(`Acesso ${selectedAccessGroup} validado`)
                            }
                            className="px-3 py-1.5 rounded-lg bg-[#0D274D] hover:bg-[#163A6F] text-white font-semibold cursor-pointer whitespace-nowrap"
                          >
                            Desbloquear
                          </button>
                        </div>

                        {savedFeedback && (
                          <div className="text-emerald-700 font-semibold">{savedFeedback}</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Versão stamp matching real screenshot */}
                <div className="text-right text-[8.5px] text-slate-400">
                  Versão 1.7 · Publicada em 09/12/2026 às 08:54
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rodapé com a descrição resumida e clara */}
      <div className="shrink-0 bg-slate-50 border-t border-slate-200 px-3 py-2 flex items-center justify-between gap-3">
        <p className="text-[11.5px] font-medium text-slate-800 leading-snug">
          {currentStep.footerDescription}
        </p>
        {steps.length > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10.5px] font-mono font-semibold text-slate-500">
              {safeIndex + 1}/{steps.length}
            </span>
            <button
              type="button"
              onClick={handleNextStep}
              className="text-xs font-bold text-[#0D274D] hover:underline whitespace-nowrap cursor-pointer"
            >
              Próximo →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
