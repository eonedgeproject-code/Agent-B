export interface AgentConfig {
  capabilities: bigint;
  endpoint: string;
  initialStake: bigint;
  llmProvider?: string;
  llmModel?: string;
  memoryBackend?: 'memory' | 'sqlite' | 'redis';
}
export interface RuntimeConfig extends AgentConfig {
  taskDiscoveryInterval?: number;
  autoClaimMatching?: boolean;
  maxConcurrentTasks?: number;
}
