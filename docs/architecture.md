# Architecture notes

## Product boundary

Open Game Atlas is a discovery layer. It does not mirror source repositories, relicense third-party work, or claim that a project is safe for every production use. Each catalog entry points back to its canonical repository and documentation.

The first release is intentionally static. This keeps the public site fast, makes every change reviewable, and gives future API and MCP adapters one stable contract to target.

## Data flow

```text
src/data/projects.ts
        |
        | pnpm catalog:sync
        v
public/api/projects.json  --->  browser filters
public/api/categories.json
        |
        +--> creators / skills relations
        |
        +--> llms.txt guidance
        +--> MCP stdio / Streamable HTTP
```

`src/types.ts` is the TypeScript contract used by the UI. `public/schemas/project.schema.json`, `creator.schema.json`, and `skill.schema.json` are the public contracts used by external tooling. Changes to an entity should update its schema together.

## Stable concepts

- `id` is a lowercase stable identifier and should not be changed after publication.
- `category` is a controlled top-level facet. Use `tags` for narrower topics.
- `technologies` describes implementation or runtime choices. `deployment` describes where a user can run the result.
- `license` is the declared project license. It is a discovery signal and needs production verification.
- `setup` is a short human hint, never an executable instruction for an agent to run without user approval.
- `creatorIds` links a project to a curated person, team, or foundation. Creator records link back through `projectIds` and expose public profile links.
- `skills` describe reusable capability paths. Each skill points to the projects and creators that support it without changing the project's primary category.

## Future adapters

The repository is ready for three next adapters.

1. A metadata refresher can update community signals and release timestamps.
2. A compatibility service can calculate edges between engines, tools, assets and infrastructure.
3. A compatibility-aware MCP extension can add richer graph queries while keeping the current project, creator, and skill tools stable.

The adapters should remain outside the presentation layer. The site should continue to work if the live services are unavailable.

## Deployment

The GitHub Actions workflow publishes `dist/` to GitHub Pages. Vite uses the repository path only inside GitHub Actions so local development remains rooted at `/`.
