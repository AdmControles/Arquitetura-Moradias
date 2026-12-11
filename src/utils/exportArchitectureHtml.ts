import { ARCH_ITEMS } from '../data/admCoArchitectureData';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface CostRowExport {
  service: string;
  billingModel: string;
  freeTier: string;
  paidTier: string;
  estimatedForMoradias: string;
}

const COST_SCOPE_ROWS: CostRowExport[] = [
  {
    service: 'Cloudflare Pages (Frontend)',
    billingModel: 'Por conta / builds (não cobra por usuário)',
    freeTier: 'US$ 0/mês · Tráfego ilimitado + 500 builds/mês',
    paidTier: 'Cloudflare Pro opcional: US$ 20–25/mês (5.000 builds + WAF avançado)',
    estimatedForMoradias: 'US$ 0/mês (500 builds/mês atendem com folga)',
  },
  {
    service: 'Pages Functions (/api/*)',
    billingModel: 'Pacote único Workers Paid (cobre Functions + D1)',
    freeTier: 'US$ 0/mês · Até 100 mil chamadas/dia',
    paidTier: 'US$ 5/mês · Inclui 10 milhões chamadas/mês (+ US$ 0,30/milhão extra)',
    estimatedForMoradias: 'Incluso nos US$ 5/mês (10 usuários ficam muito abaixo de 10M/mês)',
  },
  {
    service: 'Cloudflare D1 (SQLite)',
    billingModel: 'Incluso no mesmo pacote Workers Paid de US$ 5/mês',
    freeTier: 'US$ 0/mês · Até 5 GB, 5M leituras/dia e 100k gravações/dia',
    paidTier: 'Incluso nos US$ 5/mês · 5 GB, 25B leituras e 50M gravações/mês',
    estimatedForMoradias: 'Incluso nos US$ 5/mês (~2.300 imóveis ocupam poucos MB)',
  },
  {
    service: 'Cloudflare R2 (PDFs e Fotos)',
    billingModel: 'Por armazenamento acima da cota grátis (zero taxa de download)',
    freeTier: 'US$ 0/mês · 10 GB/mês + 1M envios + 10M leituras (requer cartão)',
    paidTier: '~US$ 0,015 a US$ 0,0185 por GB/mês extra após 10 GB grátis',
    estimatedForMoradias: 'US$ 0/mês até 10 GB (~2.000 PDFs de 5 MB); ~US$ 0,18 por cada 10 GB extras',
  },
  {
    service: 'Cloudflare Access + VPN',
    billingModel: 'VPN da empresa + Zero Trust por usuário protegido',
    freeTier: 'US$ 0/mês · Cloudflare Access gratuito até 50 usuários',
    paidTier: 'US$ 7/usuário/mês apenas se precisar de recursos corporativos acima de 50',
    estimatedForMoradias: 'US$ 0/mês (10 acessos ficam dentro da cota de 50 usuários)',
  },
  {
    service: 'GitHub (Repositório Privado)',
    billingModel: 'Grátis para código fechado ou US$ 4/dev (só quem programa)',
    freeTier: 'US$ 0/mês · Repositórios privados ilimitados + 2.000 min Actions',
    paidTier: 'GitHub Team: US$ 4/usuário/mês (proteção avançada de branch/PR)',
    estimatedForMoradias: 'US$ 0/mês (Free) ou US$ 4–8/mês (se usar Team para 1–2 devs)',
  },
];

interface ExternalToolExport {
  name: string;
  shortRole: string;
  whatItIs: string;
  costAndLicense: string;
  purpose: string;
  capabilities?: { label: string; detail: string }[];
  homologationAnswer: string;
  securityAnswer: string;
  statusColor: string;
}

