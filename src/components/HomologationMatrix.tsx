import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import { ARCH_ITEMS, HomologationStatus } from '../data/admCoArchitectureData';

interface UnifiedToolRow {
  id: string;
  name: string;
  shortRole: string;
  whatItIs: string;
  costAndLicense: string;
  purpose: string;
  includedCapabilities?: { label: string; detail: string }[];
  homologationStatus: HomologationStatus;
  homologationAnswer: string;
  securityAnswer: string;
}

const UNIFIED_TOOL_ROWS: UnifiedToolRow[] = [
  {
    id: 'cloudflare-unified',
    name: 'Cloudflare (Plataforma Única)',
    shortRole: '1 único fornecedor de nuvem · 5 recursos integrados',
    whatItIs:
      'Plataforma única em nuvem (SaaS / PaaS) que concentra hospedagem, backend API, banco SQLite, storage de arquivos e cofre de segredos na mesma conta.',
    costAndLicense:
      'Fornecedor único Cloudflare (não envolve múltiplas nuvens). Possui camada gratuita e planos pagos conforme uso corporativo.',
    purpose: 'Executa todo o ambiente de produção do Moradias em um só lugar:',
    includedCapabilities: [
      { label: 'Pages', detail: 'build Vite e entrega da interface por HTTPS.' },
      { label: 'Pages Functions', detail: 'backend serverless (/api/*), login, permissões e validação de uploads.' },
      { label: 'D1 (SQLite)', detail: 'banco relacional (usuários, sessões, registros e metadados).' },
      { label: 'R2 (Storage)', detail: 'armazenamento privado de arquivos PDF e ZIP anexados (sem taxa de saída).' },
      { label: 'Segredos', detail: 'cofre da plataforma para PORTAL_PASSWORD_KEY e senhas fora do Git.' },
    ],
    homologationStatus: 'homologar',
    homologationAnswer:
      'Sim — homologação única da plataforma Cloudflare (infraestrutura externa, região, privacidade, retenção e operação).',
    securityAnswer:
      'Menor privilégio e HTTPS no Pages; Functions validam sessão, acesso e PDFs/ZIPs; D1 com backup/retenção; bucket R2 privado sem acesso direto; segredos só no cofre com rotação.',
  },
  {
    id: 'github',
    name: 'GitHub (Repositório Privado)',
    shortRole: 'Código-fonte e histórico · SaaS externo',
    whatItIs: 'Plataforma online privada para armazenar o código-fonte do Moradias e controlar versões.',
    costAndLicense: 'SaaS externo (conta privada com planos gratuitos ou corporativos; conta controlada pela gestão do projeto).',
    purpose: 'Guarda código e migrações SQL com acesso restrito; pode acionar o deploy no Cloudflare Pages.',
    homologationStatus: 'homologar',
    homologationAnswer: 'Sim. Confirmar conta/organização, acesso ao código e integração de deploy sob gestão do projeto.',
    securityAnswer:
      'Repositório privado (acesso restrito). Confirmar ausência de senhas/chaves no histórico, controlar quem publica e proteger branches.',
  },
  {
    id: 'google-fonts',
    name: 'Google Fonts',
    shortRole: 'Tipografia externa · Serviço web 3º',
    whatItIs: 'Serviço do Google que envia fontes visuais pela internet para o navegador.',
    costAndLicense: 'Gratuito (serviço web público), porém gera conexão externa do navegador para terceiro.',
    purpose: 'Carrega apenas a tipografia visual da interface; não participa de login, APIs, banco ou arquivos.',
    homologationStatus: 'validar_ti',
    homologationAnswer:
      'Validar política de rede. Alternativa simples: remover ou hospedar as fontes internamente no próprio Cloudflare Pages.',
    securityAnswer:
      'Chamada externa feita pelo navegador. Validar privacidade ou hospedar as fontes localmente no próprio projeto.',
  },
  {
    id: 'npm-registry',
    name: 'npm Registry',
    shortRole: 'Download de pacotes · Registro SaaS',
    whatItIs: 'Serviço online de onde o npm CLI baixa bibliotecas open source durante o build.',
    costAndLicense: 'Gratuito para pacotes públicos (planos pagos só para repositórios privados).',
    purpose: 'Fornece as bibliotecas open source usadas na compilação do Moradias.',
    homologationStatus: 'validar_ti',
    homologationAnswer: 'Validar liberação de rede/proxy caso exista bloqueio corporativo.',
    securityAnswer:
      'Avaliar vulnerabilidades e licenças, manter lockfile, revisar atualizações e preferir proxy interno se exigido.',
  },
];

