# Mapeamento do ecosistema AdmControles

## 1. Resumo executivo

A conta `AdmControles` possui atualmente três repositórios públicos visíveis:

| Repositório | Finalidade identificada | Tecnologia |
|---|---|---|
| [Gerenciador-de-Projetos-ADM-CO](https://github.com/AdmControles/Gerenciador-de-Projetos-ADM-CO) | Solicitações, acompanhamento, prioridades e administração de demandas | React 19, TypeScript, Vite, Cloudflare Pages Functions e D1 |
| [Acesso-R-pido](https://github.com/AdmControles/Acesso-R-pido) | Página estática de atalhos | HTML |
| [Riscos-Controles-Controladoria-Facilities-News](https://github.com/AdmControles/Riscos-Controles-Controladoria-Facilities-News) | Portal estático de informações, riscos, controles e notícias | HTML |

O núcleo da solução é o gerenciador publicado em https://gerenciador-de-projetos.pages.dev/. Ele é chamado internamente de “Nota Dois” e apresenta como título de negócio “Gerenciador de Tarefas - ADM&CO”.

## 2. Como o gerenciador funciona

1. O usuário abre o portal.
2. Escolhe o perfil **Ponto Focal** ou **Dev / KeyUser**.
3. O frontend consulta uma API de autenticação.
4. O servidor valida usuário, senha, grupo e perfil.
5. Quando autorizado, cria uma sessão com token válido por 12 horas.
6. Demandas, áreas, desenvolvedores, prioridades e logs são carregados pela API.
7. Cada operação é sincronizada com o banco Cloudflare D1.
8. O ponto focal só visualiza e altera registros vinculados ao seu usuário ou grupo.
9. Desenvolvedores e KeyUsers possuem permissões administrativas maiores.

## 3. Arquitetura

```text
Navegador
   |
   | React / TypeScript
   v
Cloudflare Pages
   |
   | Pages Functions: /api/*
   v
Cloudflare D1 - SQLite
```

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- componentes responsivos e modais

Páginas e áreas principais:

- autenticação
- solicitação de novo indicador
- solicitação de melhoria ou manutenção
- quadro de gerenciamento
- ajuste de prioridades
- área do desenvolvedor
- logs e histórico
- configurações
- administração de grupos e usuários

### Backend

O backend utiliza Cloudflare Pages Functions escritas em JavaScript e um servidor Express opcional em [server.ts](https://github.com/AdmControles/Gerenciador-de-Projetos-ADM-CO/blob/main/server.ts) para execução local.

O banco configurado em [wrangler.toml](https://github.com/AdmControles/Gerenciador-de-Projetos-ADM-CO/blob/main/wrangler.toml) é o D1:

- binding: `DB`
- banco: `gerenciador-projetos-logs`
- saída de build Pages: `dist`

### Banco de dados

As migrações em [migrations](https://github.com/AdmControles/Gerenciador-de-Projetos-ADM-CO/tree/main/migrations) criam tabelas para:

- usuários
- grupos
- níveis de acesso
- sessões
- tentativas de autenticação
- senhas de perfis
- demandas compartilhadas
- áreas
- desenvolvedores
- solicitações de prioridade
- logs das demandas
- monitoramento de inserções, exclusões e alterações

Os dados mais importantes ficam em JSON dentro da tabela `portal_shared_records`, separados pelas coleções:

- `demands`
- `areas`
- `developers`
- `priorityRequests`

## 4. Perfis e permissões

### Ponto Focal

- entra com e-mail corporativo e senha
- pode fazer a solicitação inicial
- pode criar solicitações de prioridade
- visualiza demandas próprias
- líderes, chefes e perfis com visão mestre podem visualizar a equipe do grupo
- não pode excluir registros
- não pode alterar áreas ou desenvolvedores
- não pode alterar uma demanda já registrada fora de suas regras

### Desenvolvedor

- entra por senha de perfil
- possui acesso amplo às demandas
- pode gerenciar registros operacionais
- pode excluir logs mediante confirmação por senha

### KeyUser / Admin

- autentica por senha administrativa
- administra grupos
- cadastra, edita e remove usuários
- ativa ou desativa usuários e grupos
- altera senhas de perfis
- configura visões mestre
- pode gerenciar dados compartilhados

## 5. APIs principais

### Autenticação

| Método | Endpoint | Função |
|---|---|---|
| `POST` | `/api/auth/lookup-email` | Verifica se o e-mail está cadastrado |
| `POST` | `/api/auth/focal-login` | Login do ponto focal |
| `POST` | `/api/auth/role-login` | Login de Dev ou KeyUser |
| `POST` | `/api/auth/verify-keyuser` | Confirma acesso a configurações |
| `POST` | `/api/auth/verify-delete` | Confirma senha para exclusão |
| `GET` | `/api/auth/session` | Recupera a sessão atual |

### Administração

| Método | Endpoint | Função |
|---|---|---|
| `GET` | `/api/admin/access-directory` | Lista grupos e usuários |
| `POST` | `/api/admin/groups` | Cria grupo |
| `PATCH` | `/api/admin/groups/:id` | Atualiza grupo |
| `DELETE` | `/api/admin/groups/:id` | Exclui grupo sem usuários |
| `POST` | `/api/admin/users` | Cria usuário |
| `PATCH` | `/api/admin/users/:id` | Atualiza usuário |
| `DELETE` | `/api/admin/users/:id` | Remove usuário |
| `POST` | `/api/admin/role-passwords` | Altera ou restaura senhas de perfil |

### Dados compartilhados

Arquivo de implementação: [functions/api/shared-state.js](https://github.com/AdmControles/Gerenciador-de-Projetos-ADM-CO/blob/main/functions/api/shared-state.js)

| Método | Endpoint | Função |
|---|---|---|
| `GET` | `/api/shared-state` | Lê o estado compartilhado permitido |
| `POST` | `/api/shared-state` | Sincroniza ou exclui registros compartilhados |

Coleções suportadas:

- `demands`
- `areas`
- `developers`
- `priorityRequests`

Limites atuais:

- até 25 registros por sincronização
- até 1.900.000 bytes por registro
- até 5.000.000 bytes por requisição

### Logs

Arquivo de implementação: [functions/api/logs.js](https://github.com/AdmControles/Gerenciador-de-Projetos-ADM-CO/blob/main/functions/api/logs.js)

| Método | Endpoint | Função |
|---|---|---|
| `GET` | `/api/logs` | Lista logs visíveis ao perfil |
| `POST` | `/api/logs` | Salva até 100 logs por chamada |
| `DELETE` | `/api/logs` | Exclui um log mediante perfil autorizado |
| `GET` | `/api/logs?format=table` | Lista a visão de tabela; restrita a perfis privilegiados |

## 6. Segurança observada no código

- Bearer token armazenado no banco por hash SHA-256
- sessão válida por 12 horas
- senhas individuais com salt e PBKDF2/SHA-256
- senha individual adicional criptografada com AES-GCM
- limite de tentativas de autenticação por IP
- conteúdo separado por perfil e grupo
- API valida tamanho e formato das requisições
- configuração de secretas deve ser feita no Cloudflare

Pontos sensíveis não devem ser versionados:

- `PORTAL_PASSWORD_KEY`
- `PORTAL_DEV_PASSCODE`
- `PORTAL_KEYUSER_PASSCODE`
- `PORTAL_FOCAL_DEFAULT_PASSCODE`
- `GEMINI_API_KEY`

## 7. Outros repositórios

### Acesso-R-pido

Página HTML estática destinada a atalhos internos. Possui duas cópias equivalentes do arquivo: `Index.html` e `index.html`.

### Riscos-Controles-Controladoria-Facilities-News

Portal HTML estático concentrado em notícias e informações de áreas relacionadas a riscos, controles, controladoria e facilities. Também possui `Index.html` e `index.html`.

## 8. Visão simplificada do fluxo de uma demanda

```text
Ponto Focal cria demanda
        |
        v
Frontend envia dados para /api/shared-state
        |
        v
Backend valida sessão e pertencimento ao grupo
        |
        v
Registro é salvo em portal_shared_records
        |
        v
Dev/KeyUser acompanha e altera o andamento
        |
        v
Mudanças são registradas em logs
        |
        v
Histórico fica em demand_logs
```

## 9. Fonte do levantamento

- Organização: https://github.com/AdmControles
- Repositório principal: https://github.com/AdmControles/Gerenciador-de-Projetos-ADM-CO
- Aplicação publicada: https://gerenciador-de-projetos.pages.dev/

## 10. Serviços externos e SaaS para solicitação à TI

### 1. Cloudflare Pages

**Classificação:** obrigatório para execução atual da aplicação.

O portal está hospedado em `gerenciador-de-projetos.pages.dev` e usa Cloudflare Pages. O ambiente pode exigir:

- acesso ao projeto Cloudflare Pages
- liberacao de DNS ou URL corporativa, caso seja publicado em domínio próprio
- permissão para acessar Cloudflare Pages a partir da rede
- cadastro de secretas como `PORTAL_PASSWORD_KEY`
- acesso administrativo ao D1 e às migrações
- homologação da infraestrutura Cloudflare para dados corporativos

### 2. Cloudflare D1

**Classificação:** obrigatória como banco atual.

É o banco SQLite gerenciado pelo Cloudflare. Armazena usuários, grupos, sessões, demandas, logs e preferências compartilhadas.

Solicitar à TI:

- aplicação de controles para dados corporativos no banco
- política de backup, retenção e acesso
- homologação de armazenamento no Cloudflare
- residência/gravidade dos dados
- permissões administrativas para administradores da aplicação

### 3. Google Fonts

**Classificação:** serviço externo observado em execução.

O HTML carrega fontes por `fonts.googleapis.com` e `fonts.gstatic.com`. Solicitar:

- permitir acesso HTTPS aos domínios Google Fonts
- liberar `fonts.googleapis.com`
- liberar `fonts.gstatic.com`

Se os domínios forem bloqueados, a interface continua provavelmente funcionando, mas pode usar fontes padrão.

### 4. Conta corporativa MBRF

**Classificação:** usado pela aplicação, mas não foi identificado integração técnica com Microsoft.

Os usuários são identificados por e-mails no domínio `mbrf.com`, mas o código não mostra Azure AD, Entra ID, Microsoft Graph ou OAuth/Microsoft 365. A autenticação é interna e baseada em e-mail, senha e sessão própria.

Solicitar à TI apenas se houver intenção de integrar autenticação corporativa:

- decisão sobre uso de SSO
- integração com Entra ID/Azure AD
- autorização do Microsoft Graph
- registro de aplicativo corporativo

Caso não haja integração planejada, não há acesso Microsoft demonstrável necessário apenas para usar o portal atual.

### 5. Google Gemini / Gemini API

**Classificação:** potencial ou legado; não foi confirmado como recurso ativo.

O projeto possui a dependência `@google/genai` e uma configuração chamada `GEMINI_API_KEY`, mas não foi encontrada uma chamada ativa a Gemini no levantamento do frontend publicado.

Antes de solicitar homologação:

- confirmar se a aplicação realmente usa IA
- confirmar qual modelo e região serão utilizados
- pedir acesso à Gemini API apenas se o recurso estiver ativo
- confirmar tratamento de dados enviados para o modelo

Não solicitar esta SaaS como obrigatória sem essa confirmação.

### 6. GitHub

**Classificação:** necessária para manutenção e desenvolvimento, não para o uso diário publicado.

O código está em um repositório público da organização `AdmControles`.

Solicitar à TI:

- acesso à organização ou repositório
- pessoas responsáveis por manutenção
- integração com Cloudflare Pages, se o deploy automático usa GitHub
- políticas de revisão, secrets e permissões

### 7. AI Studio e Cloud Run

**Classificação:** não confirmado como arquitetura atual.

Os comentários antigos de ambiente mencionam AI Studio e Cloud Run, mas o HTML publicado e o `wrangler.toml` mostram Cloudflare Pages. Isso não comprova que a aplicação atual depende desses serviços.

Antes de pedir acesso à TI, confirmar se são apenas artefatos de criação ou ambiente ativo.

### 8. NPM e bibliotecas abertas

**Classificação:** ferramentas de desenvolvimento, não SaaS de execução.

Dependências principais:

- React
- React DOM
- Vite
- Tailwind CSS
- Express
- Lucide React
- Motion
- JSZip
- dotenv
- @google/genai

Não parecem exigir contratos com SaaS separados, exceto quando uma dependência usa um serviço externo. Por segurança, devem ser auditadas por vulnerabilidades e licença.

## 11. Lista mínima para o pedido à TI

Para a operação atual comprovada, solicitar inicialmente:

1. Permitir HTTPS para `gerenciador-de-projetos.pages.dev`.
2. Permitir o carregamento das fontes `fonts.googleapis.com` e `fonts.gstatic.com`.
3. Autorizar o uso de Cloudflare Pages e Pages Functions pela aplicação.
4. Autorizar o uso de Cloudflare D1 para armazenamento de dados corporativos.
5. Definir backup, retenção, LGPD e acesso administrativo ao D1.
6. Confirmar se o deploy continua integrado ao GitHub.
7. Confirmar se existe necessidade real de Gemini API.
8. Confirmar se o aplicativo pode continuar sem integração SSO, ou iniciar projeto de integração com Entra ID.
