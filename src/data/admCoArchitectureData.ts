export type ArchTabId = 'practical' | 'costs' | 'matrix';

export type HomologationStatus = 'homologar' | 'validar_ti' | 'nao_saas';

export type PresentationTopicId = 'overview' | 'tools' | 'languages' | 'libraries' | 'security';

export type ItemCategoryTag = 'ferramenta_saas' | 'linguagem' | 'biblioteca' | 'ferramenta_dev' | 'seguranca_config';

export interface ArchItemDetail {
  id: string;
  name: string;
  shortRole: string;
  zone: 'deploy' | 'runtime' | 'external' | 'backend' | 'local';
  categoryTag: ItemCategoryTag;
  categoryLabel: string;
  whatItIs: string;
  costAndLicense: string;
  purpose: string;
  homologationStatus: HomologationStatus;
  homologationAnswer: string;
  securityAnswer: string;
  topics: PresentationTopicId[];
}

export interface PresentationTopicSummary {
  id: PresentationTopicId;
  buttonLabel: string;
  questionTitle: string;
  directAnswer: string;
  bulletHighlights: { label: string; detail: string; itemId?: string }[];
  highlightedIds: string[];
}

export interface CycleNode {
  id: 'github' | 'pages' | 'browser' | 'functions' | 'd1' | 'secrets';
  itemId: string;
  order: string;
  angleDeg: number;
  layerLabel: string;
  shortTitle: string;
  roleTag: string;
  runtimePath: string;
  homologationBadge: string;
  homologationStatus: HomologationStatus;
  oneLiner: string;
  ruleShort: string;
  securityShort: string;
}

export interface HomologationInterpretationRule {
  id: string;
  title: string;
  statusLabel: string;
  statusType: HomologationStatus;
  description: string;
}

export const SECURITY_DISCLAIMER =
  'Os pontos descritos como “validar” são requisitos de homologação recomendados; não significam que a configuração atual do serviço já tenha sido auditada ou aprovada pela BRF.';

