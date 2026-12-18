import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'

const command = process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm'
const transport = new StdioClientTransport({
  command,
  args: ['exec', 'tsx', 'mcp/stdio.ts'],
  stderr: 'pipe',
})
const client = new Client({ name: 'open-game-atlas-smoke-test', version: '0.1.0' })

await client.connect(transport)
const tools = await client.listTools()
const result = await client.callTool({ name: 'atlas.list_projects', arguments: { category: 'engines', limit: 3 } })
const recommendation = await client.callTool({ name: 'atlas.recommend', arguments: { brief: 'a browser 3D village', target: 'web', limit: 3 } })

if (tools.tools.length < 3 || !result.content?.length || !recommendation.content?.length) {
  throw new Error('MCP smoke test did not receive the expected tools and results')
}

console.log(`MCP tools=${tools.tools.length} list_projects=ok recommend=ok`)
await client.close()
