export const REPO_URL = 'https://github.com/alejandro-technology/mcp-anything';
export const RELEASES_URL = `${REPO_URL}/releases`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;
export const SKILL_URL = `${REPO_URL}/blob/main/skills/mcp-anything/SKILL.md`;

export interface HeroTerminalMode {
  id: 'local' | 'http';
  label: string;
  command: string;
  lines: {
    prefix: string;
    text: string;
    tone: 'muted' | 'signal' | 'verify' | 'ink';
  }[];
}

export const HERO_TERMINAL_MODES: HeroTerminalMode[] = [
  {
    id: 'local',
    label: '--local (AST)',
    command: 'mcp-anything generate --local ./api --out ./my-mcp',
    lines: [
      { prefix: '[scan]', text: 'detected NestJS + Express routes via pure-Go AST (0ms Node)', tone: 'muted' },
      { prefix: '[ir]', text: 'compiled canonical IR v1.0 (12 operations, 3 modules)', tone: 'signal' },
      { prefix: '[curate]', text: 'normalized snake_case names + MCP safety annotations', tone: 'muted' },
      { prefix: '[emit]', text: 'wrote TypeScript Clean Architecture server -> ./my-mcp', tone: 'ink' },
      { prefix: '[verify]', text: 'tsc --noEmit + stdio & Streamable HTTP (/mcp) handshake OK', tone: 'verify' },
      { prefix: 'ready', text: 'Run `cd ./my-mcp && npm run dev:inspect` to test tools', tone: 'verify' },
    ],
  },
  {
    id: 'http',
    label: '--http (OpenAPI)',
    command: 'mcp-anything generate --http https://petstore3.swagger.io/api/v3 --out ./petstore-mcp',
    lines: [
      { prefix: '[discover]', text: 'fetched OpenAPI 3.0 spec (JSON/YAML + Swagger UI/Redoc/Scalar)', tone: 'muted' },
      { prefix: '[ir]', text: 'resolved local $refs -> mcp-anything.ir.json (IR v1.0)', tone: 'signal' },
      { prefix: '[curate]', text: 'attached readOnlyHint, destructiveHint, idempotentHint', tone: 'muted' },
      { prefix: '[emit]', text: 'generated Zod v4 schemas + native fetch adapters -> ./petstore-mcp', tone: 'ink' },
      { prefix: '[verify]', text: 'initialize + tools/list passed on stdio and Streamable HTTP', tone: 'verify' },
      { prefix: 'ready', text: 'Zero embedded secrets. Configure auth via .env.example', tone: 'verify' },
    ],
  },
];

export interface WhyPillar {
  id: string;
  title: string;
  tag: string;
  description: string;
  detail: string;
}

export const WHY_PILLARS: WhyPillar[] = [
  {
    id: 'clean-arch',
    title: 'Production Clean Architecture',
    tag: 'domain / application / infrastructure',
    description:
      'Every generated server is organized into isolated feature modules with strict TypeScript (Node >= 20, ESM), Zod v4 validation, and native fetch.',
    detail: 'No monolithic single-file endpoint dumps.',
  },
  {
    id: 'dual-transport',
    title: 'Dual Transport from Day 1',
    tag: 'stdio + Streamable HTTP',
    description:
      'Run locally in Antigravity, Cursor, or Claude Desktop over stdio, or deploy remotely in containers on /mcp by setting MCP_TRANSPORT=http.',
    detail: 'Switch transports with one environment variable.',
  },
  {
    id: 'zero-secrets',
    title: 'Zero Embedded Secrets',
    tag: '.env.example',
    description:
      'No credentials or tokens are ever written into generated source files. Bearer, API Key, Basic, and custom headers wire strictly through env vars.',
    detail: 'Safe to commit generated servers to Git.',
  },
  {
    id: 'deterministic-json',
    title: 'Deterministic --json & Agent-First',
    tag: 'No LLM API keys',
    description:
      'Pure Go 1.23+ binary with reproducible output, structured --json stdout for CI and agents, and an official SKILL.md for semantic IR curation.',
    detail: 'Zero hallucinated routes or parameter types.',
  },
  {
    id: 'incremental-sync',
    title: 'Incremental sync',
    tag: 'mcp-anything sync --dry-run',
    description:
      'Re-scan evolving APIs and preview diffs before writing. Preserves human and agent-curated descriptions, server instructions, annotations, and auth env vars.',
    detail: 'Evolve APIs without losing curated context.',
  },
  {
    id: 'built-in-verify',
    title: 'Built-in Verification & Inspector',
    tag: 'verify + dev:inspect',
    description:
      'Validate every generated server end-to-end with tsc --noEmit, tsc build, and live initialize + tools/list handshakes across both transports.',
    detail: 'Debug interactively via npm run dev:inspect.',
  },
];

