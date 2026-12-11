import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  Ban,
  Check,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Laptop,
  Monitor,
  ServerCog,
  ShieldCheck,
} from 'lucide-react';
import {
  ARCHITECTURE_NODES,
  NodeId,
} from '../data/architectureData';

interface ViewSharedProps {
  selectedNodeId: NodeId;
  onSelectNodeAndOpenCircle: (id: NodeId) => void;
}

const LINEAR_FLOW_STEPS: {
  nodeId: NodeId;
  title: string;
  caption: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { nodeId: 'github', title: 'GitHub', caption: 'Início', icon: GitBranch },
  { nodeId: 'pages', title: 'Cloudflare Pages', caption: 'Frontend', icon: Globe },
  { nodeId: 'browser', title: 'Navegador', caption: 'Interface', icon: Monitor },
  { nodeId: 'functions', title: 'API (/api/*)', caption: 'Pages Functions', icon: ServerCog },
  { nodeId: 'd1', title: 'Cloudflare D1', caption: 'Banco SQL', icon: Database },
];

export const FlowAndSecurityView: React.FC<ViewSharedProps> = ({
  selectedNodeId,
  onSelectNodeAndOpenCircle,
}) => {
  return (
    <div className="h-full flex flex-col justify-center gap-6">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Fluxo Linear e Regra de Acesso
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          GitHub → Cloudflare Pages → API (/api/*) → Cloudflare D1. Clique em qualquer bloco para ver no círculo.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-stretch">
          {LINEAR_FLOW_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isSelected = selectedNodeId === step.nodeId;
            const nodeMeta = ARCHITECTURE_NODES.find((n) => n.id === step.nodeId);
            const runtimeLabel = nodeMeta?.production.runtimePath;

            return (
              <div key={step.nodeId} className="relative flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectNodeAndOpenCircle(step.nodeId)}
                  className={`w-full h-full text-left p-4 rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-orange-50/70 border-orange-300'
                      : 'bg-slate-50/60 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className={`w-4 h-4 ${
                        isSelected ? 'text-orange-600' : 'text-slate-600'
                      }`}
                    />
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="mt-3 font-display text-sm font-bold text-slate-900">
                    {step.title}
                  </div>
                  <div className="text-xs text-slate-500">{step.caption}</div>
                  {runtimeLabel && (
                    <div className="mt-3 pt-2 border-t border-slate-200/70 font-mono text-[11px] text-slate-600 truncate">
                      {runtimeLabel}
                    </div>
                  )}
                </button>

                {index < LINEAR_FLOW_STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden md:block w-4 h-4 text-slate-300 shrink-0 -mr-1.5"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Visual Rule: Forbidden vs Allowed */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-5 border-t border-slate-100">
          <div className="p-4 rounded-xl bg-red-50/50 border border-red-200/80 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-red-700">
              <Ban className="w-4 h-4" />
              <span>Acesso direto bloqueado</span>
            </div>
            <div className="flex items-center justify-between gap-2 bg-white border border-red-200 rounded-lg px-4 py-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <Monitor className="w-4 h-4 text-slate-500" />
                <span>Navegador</span>
              </div>
              <div className="flex items-center gap-1 text-red-600 font-mono text-xs font-bold">
                <span className="border-t border-dashed border-red-300 w-8 sm:w-12" />
                <span>✕</span>
                <span className="border-t border-dashed border-red-300 w-8 sm:w-12" />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <Database className="w-4 h-4 text-slate-500" />
                <span>Cloudflare D1</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
              <Check className="w-4 h-4" />
              <span>Caminho obrigatório pela API</span>
            </div>
            <div className="flex items-center justify-between gap-2 bg-white border border-emerald-200 rounded-lg px-4 py-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <Monitor className="w-4 h-4 text-slate-500" />
                <span>Navegador</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <div className="px-2.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 font-mono text-xs font-bold text-emerald-800">
                /api/*
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <Database className="w-4 h-4 text-slate-500" />
                <span>D1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const EnvironmentsView: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center gap-6">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Produção vs. Desenvolvimento Local
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          O <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">server.ts</code>{' '}
          é usado apenas localmente; em produção, todo o backend roda nas Pages Functions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Production Stack */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-orange-600" />
              <h3 className="font-display text-base font-bold text-slate-900">
                Produção (Publicado)
              </h3>
            </div>
            <span className="text-xs font-mono text-orange-700 font-semibold">Cloudflare Edge</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                <GitBranch className="w-4 h-4 text-slate-500" />
                <span>GitHub</span>
              </div>
              <span className="font-mono text-xs text-slate-500">Origem do deploy</span>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-300" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                <Globe className="w-4 h-4 text-slate-500" />
                <span>Cloudflare Pages</span>
              </div>
              <span className="font-mono text-xs text-slate-500">Frontend estático</span>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-300" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-orange-50/70 border border-orange-200">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-orange-950">
                <ServerCog className="w-4 h-4 text-orange-600" />
                <span>Pages Functions</span>
              </div>
              <span className="font-mono text-xs text-orange-800 font-semibold">Todo o /api/*</span>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-300" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                <Database className="w-4 h-4 text-slate-500" />
                <span>Cloudflare D1</span>
              </div>
              <span className="font-mono text-xs text-slate-500">Dados &amp; Logs SQL</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
            <Ban className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>server.ts não é executado em produção</span>
          </div>
        </div>

        {/* Local Dev Stack */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Laptop className="w-4 h-4 text-sky-600" />
              <h3 className="font-display text-base font-bold text-slate-900">
                Desenvolvimento Local
              </h3>
            </div>
            <span className="text-xs font-mono text-sky-700 font-semibold">localhost:3000</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                <Laptop className="w-4 h-4 text-slate-500" />
                <span>Workspace Local</span>
              </div>
              <span className="font-mono text-xs text-slate-500">src/ + server.ts</span>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-300" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                <Monitor className="w-4 h-4 text-slate-500" />
                <span>Vite Middleware</span>
              </div>
              <span className="font-mono text-xs text-slate-500">Frontend em memória</span>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-300" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-sky-50/70 border border-sky-200">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-sky-950">
                <ServerCog className="w-4 h-4 text-sky-600" />
                <span>server.ts (Express)</span>
              </div>
              <span className="font-mono text-xs text-sky-800 font-semibold">Simula /api/*</span>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-4 h-4 text-slate-300" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
                <Database className="w-4 h-4 text-slate-500" />
                <span>Armazenamento Local</span>
              </div>
              <span className="font-mono text-xs text-slate-500">Isolado da produção</span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
            <span>Mesmo contrato /api/* antes do push ao GitHub</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ApisView: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center gap-6">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          APIs Específicas (/api/*)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Dados compartilhados e logs são gerenciados por rotas dedicadas entre o navegador e o banco.
        </p>
      </div>

      {/* Visual Branching Schematic */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.4fr_auto_1fr] items-center gap-4">
          {/* Browser */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1.5">
            <Monitor className="w-6 h-6 text-slate-700 mx-auto" />
            <div className="font-display text-sm font-bold text-slate-900">Navegador</div>
            <div className="font-mono text-xs text-slate-500">fetch("/api/*")</div>
          </div>

          <ArrowRight className="w-5 h-5 text-slate-300 mx-auto rotate-90 lg:rotate-0" />

          {/* API Gateway Split */}
          <div className="space-y-3">
            <div className="p-4 rounded-xl border flex items-center justify-between gap-3 bg-orange-50/70 border-orange-200">
              <div className="flex items-center gap-3">
                <ServerCog className="w-5 h-5 shrink-0 text-orange-600" />
                <div>
                  <div className="font-mono text-sm font-bold text-slate-900">/api/dados</div>
                  <div className="text-xs text-slate-600">Dados compartilhados</div>
                </div>
              </div>
              <span className="font-mono text-[11px] font-semibold text-slate-500">
                GET · POST · PUT
              </span>
            </div>

            <div className="p-4 rounded-xl border flex items-center justify-between gap-3 bg-orange-50/70 border-orange-200">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="w-5 h-5 shrink-0 text-orange-600" />
                <div>
                  <div className="font-mono text-sm font-bold text-slate-900">/api/logs</div>
                  <div className="text-xs text-slate-600">Logs de auditoria</div>
                </div>
              </div>
              <span className="font-mono text-[11px] font-semibold text-slate-500">
                GET · POST
              </span>
            </div>
          </div>

          <ArrowRight className="w-5 h-5 text-slate-300 mx-auto rotate-90 lg:rotate-0" />

          {/* Database */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1.5">
            <Database className="w-6 h-6 text-slate-700 mx-auto" />
            <div className="font-display text-sm font-bold text-slate-900">Cloudflare D1</div>
            <div className="font-mono text-xs text-slate-500">via Pages Functions</div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-orange-600" />
            <span>Em produção, Pages Functions interceptam todas as rotas /api/*.</span>
          </div>
          <span className="font-mono text-slate-500">Sem acesso direto do cliente</span>
        </div>
      </div>
    </div>
  );
};
