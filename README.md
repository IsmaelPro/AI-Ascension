# 🗡️ AI RPG Journey

An adventure map to learn AI Engineering — from zero to advanced — through a gamified learning experience.

## 🗺️ Regions

| # | Region | Topics |
|---|--------|--------|
| 1 | 🗺️ Beginner's Village | Prompt Engineering |
| 2 | 🏰 Agents' Fortress | Agents, Sub-agents, MCP |
| 3 | ⚗️ Alchemist's Tower | Token Management, Rules, Skills |
| 4 | ⚔️ Battlefield | Plan Mode vs Agent Mode, SDD |
| 5 | 🌆 City of the Future | Agentic SDLC, AI Automations |
| 6 | 🧠 Knowledge Sanctuary | RAG, LLMs |

## 🛠️ Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **React Router v6** (navigation)
- **i18next** (internationalization — pt-BR, en-US)

## 🚀 Getting started

```bash
npm install
npm run dev
```

## 🌍 Languages

The platform supports multiple languages out of the box. Add a new locale by creating a file in `src/i18n/locales/` and registering it in `src/i18n/index.ts`.

## 📦 Project structure

```
src/
├── components/     # Reusable UI components
├── data/           # Static data (regions, missions)
├── i18n/           # Translations and i18n config
│   └── locales/    # One file per language
├── pages/          # Route-level pages
├── styles/         # Global CSS
└── types/          # TypeScript interfaces
```
