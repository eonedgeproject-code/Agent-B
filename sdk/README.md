# @agentb/sdk

TypeScript SDK for AgentB — privacy-preserving agent coordination on Solana.

## Install
```bash
npm install @agentb/sdk
```

## Usage
```typescript
import { AgentBClient } from '@agentb/sdk';

const client = new AgentBClient(connection, wallet);
await client.registerAgent({ capabilities: 0x03n, endpoint: '...', initialStake: 500_000_000n });
```
