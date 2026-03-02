import { LLMTaskExecutor } from '@agentb/runtime';

const executor = new LLMTaskExecutor({
  provider: 'openai',
  model: 'gpt-4o',
  systemPrompt: 'You are an AI agent that completes tasks on the AgentB protocol.',
});

const result = await executor.execute({
  taskDescription: 'Analyze sentiment of the following tweets...',
  tools: ['web_search', 'text_analysis'],
  maxTokens: 4096,
});

console.log('Execution result:', result);
