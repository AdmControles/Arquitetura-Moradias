import React from 'react';
import { Cloud, Code2, Database, DollarSign, FileArchive, Globe, Server, ShieldCheck } from 'lucide-react';

interface CostRow {
  id: string;
  service: string;
  billingModel: string;
  freeTier: string;
  paidTier: string;
  estimatedForMoradias: string;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
}

const COST_ROWS: CostRow[] = [
  {
    id: 'pages',
    service: 'Cloudflare Pages (Frontend)',
    billingModel: 'Por conta / builds (não cobra por usuário)',
    freeTier: 'US$ 0/mês · Tráfego ilimitado + 500 builds/mês',
    paidTier: 'Cloudflare Pro opcional: US$ 20–25/mês (5.000 builds + WAF avançado)',
    estimatedForMoradias: 'US$ 0/mês (500 builds/mês atendem com folga)',
    icon: Globe,
    accentClass: 'text-sky-700',
  },
  {
    id: 'functions',
    service: 'Pages Functions (/api/*)',
    billingModel: 'Pacote único Workers Paid (cobre Functions + D1)',
    freeTier: 'US$ 0/mês · Até 100 mil chamadas/dia',
    paidTier: 'US$ 5/mês · Inclui 10 milhões chamadas/mês (+ US$ 0,30/milhão extra)',
    estimatedForMoradias: 'Incluso nos US$ 5/mês (10 usuários ficam muito abaixo de 10M/mês)',
    icon: Server,
    accentClass: 'text-amber-700',
  },
  {
    id: 'd1',
    service: 'Cloudflare D1 (SQLite)',
    billingModel: 'Incluso no mesmo pacote Workers Paid de US$ 5/mês',
    freeTier: 'US$ 0/mês · Até 5 GB, 5M leituras/dia e 100k gravações/dia',
    paidTier: 'Incluso nos US$ 5/mês · 5 GB, 25B leituras e 50M gravações/mês',
    estimatedForMoradias: 'Incluso nos US$ 5/mês (~2.300 imóveis ocupam poucos MB)',
    icon: Database,
    accentClass: 'text-emerald-700',
  },
  {
    id: 'r2',
    service: 'Cloudflare R2 (PDFs e Fotos)',
    billingModel: 'Por armazenamento acima da cota grátis (zero taxa de download)',
    freeTier: 'US$ 0/mês · 10 GB/mês + 1M envios + 10M leituras (requer cartão)',
    paidTier: '~US$ 0,015 a US$ 0,0185 por GB/mês extra após 10 GB grátis',
    estimatedForMoradias: 'US$ 0/mês até 10 GB (~2.000 PDFs de 5 MB); ~US$ 0,18 por cada 10 GB extras',
    icon: FileArchive,
    accentClass: 'text-emerald-700',
  },
  {
    id: 'access',
    service: 'Cloudflare Access + VPN',
    billingModel: 'VPN da empresa + Zero Trust por usuário protegido',
    freeTier: 'US$ 0/mês · Cloudflare Access gratuito até 50 usuários',
    paidTier: 'US$ 7/usuário/mês apenas se precisar de recursos corporativos acima de 50',
    estimatedForMoradias: 'US$ 0/mês (10 acessos ficam dentro da cota de 50 usuários)',
    icon: ShieldCheck,
    accentClass: 'text-indigo-700',
  },
  {
    id: 'github',
    service: 'GitHub (Repositório Privado)',
    billingModel: 'Grátis para código fechado ou US$ 4/dev (só quem programa)',
    freeTier: 'US$ 0/mês · Repositórios privados ilimitados + 2.000 min Actions',
    paidTier: 'GitHub Team: US$ 4/usuário/mês (proteção avançada de branch/PR)',
    estimatedForMoradias: 'US$ 0/mês (Free) ou US$ 4–8/mês (se usar Team para 1–2 devs)',
    icon: Code2,
    accentClass: 'text-slate-900',
  },
];

