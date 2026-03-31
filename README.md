# Star Wars Characters — Desafio Técnico

Aplicação frontend que consome a API pública [SWAPI](https://swapi.dev) para exibir uma lista de personagens do universo Star Wars com infinite scroll e busca em tempo real.

---

## Screenshots

| Listagem                                                | Busca sem resultado                                             |
| ------------------------------------------------------- | --------------------------------------------------------------- |
| ![Listagem de personagens](public/screens/listagem.png) | ![Busca sem resultado](public/screens/busca-nao-encontrada.png) |

| Detalhe do personagem                               | Página 404                                  |
| --------------------------------------------------- | ------------------------------------------- |
| ![Detalhe do personagem](public/screens/single.png) | ![Página 404](public/screens/not-found.png) |

| Cobertura de testes                                 |
| --------------------------------------------------- |
| ![Cobertura de testes](public/screens/coverage.png) |

---

## Como rodar o projeto

### Pré-requisitos

- Node.js 18+
- pnpm (recomendado) ou npm

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd desafio

# Instale as dependências
pnpm install

# Configure as variáveis de ambiente
cp .env.example .env.local
```

### Variáveis de ambiente

```env
NEXT_PUBLIC_API_URL=https://swapi.dev/api
```

### Desenvolvimento

```bash
pnpm dev
```

Acesse [http://localhost:3000](http://localhost:3000)

### Build de produção

```bash
pnpm build
pnpm start
```

---

## Stack tecnológica

| Tecnologia     | Versão | Uso                           |
| -------------- | ------ | ----------------------------- |
| Next.js        | 16     | Framework (App Router)        |
| TypeScript     | 5      | Tipagem estática              |
| TailwindCSS    | 4      | Estilização                   |
| TanStack Query | 5      | Gerenciamento de server state |
| Axios          | 1      | Cliente HTTP                  |
| Zod            | 4      | Validação de dados em runtime |
| ESLint         | 9      | Linting                       |
| Prettier       | 3      | Formatação de código          |

---

## Funcionalidades

- ✅ Listagem de personagens com grid responsivo
- ✅ Infinite scroll com `IntersectionObserver`
- ✅ Busca com debounce de 400ms
- ✅ URL state para busca (`?q=Luke`) — compartilhável e refresh-safe
- ✅ Página de detalhe individual por personagem
- ✅ Skeleton loading durante carregamento
- ✅ Estado de erro com botão de retry
- ✅ Estado vazio para buscas sem resultado
- ✅ Página 404 personalizada
- ✅ SEO com `generateMetadata` dinâmico por página

---

## Decisões técnicas

### Arquitetura Feature-based

O projeto segue uma estrutura orientada a features (DDD-lite), onde toda a lógica relacionada a `people` fica isolada em `src/features/people/`:

```
src/
├── app/                         # Rotas do Next.js (App Router)
├── components/ui/               # Componentes globais reutilizáveis
├── features/
│   └── people/
│       ├── components/          # Componentes da feature
│       ├── constants/           # Dados estáticos de domínio
│       ├── hooks/               # Hooks com TanStack Query
│       ├── schemas/             # Schemas Zod (source of truth)
│       ├── services/            # Chamadas de API
│       ├── types/               # Tipos derivados dos schemas Zod
│       └── utils/               # Funções utilitárias puras
├── lib/                         # Configuração de libs (Axios)
└── providers/                   # Providers globais (TanStack Query)
```

### Zod como source of truth

Os schemas Zod validam a resposta da API em runtime (`schema.parse(data)`), e os tipos TypeScript são derivados via `z.infer<>`. Assim, runtime e compile-time nunca ficam dessincronizados.

### URL state para busca

A busca utiliza `useSearchParams` + `router.replace()` ao invés de `useState`, permitindo:

- URLs compartilháveis (`/?q=Luke`)
- Manutenção da busca ao recarregar a página
- Histórico de navegação funcional com botão "voltar"

### QueryClient com singleton no browser

O `QueryClient` segue o padrão oficial do TanStack Query para Next.js App Router: nova instância por request no servidor (evita leak entre usuários) e singleton no browser (cache persistente entre re-mounts).

---

## Melhorias com mais tempo

- **Starships / Films / Planets** — páginas para as demais entidades da SWAPI, aproveitando a estrutura feature-based já existente
- **Favoritos** — persistência local (localStorage) de personagens favoritados
- **Filtros avançados** — filtrar por gênero, espécie, presença em filmes