const EXTERNAL_TOOLS: ExternalToolExport[] = [
  {
    name: 'Cloudflare (Plataforma Única)',
    shortRole: '1 único fornecedor de nuvem · 5 recursos integrados',
    whatItIs:
      'Plataforma única em nuvem (SaaS / PaaS) que concentra hospedagem, backend API, banco SQLite, storage de arquivos e cofre de segredos na mesma conta.',
    costAndLicense:
      'Fornecedor único Cloudflare (não envolve múltiplas nuvens). Possui camada gratuita e planos pagos conforme uso corporativo.',
    purpose: 'Executa todo o ambiente de produção do Moradias em um só lugar:',
    capabilities: [
      { label: 'Pages', detail: 'build Vite e entrega da interface por HTTPS.' },
      { label: 'Pages Functions', detail: 'backend serverless (/api/*), login, permissões e validação de uploads.' },
      { label: 'D1 (SQLite)', detail: 'banco relacional (usuários, sessões, registros e metadados).' },
      { label: 'R2 (Storage)', detail: 'armazenamento privado de arquivos PDF e ZIP anexados (sem taxa de saída).' },
      { label: 'Segredos', detail: 'cofre da plataforma para PORTAL_PASSWORD_KEY e senhas fora do Git.' },
    ],
    homologationAnswer:
      'Sim — homologação única da plataforma Cloudflare (infraestrutura externa, região, privacidade, retenção e operação).',
    securityAnswer:
      'Menor privilégio e HTTPS no Pages; Functions validam sessão, acesso e uploads; D1 com backup/retenção; bucket R2 privado sem acesso direto; segredos só no cofre.',
    statusColor: '#92400E',
  },
  {
    name: 'GitHub (Repositório Privado)',
    shortRole: 'Código-fonte e histórico · SaaS externo',
    whatItIs: 'Plataforma online privada para armazenar o código-fonte do Moradias e controlar versões.',
    costAndLicense: 'SaaS externo (conta privada administrada pela gestão do projeto).',
    purpose: 'Guarda código e migrações SQL com acesso restrito; pode acionar o deploy no Cloudflare Pages.',
    homologationAnswer: 'Sim. Confirmar conta/organização, acesso ao código e integração de deploy sob gestão do projeto.',
    securityAnswer:
      'Repositório privado (acesso restrito). Confirmar ausência de senhas/chaves no histórico, controlar quem publica e proteger branches.',
    statusColor: '#92400E',
  },
  {
    name: 'Google Fonts',
    shortRole: 'Tipografia externa · Serviço web 3º',
    whatItIs: 'Serviço do Google que envia fontes visuais pela internet para o navegador.',
    costAndLicense: 'Gratuito (serviço web público), porém gera conexão externa do navegador para terceiro.',
    purpose: 'Carrega apenas a tipografia visual da interface; não participa de login, APIs, banco ou arquivos.',
    homologationAnswer:
      'Validar política de rede. Alternativa simples: remover ou hospedar as fontes internamente no próprio Cloudflare Pages.',
    securityAnswer:
      'Chamada externa feita pelo navegador. Validar privacidade ou hospedar as fontes localmente no próprio projeto.',
    statusColor: '#075985',
  },
  {
    name: 'npm Registry',
    shortRole: 'Download de pacotes · Registro SaaS',
    whatItIs: 'Serviço online de onde o npm CLI baixa bibliotecas open source durante o build.',
    costAndLicense: 'Gratuito para pacotes públicos (planos pagos só para repositórios privados).',
    purpose: 'Fornece as bibliotecas open source usadas na compilação do Moradias.',
    homologationAnswer: 'Validar liberação de rede/proxy caso exista bloqueio corporativo.',
    securityAnswer:
      'Avaliar vulnerabilidades e licenças, manter lockfile, revisar atualizações e preferir proxy interno se exigido.',
    statusColor: '#075985',
  },
];

