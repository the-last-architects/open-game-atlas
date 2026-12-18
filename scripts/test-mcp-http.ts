import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'

const port = Number(process.env.MCP_PORT ?? 3333)
const client = new Client({ name: 'open-game-atlas-http-smoke-test', version: '0.1.0' })
const transport = new StreamableHTTPClientTransport(new URL(`http://127.0.0.1:${port}/mcp`))

await client.connect(transport)
const tools = await client.listTools()
const result = await client.callTool({ name: 'atlas.get_project', arguments: { id: 'godot' } })

if (tools.tools.length < 3 || !result.content?.length) throw new Error('MCP HTTP smoke test failed')
console.log(`MCP HTTP tools=${tools.tools.length} get_project=ok`)
await client.close()
