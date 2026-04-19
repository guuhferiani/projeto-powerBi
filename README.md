# Projeto BI Dashboard | Antigravity 🚀📊

![Dashboard BI Antigravity](./dashboard_preview.png)

Um painel de Inteligência de Negócios (Business Intelligence) tático e educacional construído em React + Vite. Projetado para funcionar com uma robusta processação nativa através de navegador, dispensando arquiteturas excessivamente complexas de banco de dados para permitir estudos focados em Front-end, Tratamento de Matrizes Dimensionais e criação de Dashboards de alta fidelidade visual (Visão C-Level).

---

## 🎯 Funcionalidades e Core Business

### 🧮 Motor Dinâmico de Filtros (Cadeia Reativa)
O sistema conta com filtros interativos instalados dinamicamente baseado na leitura bruta do JSON ou Planilha injetados através da engine:
- Menu em cascata rastreando campos de **País, Ano, Produto, Fabricante e Categoria**.
- Qualquer acionamento reescreve a memória transitória varrendo as instâncias de _KPI Cards_ e todos os eixos dos 5 motores construtores dos Gráficos simultaneamente respeitando lógicas condicionais interligadas.

### 💳 Cartões Focais de KPI
Destaque cirúrgico para a leitura corporativa que consome o conjunto ativo de dados em tela e realiza agrupamentos financeiros:
- Totalização das Receitas Brutas geradas com formatador nativo em BRL (R$).
- Cálculo ativo da Margem de Lucro Global (%) na linha selecionada.
- Volume unitário de saídas para avaliação física do inventário.

### 📈 Suite Gráfica em Grid 2D
Um conjunto diversificado de gráficos (renderizados pelo `Recharts`) que se comporta de maneira auto ajustável aos filtros injetados:
- Evolução Financeira Anual *(Aréa - Temporal)*
- Curva ABC (Top 10) Produtos Mais Vendidos *(Barras Horizontais com Orientação Y Oculta)*
- Distribuição Geográfica Global *(Rosca - País)*
- Fatia de Mercado de Fornecedores *(Rosca - Fabricantes)*
- Comparadores de Performance em Setor *(Colunas Verticais - Categoria)*

### 🧠 Importação Híbrida e ETL Nativo Automático
A aplicação roda sob dois dutos mestres de importação de dados:
**Duto 1 (Client-Side Arbitrário):** Arrastar planilhas cruas de Excel (`.xlsx, .csv`) ou `.json`. O script normaliza os vetores das colunas (removendo acentos e maiúsculas de "PróDuto" ou "RECEITA") achando os núcleos da informação sozinhos e adaptando no framework final.
**Duto 2 (Pipeline Integrado Corporativo):** O projeto já inclui uma super-conexão na tela via Fetch local que carrega, de uma só vez, mais de 137.000 (Mil) cruzamentos de registros polidos nativos provenientes de bancos brutos localizados em `base/` e estruturados pelo ETL auxiliar.

---

## 🛠 Como a Estrutura está Construída? (Diretórios `frontend/src/`)

- **/components/Layout**: Abriga sub-blocos não interativos como Header (Visor de C-Level, Botões Genéricos de Ação Visuais) e Sidebar (Para Navegação Futura).
- **/components/Dashboard**: Coração visual do painel. Contém a tipografia dos KPIs, as máscaras base para engatar Arrays na visualização Gráfica (`DistributionChart.jsx`, `SalesChart.jsx`, etc) bem como o invólucro do `FileUploader.jsx` contendo as proteções Try/Catch da importação local e botões de `fetch` local.
- **/utils/**: Casa do `dataProcessor.js`. É este arquivo independente que segura a abstração pesada Javascript capaz de transformar strings confusas em dados precisos, varrer matrizes à procura de ausências de colunas essenciais e cuspir Objetos organizados e calculados.
- **/public/base/**: Área de hospedagem do ecossistema legatário (`ETL.mjs`). É um Node Script programado estritamente para ler planilhas monstruosas de "Fatos" (Sales) separados das tabelas dimensão (Products) e atrelar ambos magicamente num único JSON master minificado disponível pela View.

---

## 💻 Tech-Stack Opcional

- **[React 18]** + **[Vite]** (Extrema fluidez no Server Side HMR);
- **[Tailwind V4]** (Através do `@tailwindcss/postcss` ditando a paleta de cores corporativa Indigo, Slate e Teal).
- **[Lucide-React]** (Iconografia consistente).
- **[SheetJS / xlsx]** (Motor de quebra de base binária do Planilha para Json Array Buffer).
- **[Recharts]** (Mecanismo D3 injetado ao DOM sem sobrecarga para plotagem interativa escalonável).

---

## ⚡ Guia de Inicialização do Projeto

Sendo a espinha dorsal de todo esse ecossistema localizada dentro da sub-pasta `/frontend`, observe os passos a seguir:

**1. Acessando a Cadeira e Inicializando NPM**
Via terminal PowerShell (ou genérico), navegue para onde está todo o Core React:
```bash
cd "Projeto Bi Dashboard/frontend"
# Instale os requerimentos necessários criados pela engenharia de software
npm install
```

**2. Dar partida na esteira Local**
Com as depedências construídas na nuvem ou puxadas de cache, execute o ambiente do Vite:
```bash
npm run dev
```
👉 Ele gerará um endereço dinâmico (geralmente [http://localhost:5173/](http://localhost:5173/)) diretamente atrelado ao seu DOM Browser. Tudo estará funcional para operar no arrastar de arquivos ou utilizar os botões integrados com o Banco de Teste!

**3. (Avançado) - Reexecutando o ETL do Banco Dimensional Base**
Se você adicionou, amanhã, uma nova planilha gigante à pasta `/base` root internacional ou alterou regras dos ID's nos produtos. Você precisará reconstruir o banco achatado de JSON utilizado no fetch corporativo:
```bash
# Entre no núcleo do pipeline público que está configurado como host 
cd "Projeto Bi Dashboard/frontend/public/base"
# Acione a abstração Back-End contendo regras ETL do Node FS:
node etl.mjs
```
