import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'

const port = Number(process.env.MCP_PORT ?? 3333)
const client = new Client({ name: 'open-game-atlas-http-smoke-test', version: '0.1.0' })
const transport = new StreamableHTTPClientTransport(new URL(`http://127.0.0.1:${port}/mcp`))

await client.connect(transport)
const tools = await client.listTools()
const result = await client.callTool({ name: 'atlas.get_project', arguments: { id: 'godot' } })
const creator = await client.callTool({ name: 'atlas.get_creator', arguments: { id: 'godot-foundation' } })
const skill = await client.callTool({ name: 'atlas.get_skill', arguments: { id: 'web-3d' } })
const projectPayload = JSON.parse((result.content?.[0] as { text: string }).text)
const creatorPayload = JSON.parse((creator.content?.[0] as { text: string }).text)
const skillPayload = JSON.parse((skill.content?.[0] as { text: string }).text)

if (tools.tools.length < 7 || !result.content?.length || !Array.isArray(projectPayload.showcases) || !Array.isArray(creatorPayload.projects) || !Array.isArray(skillPayload.projects)) throw new Error('MCP HTTP smoke test failed')
console.log(`MCP HTTP tools=${tools.tools.length} get_project=ok showcases=ok`)
await client.close()
