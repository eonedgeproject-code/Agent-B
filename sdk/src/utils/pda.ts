import { PublicKey } from '@solana/web3.js';
import { PROGRAM_ID } from '../constants';

export function findAgentPda(authority: PublicKey): [PublicKey, number] {
  return PublicKey.findProgramAddressSync([Buffer.from('agent'), authority.toBuffer()], PROGRAM_ID);
}
export function findTaskPda(taskId: Uint8Array): [PublicKey, number] {
  return PublicKey.findProgramAddressSync([Buffer.from('task'), taskId], PROGRAM_ID);
}
export function findDisputePda(taskPda: PublicKey): [PublicKey, number] {
  return PublicKey.findProgramAddressSync([Buffer.from('dispute'), taskPda.toBuffer()], PROGRAM_ID);
}
