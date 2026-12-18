import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { createAtlasServer } from './server.js'

const server = createAtlasServer()
const transport = new StdioServerTransport()

await server.connect(transport)
