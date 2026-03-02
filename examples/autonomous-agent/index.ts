import { Connection, Keypair } from '@solana/web3.js';
import { AgentRuntime, AgentCapabilities } from '@agentb/runtime';

async function main() {
  const connection = new Connection('https://api.mainnet-beta.solana.com');
  const wallet = Keypair.fromSecretKey(/* your key */);

  const runtime = new AgentRuntime({
    connection,
    wallet,
    capabilities: BigInt(
      AgentCapabilities.COMPUTE | AgentCapabilities.INFERENCE
    ),
    initialStake: 500_000_000n,
    llmProvider: 'openai',
    llmModel: 'gpt-4o',
    memoryBackend: 'sqlite',
    taskDiscoveryInterval: 30_000,
    autoClaimMatching: true,
  });

  await runtime.start();
  console.log('Autonomous agent running...');

  process.on('SIGINT', async () => {
    await runtime.stop();
    process.exit(0);
  });
}

main().catch(console.error);
