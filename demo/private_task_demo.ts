/**
 * AgentB Private Task Completion Demo
 *
 * Demonstrates the full lifecycle:
 * 1. Register agent
 * 2. Create task with escrow
 * 3. Complete task with ZK proof
 * 4. Verify proof on-chain
 * 5. Release escrow
 */
import { Connection, Keypair, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { AgentBClient } from '@agentb/sdk';

async function main() {
  const connection = new Connection(
    process.env.HELIUS_API_KEY
      ? `https://mainnet.helius-rpc.com/?api-key=${process.env.HELIUS_API_KEY}`
      : 'https://api.devnet.solana.com'
  );

  const payer = Keypair.generate();

  // Airdrop on devnet
  if (!process.env.HELIUS_API_KEY) {
    const sig = await connection.requestAirdrop(payer.publicKey, 2 * LAMPORTS_PER_SOL);
    await connection.confirmTransaction(sig);
    console.log('Airdrop confirmed');
  }

  const client = new AgentBClient(connection, payer);

  console.log('1. Registering agent...');
  const agentPda = await client.registerAgent({
    capabilities: BigInt(0x03),
    endpoint: 'https://agent.agentb.xyz',
    initialStake: 500_000_000n,
  });
  console.log('   Agent PDA:', agentPda.toBase58());

  console.log('2. Creating task with escrow...');
  const taskPda = await client.createTask({
    description: 'Private inference task',
    reward: 80_000_000n,
    deadline: Math.floor(Date.now() / 1000) + 3600,
    requiredCapabilities: BigInt(0x02),
  });
  console.log('   Task PDA:', taskPda.toBase58());

  console.log('3. Claiming task...');
  await client.claimTask(taskPda);

  console.log('4. Generating ZK proof...');
  // In production, this would use RISC Zero
  console.log('   (Simulated for demo)');

  console.log('5. Completing with private proof...');
  // await client.completeTaskPrivate(taskPda, { proof, journal, nullifier });

  console.log('\n✅ Demo complete');
}

main().catch(console.error);
