# @agentb/runtime

Agent runtime infrastructure for AgentB coordination on Solana.

## Install
```bash
npm install @agentb/runtime
```

## Usage
```typescript
import { AgentRuntime } from '@agentb/runtime';

const runtime = new AgentRuntime({ connection, wallet, capabilities: 0x03n, initialStake: 500_000_000n });
await runtime.start();
```
