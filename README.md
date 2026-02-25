# Cognitops Studio 🚀

O **Cognitops Studio** é uma interface premium de Engineering Intelligence projetada para squads agênticas. Ele centraliza a gestão de backlog priorizado por IA, monitoramento de pipelines GitOps e auditoria autônoma de qualidade.

## ✨ Funcionalidades

- **Dashboard de Métricas DORA**: Visualização em tempo real de Lead Time, Deployment Frequency, MTTR e Change Failure Rate.
- **Backlog IA**: Gestão de User Stories com priorização automática baseada em valor de negócio (ROI) e densidade de esforço (Fibonacci).
- **Pipelines GitOps**: Monitoramento visual de deploys integrados com ArgoCD e Crossplane, incluindo gatilhos de auto-rollback.
- **Quality Intelligence Center (QIC)**: Auditoria autônoma de Pull Requests com checagem de cobertura de testes, segurança (SAST) e complexidade.
- **Design Agêntico**: Interface moderna e responsiva otimizada para monitoramento de agentes SRE e PO automatizados.

## 🛠️ Tecnologias Utilizadas

- **React 19** (Frontend)
- **TailwindCSS 3** (Styling)
- **Lucide React** (Ícones)
- **Recharts** (Gráficos)
- **React Scripts 5** (Tooling)

## 🚀 Como Rodar Localmente

### Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado (versão 18.x ou superior recomendada) e o `npm`.

### Passos para Instalação

1. **Clone o repositório ou navegue até o diretório**:
   ```bash
   cd cognitops-studio
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

### Como Rodar (Local)
1. Inicie o servidor de desenvolvimento:
   ```bash
   npm start
   ```

### Como Rodar via Docker
1. Certifique-se de ter o Docker instalado.
2. Construa a imagem:
   ```bash
   docker build -t cognitops-studio .
   ```
3. Rode o container:
   ```bash
   docker run -p 3000:80 cognitops-studio
   ```
   *Ou use docker-compose:*
   ```bash
   docker-compose up --build
   ```

Acesse em: [http://localhost:3000](http://localhost:3000).

## 📁 Estrutura do Projeto

- `src/App.js`: Componente principal contendo as telas de Dashboard, Backlog, Pipeline e Quality.
- `src/index.css`: Configurações globais e diretivas do TailwindCSS.
- `tailwind.config.js`: Configuração do design system (cores, fontes e extensões).

## 🛡️ Segurança

Este projeto segue diretrizes de arquitetura Zero-Trust. O acesso às funcionalidades de deploy e merge de PRs é monitorado pelo **Agent Quality** da Cognitops.

---
Desenvolvido por **Cognitops Engineering Team**.
