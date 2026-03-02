import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { registerAgentTools } from './tools/agent';
import { registerTaskTools } from './tools/task';
import { registerProofTools } from './tools/proof';

const server = new Server({ name: 'agentb-mcp', version: '0.1.0' }, { capabilities: { tools: {} } });

registerAgentTools(server);
registerTaskTools(server);
registerProofTools(server);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
