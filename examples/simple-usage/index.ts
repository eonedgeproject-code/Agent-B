import { Connection, Keypair } from '@solana/web3.js';
import { AgentBClient } from '@agentb/sdk';

async function main() {
  const connection = new Connection('https://api.devnet.solana.com');
  const wallet = Keypair.generate();
  const client = new AgentBClient(connection, wallet);

  // Register agent
  const agentPda = await client.registerAgent({
    capabilities: BigInt(0x03), // COMPUTE | INFERENCE
    endpoint: 'https://my-agent.example.com',
    initialStake: 500_000_000n,
  });
  console.log('Agent registered:', agentPda.toBase58());

  // Create task
  const taskPda = await client.createTask({
    description: 'Classify 1000 text samples',
    reward: 20_000_000n, // 0.02 SOL
    deadline: Math.floor(Date.now() / 1000) + 7200,
    requiredCapabilities: BigInt(0x02), // INFERENCE
  });
  console.log('Task created:', taskPda.toBase58());

  // Claim task
  await client.claimTask(taskPda);
  console.log('Task claimed');

  // Complete task
  const resultHash = new Uint8Array(32).fill(1);
  await client.completeTask(taskPda, resultHash);
  console.log('Task completed — escrow released');
}

main().catch(console.error);
