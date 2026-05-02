# @daniels-project-space/platform-agents

Mastra agent runtime for the daniels-project-space platform. The "brain" layer — agents, workflows, RAG, evals.

- **Framework**: [Mastra](https://mastra.ai) v1.31
- **Deploy target**: Vercel (auto-deploy from GitHub `main`)
- **LLM provider**: Anthropic (default), routable via `@ai-sdk/*`

## Add an agent

Drop into `src/mastra/index.ts`:

```ts
const myAgent = new Agent({
  id: "my-agent",
  name: "my-agent",
  instructions: "You are…",
  model: anthropic("claude-haiku-4-5-20251001"),
  memory: new Memory({ storage: new LibSQLStore({ id: "my-mem", url: "file::memory:" }) }),
});

export const mastra = new Mastra({
  agents: { myAgent /* + others */ },
  // ...
});
```

## Local dev

```bash
npm install
ANTHROPIC_API_KEY=sk-ant-... npm run dev
# Studio: http://localhost:4111
# API:    http://localhost:4111/api
```

## Build

```bash
npm run build   # writes Vercel-compatible bundle to .vercel/output
```

## Deploy

Auto-deploys on push to `main` via Vercel. Manual:

```bash
npx vercel deploy --prebuilt --prod
```

## Invoke a deployed agent

```bash
curl -X POST https://platform-agents.vercel.app/api/agents/echo/generate \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"hello"}]}'
```

## Conventions

- One agent per app domain (`rentalRouter`, `autostudioWorkflow`, `lofi`, `aria`, `council`, `appFactoryReviewCrew`)
- Agent `id` is kebab-case: `rental-router`, `autostudio-workflow`
- Workflows over single-agent loops when there's > 1 step
- Memory storage: in-memory (`file::memory:`) for stateless agents, LibSQL file or Convex for persistent

## Required env

- `ANTHROPIC_API_KEY` — default model provider
- (later) `OPENAI_API_KEY`, `OPENROUTER_API_KEY` — when agents fan out across providers

Live values vaulted in project-hub Convex secrets under `service: "anthropic"`.