export interface PipelineStage {
  step: string;
  name: string;
  summary: string;
  artifact: string;
  commandHint: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: '01',
    name: 'Source',
    summary: 'Point the CLI at a live HTTP URL, an OpenAPI/Swagger spec, or local JS/TS or Go source code.',
    artifact: '--http | --spec | --local',
    commandHint: 'Accepts live URLs, JSON/YAML specs, or local repositories.',
  },
  {
    step: '02',
    name: 'Discovery',
    summary: 'Resolves OpenAPI 3.0/3.1 & Swagger 2.0 specs (including HTML docs) or parses 9 frameworks via pure-Go AST.',
    artifact: 'AST + OpenAPI Engine',
    commandHint: 'Zero Node or CGo runtime required during --local scanning.',
  },
  {
    step: '03',
    name: 'IR v1.0',
    summary: 'Emits a canonical, versioned intermediate representation capturing routes, schemas, auth schemes, and server metadata.',
    artifact: 'mcp-anything.ir.json',
    commandHint: 'Inspectable JSON contract between discovery and codegen.',
  },
  {
    step: '04',
    name: 'Curation',
    summary: 'Normalizes snake_case tool names, applies --read-only / --include / --exclude filters, safety hints, and optional agent curation.',
    artifact: 'curated IR + instructions',
    commandHint: 'Preserved across future updates with mcp-anything sync.',
  },
  {
    step: '05',
    name: 'Generation',
    summary: 'Renders modular Clean Architecture TypeScript with Zod v4 input schemas, native fetch clients, and dual MCP transports.',
    artifact: 'src/modules/<group>/*',
    commandHint: 'Strict ESM (NodeNext) targeting Node >= 20.',
  },
  {
    step: '06',
    name: 'Verify',
    summary: 'Runs tsc --noEmit, compiles dist/, and executes live MCP initialize and tools/list handshakes over stdio and HTTP.',
    artifact: 'mcp-anything verify',
    commandHint: 'Inspect interactively anytime with npm run dev:inspect.',
  },
];

export interface SourceMode {
  flag: string;
  title: string;
  summary: string;
  example: string;
}

export const SOURCE_MODES: SourceMode[] = [
  {
    flag: '--http <url>',
    title: 'Live HTTP Auto-Discovery',
    summary:
      'Probes conventional OpenAPI 3.0/3.1 and Swagger 2.0 JSON/YAML paths plus HTML extraction from Swagger UI, Redoc, and Scalar.',
    example: 'mcp-anything generate --http https://petstore3.swagger.io/api/v3 --out ./petstore-mcp',
  },
  {
    flag: '--spec <file|url>',
    title: 'Local or Remote Spec',
    summary:
      'Parses OpenAPI 3.0/3.1 and Swagger 2.0 in JSON or YAML (via gopkg.in/yaml.v3) with local $ref resolution and cycle protection.',
    example: 'mcp-anything generate --spec ./openapi.yaml --base-url https://api.example.com --out ./my-mcp',
  },
  {
    flag: '--local <dir>',
    title: 'Pure-Go AST Source Analysis',
    summary:
      'Scans local JS/TS and Go repositories statically without Swagger, Node, or CGo installed—extracting routes, params, and DTOs.',
    example: 'mcp-anything generate --local ./my-backend-api --base-url http://localhost:3000 --out ./my-api-mcp',
  },
  {
    flag: '--from-ir <ir.json>',
    title: 'Agent-First IR & Incremental Sync',
    summary:
      'Run scan to emit mcp-anything.ir.json, enrich descriptions and instructions, generate deterministically, and update safely with sync.',
    example: 'mcp-anything generate --from-ir ./mcp-anything.ir.json --out ./my-api-mcp --json',
  },
];

