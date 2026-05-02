import { Mastra } from "@mastra/core/mastra";
import { Agent } from "@mastra/core/agent";
import { anthropic } from "@ai-sdk/anthropic";
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";
import { PinoLogger } from "@mastra/loggers";
import { VercelDeployer } from "@mastra/deployer-vercel";

// Skeleton sanity-check agent. Proves the runtime works end-to-end:
// LLM call → response. Replace with real agents per app:
//   - rentalRouter (Rental Manager 6-tier intelligence)
//   - autostudioWorkflow (script → tts → render → upload pipeline)
//   - lofiPipeline (compose → master → upload)
//   - aria (personal assistant with MCP tools)
//   - council (multi-agent deliberation)
//   - appFactoryReviewCrew (parallel Sonnet/Haiku/Codex review)

const echoAgent = new Agent({
  id: "echo",
  name: "echo",
  description: "Sanity-check agent. Proves the runtime works.",
  instructions:
    "You are a sanity-check agent. When the user sends you any message, " +
    "reply with exactly: 'mastra ok — received: <their message>'",
  model: anthropic("claude-haiku-4-5-20251001"),
  memory: new Memory({
    storage: new LibSQLStore({ id: "echo-memory", url: "file::memory:" }),
  }),
});

export const mastra = new Mastra({
  agents: { echoAgent },
  logger: new PinoLogger({ name: "mastra", level: "info" }),
  deployer: new VercelDeployer(),
});
