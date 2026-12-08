<<<<<<< HEAD

# 🎮 Pokédex — React + PokéAPI

Uma Pokédex interativa desenvolvida com React, JavaScript e CSS, utilizando a PokéAPI para consumir informações dos Pokémon e exibir seus dados em uma interface moderna e responsiva.

O projeto apresenta os 151 Pokémon da primeira geração, permitindo explorar suas imagens, tipos, habilidades, características físicas e atributos de batalha por meio de cards interativos.

---

## 📸 Sobre o projeto

A aplicação foi desenvolvida com o objetivo de praticar conceitos fundamentais do desenvolvimento Front-end, incluindo consumo de APIs, gerenciamento de estados, componentes React, efeitos, animações CSS e criação de interfaces responsivas.

A interface utiliza um painel de cards para apresentar os Pokémon. Ao selecionar um deles, uma janela de detalhes é exibida sobre a lista, permitindo visualizar informações adicionais sem sair da página.

---

## ✨ Funcionalidades

- [x] Listagem dos 151 primeiros Pokémon.
- [x] Consumo de API para obter os dados dos Pokémon.
- [x] Carregamento de imagens individuais.
- [x] Cards interativos com nome, imagem e numeração.
- [x] Animações ao passar o mouse sobre os cards.
- [x] Painel de detalhes expandido ao selecionar um Pokémon.
- [x] Exibição de imagem oficial em tamanho ampliado.
- [x] Identificação dos tipos de cada Pokémon.
- [x] Exibição de altura e peso.
- [x] Exibição das habilidades.
- [x] Barras visuais com os atributos de batalha.
- [x] Fechamento do painel ao clicar fora dele.
- [x] Botão para fechar o painel de detalhes.
- [x] Interface responsiva para diferentes tamanhos de tela.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| React.js | Construção da interface e componentes |
| JavaScript (ES6+) | Lógica da aplicação |
| CSS3 | Estilização, layout e animações |
| PokéAPI | Consumo dos dados dos Pokémon |
| Git e GitHub | Versionamento e hospedagem do código |

---

## 🌐 APIs utilizadas

O projeto utiliza duas fontes de dados para apresentar os Pokémon.

### 1. PokéAPI

Responsável por fornecer as informações dos Pokémon, incluindo:

- Nome;
- Número de identificação;
- Tipos;
- Altura;
- Peso;
- Habilidades;
- Atributos de batalha.

API utilizada:

https://pokeapi.co/api/v2/pokemon?limit=151

Os detalhes individuais são carregados por meio da URL específica de cada Pokémon retornada pela API.

Documentação:

https://pokeapi.co/docs/v2

### 2. Pokémon Sprites — GitHub

Responsável por fornecer as imagens dos Pokémon exibidas nos cards.

Fonte das imagens:

https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/

Para o painel expandido, são utilizadas as imagens oficiais disponibilizadas pela própria PokéAPI, quando disponíveis.

---

## 🎨 Interface e experiência do usuário

A interface foi desenvolvida com uma proposta visual moderna, utilizando um tema escuro, cards arredondados e animações suaves.

### Cards interativos

Cada Pokémon é apresentado em um card contendo sua imagem, nome e número de identificação.

Ao passar o mouse sobre um card, são aplicados efeitos de elevação, ampliação da imagem e destaque visual.

### Painel de detalhes

Ao clicar em um Pokémon, é aberto um painel sobreposto à lista principal.

O painel apresenta:

- Imagem ampliada do Pokémon;
- Nome e número de identificação;
- Tipos;
- Altura e peso;
- Habilidades;
- Atributos de batalha com indicadores visuais.

A janela pode ser fechada pelo botão de fechamento ou clicando fora do painel.

### Responsividade

O layout utiliza CSS Grid e Media Queries para adaptar a interface a diferentes resoluções, incluindo dispositivos móveis.

---

## ⚙️ Como executar o projeto

### Pré-requisitos

Antes de começar, você precisa ter instalado:

- Node.js;
- npm;
- Git (opcional).

### 1. Clone o repositório

```bash
git clone https://github.com/HiqueSteves/pokemon-list
```

### 2. Entre na pasta do projeto

```bash
cd nome-do-projeto
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute a aplicação

```bash
npm run dev
```

### 5. Acesse no navegador

Normalmente, o Vite disponibiliza a aplicação em:

```text
http://localhost:5173
```

---

## 📁 Estrutura do projeto

A estrutura principal dos arquivos utilizados é:

```text
pokedex/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │
│   ├── PokemonList.jsx
│   ├── PokemonList.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Observação: a estrutura acima é uma referência. Os diretórios podem variar conforme a organização utilizada no projeto.*

---

## 🧠 Conceitos praticados

Durante o desenvolvimento, foram trabalhados conceitos importantes do desenvolvimento Front-end:

- Componentização com React;
- Hooks `useState` e `useEffect`;
- Consumo de APIs utilizando `fetch`;
- Requisições assíncronas com `async/await`;
- Manipulação de arrays com `map`;
- Renderização dinâmica de componentes;
- Gerenciamento de estados;
- Eventos de clique;
- Manipulação de classes CSS;
- Animações e transições;
- CSS Grid;
- Responsividade com Media Queries.

---

## 🚀 Melhorias futuras

Algumas funcionalidades que podem ser implementadas em versões futuras:

- [ ] Barra de pesquisa por nome ou número;
- [ ] Filtros por tipo de Pokémon;
- [ ] Paginação ou carregamento progressivo;
- [ ] Navegação entre Pokémon dentro do painel de detalhes;
- [ ] Exibição das evoluções;
- [ ] Informações sobre experiências e movimentos;
- [ ] Favoritar Pokémon;
- [ ] Modo claro e escuro;
- [ ] Melhorias de acessibilidade;
- [ ] Otimização do carregamento das imagens.

---

## 📚 Créditos e referências

- **PokéAPI:** https://pokeapi.co/
- **PokéAPI Documentation:** https://pokeapi.co/docs/v2
- **Pokémon Sprites:** https://github.com/PokeAPI/sprites

Os dados e imagens dos Pokémon são fornecidos por serviços externos. Este projeto é independente e não possui vínculo oficial com a Nintendo, Game Freak ou The Pokémon Company.

---

## 👨‍💻 Desenvolvedor

Projeto desenvolvido por **Henrique Esteves** como parte dos estudos e práticas de desenvolvimento Front-end.

**Tecnologias:** React | JavaScript | CSS | APIs REST

---

⭐ Se você gostou do projeto, considere deixar uma estrela no repositório!
=======
# pokemon-list
Pokédex interativa desenvolvida com React e PokéAPI.
>>>>>>> e956dd1a7c65365c8ed95ab8e93dbd83e4907ee8