export interface FrameworkItem {
  name: string;
  ecosystem: 'JS / TypeScript' | 'Go';
  signals: string;
}

export const SUPPORTED_FRAMEWORKS: FrameworkItem[] = [
  { name: 'NestJS', ecosystem: 'JS / TypeScript', signals: '@Controller, DTOs, class-validator, @nestjs/swagger' },
  { name: 'Express', ecosystem: 'JS / TypeScript', signals: 'Router, route handlers, Zod & TypeScript types' },
  { name: 'Fastify', ecosystem: 'JS / TypeScript', signals: 'route(), register(), JSON Schema definitions' },
  { name: 'Hono', ecosystem: 'JS / TypeScript', signals: 'basePath(), route(), zValidator, bearerAuth' },
  { name: 'net/http', ecosystem: 'Go', signals: 'Go 1.22+ http.ServeMux method & path patterns' },
  { name: 'Gin', ecosystem: 'Go', signals: 'Group(), HTTP verbs, ShouldBind* structs' },
  { name: 'Echo', ecosystem: 'Go', signals: 'Group(), route methods, Bind() structs' },
  { name: 'Fiber', ecosystem: 'Go', signals: 'Group(), BodyParser / QueryParser structs' },
  { name: 'Chi', ecosystem: 'Go', signals: 'Route(), Mount(), URLParam extraction' },
];

export interface GeneratedFileNode {
  id: string;
  path: string;
  label: string;
  layer: 'Root' | 'Shared Domain' | 'Shared Infra' | 'Module Domain' | 'Module App' | 'Module Infra';
  summary: string;
  language: 'json' | 'typescript' | 'dotenv';
  code: string;
}

