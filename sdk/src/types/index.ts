export interface RegisterAgentParams { capabilities: bigint; endpoint: string; initialStake: bigint; }
export interface CreateTaskParams { description: string; reward: bigint; deadline: number; requiredCapabilities: bigint; }
export interface PrivateCompletionParams { proof: Uint8Array; publicInputs: Uint8Array; nullifier: Uint8Array; }
export type TaskStatus = 'created' | 'claimed' | 'completed' | 'cancelled' | 'disputed';
export type AgentStatus = 'active' | 'suspended' | 'deregistered';
export type AgentCapabilities = bigint;
