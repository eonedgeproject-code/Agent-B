# Runtime API Reference

## AgentRuntime
Main entry point for running an autonomous agent.

```typescript
const runtime = new AgentRuntime({
  connection,
  wallet: keypair,
  capabilities: BigInt(COMPUTE | INFERENCE),
  initialStake: 500_000_000n,
  llmProvider: 'openai',
  memoryBackend: 'sqlite',
});

await runtime.start();
await runtime.stop();
```

## Modules (31)
- agent/ — Agent registration and management
- autonomous/ — Self-operating agent loop
- llm/ — LLM provider adapters (OpenAI, Ollama, Claude, xAI)
- tools/ — MCP-compatible tool registry
- memory/ — Pluggable storage (InMemory, SQLite, Redis)
- workflow/ — DAG compiler and executor
- proof/ — ZK proof generation with LRU cache
- voice/ — STT/TTS bridge
- desktop/ — Docker sandbox management
- gateway/ — WebSocket + HTTP API server
- ... and 21 more