export const GENERATED_FILES: GeneratedFileNode[] = [
  {
    id: 'index',
    path: 'src/index.ts',
    label: 'src/index.ts',
    layer: 'Root',
    summary: 'Composition root wiring module use cases, HTTP repositories, and stdio / Streamable HTTP transports.',
    language: 'typescript',
    code: `import { PetUseCases } from './modules/pet/application/pet.use-cases.js';
import { PetHttpRepository } from './modules/pet/infrastructure/pet.http.repository.js';
import { PetMcpTools } from './modules/pet/infrastructure/pet.mcp.tools.js';
import { loadConfig } from './shared/infrastructure/config.js';
import { FetchHttpClient } from './shared/infrastructure/fetch-http.client.js';
import { startHttpServer } from './shared/infrastructure/mcp/http.transport.js';
import { createMcpServer } from './shared/infrastructure/mcp/server.factory.js';
import { startStdioServer } from './shared/infrastructure/mcp/stdio.transport.js';

async function main(): Promise<void> {
  const config = loadConfig();
  const httpClient = new FetchHttpClient({
    baseUrl: config.apiBaseUrl,
    timeoutMs: config.apiTimeoutMs,
    authSchemes: AUTH_SCHEMES,
    authEnv: config.authEnv,
  });

  const modules = [
    new PetMcpTools(new PetUseCases(new PetHttpRepository(httpClient))),
  ] as const;

  const buildServer = () => createMcpServer(modules);
  if (config.mcpTransport === 'http') {
    await startHttpServer(buildServer, { host: config.mcpHost, port: config.mcpPort });
    return;
  }
  await startStdioServer(buildServer);
}`,
  },
  {
    id: 'shared-domain',
    path: 'src/shared/domain/http-client.port.ts',
    label: 'src/shared/domain/http-client.port.ts',
    layer: 'Shared Domain',
    summary: 'Framework-agnostic HTTP port and typed ApiError contract shared across all feature modules.',
    language: 'typescript',
    code: `export interface HttpRequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';
  path: string;
  query?: Record<string, unknown>;
  headers?: Record<string, string>;
  body?: unknown;
}

export interface HttpResponse<T = unknown> {
  status: number;
  data: T;
  headers: Headers;
}

export interface HttpClientPort {
  request<T = unknown>(options: HttpRequestOptions): Promise<HttpResponse<T>>;
}`,
  },
  {
    id: 'shared-infra',
    path: 'src/shared/infrastructure/fetch-http.client.ts',
    label: 'src/shared/infrastructure/fetch-http.client.ts',
    layer: 'Shared Infra',
    summary: 'Zero-dependency native Node >= 20 fetch adapter injecting auth headers from environment variables.',
    language: 'typescript',
    code: `import type { HttpClientPort, HttpRequestOptions, HttpResponse } from '../domain/http-client.port.js';

export class FetchHttpClient implements HttpClientPort {
  constructor(private readonly options: FetchHttpClientOptions) {}

  async request<T = unknown>(req: HttpRequestOptions): Promise<HttpResponse<T>> {
    const url = new URL(req.path, this.options.baseUrl);
    const headers = new Headers(req.headers);

    for (const scheme of this.options.authSchemes) {
      const secret = this.options.authEnv[scheme.envVar];
      if (secret && scheme.in === 'header') {
        headers.set(scheme.paramName, secret);
      }
    }

    const res = await fetch(url, {
      method: req.method,
      headers,
      body: req.body !== undefined ? JSON.stringify(req.body) : undefined,
      signal: AbortSignal.timeout(this.options.timeoutMs),
    });

    const data = (await res.json()) as T;
    return { status: res.status, data, headers: res.headers };
  }
}`,
  },
  {
    id: 'module-domain',
    path: 'src/modules/pet/domain/pet.schemas.ts',
    label: 'src/modules/pet/domain/pet.schemas.ts',
    layer: 'Module Domain',
    summary: 'Strict Zod v4 input schemas and inferred TypeScript types generated per API module.',
    language: 'typescript',
    code: `import { z } from 'zod';

export const findPetsByStatusSchema = z.object({
  status: z
    .enum(['available', 'pending', 'sold'])
    .default('available')
    .optional()
    .describe('Status values that need to be considered for filter'),
});
export type FindPetsByStatusInput = z.infer<typeof findPetsByStatusSchema>;

export const getPetByIdSchema = z.object({
  pet_id: z.number().int().min(1).describe('ID of pet to return'),
});
export type GetPetByIdInput = z.infer<typeof getPetByIdSchema>;`,
  },
  {
    id: 'module-app',
    path: 'src/modules/pet/application/pet.use-cases.ts',
    label: 'src/modules/pet/application/pet.use-cases.ts',
    layer: 'Module App',
    summary: 'Pure application use cases decoupled from fetch and the MCP SDK.',
    language: 'typescript',
    code: `import type { ToolOutput } from '../../../shared/domain/tool-module.port.js';
import type { PetRepositoryPort } from '../domain/pet.repository.port.js';
import type { FindPetsByStatusInput, GetPetByIdInput } from '../domain/pet.schemas.js';

export class PetUseCases {
  constructor(private readonly repo: PetRepositoryPort) {}

  async findPetsByStatus(input: FindPetsByStatusInput): Promise<ToolOutput> {
    const pets = await this.repo.findByStatus(input);
    return { text: JSON.stringify(pets, null, 2) };
  }

  async getPetById(input: GetPetByIdInput): Promise<ToolOutput> {
    const pet = await this.repo.getById(input);
    return { text: JSON.stringify(pet, null, 2) };
  }
}`,
  },
  {
    id: 'module-infra',
    path: 'src/modules/pet/infrastructure/pet.mcp.tools.ts',
    label: 'src/modules/pet/infrastructure/pet.mcp.tools.ts',
    layer: 'Module Infra',
    summary: 'Registers normalized snake_case MCP tools with explicit readOnlyHint, destructiveHint, and idempotentHint annotations.',
    language: 'typescript',
    code: `import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { findPetsByStatusSchema, getPetByIdSchema } from '../domain/pet.schemas.js';

export class PetMcpTools {
  readonly group = 'pet';
  readonly toolNames = ['find_pets_by_status', 'get_pet_by_id'] as const;

  register(server: McpServer): void {
    server.registerTool(
      'find_pets_by_status',
      {
        title: 'Finds Pets by status.',
        description: 'GET /pet/findByStatus — Finds Pets by status.',
        inputSchema: findPetsByStatusSchema,
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: true,
        },
      },
      async (args) => toCallToolResult(await this.useCases.findPetsByStatus(args)),
    );
  }
}`,
  },
  {
    id: 'env-example',
    path: '.env.example',
    label: '.env.example',
    layer: 'Root',
    summary: 'Explicit environment contract for API base URL, transport mode, and authentication credentials.',
    language: 'dotenv',
    code: `# Target HTTP API configuration
API_BASE_URL=https://petstore3.swagger.io/api/v3
API_TIMEOUT_MS=15000

# MCP transport: stdio (default) | http
MCP_TRANSPORT=stdio
MCP_HOST=127.0.0.1
MCP_PORT=3001

# Authentication (never embedded in generated code)
PETSTORE_API_KEY=`,
  },
  {
    id: 'package-json',
    path: 'package.json',
    label: 'package.json',
    layer: 'Root',
    summary: 'ESM package with @modelcontextprotocol/sdk, Zod v4, TypeScript, and dev:inspect for MCP Inspector.',
    language: 'json',
    code: `{
  "name": "my-api-mcp",
  "version": "1.0.0",
  "type": "module",
  "engines": { "node": ">=20" },
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "typecheck": "tsc -p tsconfig.json --noEmit",
    "start": "node dist/index.js",
    "start:http": "MCP_TRANSPORT=http node dist/index.js",
    "dev": "tsx src/index.ts",
    "dev:inspect": "npx -y @modelcontextprotocol/inspector npx tsx src/index.ts"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.32.2",
    "zod": "^4.6.7"
  }
}`,
  },
];

