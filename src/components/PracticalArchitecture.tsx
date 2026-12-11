import React from 'react';
import {
  Cloud,
  Code2,
  Database,
  FileArchive,
  Globe,
  Lock,
  Server,
  ShieldCheck,
} from 'lucide-react';

interface PersonaNode {
  id: string;
  x: number;
  width: number;
  cx: number;
  title: string;
  subtitle: string;
  desc: string;
  accent: string;
  shirt: string;
  bg: string;
  border: string;
}

const PERSONAS: PersonaNode[] = [
  {
    id: 'fornecedor',
    x: 44,
    width: 164,
    cx: 126,
    title: 'Fornecedor',
    subtitle: 'Tablet / Celular',
    desc: 'Visita ~2.300 imóveis (4Assets), confirma livre e envia fotos.',
    accent: '#047857',
    shirt: '#10B981',
    bg: '#ECFDF5',
    border: '#A7F3D0',
  },
  {
    id: 'rh',
    x: 226,
    width: 164,
    cx: 308,
    title: 'RH Operação',
    subtitle: 'Computador',
    desc: 'Cadastra família (mín. 2), trava ID, checa HC e opera fila.',
    accent: '#0369A1',
    shirt: '#0EA5E9',
    bg: '#F0F9FF',
    border: '#BAE6FD',
  },
  {
    id: 'admin',
    x: 408,
    width: 164,
    cx: 490,
    title: 'Administrador (3)',
    subtitle: 'Leandro · Kelly · Cinthya',
    desc: '3 acessos admin para aprovar remoções (12h), entregas e logs.',
    accent: '#B45309',
    shirt: '#F59E0B',
    bg: '#FFFBEB',
    border: '#FDE68A',
  },
  {
    id: 'reserva',
    x: 590,
    width: 164,
    cx: 672,
    title: 'Reserva (2 acessos)',
    subtitle: 'Prontos · Sem usuário',
    desc: '2 acessos prontos sem user definido, disponíveis caso precisem.',
    accent: '#334155',
    shirt: '#64748B',
    bg: '#F8FAFC',
    border: '#CBD5E1',
  },
];

const AvatarPortrait: React.FC<{ shirt: string }> = ({ shirt }) => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <circle cx="18" cy="18" r="17" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
    <path d="M 8 31 C 8.5 25.5 12.5 23 18 23 C 23.5 23 27.5 25.5 28 31" fill={shirt} />
    <circle cx="18" cy="14.5" r="5.5" fill="#FDE68A" stroke="#1E293B" strokeWidth="1.2" />
    <path
      d="M 12.5 13.5 C 12.5 9.8 15 8 18 8 C 21 8 23.5 9.8 23.5 13.5 C 22 11.8 19.8 11.4 18 11.4 C 16.2 11.4 14 11.8 12.5 13.5 Z"
      fill="#1E293B"
    />
    <circle cx="16.2" cy="14.6" r="0.8" fill="#0F172A" />
    <circle cx="19.8" cy="14.6" r="0.8" fill="#0F172A" />
    <path
      d="M 16.3 17 Q 18 18.3 19.7 17"
      stroke="#0F172A"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
  </svg>
);

const StandbyAvatar: React.FC = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <circle
      cx="18"
      cy="18"
      r="16.5"
      fill="#FFFFFF"
      stroke="#94A3B8"
      strokeWidth="1.3"
      strokeDasharray="3 2.5"
    />
    <circle cx="18" cy="14" r="4.5" stroke="#64748B" strokeWidth="1.4" />
    <path
      d="M 10.5 28 C 11 23.5 14 21.5 18 21.5 C 22 21.5 25 23.5 25.5 28"
      stroke="#64748B"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

