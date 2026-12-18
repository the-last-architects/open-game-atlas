import { createServer } from 'node:http'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'
import { createAtlasServer } from './server.js'

const port = Number(process.env.MCP_PORT ?? 3333)

const readJsonBody = async (request: NodeJS.ReadableStream) => {
  const chunks: Buffer[] = []
  for await (const chunk of request) chunks.push(Buffer.from(chunk))
  const body = Buffer.concat(chunks).toString('utf8')
  return body ? JSON.parse(body) : undefined
}

const server = createServer(async (request, response) => {
  if (request.url !== '/mcp') {
    response.writeHead(404, { 'content-type': 'application/json' })
    response.end(JSON.stringify({ error: 'Use POST /mcp' }))
    return
  }

  try {
    const body = request.method === 'POST' ? await readJsonBody(request) : undefined
    const atlas = createAtlasServer()
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined })
    await atlas.connect(transport)
    await transport.handleRequest(request, response, body)
  } catch (error) {
    if (!response.headersSent) response.writeHead(500, { 'content-type': 'application/json' })
    response.end(JSON.stringify({ error: error instanceof Error ? error.message : 'MCP request failed' }))
  }
})

server.listen(port, () => {
  console.error(`Open Game Atlas MCP listening on http://127.0.0.1:${port}/mcp`)
})
