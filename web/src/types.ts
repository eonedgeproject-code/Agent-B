export type ViewId = 'chat' | 'status' | 'skills' | 'tasks' | 'memory' | 'activity' | 'desktop' | 'settings' | 'payment';
export type ConnectionState = 'connecting' | 'connected' | 'disconnected' | 'error';
export interface WSMessage { type: string; payload?: unknown; }
export interface ApprovalRequest { id: string; tool: string; args: Record<string, unknown>; }
