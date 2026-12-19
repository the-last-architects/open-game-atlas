# Open Game Atlas MCP

Open Game Atlas exposes the curated catalogue through the Model Context Protocol. The service is read-only. It helps an agent search, inspect, and recommend projects, creators, and reusable skills. It does not clone repositories, run setup commands, or deploy third-party code by itself.

## Local stdio

From a clone of this repository:

```bash
pnpm install
pnpm mcp:stdio
```

MCP clients that accept a command configuration can use:

```json
{
  "mcpServers": {
    "open-game-atlas": {
      "command": "pnpm",
      "args": ["--dir", "/path/to/open-game-atlas", "mcp:stdio"]
    }
  }
}
```

The stdio process writes protocol messages to stdout. Keep logs and client output separate from that stream.

## Streamable HTTP

Start the local HTTP transport:

```bash
pnpm mcp:http
# MCP_PORT=8787 pnpm mcp:http
```

The endpoint is `http://127.0.0.1:3333/mcp` by default. It accepts MCP `POST` requests using the Streamable HTTP transport. Put a reverse proxy or an authenticated gateway in front of it before exposing it beyond localhost.

## Tools

- `atlas.list_projects` searches by text, category, technology, deployment target, license, and result limit.
- `atlas.get_project` returns one stable project record, including `cover`, `coverSource`, `showcases`, and `launches`.
- `atlas.recommend` ranks a small, explainable stack from a natural-language game brief.
- `atlas.list_creators` searches teams, foundations, and people connected to Atlas projects.
- `atlas.get_creator` returns public links, projects, and works for one creator.
- `atlas.list_skills` searches reusable game-making skills and their supporting projects.
- `atlas.get_skill` returns one skill with related projects and creators.

The `atlas://catalog` resource exposes the complete current snapshot. The same records are available as static JSON at [`/api/projects.json`](../public/api/projects.json), which is the best fallback for clients that do not support MCP.

## Smoke checks

```bash
pnpm mcp:smoke
pnpm mcp:http:smoke
```

Recommendations are discovery signals. Before using a project in production, follow its repository and documentation links, verify the current license, and review its release state.