export interface InstallTab {
  id: string;
  label: string;
  command: string;
  note: string;
}

export const INSTALL_TABS: InstallTab[] = [
  {
    id: 'unix',
    label: 'macOS / Linux',
    command: 'curl -fsSL https://raw.githubusercontent.com/alejandro-technology/mcp-anything/main/install.sh | sh',
    note: 'Verifies SHA-256 checksum and installs to ~/.local/bin (override with INSTALL_DIR=/usr/local/bin or VERSION=v0.1.0).',
  },
  {
    id: 'windows',
    label: 'Windows (PowerShell)',
    command: 'irm https://raw.githubusercontent.com/alejandro-technology/mcp-anything/main/install.ps1 | iex',
    note: 'Verifies SHA-256 checksum, installs to %LOCALAPPDATA%\\Programs\\mcp-anything, and updates User PATH.',
  },
  {
    id: 'go',
    label: 'Go 1.23+',
    command: 'go install github.com/alejandro-technology/mcp-anything/cmd/mcp-anything@latest',
    note: 'Builds the deterministic Go CLI directly from source with zero CGo dependencies.',
  },
  {
    id: 'http',
    label: 'Run & HTTP / Container',
    command: 'cd ./my-api-mcp && npm install && npm run build && MCP_TRANSPORT=http MCP_PORT=3001 npm start',
    note: 'Starts the generated server over Streamable HTTP on /mcp. Use `npm run dev:inspect` for MCP Inspector.',
  },
];

export const AGENT_FIRST_COMMANDS = `# 1. Scan source code into canonical IR
mcp-anything scan --local ./my-backend-api --out ./mcp-anything.ir.json --json

# 2. Curate tool descriptions & server instructions in mcp-anything.ir.json
# 3. Generate deterministic TypeScript MCP server
mcp-anything generate --from-ir ./mcp-anything.ir.json --out ./my-api-mcp --json

# 4. Verify compilation + live stdio & Streamable HTTP handshakes
mcp-anything verify ./my-api-mcp --json

# 5. Re-sync when the API evolves (preserves curated fields)
mcp-anything sync --local ./my-backend-api --ir ./mcp-anything.ir.json --dry-run --json`;
