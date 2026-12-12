export type Project = {
  slug: string
  title: string
  subtitle: string
  text: string
  tags: string[]
  cover: string
  logo: string
  github: string
  site: string
  download?: string
  featured?: boolean
  highlights?: string[]
  screenshots?: string[]
}

export const projects: Project[] = [
  {
    slug: "nextcm",
    title: "NextCM",
    subtitle: "Desktop football manager · Tauri + React",
    text: "A fan-made tribute to a classic early-2000s football management game, rebuilt from scratch as a modern desktop app with an up-to-date 2025/26 database.",
    tags: ["React 19", "TypeScript", "Tauri 2", "Rust", "SQLite"],
    cover: "/img/Apps/nextcm/mockup.webp",
    logo: "/img/AppLogos/nextcm.svg",
    github: "https://github.com/Victorb999/NextCm",
    site: "https://victorb999.github.io/NextCm/",
    download: "https://github.com/Victorb999/NextCm/releases",
    featured: true,
    highlights: [
      "Desktop app built with Tauri 2: a dense, keyboard-fast React 19 + TypeScript UI over a native simulation core.",
      "A playable world in SQLite: 144k+ people, 11k clubs and 400 competitions, with leagues from Brazil to Europe.",
      "Live match day with minute-by-minute commentary, drag-and-drop tactics, transfer market with AI-driven clubs, scouting, press conferences and save games.",
      "Deterministic simulation: the same seed always produces the same season, which makes the game rules testable.",
      "Built with AI-assisted, context-driven development, documented with project guides, roadmap and changelog.",
    ],
    screenshots: [
      "/img/Apps/nextcm/partida.png",
      "/img/Apps/nextcm/tacticas.png",
      "/img/Apps/nextcm/plantel.png",
      "/img/Apps/nextcm/classificacao.png",
    ],
  },
  {
    slug: "projetolojatop",
    title: "Loja Top",
    subtitle: "Full stack store manager",
    text: "A point-of-sale back office for a small shop: register customers and products, ring up sales item by item and close the day with a sales report, all in one Next.js app with its own API and database.",
    tags: ["Next.js 14", "TypeScript", "Prisma", "PostgreSQL", "Tailwind", "Docker"],
    highlights: [
      "Full stack in one codebase: Next.js route handlers serve a REST API for customers, products, sales and sale items.",
      "Relational model in PostgreSQL managed with Prisma: schema migrations, seed data and typed queries.",
      "Sales flow that links a customer to the products sold, with quantities, payment method and totals.",
      "Report by date range with the total for each payment method.",
      "Forms validated with React Hook Form + Zod, accessible UI built on Radix primitives, and light/dark theme.",
      "Runs with Docker Compose: the app and a Postgres container, with migrations applied on start.",
    ],
    cover: "/img/Apps/projetoLoja.png",
    logo: "/img/AppLogos/projetolojatop.svg",
    github: "https://github.com/Victorb999/projeto-loja-top",
    site: "https://projeto-loja-top.vercel.app/",
  },
  {
    slug: "receitastop",
    title: "ReceitasTop",
    subtitle: "Recipe cost calculator",
    text: "Helps people who cook to sell know what each recipe really costs: register ingredients with the price and size of the package you buy, add the amount each recipe uses, and get the total cost.",
    tags: ["Vue 3", "TypeScript", "SCSS", "Node", "Express", "Knex"],
    highlights: [
      "Vue 3 + TypeScript front end with Vue Router and a central store for ingredients and recipes.",
      "Cost is proportional to the amount used: if a 1000 g bag costs $10, a recipe that uses 200 g is charged $2.",
      "Own Node.js + Express API, organized in modules (controller, service, repository) with Knex migrations and seeds.",
      "Request bodies validated with Zod, typed errors handled by one middleware, and structured logs with Pino.",
      "Hand-written SCSS design system: variables, base styles and one file per component.",
    ],
    cover: "/img/Apps/receitastop.jpg",
    logo: "/img/AppLogos/receitastop.svg",
    github: "https://github.com/Victorb999/ReceitasTopFront",
    site: "https://receitastop.vercel.app",
  },
  {
    slug: "pokeagenda",
    title: "PokeAgenda",
    subtitle: "Pokédex with GraphQL",
    text: "A Pokédex and team builder on top of the PokeAPI GraphQL endpoint: browse every Pokémon by generation or type, open a full profile, then put together a team of six and see where it is weak.",
    tags: ["Next.js 14", "TypeScript", "GraphQL", "TanStack Query", "Jotai", "Tailwind"],
    highlights: [
      "Typed GraphQL queries generated with GraphQL Code Generator and cached with TanStack Query.",
      "Pokémon profile with stats on a radar chart, type matchups, moves, alternate forms and the full evolution chain.",
      "Team builder: pick six Pokémon and their moves, and the app finds the types that threaten the team and the types its moves cover.",
      "Famous trainers' teams ready to load and analyze, with pixel-art trainer sprites.",
      "Team and UI state managed with Jotai, plus a light/dark theme.",
    ],
    cover: "/img/Apps/PokeAgenda.png",
    logo: "/img/AppLogos/pokeagenda.svg",
    github: "https://github.com/Victorb999/pokemon-ql",
    site: "https://pokemon-ql.vercel.app/",
  },
  {
    slug: "animetop",
    title: "Anime Top",
    subtitle: "Anime catalog",
    text: "An anime discovery app powered by the Jikan (MyAnimeList) API: see what is airing this season and the all-time top list, or dig through the catalog with detailed filters.",
    tags: ["Next.js 15", "React 19", "TypeScript", "Zustand", "Tailwind"],
    highlights: [
      "Home with the current season and the top-rated anime, in category tabs.",
      "Search by title combined with genre, type, age rating, minimum score and sort order.",
      "Search filters, results and loading state shared through a single Zustand store.",
      "Anime page with synopsis, details and the embedded trailer, sized to the screen.",
      "A random anime pick for when you don't know what to watch.",
    ],
    cover: "/img/Apps/animetop.jpg",
    logo: "/img/AppLogos/animetop.svg",
    github: "https://github.com/Victorb999/anime-top",
    site: "https://anime-top-gray.vercel.app/",
  },
]