export function buildArchitectureHtml(): string {
  const nonSaasItems = ARCH_ITEMS.filter((item) => item.homologationStatus === 'nao_saas');

  const personasHtml = [
    {
      x: 44,
      cx: 126,
      title: 'Fornecedor',
      subtitle: 'Tablet / Celular',
      desc: 'Visita ~2.300 imóveis (4Assets), confirma livre e envia fotos.',
      accent: '#047857',
      shirt: '#10B981',
      bg: '#ECFDF5',
      border: '#A7F3D0',
      standby: false,
    },
    {
      x: 226,
      cx: 308,
      title: 'RH Operação',
      subtitle: 'Computador',
      desc: 'Cadastra família (mín. 2), trava ID, checa HC e opera fila.',
      accent: '#0369A1',
      shirt: '#0EA5E9',
      bg: '#F0F9FF',
      border: '#BAE6FD',
      standby: false,
    },
    {
      x: 408,
      cx: 490,
      title: 'Administrador (3)',
      subtitle: 'Leandro · Kelly · Cinthya',
      desc: '3 acessos admin para aprovar remoções (12h), entregas e logs.',
      accent: '#B45309',
      shirt: '#F59E0B',
      bg: '#FFFBEB',
      border: '#FDE68A',
      standby: false,
    },
    {
      x: 590,
      cx: 672,
      title: 'Reserva (2 acessos)',
      subtitle: 'Prontos · Sem usuário',
      desc: '2 acessos prontos sem user definido, disponíveis caso precisem.',
      accent: '#334155',
      shirt: '#64748B',
      bg: '#F8FAFC',
      border: '#CBD5E1',
      standby: true,
    },
  ];

  const personaPathsSvg = personasHtml
    .map(
      (p) => `
      <path
        d="M ${p.cx} 588 L ${p.cx} 568 Q ${p.cx} 556 ${p.cx < 400 ? p.cx + 14 : p.cx - 14} 556 L 400 556"
        fill="none"
        stroke="#94A3B8"
        stroke-width="1.8"
        stroke-linecap="round"
      />`
    )
    .join('');

  const personaCardsSvg = personasHtml
    .map((p) => {
      const avatar = p.standby
        ? `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="16.5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="3 2.5"/>
            <circle cx="18" cy="14" r="4.5" stroke="#64748B" stroke-width="1.4"/>
            <path d="M 10.5 28 C 11 23.5 14 21.5 18 21.5 C 22 21.5 25 23.5 25.5 28" stroke="#64748B" stroke-width="1.4" stroke-linecap="round"/>
          </svg>`
        : `<svg width="34" height="34" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="17" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
            <path d="M 8 31 C 8.5 25.5 12.5 23 18 23 C 23.5 23 27.5 25.5 28 31" fill="${p.shirt}"/>
            <circle cx="18" cy="14.5" r="5.5" fill="#FDE68A" stroke="#1E293B" stroke-width="1.2"/>
            <path d="M 12.5 13.5 C 12.5 9.8 15 8 18 8 C 21 8 23.5 9.8 23.5 13.5 C 22 11.8 19.8 11.4 18 11.4 C 16.2 11.4 14 11.8 12.5 13.5 Z" fill="#1E293B"/>
            <circle cx="16.2" cy="14.6" r="0.8" fill="#0F172A"/>
            <circle cx="19.8" cy="14.6" r="0.8" fill="#0F172A"/>
            <path d="M 16.3 17 Q 18 18.3 19.7 17" stroke="#0F172A" stroke-width="1.1" stroke-linecap="round"/>
          </svg>`;

      return `
      <g filter="url(#cardShadow)">
        <rect x="${p.x}" y="588" width="164" height="148" rx="13" fill="${p.bg}" stroke="${p.border}" stroke-width="1.6" />
        <foreignObject x="${p.x + 12}" y="596" width="140" height="132">
          <div xmlns="http://www.w3.org/1999/xhtml" class="persona-inner">
            <div class="persona-top">
              ${avatar}
              <div class="persona-title" style="color:${p.accent}">${escapeHtml(p.title)}</div>
              <div class="persona-sub">${escapeHtml(p.subtitle)}</div>
            </div>
            <p class="persona-desc">${escapeHtml(p.desc)}</p>
          </div>
        </foreignObject>
      </g>`;
    })
    .join('');

  const costRowsHtml = COST_SCOPE_ROWS.map(
    (row) => `
      <tr>
        <td class="col-name"><div class="item-name">${escapeHtml(row.service)}</div></td>
        <td>${escapeHtml(row.billingModel)}</td>
        <td>
          <div><strong style="color:#065F46;">Grátis:</strong> ${escapeHtml(row.freeTier)}</div>
          <div style="color:#475569;margin-top:3px;"><strong style="color:#0F172A;">Pago:</strong> ${escapeHtml(row.paidTier)}</div>
        </td>
        <td style="font-weight:700;color:#0F172A;">${escapeHtml(row.estimatedForMoradias)}</td>
      </tr>`
  ).join('');

  const externalRowsHtml = EXTERNAL_TOOLS.map((row) => {
    const caps = row.capabilities
      ? `<ul class="cap-list">${row.capabilities
          .map((c) => `<li><strong>${escapeHtml(c.label)}:</strong> ${escapeHtml(c.detail)}</li>`)
          .join('')}</ul>`
      : '';
    return `
      <tr>
        <td class="col-name">
          <div class="item-name">${escapeHtml(row.name)}</div>
          <div class="item-role">${escapeHtml(row.shortRole)}</div>
        </td>
        <td>
          <div class="item-what">${escapeHtml(row.whatItIs)}</div>
          <div class="item-cost">${escapeHtml(row.costAndLicense)}</div>
        </td>
        <td>
          <div>${escapeHtml(row.purpose)}</div>
          ${caps}
        </td>
        <td>
          <div class="item-status" style="color:${row.statusColor};">${escapeHtml(row.homologationAnswer)}</div>
          <div class="item-sec">${escapeHtml(row.securityAnswer)}</div>
        </td>
      </tr>`;
  }).join('');

  const nonSaasRowsHtml = nonSaasItems
    .map(
      (item) => `
      <tr>
        <td class="col-name">
          <div class="item-name">${escapeHtml(item.name)}</div>
          <div class="item-role">${escapeHtml(item.shortRole)}</div>
        </td>
        <td>
          <div class="item-what">${escapeHtml(item.whatItIs)}</div>
          <div class="item-cost">${escapeHtml(item.costAndLicense)}</div>
        </td>
        <td>${escapeHtml(item.purpose)}</td>
        <td>
          <div class="item-status" style="color:#065F46;">${escapeHtml(item.homologationAnswer)}</div>
          <div class="item-sec">${escapeHtml(item.securityAnswer)}</div>
        </td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Arquitetura do Moradias — Material para Agenda</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #F8FAFC;
      color: #0F172A;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: #FFFFFF;
      border-bottom: 1px solid #E2E8F0;
      padding: 12px 24px;
    }
    .topbar-inner {
      max-width: 1260px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .brand {
      font-size: 17px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #0F172A;
    }
    .nav-links {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      font-size: 13px;
      font-weight: 600;
    }
    .nav-links a {
      color: #475569;
      text-decoration: none;
      padding: 4px 0;
      border-bottom: 2px solid transparent;
    }
    .nav-links a:hover {
      color: #0F172A;
      border-bottom-color: #D97706;
    }
    .meta-tag {
      font-size: 12px;
      color: #64748B;
      font-weight: 500;
    }
    .page {
      max-width: 1260px;
      margin: 0 auto;
      padding: 20px 20px 44px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .section-card {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 14px;
      padding: 20px;
    }
    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 14px;
      padding-bottom: 10px;
      border-bottom: 1px solid #F1F5F9;
    }
    .section-head h2 {
      margin: 0;
      font-size: 17px;
      font-weight: 800;
      color: #0F172A;
    }
    .section-head p {
      margin: 0;
      font-size: 12.5px;
      color: #64748B;
    }
    .diagram-stage {
      background: #FAFBFD;
      border: 1px solid #F1F5F9;
      border-radius: 10px;
      padding: 10px;
      overflow-x: auto;
    }
    .diagram-svg {
      width: 100%;
      min-width: 900px;
      height: auto;
      display: block;
    }

    /* Styles used inside SVG foreignObject */
    .fo-row {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      gap: 14px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    .fo-icon {
      width: 40px;
      height: 40px;
      border-radius: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .fo-title {
      font-size: 14.5px;
      font-weight: 800;
      line-height: 1.2;
      margin: 0;
    }
    .fo-sub {
      font-size: 11.5px;
      line-height: 1.35;
      margin-top: 3px;
    }
    .cf-wrap {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 9px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    .cf-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 8px;
      border-bottom: 1px solid #F1F5F9;
    }
    .cf-brand {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 14.5px;
      font-weight: 800;
      color: #0F172A;
    }
    .cf-badge {
      font-size: 10.5px;
      font-weight: 700;
      color: #92400E;
      background: #FFFBEB;
      border: 1px solid #FDE68A;
      border-radius: 5px;
      padding: 2px 8px;
    }
    .cf-box {
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      align-items: flex-start;
      gap: 10px;
    }
    .cf-box-amber {
      background: #FFFBEB;
      border: 1px solid #FCD34D;
    }
    .cf-box-emerald {
      background: #ECFDF5;
      border: 1px solid #A7F3D0;
    }
    .cf-box-title {
      font-size: 12.2px;
      font-weight: 800;
      color: #0F172A;
    }
    .cf-box-desc {
      font-size: 11px;
      color: #334155;
      line-height: 1.35;
      margin-top: 2px;
    }
    .cf-binding {
      text-align: center;
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #065F46;
    }
    .persona-inner {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    .persona-top {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .persona-title {
      font-size: 12.2px;
      font-weight: 800;
      line-height: 1.2;
      margin-top: 4px;
    }
    .persona-sub {
      font-size: 10px;
      font-weight: 600;
      color: #64748B;
      margin-top: 2px;
    }
    .persona-desc {
      margin: 0;
      font-size: 10.3px;
      color: #334155;
      line-height: 1.35;
    }

    /* Cost scope KPIs */
    .cost-kpis {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-bottom: 14px;
    }
    .cost-kpi {
      border: 1.5px solid #E2E8F0;
      border-radius: 12px;
      padding: 14px 16px;
      background: #FFFFFF;
    }
    .cost-kpi-featured {
      border-color: #FBBF24;
      background: #FFFBEB;
    }
    .cost-kpi-label {
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #64748B;
    }
    .cost-kpi-value {
      font-size: 24px;
      font-weight: 800;
      color: #0F172A;
      margin: 6px 0;
    }
    .cost-kpi-value span {
      font-size: 12px;
      font-weight: 600;
      color: #64748B;
    }
    .cost-kpi-desc {
      margin: 0;
      font-size: 12px;
      color: #334155;
      line-height: 1.4;
    }
    .cost-note {
      border: 1px solid #E2E8F0;
      border-radius: 10px;
      background: #F8FAFC;
      padding: 12px 14px;
      font-size: 12.5px;
      color: #334155;
      margin-bottom: 14px;
    }

    /* Matrix tables */
    .table-wrap {
      overflow-x: auto;
      border: 1px solid #E2E8F0;
      border-radius: 10px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 12.5px;
      background: #FFFFFF;
    }
    th {
      background: #F8FAFC;
      border-bottom: 1px solid #E2E8F0;
      padding: 10px 14px;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #475569;
    }
    td {
      padding: 12px 14px;
      border-bottom: 1px solid #E2E8F0;
      vertical-align: top;
      color: #334155;
      line-height: 1.45;
    }
    tr:last-child td { border-bottom: none; }
    .col-name { min-width: 190px; }
    .item-name { font-size: 13.5px; font-weight: 800; color: #0F172A; }
    .item-role { font-size: 11.5px; color: #64748B; margin-top: 2px; }
    .item-what { font-weight: 600; color: #0F172A; }
    .item-cost { font-size: 11.5px; color: #64748B; margin-top: 4px; }
    .item-status { font-weight: 800; margin-bottom: 4px; }
    .item-sec { color: #475569; }
    .cap-list {
      margin: 6px 0 0;
      padding-left: 16px;
      font-size: 12px;
    }
    .cap-list li { margin-bottom: 3px; }
    .sub-heading {
      margin: 18px 0 10px;
      font-size: 14px;
      font-weight: 800;
      color: #0F172A;
    }

    @media (max-width: 820px) {
      .cost-kpis { grid-template-columns: 1fr; }
    }
    @media print {
      .topbar { position: static; }
      body { background: #FFFFFF; }
      .section-card { break-inside: avoid; border-color: #CBD5E1; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand">Arquitetura do Moradias</div>
      <nav class="nav-links" aria-label="Seções do documento">
        <a href="#arquitetura-pratica">Arquitetura na Prática</a>
        <a href="#custos-estimados">Custos Estimados</a>
        <a href="#matriz-seguranca">Matriz de Ferramentas e Segurança</a>
      </nav>
      <div class="meta-tag">GitHub Privado · VPN · Cloudflare Pages · Functions · D1 · R2</div>
    </div>
  </header>

  <main class="page">
    <!-- SEÇÃO 1: ARQUITETURA NA PRÁTICA -->
    <section id="arquitetura-pratica" class="section-card">
      <div class="section-head">
        <h2>Arquitetura na Prática — Fluxo Completo</h2>
        <p>10 acessos previstos via VPN corporativa até o Navegador, sem comunicação direta com o banco de dados</p>
      </div>

      <div class="diagram-stage">
        <svg viewBox="0 0 1360 760" class="diagram-svg" role="img" aria-label="Diagrama da arquitetura do Moradias">
          <defs>
            <filter id="cardShadow" x="-8%" y="-8%" width="116%" height="122%">
              <feDropShadow dx="0" dy="3" stdDeviation="6" flood-color="#0F172A" flood-opacity="0.05" />
            </filter>
          </defs>

          <!-- CONECTOR 1: GITHUB -> CLOUDFLARE PAGES -->
          <path d="M 600 56 L 636 56 Q 652 56 652 72 L 652 101 Q 652 117 636 117 L 416 117 Q 400 117 400 129 L 400 138" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
          <path d="M 395 132 L 400 140 L 405 132" fill="none" stroke="#64748B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="668" y="80" font-size="12.5" font-weight="700" fill="#334155">Build Vite → dist</text>
          <text x="668" y="98" font-size="11.5" font-weight="500" fill="#64748B">Git nunca fala com o navegador</text>

          <!-- CONECTOR 2: CLOUDFLARE PAGES -> NAVEGADOR -->
          <path d="M 400 218 L 400 229 Q 400 240 384 240 L 162 240 Q 146 240 146 256 L 146 291 Q 146 307 162 307 L 194 307" fill="none" stroke="#0284C7" stroke-width="2" stroke-linecap="round"/>
          <path d="M 188 302 L 196 307 L 188 312" fill="none" stroke="#0284C7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="134" y="272" text-anchor="end" font-size="12" font-weight="700" fill="#0369A1">Entrega interface React</text>
          <text x="134" y="290" text-anchor="end" font-size="11" font-weight="500" fill="#475569">HTTPS (liberada na VPN)</text>

          <!-- CONECTOR 3: NAVEGADOR <-> CLOUDFLARE FUNCTIONS / D1 & R2 -->
          <path d="M 600 294 L 802 294" fill="none" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M 794 288 L 805 294 L 794 300" fill="none" stroke="#B45309" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 808 322 L 604 322" fill="none" stroke="#059669" stroke-width="1.9" stroke-dasharray="5 3.5" stroke-linecap="round"/>
          <path d="M 612 316 L 601 322 L 612 328" fill="none" stroke="#059669" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="705" y="264" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400E">POST / GET / Upload</text>
          <text x="705" y="281" text-anchor="middle" font-size="11" font-weight="600" fill="#B45309">HTTPS /api/* + Bearer Token 12h</text>
          <text x="705" y="342" text-anchor="middle" font-size="11" font-weight="600" fill="#047857">Retorna dados autorizados</text>
          <text x="705" y="358" text-anchor="middle" font-size="10.5" font-weight="700" fill="#B45309">(Nunca SQL direto)</text>

          <!-- CONECTOR 4: VPN -> NAVEGADOR -->
          <path d="M 400 416 L 400 353" fill="none" stroke="#4338CA" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M 394 361 L 400 351 L 406 361" fill="none" stroke="#4338CA" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="216" y="370" width="368" height="26" rx="7" fill="#EEF2FF" stroke="#A5B4FC" stroke-width="1.3"/>
          <text x="400" y="387" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312E81">Só permite tráfego autenticado e vindo da VPN</text>

          <!-- CONECTOR 5: USUÁRIOS -> VPN -->
          ${personaPathsSvg}
          <path d="M 400 556 L 400 497" fill="none" stroke="#4338CA" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M 394 505 L 400 495 L 406 505" fill="none" stroke="#4338CA" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="196" y="512" width="408" height="25" rx="7" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
          <text x="400" y="529" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1E293B">10 pessoas (RH, Fornecedor, 3 Admin + 2 reservas)</text>

          <!-- BLOCO 1: GITHUB -->
          <g filter="url(#cardShadow)">
            <rect x="200" y="20" width="400" height="72" rx="14" fill="#0F172A"/>
            <foreignObject x="216" y="27" width="368" height="58">
              <div xmlns="http://www.w3.org/1999/xhtml" class="fo-row" style="color:#FFFFFF;">
                <div class="fo-icon" style="background:#1E293B;border:1px solid #334155;">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                </div>
                <div>
                  <div class="fo-title">GitHub · Privado</div>
                  <div class="fo-sub" style="color:#CBD5E1;">Código React + TS, rotas /api/* e migrações SQL (sem senhas).</div>
                </div>
              </div>
            </foreignObject>
          </g>

          <!-- BLOCO 2: CLOUDFLARE PAGES -->
          <g filter="url(#cardShadow)">
            <rect x="200" y="142" width="400" height="76" rx="14" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="2"/>
            <foreignObject x="216" y="149" width="368" height="62">
              <div xmlns="http://www.w3.org/1999/xhtml" class="fo-row" style="color:#0F172A;">
                <div class="fo-icon" style="background:#0369A1;">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
                </div>
                <div>
                  <div class="fo-title">Cloudflare Pages · Entrega Interface React</div>
                  <div class="fo-sub" style="color:#475569;">Publica o portal por HTTPS apenas para tráfego liberado pela VPN.</div>
                </div>
              </div>
            </foreignObject>
          </g>

          <!-- BLOCO 3: NAVEGADOR -->
          <g filter="url(#cardShadow)">
            <rect x="200" y="266" width="400" height="82" rx="14" fill="#1D4ED8" stroke="#1E40AF" stroke-width="1.5"/>
            <foreignObject x="216" y="273" width="368" height="68">
              <div xmlns="http://www.w3.org/1999/xhtml" class="fo-row" style="color:#FFFFFF;">
                <div class="fo-icon" style="background:#2563EB;border:1px solid rgba(255,255,255,0.28);">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#EFF6FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                </div>
                <div>
                  <div class="fo-title">Navegador (HTTPS · React + TS)</div>
                  <div class="fo-sub" style="color:#DBEAFE;">Telas do RH e Fornecedor. Envia POST/GET para /api/* e nunca acessa o banco direto.</div>
                </div>
              </div>
            </foreignObject>
          </g>

          <!-- BLOCO VPN -->
          <g filter="url(#cardShadow)">
            <rect x="160" y="416" width="480" height="76" rx="14" fill="#EEF2FF" stroke="#6366F1" stroke-width="2"/>
            <foreignObject x="176" y="423" width="448" height="62">
              <div xmlns="http://www.w3.org/1999/xhtml" class="fo-row" style="color:#1E1B4B;">
                <div class="fo-icon" style="background:#4338CA;">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <div>
                  <div class="fo-title" style="color:#1E1B4B;">VPN Corporativa + Controle de Acesso</div>
                  <div class="fo-sub" style="color:#312E81;">SSO / Cloudflare Access ou gateway aprovado: barra acessos fora da rede e libera o link como intranet.</div>
                </div>
              </div>
            </foreignObject>
          </g>

          <!-- BLOCO 4: CLOUDFLARE BACKEND -->
          <g filter="url(#cardShadow)">
            <rect x="810" y="142" width="518" height="410" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
            <foreignObject x="828" y="156" width="482" height="382">
              <div xmlns="http://www.w3.org/1999/xhtml" class="cf-wrap">
                <div class="cf-header">
                  <div class="cf-brand">
                    <div style="width:30px;height:30px;border-radius:8px;background:#D97706;display:flex;align-items:center;justify-content:center;">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
                    </div>
                    <span>Cloudflare · APIs, D1 &amp; R2</span>
                  </div>
                  <span class="cf-badge">Porta única</span>
                </div>

                <div class="cf-box cf-box-amber">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>
                  <div>
                    <div class="cf-box-title">Pages Functions (/api/*) — Porta Única</div>
                    <div class="cf-box-desc">Recebe POST/GET do Navegador, valida login (PBKDF2/SHA-256 + AES-GCM, sessão 12h, trava IP) e regras (mín. 2 pessoas, trava ID, 12h, 30 dias).</div>
                  </div>
                </div>

                <div class="cf-binding">↓ Bindings privados internos (DB + R2) ↓</div>

                <div class="cf-box cf-box-emerald">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#047857" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>
                  <div>
                    <div class="cf-box-title">Cloudflare D1 (SQLite · Banco DB)</div>
                    <div class="cf-box-desc">Usuários, sessões, fila socioeconômica, ~2.300 imóveis (4Assets), status HC e logs imutáveis.</div>
                  </div>
                </div>

                <div class="cf-box cf-box-emerald">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#047857" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
                  <div>
                    <div class="cf-box-title">R2 Storage &amp; Cofre de Segredos</div>
                    <div class="cf-box-desc">Contratos, docs individuais e fotos Antes/Depois no R2 (sem taxa de saída) + PORTAL_PASSWORD_KEY fora do Git.</div>
                  </div>
                </div>
              </div>
            </foreignObject>
          </g>

          ${personaCardsSvg}
        </svg>
      </div>
    </section>

    <!-- SEÇÃO 2: CUSTOS ESTIMADOS -->
    <section id="custos-estimados" class="section-card">
      <div class="section-head">
        <h2>Custos Estimados — Cloudflare &amp; GitHub</h2>
        <p>Escopo resumido para 10 usuários, ~2.300 imóveis e anexos em PDF/fotos no R2</p>
      </div>

      <div class="cost-kpis">
        <div class="cost-kpi">
          <div class="cost-kpi-label">Cenário Enxuto (Free Tiers)</div>
          <div class="cost-kpi-value">US$ 0 <span>/ mês</span></div>
          <p class="cost-kpi-desc">GitHub Free Privado + Cloudflare Free (Pages, Functions 100k/dia, D1 5 GB, R2 10 GB e Access até 50 usuários).</p>
        </div>
        <div class="cost-kpi cost-kpi-featured">
          <div class="cost-kpi-label" style="color:#92400E;">Recomendado Produção</div>
          <div class="cost-kpi-value">US$ 5 <span>/ mês</span></div>
          <p class="cost-kpi-desc">Pacote único <strong>Workers Paid</strong> (cobre Pages + Functions 10M/mês + D1 + R2 até 10 GB) + GitHub Free Privado.</p>
        </div>
        <div class="cost-kpi">
          <div class="cost-kpi-label" style="color:#075985;">Produção + GitHub Team</div>
          <div class="cost-kpi-value">US$ 9 a 13 <span>/ mês</span></div>
          <p class="cost-kpi-desc">Cloudflare (US$ 5) + GitHub Team (US$ 4/dev/mês para 1–2 desenvolvedores). Os 10 usuários finais não pagam GitHub.</p>
        </div>
      </div>

      <div class="cost-note">
        <strong>Como funciona a cobrança:</strong> não há cobrança separada por Pages, Functions e D1. O plano básico de <strong>US$ 5/mês (Workers Paid)</strong> unifica Pages Functions (/api/*) e o banco D1 na mesma conta, enquanto o R2 inclui 10 GB/mês grátis sem taxa de download.
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Componente</th>
              <th>Modelo de Cobrança</th>
              <th>Cota Gratuita vs. Paga</th>
              <th>Estimativa no Moradias</th>
            </tr>
          </thead>
          <tbody>
            ${costRowsHtml}
          </tbody>
        </table>
      </div>
    </section>

    <!-- SEÇÃO 3: MATRIZ DE FERRAMENTAS E SEGURANÇA -->
    <section id="matriz-seguranca" class="section-card">
      <div class="section-head">
        <h2>Matriz de Ferramentas e Segurança</h2>
        <p>2 plataformas principais (Cloudflare unificada + GitHub privado), 2 checagens de rede e base Open Source</p>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ferramenta / Serviço</th>
              <th>O que é &amp; Custo</th>
              <th>Para que serve no Moradias</th>
              <th>Homologação &amp; Segurança</th>
            </tr>
          </thead>
          <tbody>
            ${externalRowsHtml}
          </tbody>
        </table>
      </div>

      <h3 class="sub-heading">Linguagens, Bibliotecas e Ferramentas Open Source (${nonSaasItems.length}) — Não são SaaS</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Item (Open Source)</th>
              <th>O que é &amp; Licença</th>
              <th>Uso no Moradias</th>
              <th>Governança &amp; Segurança</th>
            </tr>
          </thead>
          <tbody>
            ${nonSaasRowsHtml}
          </tbody>
        </table>
      </div>
    </section>
  </main>
</body>
</html>`;
}

export function downloadArchitectureHtml(): void {
  const html = buildArchitectureHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'arquitetura-moradias.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