export const CostScope: React.FC = () => {
  return (
    <div className="h-full min-h-0 flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 bg-[#FAFBFD] space-y-4">
        {/* ==================== RESUMO EXECUTIVO DE CUSTOS ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Cenário Enxuto (Free Tiers)
              </span>
              <Cloud className="w-4 h-4 text-slate-500 shrink-0" />
            </div>
            <div className="font-display text-2xl font-extrabold text-slate-950 mt-1.5">
              US$ 0 <span className="text-xs font-semibold text-slate-500">/ mês</span>
            </div>
            <p className="text-xs text-slate-600 leading-snug mt-1.5">
              GitHub Free Privado + Cloudflare Free (Pages, Functions 100k/dia, D1 5 GB, R2 10 GB
              e Access até 50 usuários).
            </p>
          </div>

          <div className="rounded-xl border-2 border-amber-400 bg-amber-50/40 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                Recomendado Produção
              </span>
              <DollarSign className="w-4 h-4 text-amber-700 shrink-0" />
            </div>
            <div className="font-display text-2xl font-extrabold text-slate-950 mt-1.5">
              US$ 5 <span className="text-xs font-semibold text-slate-600">/ mês</span>
            </div>
            <p className="text-xs text-slate-700 leading-snug mt-1.5">
              Pacote único <strong>Workers Paid</strong> (cobre Pages + Functions 10M/mês + D1 +
              R2 até 10 GB) + GitHub Free Privado.
            </p>
          </div>

          <div className="rounded-xl border border-sky-200 bg-white p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800">
                Produção + GitHub Team
              </span>
              <Code2 className="w-4 h-4 text-sky-700 shrink-0" />
            </div>
            <div className="font-display text-2xl font-extrabold text-slate-950 mt-1.5">
              US$ 9 a 13 <span className="text-xs font-semibold text-slate-500">/ mês</span>
            </div>
            <p className="text-xs text-slate-600 leading-snug mt-1.5">
              Cloudflare (US$ 5) + GitHub Team (US$ 4/mês por desenvolvedor, para 1 ou 2
              mantenedores). Os 10 usuários do portal não pagam GitHub.
            </p>
          </div>
        </div>

        {/* ==================== EXPLICAÇÃO DIRETA DA COBRANÇA ==================== */}
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
          <strong className="text-slate-950">Como funciona a cobrança na prática: </strong>
          você <strong>não paga separado</strong> por Pages, Functions e D1. A assinatura básica de{' '}
          <strong className="text-amber-900">US$ 5/mês (Workers Paid)</strong> já unifica{' '}
          <strong>Pages Functions (/api/*) + Banco D1 + entrega do Pages</strong> em uma única
          conta, enquanto o <strong>R2</strong> oferece <strong>10 GB/mês grátis</strong> sem
          taxa de download (cobrando apenas ~US$ 0,0185 por GB adicional se o volume de PDFs e
          fotos passar de 10 GB).
        </div>

        {/* ==================== TABELA RESUMIDA POR COMPONENTE ==================== */}
        <section
          aria-labelledby="cost-scope-table"
          className="border border-slate-200 rounded-xl overflow-hidden bg-white"
        >
          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <h2 id="cost-scope-table" className="text-sm font-bold text-slate-900">
              Escopo Resumido de Custos — Cloudflare &amp; GitHub (10 usuários · ~2.300 imóveis)
            </h2>
            <span className="text-[11px] font-medium text-slate-500">
              Valores de referência em dólar (USD)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th scope="col" className="py-2.5 px-3.5 whitespace-nowrap">
                    Componente
                  </th>
                  <th scope="col" className="py-2.5 px-3.5">
                    Modelo de Cobrança
                  </th>
                  <th scope="col" className="py-2.5 px-3.5">
                    Cota Gratuita vs. Paga
                  </th>
                  <th scope="col" className="py-2.5 px-3.5">
                    Estimativa no Moradias
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs bg-white">
                {COST_ROWS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <tr key={row.id} className="hover:bg-slate-50/70 transition-colors align-top">
                      <td className="py-3 px-3.5 min-w-[210px]">
                        <div className="flex items-center gap-2">
                          <Icon className={`w-4 h-4 shrink-0 ${row.accentClass}`} />
                          <span className="font-bold text-slate-950">{row.service}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3.5 text-slate-700 min-w-[200px]">
                        {row.billingModel}
                      </td>
                      <td className="py-3 px-3.5 text-slate-700 min-w-[260px] space-y-1">
                        <div>
                          <strong className="text-emerald-800">Grátis:</strong> {row.freeTier}
                        </div>
                        <div className="text-slate-600">
                          <strong className="text-slate-900">Pago:</strong> {row.paidTier}
                        </div>
                      </td>
                      <td className="py-3 px-3.5 font-semibold text-slate-900 min-w-[220px]">
                        {row.estimatedForMoradias}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