export const ARCH_ITEMS: ArchItemDetail[] = [
  {
    id: 'github',
    name: 'GitHub',
    shortRole: 'Repositório privado',
    zone: 'deploy',
    categoryTag: 'ferramenta_saas',
    categoryLabel: 'Ferramenta / SaaS externo',
    whatItIs: 'Plataforma online privada para armazenar o código-fonte do Moradias e controlar versões.',
    costAndLicense: 'SaaS externo (conta privada com planos gratuitos ou pagos corporativos; conta administrada pela gestão do projeto).',
    purpose: 'Mantém o código em repositório privado e as migrações SQL; pode disparar o deploy no Cloudflare Pages.',
    homologationStatus: 'homologar',
    homologationAnswer: 'Sim. Confirmar conta/organização, acesso ao código e integração de deploy pela gestão do projeto.',
    securityAnswer: 'Repositório privado (acesso restrito). Ainda assim, confirmar ausência de senhas/chaves no histórico, controlar permissões de publicação e proteger branches.',
    topics: ['tools', 'security'],
  },
  {
    id: 'cloudflare-pages',
    name: 'Cloudflare Pages',
    shortRole: 'Build Vite e hospedagem',
    zone: 'deploy',
    categoryTag: 'ferramenta_saas',
    categoryLabel: 'Ferramenta / SaaS / PaaS externo',
    whatItIs: 'Serviço gerenciado na nuvem que compila e hospeda a interface web por HTTPS.',
    costAndLicense: 'Plataforma única Cloudflare (mesma conta/nuvem do Pages, Functions, D1 e R2 — não é outro fornecedor). Possui camada gratuita e planos pagos; requer aprovação da infraestrutura.',
    purpose: 'Executa o build do Vite (pasta dist) e publica o frontend do Moradias para os usuários.',
    homologationStatus: 'homologar',
    homologationAnswer: 'Sim. É infraestrutura externa que hospeda uma aplicação corporativa.',
    securityAnswer: 'Confirmar acesso administrativo com menor privilégio, proteção das configurações de publicação, política para previews e exigência de HTTPS.',
    topics: ['tools', 'security'],
  },
  {
    id: 'vite',
    name: 'Vite',
    shortRole: 'Empacotador / Build web',
    zone: 'local',
    categoryTag: 'ferramenta_dev',
    categoryLabel: 'Ferramenta de build (Open Source)',
    whatItIs: 'Ferramenta de build que junta e otimiza os arquivos da interface para carregar rápido no navegador.',
    costAndLicense: 'Gratuito (Open Source, licença MIT). Não é ferramenta paga e não é SaaS.',
    purpose: 'Compila o frontend React + TypeScript e gera os arquivos finais publicados na pasta dist.',
    homologationStatus: 'nao_saas',
    homologationAnswer: 'Não é SaaS. Aplicam-se apenas os controles internos de software e licença.',
    securityAnswer: 'Roda apenas no desenvolvimento/build, nunca acessa dados em produção. Manter versão controlada pelo lockfile.',
    topics: ['tools'],
  },
  {
    id: 'react',
    name: 'React',
    shortRole: 'Biblioteca de interface',
    zone: 'runtime',
    categoryTag: 'biblioteca',
    categoryLabel: 'Biblioteca (Open Source)',
    whatItIs: 'Biblioteca JavaScript para construir telas, formulários e painéis interativos no navegador.',
    costAndLicense: 'Gratuita (Open Source, licença MIT). Não é SaaS e não tem custo de licença.',
    purpose: 'Renderiza toda a interface gráfica do Moradias no navegador do usuário.',
    homologationStatus: 'nao_saas',
    homologationAnswer: 'Não é SaaS. Segue controles internos de dependências, vulnerabilidades e licença.',
    securityAnswer: 'Executa apenas no navegador e não guarda segredos. Manter versão controlada pelo lockfile.',
    topics: ['libraries'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    shortRole: 'Linguagem principal',
    zone: 'runtime',
    categoryTag: 'linguagem',
    categoryLabel: 'Linguagem (Open Source)',
    whatItIs: 'Linguagem e compilador que adicionam checagem de tipos ao JavaScript para evitar erros antes de publicar.',
    costAndLicense: 'Gratuita (Open Source, licença Apache 2.0). Não é ferramenta paga e não é SaaS.',
    purpose: 'Estrutura o código do frontend e das APIs; o navegador recebe JavaScript compilado.',
    homologationStatus: 'nao_saas',
    homologationAnswer: 'Não é SaaS. Aplicam-se os controles internos de software e licença.',
    securityAnswer: 'Previne falhas de tipagem antes da publicação; código é compilado no build.',
    topics: ['languages'],
  },
  {
    id: 'cloudflare-functions',
    name: 'Cloudflare Pages Functions',
    shortRole: 'Backend API (/api/*)',
    zone: 'backend',
    categoryTag: 'ferramenta_saas',
    categoryLabel: 'Ferramenta / SaaS / PaaS serverless',
    whatItIs: 'Ambiente serverless da Cloudflare que executa o backend sem gerenciar servidores físicos.',
    costAndLicense: 'Parte da plataforma única Cloudflare (integrado ao Pages na mesma conta/nuvem — cota gratuita e cobrança conforme plano/uso).',
    purpose: 'Executa rotas /api/*: login, permissões, validação de uploads (PDF/ZIP) e leitura/gravação no D1 e R2.',
    homologationStatus: 'homologar',
    homologationAnswer: 'Sim. Avaliar execução de código, segurança, região, tratamento de dados e operação.',
    securityAnswer: 'Valida sessões, permissões, payloads e limita tentativas de login; deve validar extensão/tamanho de PDFs e ZIPs. A gestão do projeto revisa logs, erros e testes.',
    topics: ['tools', 'security'],
  },
  {
    id: 'cloudflare-d1',
    name: 'Cloudflare D1 (SQLite)',
    shortRole: 'Banco relacional (dados)',
    zone: 'backend',
    categoryTag: 'ferramenta_saas',
    categoryLabel: 'Banco gerenciado / SaaS externo',
    whatItIs: 'Banco de dados SQLite gerenciado na nuvem da Cloudflare.',
    costAndLicense: 'Parte da plataforma única Cloudflare (mesma conta/nuvem — cota gratuita inicial e cobrança por uso/plano). Exige homologação.',
    purpose: 'Armazena usuários, grupos, sessões, registros de moradias, logs e metadados/links dos arquivos salvos no R2.',
    homologationStatus: 'homologar',
    homologationAnswer: 'Sim. Avaliar armazenamento de dados, localização, backup, retenção, acesso e privacidade.',
    securityAnswer: 'Contém usuários, sessões e histórico. A gestão do projeto deve definir classificação dos dados e validar criptografia, backup, retenção, auditoria e acesso administrativo.',
    topics: ['tools', 'security'],
  },
  {
    id: 'cloudflare-r2',
    name: 'Cloudflare R2 (Storage)',
    shortRole: 'Arquivos PDF e ZIP',
    zone: 'backend',
    categoryTag: 'ferramenta_saas',
    categoryLabel: 'Storage de objetos / SaaS externo',
    whatItIs: 'Serviço de armazenamento de arquivos (objetos, compatível com S3) na nuvem da Cloudflare, integrado às Functions via binding R2.',
    costAndLicense: 'Parte da plataforma única Cloudflare (mesma conta/nuvem — camada gratuita inicial e cobrança por GB/operações, sem taxa de saída de dados).',
    purpose: 'Guarda os arquivos PDF e ZIP anexados no Moradias, evitando sobrecarregar o banco SQLite D1.',
    homologationStatus: 'homologar',
    homologationAnswer: 'Sim. Avaliar armazenamento de anexos corporativos, região/localização, retenção, backup e privacidade.',
    securityAnswer: 'Manter bucket privado (sem acesso público direto); servir PDFs/ZIPs apenas via Pages Functions autenticadas, validar MIME/tamanho no upload e definir política de retenção.',
    topics: ['tools', 'security'],
  },
  {
    id: 'cloudflare-secrets',
    name: 'Segredos do Ambiente',
    shortRole: 'Cofre de chaves Cloudflare',
    zone: 'backend',
    categoryTag: 'seguranca_config',
    categoryLabel: 'Configuração de segurança (Plataforma)',
    whatItIs: 'Variáveis privadas configuradas no ambiente de execução da Cloudflare, fora do código.',
    costAndLicense: 'Recurso nativo da plataforma única Cloudflare (sem custo separado; não é biblioteca).',
    purpose: 'Fornece chaves como PORTAL_PASSWORD_KEY e senhas dos perfis sem gravá-las no repositório Git.',
    homologationStatus: 'homologar',
    homologationAnswer: 'Sim. A gestão do projeto deve controlar criação, acesso, rotação e armazenamento dos segredos.',
    securityAnswer: 'Chaves e senhas devem ficar apenas no cofre da plataforma com acesso restrito e rotação periódica; nunca no GitHub ou no frontend.',
    topics: ['security', 'tools'],
  },
  {
    id: 'google-fonts',
    name: 'Google Fonts',
    shortRole: 'Tipografia externa',
    zone: 'external',
    categoryTag: 'ferramenta_saas',
    categoryLabel: 'Serviço web externo (3º)',
    whatItIs: 'Serviço do Google que carrega fontes visuais pela internet para o navegador.',
    costAndLicense: 'Gratuito (serviço web público), mas gera conexão externa do navegador para terceiro.',
    purpose: 'Carrega apenas a tipografia da interface; não participa de login, APIs, banco ou arquivos.',
    homologationStatus: 'validar_ti',
    homologationAnswer: 'Validar política de rede. Alternativa simples: remover ou hospedar as fontes internamente no próprio Cloudflare Pages.',
    securityAnswer: 'Chamada externa feita pelo navegador. Validar com Segurança/Privacidade ou hospedar fontes aprovadas internamente.',
    topics: ['security', 'tools'],
  },
  {
    id: 'sql-migrations',
    name: 'SQL / Migrações SQL',
    shortRole: 'Linguagem de banco',
    zone: 'local',
    categoryTag: 'linguagem',
    categoryLabel: 'Linguagem / Código do projeto',
    whatItIs: 'Arquivos com comandos SQL que criam ou alteram tabelas, índices e gatilhos no banco D1.',
    costAndLicense: 'Gratuito (código próprio do projeto em linguagem SQL padrão). Não é SaaS.',
    purpose: 'Define e evolui a estrutura de tabelas do banco Cloudflare D1.',
    homologationStatus: 'nao_saas',
    homologationAnswer: 'Não é SaaS. Segue o processo interno de mudança e governança do banco.',
    securityAnswer: 'Revisar alterações de esquema, aprovar mudanças em produção e garantir backup antes de aplicar migrações.',
    topics: ['languages', 'security'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    shortRole: 'Execução local e build',
    zone: 'local',
    categoryTag: 'ferramenta_dev',
    categoryLabel: 'Runtime (Open Source)',
    whatItIs: 'Ambiente para executar JavaScript fora do navegador durante desenvolvimento e build.',
    costAndLicense: 'Gratuito (Open Source, licença MIT). Não é SaaS e não é o backend de produção.',
    purpose: 'Executa o build do Vite e o servidor Express local durante desenvolvimento.',
    homologationStatus: 'nao_saas',
    homologationAnswer: 'Não é SaaS. Validar instalação/versão conforme política de ferramentas de desenvolvimento.',
    securityAnswer: 'Restrito ao ambiente de build/desenvolvimento; não atende tráfego de produção.',
    topics: ['tools'],
  },
  {
    id: 'npm-cli',
    name: 'npm CLI',
    shortRole: 'Instalador de pacotes',
    zone: 'local',
    categoryTag: 'ferramenta_dev',
    categoryLabel: 'Ferramenta CLI (Open Source)',
    whatItIs: 'Programa de linha de comando que instala as bibliotecas listadas no projeto.',
    costAndLicense: 'Gratuito (Open Source, incluído com Node.js). Não é SaaS por si só.',
    purpose: 'Instala React, Vite e demais dependências durante desenvolvimento e build.',
    homologationStatus: 'nao_saas',
    homologationAnswer: 'Não é SaaS por si só. Validar conforme política interna de ferramentas.',
    securityAnswer: 'Manter lockfile atualizado para rastreabilidade exata das versões instaladas.',
    topics: ['tools'],
  },
  {
    id: 'npm-registry',
    name: 'npm Registry',
    shortRole: 'Repositório de pacotes',
    zone: 'local',
    categoryTag: 'ferramenta_saas',
    categoryLabel: 'Registro online (SaaS)',
    whatItIs: 'Serviço online de onde o npm CLI baixa bibliotecas open source para o build.',
    costAndLicense: 'Gratuito para pacotes públicos (planos pagos só para pacotes privados). Requer checagem de rede/proxy.',
    purpose: 'Fornece as bibliotecas usadas na compilação do Moradias.',
    homologationStatus: 'validar_ti',
    homologationAnswer: 'Validar liberação de rede, proxy ou espelhamento interno caso exista restrição corporativa.',
    securityAnswer: 'Avaliar vulnerabilidades e licenças, manter lockfile, revisar atualizações e preferir proxy interno se exigido pela política.',
    topics: ['security', 'tools'],
  },
  {
    id: 'express-local',
    name: 'Express (só local)',
    shortRole: 'Servidor de dev local',
    zone: 'local',
    categoryTag: 'biblioteca',
    categoryLabel: 'Biblioteca (Open Source)',
    whatItIs: 'Biblioteca Node.js para rodar servidor local durante testes no computador.',
    costAndLicense: 'Gratuita (Open Source, licença MIT). Não é SaaS e não vai para produção.',
    purpose: 'Atende APIs somente no computador durante desenvolvimento; em produção rodam as Pages Functions.',
    homologationStatus: 'nao_saas',
    homologationAnswer: 'Não é SaaS. Validar apenas como dependência de desenvolvimento.',
    securityAnswer: 'Uso restrito ao ambiente local do desenvolvedor; não é exposto na hospedagem Cloudflare.',
    topics: ['libraries'],
  },
];

export const PRESENTATION_TOPICS: Record<PresentationTopicId, PresentationTopicSummary> = {
  overview: {
    id: 'overview',
    buttonLabel: 'Visão Geral',
    questionTitle: 'Como funciona a arquitetura do Moradias?',
    directAnswer:
      'O código fica em repositório privado no GitHub, é compilado com Vite e publicado por HTTPS no Cloudflare Pages. O navegador (React + TypeScript) conversa via /api/* com as Pages Functions, que gravam dados no D1 (SQLite) e salvam arquivos PDF e ZIP no Cloudflare R2.',
    bulletHighlights: [
      { label: 'Código e Deploy', detail: 'GitHub privado → Cloudflare Pages gera o build Vite e entrega por HTTPS.', itemId: 'cloudflare-pages' },
      { label: 'Dados e Arquivos (PDF/ZIP)', detail: 'D1 (SQLite) guarda registros e metadados; Cloudflare R2 guarda os PDFs e ZIPs.', itemId: 'cloudflare-r2' },
      { label: 'Segurança e Chaves', detail: 'Acesso autenticado via Pages Functions com chaves no cofre Cloudflare.', itemId: 'cloudflare-secrets' },
    ],
    highlightedIds: ['github', 'cloudflare-pages', 'react', 'typescript', 'google-fonts', 'cloudflare-functions', 'cloudflare-d1', 'cloudflare-r2'],
  },
  tools: {
    id: 'tools',
    buttonLabel: 'Ferramentas e SaaS',
    questionTitle: 'Quais ferramentas serão usadas (incluindo PDFs/ZIPs) e quais são pagas?',
    directAnswer:
      'Toda a operação em produção roda no ecossistema Cloudflare (Pages, Functions, D1 para banco e Cloudflare R2 para armazenar PDFs e arquivos ZIP) + GitHub privado. São serviços SaaS/PaaS sujeitos à homologação. As ferramentas de build (Vite, Node.js, npm CLI) são gratuitas e open source.',
    bulletHighlights: [
      { label: 'Precisam homologar (Sim)', detail: 'GitHub privado, Cloudflare Pages, Functions, D1, R2 (PDF/ZIP) e Segredos.', itemId: 'cloudflare-r2' },
      { label: 'Validar rede / política', detail: 'Google Fonts (tipografia externa) e npm Registry (download de pacotes).', itemId: 'google-fonts' },
      { label: 'Build gratuito (Open Source)', detail: 'Vite, Node.js e npm CLI — gratuitos e sem contratação SaaS.', itemId: 'vite' },
    ],
    highlightedIds: ['github', 'cloudflare-pages', 'cloudflare-functions', 'cloudflare-d1', 'cloudflare-r2', 'cloudflare-secrets', 'google-fonts', 'vite', 'nodejs', 'npm-cli', 'npm-registry'],
  },
  languages: {
    id: 'languages',
    buttonLabel: 'Linguagens',
    questionTitle: 'Quais linguagens de programação são usadas?',
    directAnswer:
      'O Moradias usa TypeScript (no frontend React e nas APIs das Pages Functions) e SQL (para tabelas e migrações no banco Cloudflare D1). Ambas são gratuitas e open source.',
    bulletHighlights: [
      { label: 'TypeScript (Interface e API)', detail: 'Adiciona tipagem ao JavaScript para evitar falhas; gratuita (Apache 2.0).', itemId: 'typescript' },
      { label: 'SQL (Banco de dados D1)', detail: 'Define tabelas, índices e consultas nas migrações SQL.', itemId: 'sql-migrations' },
    ],
    highlightedIds: ['typescript', 'sql-migrations'],
  },
  libraries: {
    id: 'libraries',
    buttonLabel: 'Bibliotecas',
    questionTitle: 'Quais bibliotecas open source estão no projeto?',
    directAnswer:
      'A biblioteca de interface é o React (gratuito, licença MIT). Para testes locais existe o Express (usado só no computador do desenvolvedor, não em produção). Nenhuma biblioteca é SaaS ou paga.',
    bulletHighlights: [
      { label: 'React (Produção / Navegador)', detail: 'Constrói telas, formulários e fluxos do Moradias; gratuita (MIT).', itemId: 'react' },
      { label: 'Express (Somente local)', detail: 'Roda só durante desenvolvimento local; produção usa Pages Functions.', itemId: 'express-local' },
    ],
    highlightedIds: ['react', 'express-local'],
  },
  security: {
    id: 'security',
    buttonLabel: 'E a segurança?',
    questionTitle: 'Como está a segurança (Git privado + PDFs/ZIPs) e o que cuidar?',
    directAnswer:
      'O repositório GitHub está privado, e o backend valida sessões, permissões e limite de login. Com o armazenamento de PDFs e ZIPs no Cloudflare R2, a gestão do projeto também garante proteção do bucket privado, validação de upload e retenção/backup de D1 + R2.',
    bulletHighlights: [
      { label: 'GitHub Privado & Segredos', detail: 'Manter acesso restrito no repo privado; chaves somente no cofre Cloudflare.', itemId: 'github' },
      { label: 'D1 + R2 (Arquivos PDF/ZIP)', detail: 'Bucket R2 sem acesso público direto, validação de arquivo no backend e retenção/backup.', itemId: 'cloudflare-r2' },
      { label: 'Functions & Externos', detail: 'Revisar logs/acessos em /api/* e validar política de rede para Google Fonts / npm.', itemId: 'cloudflare-functions' },
    ],
    highlightedIds: ['github', 'cloudflare-pages', 'cloudflare-functions', 'cloudflare-d1', 'cloudflare-r2', 'cloudflare-secrets', 'google-fonts', 'npm-registry', 'sql-migrations'],
  },
};

export const CYCLE_NODES: CycleNode[] = [
  {
    id: 'github',
    itemId: 'github',
    order: '01',
    angleDeg: 0,
    layerLabel: 'Código',
    shortTitle: 'GitHub (Privado)',
    roleTag: 'SaaS · Repositório privado',
    runtimePath: 'Código-fonte + SQL',
    homologationBadge: 'Sim — Homologar',
    homologationStatus: 'homologar',
    oneLiner: 'Armazena o código-fonte do Moradias em repositório privado e as migrações SQL.',
    ruleShort: 'Precisa homologar: validar conta/organização corporativa e integração de deploy na gestão do projeto.',
    securityShort: 'Repositório privado: restringir quem publica, proteger branches e confirmar histórico sem chaves.',
  },
  {
    id: 'pages',
    itemId: 'cloudflare-pages',
    order: '02',
    angleDeg: 60,
    layerLabel: 'Publicação',
    shortTitle: 'Cloudflare Pages',
    roleTag: 'SaaS / PaaS',
    runtimePath: 'Build Vite (dist) · HTTPS',
    homologationBadge: 'Sim — Homologar',
    homologationStatus: 'homologar',
    oneLiner: 'Compila a interface com Vite (gratuito/open source) e hospeda o Moradias por HTTPS.',
    ruleShort: 'Precisa homologar: infraestrutura externa que hospeda a aplicação corporativa.',
    securityShort: 'Acesso administrativo com menor privilégio, proteção de previews e exigência de HTTPS.',
  },
  {
    id: 'browser',
    itemId: 'react',
    order: '03',
    angleDeg: 120,
    layerLabel: 'Cliente',
    shortTitle: 'Navegador (React + TS)',
    roleTag: 'Frontend · Open Source',
    runtimePath: 'Telas + Google Fonts',
    homologationBadge: 'React/TS: Não é SaaS',
    homologationStatus: 'nao_saas',
    oneLiner: 'Renderiza telas, formulários e envio de PDFs/ZIPs com React + TypeScript; tipografia via Google Fonts.',
    ruleShort: 'React/TS seguem política interna; Google Fonts exige checagem de chamada externa.',
    securityShort: 'Validar chamada externa do Google Fonts (ou hospedar local) e manter lockfile revisado.',
  },
  {
    id: 'functions',
    itemId: 'cloudflare-functions',
    order: '04',
    angleDeg: 180,
    layerLabel: 'Backend',
    shortTitle: 'Pages Functions',
    roleTag: 'SaaS / PaaS · API',
    runtimePath: 'chamadas HTTPS /api/*',
    homologationBadge: 'Sim — Homologar',
    homologationStatus: 'homologar',
    oneLiner: 'Recebe chamadas /api/*, autentica usuários, valida uploads (PDF/ZIP) e grava no D1 e R2.',
    ruleShort: 'Precisa homologar: avaliar execução serverless, segurança, região e tratamento de dados.',
    securityShort: 'Valida sessões, permissões, limite de login e tipos de arquivo; gestão do projeto revisa logs e controles.',
  },
  {
    id: 'd1',
    itemId: 'cloudflare-d1',
    order: '05',
    angleDeg: 240,
    layerLabel: 'Dados & PDF/ZIP',
    shortTitle: 'Cloudflare D1 + R2',
    roleTag: 'SQLite + Storage S3',
    runtimePath: 'binding DB + binding R2',
    homologationBadge: 'Sim — Homologar',
    homologationStatus: 'homologar',
    oneLiner: 'D1 guarda registros e metadados; Cloudflare R2 armazena os arquivos PDF e ZIP anexados.',
    ruleShort: 'Precisa homologar: avaliar localização, criptografia, backup, retenção e privacidade de dados e anexos.',
    securityShort: 'Bucket R2 privado sem acesso direto, entrega autenticada via API e governança de migrações SQL.',
  },
  {
    id: 'secrets',
    itemId: 'cloudflare-secrets',
    order: '06',
    angleDeg: 300,
    layerLabel: 'Segurança',
    shortTitle: 'Segredos do Ambiente',
    roleTag: 'Plataforma Cloudflare',
    runtimePath: 'PORTAL_PASSWORD_KEY',
    homologationBadge: 'Sim — Controle interno',
    homologationStatus: 'homologar',
    oneLiner: 'Mantém PORTAL_PASSWORD_KEY e senhas dos perfis no cofre Cloudflare, fora do Git e do frontend.',
    ruleShort: 'Precisa homologar: gestão do projeto controla criação, acesso, rotação e armazenamento.',
    securityShort: 'Acesso restrito e rotação periódica no cofre; nunca gravar chaves no repositório ou no frontend.',
  },
];

export const HOMOLOGATION_RULES: HomologationInterpretationRule[] = [
  {
    id: 'saas-paas',
    title: 'SaaS/PaaS externo',
    statusLabel: 'Sim — Homologação obrigatória',
    statusType: 'homologar',
    description:
      'Solicitar aprovação corporativa, Segurança, Arquitetura e, quando aplicável, Privacidade/Compras antes de usar dados da empresa.',
  },
  {
    id: 'open-source',
    title: 'Biblioteca ou ferramenta open source',
    statusLabel: 'Não é SaaS — Governança interna',
    statusType: 'nao_saas',
    description:
      'Não significa contratação de SaaS, mas deve seguir a política interna de software, licença, vulnerabilidades, manutenção e origem das dependências.',
  },
  {
    id: 'validate-ti',
    title: '“Validar rede / política”',
    statusLabel: 'Depende da rede e catálogo BRF',
    statusType: 'validar_ti',
    description:
      'Depende das regras de rede e do catálogo corporativo; não é confirmação de que o serviço esteja aprovado ou bloqueado na BRF.',
  },
];