export const PracticalArchitecture: React.FC = () => {
  return (
    <div className="h-full min-h-0 flex flex-col bg-white border border-slate-200 rounded-xl p-1.5 sm:p-3 overflow-hidden">
      <div className="flex-1 min-h-0 w-full flex items-center justify-center bg-[#FAFBFD] rounded-lg border border-slate-100">
        <svg
          viewBox="0 0 1360 760"
          role="img"
          aria-label="Fluxo da arquitetura do Moradias com camada de VPN corporativa e controle de acesso entre os usuários e o navegador conectado ao Cloudflare Pages, Functions, D1 e R2"
          className="w-full h-full max-h-full select-none"
        >
          <defs>
            <filter id="cardShadow" x="-8%" y="-8%" width="116%" height="122%">
              <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#0F172A" floodOpacity="0.05" />
            </filter>
          </defs>

          {/* ==================== CONECTOR 1: GITHUB -> CLOUDFLARE PAGES ==================== */}
          <path
            d="M 600 56 L 636 56 Q 652 56 652 72 L 652 101 Q 652 117 636 117 L 416 117 Q 400 117 400 129 L 400 138"
            fill="none"
            stroke="#64748B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 395 132 L 400 140 L 405 132"
            fill="none"
            stroke="#64748B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="668" y="80" fontSize="12.5" fontWeight="700" fill="#334155">
            Build Vite → dist
          </text>
          <text x="668" y="98" fontSize="11.5" fontWeight="500" fill="#64748B">
            Git nunca fala com o navegador
          </text>

          {/* ==================== CONECTOR 2: CLOUDFLARE PAGES -> NAVEGADOR ==================== */}
          <path
            d="M 400 218 L 400 229 Q 400 240 384 240 L 162 240 Q 146 240 146 256 L 146 291 Q 146 307 162 307 L 194 307"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 188 302 L 196 307 L 188 312"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="134" y="272" textAnchor="end" fontSize="12" fontWeight="700" fill="#0369A1">
            Entrega interface React
          </text>
          <text x="134" y="290" textAnchor="end" fontSize="11" fontWeight="500" fill="#475569">
            HTTPS (liberada na VPN)
          </text>

          {/* ==================== CONECTOR 3: NAVEGADOR <-> CLOUDFLARE FUNCTIONS / D1 & R2 ==================== */}
          {/* Ida: POST / GET / Upload */}
          <path
            d="M 600 294 L 802 294"
            fill="none"
            stroke="#B45309"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 794 288 L 805 294 L 794 300"
            fill="none"
            stroke="#B45309"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Volta: Resposta JSON */}
          <path
            d="M 808 322 L 604 322"
            fill="none"
            stroke="#059669"
            strokeWidth="1.9"
            strokeDasharray="5 3.5"
            strokeLinecap="round"
          />
          <path
            d="M 612 316 L 601 322 L 612 328"
            fill="none"
            stroke="#059669"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <text x="705" y="264" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#92400E">
            POST / GET / Upload
          </text>
          <text x="705" y="281" textAnchor="middle" fontSize="11" fontWeight="600" fill="#B45309">
            HTTPS /api/* + Bearer Token 12h
          </text>
          <text x="705" y="342" textAnchor="middle" fontSize="11" fontWeight="600" fill="#047857">
            Retorna dados autorizados
          </text>
          <text x="705" y="358" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#B45309">
            (Nunca SQL direto)
          </text>

          {/* ==================== CONECTOR 4: VPN -> NAVEGADOR (CONTROLE DE TRÁFEGO) ==================== */}
          <path
            d="M 400 416 L 400 353"
            fill="none"
            stroke="#4338CA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 394 361 L 400 351 L 406 361"
            fill="none"
            stroke="#4338CA"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="216"
            y="370"
            width="368"
            height="26"
            rx="7"
            fill="#EEF2FF"
            stroke="#A5B4FC"
            strokeWidth="1.3"
          />
          <text x="400" y="387" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#312E81">
            Só permite tráfego autenticado e vindo da VPN
          </text>

          {/* ==================== CONECTOR 5: USUÁRIOS -> VPN (ÁRVORE DE CONVERGÊNCIA) ==================== */}
          {PERSONAS.map((p) => (
            <path
              key={p.id}
              d={`M ${p.cx} 588 L ${p.cx} 568 Q ${p.cx} 556 ${
                p.cx < 400 ? p.cx + 14 : p.cx - 14
              } 556 L 400 556`}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          ))}
          <path
            d="M 400 556 L 400 497"
            fill="none"
            stroke="#4338CA"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 394 505 L 400 495 L 406 505"
            fill="none"
            stroke="#4338CA"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="196"
            y="512"
            width="408"
            height="25"
            rx="7"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.2"
          />
          <text x="400" y="529" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E293B">
            10 pessoas (RH, Fornecedor, 3 Admin + 2 reservas)
          </text>

          {/* ==================== BLOCO 1: GITHUB (PRIVADO) ==================== */}
          <g filter="url(#cardShadow)">
            <rect x="200" y="20" width="400" height="72" rx="14" fill="#0F172A" />
            <foreignObject x="216" y="27" width="368" height="58">
              <div className="w-full h-full flex items-center gap-3.5 text-white">
                <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                  <Code2 className="w-5 h-5 text-sky-300" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[15px] font-extrabold leading-tight">
                    GitHub · Privado
                  </div>
                  <div className="text-[11.5px] text-slate-300 leading-snug mt-0.5">
                    Código React + TS, rotas /api/* e migrações SQL (sem senhas).
                  </div>
                </div>
              </div>
            </foreignObject>
          </g>

          {/* ==================== BLOCO 2: CLOUDFLARE PAGES ==================== */}
          <g filter="url(#cardShadow)">
            <rect
              x="200"
              y="142"
              width="400"
              height="76"
              rx="14"
              fill="#FFFFFF"
              stroke="#7DD3FC"
              strokeWidth="2"
            />
            <foreignObject x="216" y="149" width="368" height="62">
              <div className="w-full h-full flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-sky-700 text-white flex items-center justify-center shrink-0">
                  <Cloud className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[15px] font-extrabold text-slate-950 leading-tight">
                    Cloudflare Pages · Entrega Interface React
                  </div>
                  <div className="text-[11.5px] text-slate-600 leading-snug mt-0.5">
                    Publica o portal por HTTPS apenas para tráfego liberado pela VPN.
                  </div>
                </div>
              </div>
            </foreignObject>
          </g>

          {/* ==================== BLOCO 3: NAVEGADOR (HTTP / REACT + TS) ==================== */}
          <g filter="url(#cardShadow)">
            <rect
              x="200"
              y="266"
              width="400"
              height="82"
              rx="14"
              fill="#1D4ED8"
              stroke="#1E40AF"
              strokeWidth="1.5"
            />
            <foreignObject x="216" y="273" width="368" height="68">
              <div className="w-full h-full flex items-center gap-3.5 text-white">
                <div className="w-10 h-10 rounded-lg bg-blue-600 border border-blue-400/40 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-blue-50" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[15px] font-extrabold leading-tight">
                    Navegador (HTTPS · React + TS)
                  </div>
                  <div className="text-[11.5px] text-blue-100 leading-snug mt-0.5">
                    Telas do RH e Fornecedor. Envia POST/GET para /api/* e nunca acessa o banco direto.
                  </div>
                </div>
              </div>
            </foreignObject>
          </g>

          {/* ==================== BLOCO VPN + CONTROLE DE ACESSO ==================== */}
          <g filter="url(#cardShadow)">
            <rect
              x="160"
              y="416"
              width="480"
              height="76"
              rx="14"
              fill="#EEF2FF"
              stroke="#6366F1"
              strokeWidth="2"
            />
            <foreignObject x="176" y="423" width="448" height="62">
              <div className="w-full h-full flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-indigo-700 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[14.5px] font-extrabold text-indigo-950 leading-tight">
                    VPN Corporativa + Controle de Acesso
                  </div>
                  <div className="text-[11.5px] text-indigo-900 leading-snug mt-0.5">
                    SSO / Cloudflare Access ou gateway aprovado: barra acessos fora da rede e libera o link como intranet.
                  </div>
                </div>
              </div>
            </foreignObject>
          </g>

          {/* ==================== BLOCO 4 (DIREITA): CLOUDFLARE FUNCTIONS + D1 + R2 ==================== */}
          <g filter="url(#cardShadow)">
            <rect
              x="810"
              y="142"
              width="518"
              height="410"
              rx="16"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.8"
            />
            <foreignObject x="828" y="156" width="482" height="382">
              <div className="w-full h-full flex flex-col justify-between gap-2.5 text-left">
                {/* Header */}
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center shrink-0">
                      <Cloud className="w-4 h-4" />
                    </div>
                    <span className="font-display text-[15px] font-extrabold text-slate-950">
                      Cloudflare · APIs, D1 &amp; R2
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded px-2.5 py-0.5">
                    <Lock className="w-3 h-3 text-amber-700" />
                    Porta única
                  </span>
                </div>

                {/* Pages Functions */}
                <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-300 flex items-start gap-3">
                  <Server className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-extrabold text-slate-950">
                      Pages Functions (/api/*) — Porta Única
                    </div>
                    <div className="text-[11.5px] text-slate-700 leading-snug mt-0.5">
                      Recebe POST/GET do Navegador, valida login (PBKDF2/SHA-256 + AES-GCM,
                      sessão 12h, trava IP) e regras (mín. 2 pessoas, trava ID, 12h, 30 dias).
                    </div>
                  </div>
                </div>

                {/* Conector interno */}
                <div className="flex items-center justify-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-emerald-800">
                  <span>↓ Bindings privados internos (DB + R2) ↓</span>
                </div>

                {/* D1 SQLite */}
                <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
                  <Database className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-extrabold text-slate-950">
                      Cloudflare D1 (SQLite · Banco DB)
                    </div>
                    <div className="text-[11.5px] text-slate-700 leading-snug mt-0.5">
                      Usuários, sessões, fila socioeconômica, ~2.300 imóveis (4Assets), status
                      HC e logs imutáveis.
                    </div>
                  </div>
                </div>

                {/* R2 + Segredos */}
                <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
                  <FileArchive className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-extrabold text-slate-950">
                      R2 Storage &amp; Cofre de Segredos
                    </div>
                    <div className="text-[11.5px] text-slate-700 leading-snug mt-0.5">
                      Contratos, docs individuais e fotos Antes/Depois no R2 (sem taxa de saída)
                      + PORTAL_PASSWORD_KEY fora do Git.
                    </div>
                  </div>
                </div>
              </div>
            </foreignObject>
          </g>

          {/* ==================== PERSONAS / 10 ACESSOS PREVISTOS (EMBAIXO) ==================== */}
          {PERSONAS.map((p) => (
            <g key={p.id} filter="url(#cardShadow)">
              <rect
                x={p.x}
                y={588}
                width={p.width}
                height="148"
                rx="13"
                fill={p.bg}
                stroke={p.border}
                strokeWidth="1.6"
              />
              <foreignObject x={p.x + 12} y={596} width={p.width - 24} height="132">
                <div className="w-full h-full flex flex-col items-center text-center justify-between">
                  <div className="flex flex-col items-center">
                    {p.id === 'reserva' ? (
                      <StandbyAvatar />
                    ) : (
                      <AvatarPortrait shirt={p.shirt} />
                    )}
                    <div
                      className="font-display text-[12.5px] font-extrabold leading-tight mt-1"
                      style={{ color: p.accent }}
                    >
                      {p.title}
                    </div>
                    <div className="text-[10.2px] font-semibold text-slate-500 leading-tight mt-0.5">
                      {p.subtitle}
                    </div>
                  </div>
                  <p className="text-[10.5px] text-slate-700 leading-snug">{p.desc}</p>
                </div>
              </foreignObject>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