function getStatusTextClass(status: HomologationStatus) {
  switch (status) {
    case 'homologar':
      return 'text-amber-800';
    case 'validar_ti':
      return 'text-sky-800';
    default:
      return 'text-emerald-800';
  }
}

export const HomologationMatrix: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNonSaas, setShowNonSaas] = useState(false);

  const nonSaasItems = useMemo(
    () => ARCH_ITEMS.filter((item) => item.homologationStatus === 'nao_saas'),
    []
  );

  const filteredToolRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return UNIFIED_TOOL_ROWS;
    return UNIFIED_TOOL_ROWS.filter((row) => {
      const capText = row.includedCapabilities
        ?.map((c) => `${c.label} ${c.detail}`)
        .join(' ')
        .toLowerCase();
      return (
        row.name.toLowerCase().includes(q) ||
        row.whatItIs.toLowerCase().includes(q) ||
        row.costAndLicense.toLowerCase().includes(q) ||
        row.purpose.toLowerCase().includes(q) ||
        row.homologationAnswer.toLowerCase().includes(q) ||
        row.securityAnswer.toLowerCase().includes(q) ||
        Boolean(capText && capText.includes(q))
      );
    });
  }, [searchQuery]);

  const filteredNonSaas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return nonSaasItems;
    return nonSaasItems.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.whatItIs.toLowerCase().includes(q) ||
        item.costAndLicense.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q) ||
        item.securityAnswer.toLowerCase().includes(q)
    );
  }, [searchQuery, nonSaasItems]);

  const isNonSaasOpen =
    showNonSaas || (searchQuery.trim().length > 0 && filteredNonSaas.length > 0);

  return (
    <div className="h-full min-h-0 flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-3">
        {/* PRIMARY TABLE: ONLY REAL TOOLS / SAAS / EXTERNAL SERVICES */}
        <section aria-labelledby="tools-matrix-heading" className="border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="tools-matrix-heading" className="text-sm font-bold text-slate-900">
                Ferramentas e Serviços Externos — Moradias
              </h2>
              <p className="text-[11px] text-slate-500">
                2 plataformas principais (Cloudflare unificada + GitHub privado) e 2 checagens de rede
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar item..."
                aria-label="Buscar na matriz de ferramentas e segurança"
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600"
              />
            </div>
          </div>

          {filteredToolRows.length === 0 ? (
            <div className="py-8 px-4 text-center text-xs font-semibold text-slate-600 bg-white">
              Nenhum serviço externo encontrado para “{searchQuery}”.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th scope="col" className="py-2.5 px-3.5 whitespace-nowrap">
                      Ferramenta / Serviço
                    </th>
                    <th scope="col" className="py-2.5 px-3.5">
                      O que é & Custo
                    </th>
                    <th scope="col" className="py-2.5 px-3.5">
                      Para que serve no Moradias
                    </th>
                    <th scope="col" className="py-2.5 px-3.5">
                      Homologação & Segurança
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs bg-white">
                  {filteredToolRows.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80 transition-colors align-top">
                      <td className="py-3.5 px-3.5 font-semibold text-slate-950 min-w-[200px]">
                        <div className="text-sm font-bold text-slate-950">{row.name}</div>
                        <div className="text-[11px] font-normal text-slate-500 mt-0.5">{row.shortRole}</div>
                      </td>
                      <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed min-w-[230px]">
                        <div className="text-slate-900 font-medium">{row.whatItIs}</div>
                        <div className="text-[11px] text-slate-500 mt-1">{row.costAndLicense}</div>
                      </td>
                      <td className="py-3.5 px-3.5 text-slate-700 leading-relaxed min-w-[250px]">
                        <div>{row.purpose}</div>
                        {row.includedCapabilities && (
                          <ul className="mt-2 space-y-1 text-[11.5px] text-slate-700">
                            {row.includedCapabilities.map((cap) => (
                              <li key={cap.label}>
                                <strong className="font-semibold text-slate-900">{cap.label}:</strong> {cap.detail}
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                      <td className="py-3.5 px-3.5 leading-relaxed min-w-[280px] space-y-1.5">
                        <div className={`font-bold ${getStatusTextClass(row.homologationStatus)}`}>
                          {row.homologationAnswer}
                        </div>
                        <div className="text-slate-600">{row.securityAnswer}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* COLLAPSIBLE / MINIMIZABLE SECTION: NON-SAAS LANGUAGES, LIBRARIES & BUILD TOOLS */}
        <section aria-labelledby="non-saas-toggle-heading" className="border border-slate-200 rounded-lg overflow-hidden">
          <button
            id="non-saas-toggle-heading"
            type="button"
            aria-expanded={isNonSaasOpen}
            onClick={() => setShowNonSaas((prev) => !prev)}
            className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100/80 transition-colors flex flex-wrap items-center justify-between gap-2 text-left cursor-pointer"
          >
            <div className="flex items-center gap-2">
              {isNonSaasOpen ? (
                <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
              ) : (
                <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
              )}
              <div>
                <span className="text-xs sm:text-sm font-bold text-slate-900">
                  Linguagens, Bibliotecas e Ferramentas Open Source ({filteredNonSaas.length})
                </span>
                {!isNonSaasOpen && (
                  <span className="block sm:inline sm:ml-2 text-[11px] text-slate-500 font-normal">
                    React · TypeScript · Vite · Node.js · npm CLI · Express (só local) · SQL — Não são SaaS
                  </span>
                )}
              </div>
            </div>

            <span className="text-xs font-semibold text-sky-700 whitespace-nowrap">
              {isNonSaasOpen ? 'Minimizar lista' : 'Expandir detalhes'}
            </span>
          </button>

          {isNonSaasOpen && (
            <div className="border-t border-slate-200 overflow-x-auto bg-white">
              {filteredNonSaas.length === 0 ? (
                <div className="py-8 px-4 text-center text-xs text-slate-600">
                  Nenhuma linguagem ou biblioteca encontrada para “{searchQuery}”.
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <th scope="col" className="py-2 px-3.5 whitespace-nowrap">
                        Item (Open Source)
                      </th>
                      <th scope="col" className="py-2 px-3.5">
                        O que é & Licença
                      </th>
                      <th scope="col" className="py-2 px-3.5">
                        Uso no Moradias
                      </th>
                      <th scope="col" className="py-2 px-3.5">
                        Governança & Segurança
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs">
                    {filteredNonSaas.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/70 transition-colors align-top">
                        <td className="py-2.5 px-3.5 font-semibold text-slate-950 whitespace-nowrap">
                          <div>{row.name}</div>
                          <div className="text-[11px] font-normal text-slate-500 mt-0.5">{row.shortRole}</div>
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-700 leading-relaxed min-w-[220px]">
                          <div className="text-slate-900 font-medium">{row.whatItIs}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{row.costAndLicense}</div>
                        </td>
                        <td className="py-2.5 px-3.5 text-slate-700 leading-relaxed min-w-[200px]">{row.purpose}</td>
                        <td className="py-2.5 px-3.5 leading-relaxed min-w-[260px] space-y-1">
                          <div className="font-bold text-emerald-800">{row.homologationAnswer}</div>
                          <div className="text-slate-600">{row.securityAnswer}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
