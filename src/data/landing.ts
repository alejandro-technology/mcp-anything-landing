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
      'Every generated server is organized into config/, mcp/, shared/ layers and isolated feature modules with strict TypeScript (Node >= 20, ESM), path aliases, Zod v4 validation, and native fetch.',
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
      'Validate every generated server end-to-end with tsc --noEmit, a tsc + tsc-alias build, and live initialize + tools/list handshakes across both transports.',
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
    summary: 'Point the CLI at a live HTTP URL, an OpenAPI/Swagger spec, or local JS/TS, Go, C#, or Java source code.',
    artifact: '--http | --spec | --local',
    commandHint: 'Accepts live URLs, JSON/YAML specs, or local repositories.',
  },
  {
    step: '02',
    name: 'Discovery',
    summary: 'Resolves OpenAPI 3.0/3.1 & Swagger 2.0 specs (including HTML docs) or parses 11 frameworks via pure-Go AST.',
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
    summary: 'Renders modular Clean Architecture TypeScript with config/ + mcp/ + shared/ layers, feature modules, path aliases, Zod v4 input schemas, native fetch clients, and dual MCP transports.',
    artifact: 'src/{config,mcp,shared,modules}/*',
    commandHint: 'Strict ESM (NodeNext), Node >= 20, @/* aliases resolved by tsc-alias at build.',
  },
  {
    step: '06',
    name: 'Verify',
    summary: 'Runs tsc --noEmit, builds dist/ with tsc + tsc-alias, and executes live MCP initialize and tools/list handshakes over stdio and HTTP.',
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
      'Scans local JS/TS, Go, C#, and Java repositories statically without Swagger, Node, .NET, JVM, or CGo installed—extracting routes, params, and DTOs.',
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
  ecosystem: 'JS / TypeScript' | 'Go' | 'C# / .NET' | 'Java';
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
  { name: 'ASP.NET Core', ecosystem: 'C# / .NET', signals: '[ApiController], [Http*], Minimal APIs, MapGroup, DataAnnotations' },
  { name: 'Spring Boot', ecosystem: 'Java', signals: '@RestController, @*Mapping, DTOs & records, Jakarta Validation, @PreAuthorize' },
];

export interface GeneratedFileNode {
  id: string;
  path: string;
  label: string;
  layer:
    | 'Root'
    | 'Config'
    | 'MCP'
    | 'Shared Domain'
    | 'Shared App'
    | 'Shared Infra'
    | 'Module Domain'
    | 'Module App'
    | 'Module Infra';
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
    summary: 'Entrypoint bootstrapping config and composition, then starting stdio or Streamable HTTP transport.',
    language: 'typescript',
    code: `import { createApp } from '@config/composition.js';
import { loadConfig } from '@config/config.js';
import { startHttpServer } from '@mcp/http.transport.js';
import { startStdioServer } from '@mcp/stdio.transport.js';

async function main(): Promise<void> {
  const config = loadConfig();
  const { buildServer } = createApp(config);

  if (config.mcpTransport === 'http') {
    const running = await startHttpServer(buildServer, {
      host: config.mcpHost,
      port: config.mcpPort,
    });
    const shutdown = () => {
      void running.close().finally(() => process.exit(0));
    };
    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
    return;
  }

  await startStdioServer(buildServer);
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.stack ?? err.message : String(err);
  process.stderr.write(\`Fatal error starting MCP server: \${message}\\n\`);
  process.exit(1);
});`,
  },
  {
    id: 'config-composition',
    path: 'src/config/composition.ts',
    label: 'src/config/composition.ts',
    layer: 'Config',
    summary: 'Composition root wiring shared HTTP client, module use cases, repositories, and MCP tool modules.',
    language: 'typescript',
    code: `import { createMcpServer } from '@mcp/server.factory.js';
import { PetUseCases } from '@/modules/pet/application/pet.use-cases.js';
import { PetHttpRepository } from '@/modules/pet/infrastructure/pet.http.repository.js';
import { PetMcpTools } from '@/modules/pet/infrastructure/pet.mcp.tools.js';
import { StoreUseCases } from '@/modules/store/application/store.use-cases.js';
import { StoreHttpRepository } from '@/modules/store/infrastructure/store.http.repository.js';
import { StoreMcpTools } from '@/modules/store/infrastructure/store.mcp.tools.js';
import { FetchHttpClient, type AuthSchemeConfig } from '@shared/infrastructure/fetch-http.client.js';
import type { AppConfig } from './config.js';

const AUTH_SCHEMES: readonly AuthSchemeConfig[] = [
  {
    id: 'api_key',
    type: 'apiKey',
    in: 'header',
    paramName: 'api_key',
    envVar: 'PETSTORE_API_KEY',
  },
];

// Composition root: cablea módulos Clean Architecture (domain -> application -> infrastructure).
export function createApp(config: AppConfig) {
  const httpClient = new FetchHttpClient({
    baseUrl: config.apiBaseUrl,
    timeoutMs: config.apiTimeoutMs,
    authSchemes: AUTH_SCHEMES,
    authEnv: config.authEnv,
  });
  const petModule = new PetMcpTools(new PetUseCases(new PetHttpRepository(httpClient)));
  const storeModule = new StoreMcpTools(new StoreUseCases(new StoreHttpRepository(httpClient)));
  const modules = [petModule, storeModule] as const;

  return {
    modules,
    buildServer: () => createMcpServer(modules),
  };
}`,
  },
  {
    id: 'config-config',
    path: 'src/config/config.ts',
    label: 'src/config/config.ts',
    layer: 'Config',
    summary: 'Zod-validated environment schema producing typed AppConfig with base URL, timeout, transport, and auth env.',
    language: 'typescript',
    code: `import { z } from 'zod';

const envSchema = z.object({
  API_BASE_URL: z.url().default('https://petstore3.swagger.io/api/v3'),
  API_TIMEOUT_MS: z.coerce.number().int().positive().default(30_000),
  MCP_TRANSPORT: z.enum(['stdio', 'http']).default('stdio'),
  MCP_HOST: z.string().min(1).default('127.0.0.1'),
  MCP_PORT: z.coerce.number().int().min(0).max(65_535).default(3001),
  // Credencial de autenticación inyectada por entorno (nunca embebida).
  PETSTORE_API_KEY: z.string().optional(),
});

export interface AppConfig {
  readonly apiBaseUrl: string;
  readonly apiTimeoutMs: number;
  readonly mcpTransport: 'stdio' | 'http';
  readonly mcpHost: string;
  readonly mcpPort: number;
  readonly authEnv: Readonly<Record<string, string | undefined>>;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = envSchema.parse(env);
  return {
    apiBaseUrl: parsed.API_BASE_URL.replace(/\\/+$/, ''),
    apiTimeoutMs: parsed.API_TIMEOUT_MS,
    mcpTransport: parsed.MCP_TRANSPORT,
    mcpHost: parsed.MCP_HOST,
    mcpPort: parsed.MCP_PORT,
    authEnv: {
      PETSTORE_API_KEY: parsed.PETSTORE_API_KEY || undefined,
    },
  };
}`,
  },
  {
    id: 'mcp-server-factory',
    path: 'src/mcp/server.factory.ts',
    label: 'src/mcp/server.factory.ts',
    layer: 'MCP',
    summary: 'Creates a fresh McpServer per session with server metadata, instructions, and registered tool modules.',
    language: 'typescript',
    code: `import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import type { McpToolModule } from '@shared/domain/tool-module.port.js';
import { SERVER_INSTRUCTIONS } from './instructions.js';

export interface ServerMetadata {
  readonly name: string;
  readonly version: string;
  readonly title: string;
  readonly description: string;
  readonly websiteUrl?: string;
}

export const SERVER_METADATA: ServerMetadata = {
  name: 'petstore-mini-mcp',
  version: '1.0.0',
  title: 'Petstore Mini MCP',
  description: 'MCP server de referencia sobre un subconjunto de Swagger Petstore v3.',
  websiteUrl: 'https://swagger.io',
};

/**
 * Crea una nueva instancia de McpServer con metadata, instructions y módulos registrados.
 * En modo Streamable HTTP se invoca una vez por sesión para mantener aislamiento.
 */
export function createMcpServer(modules: readonly McpToolModule<McpServer>[]): McpServer {
  const server = new McpServer(
    {
      name: SERVER_METADATA.name,
      version: SERVER_METADATA.version,
      title: SERVER_METADATA.title,
      description: SERVER_METADATA.description,
      ...(SERVER_METADATA.websiteUrl ? { websiteUrl: SERVER_METADATA.websiteUrl } : {}),
    },
    {
      instructions: SERVER_INSTRUCTIONS,
    },
  );

  for (const mod of modules) {
    mod.register(server);
  }

  return server;
}`,
  },
  {
    id: 'shared-domain',
    path: 'src/shared/domain/http-client.port.ts',
    label: 'src/shared/domain/http-client.port.ts',
    layer: 'Shared Domain',
    summary: 'Framework-agnostic HTTP port, typed request/response contracts, and normalized ApiError kinds.',
    language: 'typescript',
    code: `/**
 * Puerto de salida HTTP compartido por todos los módulos.
 * Dominio puro: sin dependencias de fetch, node:http ni del SDK MCP.
 */

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

export type BodyContentType = 'application/json' | 'multipart/form-data' | 'application/x-www-form-urlencoded';

/**
 * Valor permitido en parámetros de query: primitivos, arrays, objetos/records o unknown
 * (p. ej. esquemas \`z.unknown()\` o \`z.record(z.string(), z.unknown())\`).
 */
export type QueryValue = unknown;

export interface HttpRequest {
  readonly method: HttpMethod;
  /** Ruta ya interpolada y escapada (encodeURIComponent) relativa a API_BASE_URL. */
  readonly path: string;
  readonly query?: Readonly<Record<string, QueryValue>>;
  readonly headers?: Readonly<Record<string, unknown>>;
  readonly body?: unknown;
  readonly contentType?: BodyContentType;
  readonly accept?: string;
  /** Ids de AuthScheme (IR \`authIds\`) que deben aplicarse a la petición. */
  readonly auth?: readonly string[];
}

export interface HttpResponse<T = unknown> {
  readonly status: number;
  readonly headers: Readonly<Record<string, string>>;
  readonly data: T;
}

export type ApiErrorKind = 'http' | 'timeout' | 'network' | 'auth' | 'config';

/** Error normalizado y seguro para devolver al LLM (detalle acotado). */
export class ApiError extends Error {
  override readonly name = 'ApiError';

  constructor(
    readonly kind: ApiErrorKind,
    message: string,
    readonly status?: number,
    readonly detail?: string,
  ) {
    super(message);
  }
}

export interface HttpClientPort {
  request<T = unknown>(req: HttpRequest): Promise<HttpResponse<T>>;
}`,
  },
  {
    id: 'shared-app',
    path: 'src/shared/application/run-use-case.ts',
    label: 'src/shared/application/run-use-case.ts',
    layer: 'Shared App',
    summary: 'Shared use-case runner normalizing outputs and ApiError failures into bounded ToolOutput results.',
    language: 'typescript',
    code: `import { ApiError } from '@shared/domain/http-client.port.js';
import type { ToolOutput } from '@shared/domain/tool-module.port.js';

/** Límite de caracteres devueltos al LLM por llamada (evita payloads excesivos). */
export const MAX_OUTPUT_CHARS = 25_000;

export function truncate(text: string, max: number = MAX_OUTPUT_CHARS): string {
  if (text.length <= max) return text;
  return \`\${text.slice(0, max)}\\n… [truncado: \${text.length - max} caracteres omitidos]\`;
}

export function formatData(data: unknown): string {
  if (data === undefined || data === null || data === '') return 'OK (sin contenido)';
  if (typeof data === 'string') return truncate(data);
  return truncate(JSON.stringify(data, null, 2));
}

/** Ejecuta una operación y normaliza su resultado/errores como ToolOutput. */
export async function runUseCase(operation: () => Promise<unknown>): Promise<ToolOutput> {
  try {
    return { isError: false, text: formatData(await operation()) };
  } catch (err) {
    if (err instanceof ApiError) {
      const status = err.status !== undefined ? \` (HTTP \${err.status})\` : '';
      const detail = err.detail ? \`\\n\${truncate(err.detail, 2_000)}\` : '';
      return { isError: true, text: \`Error \${err.kind}\${status}: \${err.message}\${detail}\` };
    }
    const message = err instanceof Error ? err.message : String(err);
    return { isError: true, text: \`Error inesperado: \${truncate(message, 2_000)}\` };
  }
}`,
  },
  {
    id: 'shared-infra',
    path: 'src/shared/infrastructure/fetch-http.client.ts',
    label: 'src/shared/infrastructure/fetch-http.client.ts',
    layer: 'Shared Infra',
    summary: 'Native Node >= 20 fetch adapter with query/body encoding, timeouts, and env-based auth injection.',
    language: 'typescript',
    code: `import {
  ApiError,
  type HttpClientPort,
  type HttpRequest,
  type HttpResponse,
} from '@shared/domain/http-client.port.js';

export interface AuthSchemeConfig {
  readonly id: string;
  readonly type: 'bearer' | 'apiKey' | 'basic' | 'customHeader';
  readonly in?: 'header' | 'query';
  readonly paramName?: string;
  readonly scheme?: string;
  readonly envVar: string;
}

export interface FetchHttpClientOptions {
  readonly baseUrl: string;
  readonly timeoutMs: number;
  readonly authSchemes: readonly AuthSchemeConfig[];
  readonly authEnv: Readonly<Record<string, string | undefined>>;
}

/**
 * Implementación de HttpClientPort sobre fetch nativo de Node >= 20.
 * Aplica credenciales desde variables de entorno sin embeber secretos.
 */
export class FetchHttpClient implements HttpClientPort {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly authById: ReadonlyMap<string, AuthSchemeConfig>;
  private readonly authEnv: Readonly<Record<string, string | undefined>>;

  constructor(options: FetchHttpClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\\/+$/, '');
    this.timeoutMs = options.timeoutMs;
    this.authById = new Map(options.authSchemes.map((s) => [s.id, s]));
    this.authEnv = options.authEnv;
  }

  async request<T = unknown>(req: HttpRequest): Promise<HttpResponse<T>> {
    const normalizedPath = req.path.startsWith('/') ? req.path : \`/\${req.path}\`;
    const url = new URL(\`\${this.baseUrl}\${normalizedPath}\`);

    if (req.query) {
      for (const [key, value] of Object.entries(req.query)) {
        if (value === undefined || value === null) continue;
        if (Array.isArray(value)) {
          for (const item of value) {
            if (item === undefined || item === null) continue;
            url.searchParams.append(key, typeof item === 'object' ? JSON.stringify(item) : String(item));
          }
        } else if (typeof value === 'object') {
          for (const [nestedKey, nestedValue] of Object.entries(value as Record<string, unknown>)) {
            if (nestedValue === undefined || nestedValue === null) continue;
            if (Array.isArray(nestedValue)) {
              for (const item of nestedValue) {
                if (item === undefined || item === null) continue;
                url.searchParams.append(nestedKey, typeof item === 'object' ? JSON.stringify(item) : String(item));
              }
            } else {
              url.searchParams.set(
                nestedKey,
                typeof nestedValue === 'object' ? JSON.stringify(nestedValue) : String(nestedValue),
              );
            }
          }
        } else {
          url.searchParams.set(key, String(value));
        }
      }
    }

    const headers = new Headers();
    if (req.accept) {
      headers.set('Accept', req.accept);
    }
    if (req.headers) {
      for (const [key, value] of Object.entries(req.headers)) {
        if (value === undefined || value === null) continue;
        headers.set(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
      }
    }

    this.applyAuth(req.auth ?? [], url, headers);

    let body: string | undefined;
    if (req.body !== undefined) {
      const contentType = req.contentType ?? 'application/json';
      if (contentType === 'application/json') {
        headers.set('Content-Type', 'application/json');
        body = JSON.stringify(req.body);
      } else if (contentType === 'application/x-www-form-urlencoded') {
        headers.set('Content-Type', 'application/x-www-form-urlencoded');
        const params = new URLSearchParams();
        if (typeof req.body === 'object' && req.body !== null) {
          for (const [k, v] of Object.entries(req.body as Record<string, unknown>)) {
            if (v !== undefined && v !== null) params.set(k, String(v));
          }
        }
        body = params.toString();
      } else {
        headers.set('Content-Type', contentType);
        body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
      }
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    let response: Response;
    try {
      response = await fetch(url, {
        method: req.method,
        headers,
        body,
        signal: controller.signal,
      });
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        throw new ApiError('timeout', \`Timeout tras \${this.timeoutMs}ms llamando a \${req.method} \${normalizedPath}\`);
      }
      const message = err instanceof Error ? err.message : String(err);
      throw new ApiError('network', \`Error de red llamando a \${req.method} \${normalizedPath}: \${message}\`);
    } finally {
      clearTimeout(timer);
    }

    const rawText = await response.text();
    const responseHeaders: Record<string, string> = {};
    response.headers.forEach((value, key) => {
      responseHeaders[key] = value;
    });

    if (!response.ok) {
      throw new ApiError(
        'http',
        \`\${req.method} \${normalizedPath} respondió \${response.status} \${response.statusText}\`,
        response.status,
        rawText || undefined,
      );
    }

    let data: unknown = rawText;
    const respType = response.headers.get('content-type') ?? '';
    if (rawText.length === 0) {
      data = undefined;
    } else if (respType.includes('application/json') || respType.includes('+json')) {
      try {
        data = JSON.parse(rawText);
      } catch {
        data = rawText;
      }
    }

    return {
      status: response.status,
      headers: responseHeaders,
      data: data as T,
    };
  }

  private applyAuth(authIds: readonly string[], url: URL, headers: Headers): void {
    for (const id of authIds) {
      const scheme = this.authById.get(id);
      if (!scheme) continue;
      const secret = this.authEnv[scheme.envVar];
      if (!secret) continue;

      switch (scheme.type) {
        case 'bearer': {
          const headerName = scheme.paramName || 'Authorization';
          const prefix = scheme.scheme || 'Bearer';
          headers.set(headerName, \`\${prefix} \${secret}\`);
          break;
        }
        case 'basic': {
          const headerName = scheme.paramName || 'Authorization';
          const encoded = secret.includes(':') ? Buffer.from(secret).toString('base64') : secret;
          headers.set(headerName, \`Basic \${encoded}\`);
          break;
        }
        case 'apiKey':
        case 'customHeader': {
          const paramName = scheme.paramName;
          if (!paramName) break;
          if (scheme.in === 'query') {
            url.searchParams.set(paramName, secret);
          } else {
            headers.set(paramName, scheme.scheme ? \`\${scheme.scheme} \${secret}\` : secret);
          }
          break;
        }
      }
    }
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
  status: z.enum(['available', 'pending', 'sold']).default('available').optional().describe('Status values that need to be considered for filter'),
});
export type FindPetsByStatusInput = z.infer<typeof findPetsByStatusSchema>;

export const getPetByIdSchema = z.object({
  pet_id: z.number().int().min(1).describe('ID of pet to return'),
});
export type GetPetByIdInput = z.infer<typeof getPetByIdSchema>;

export const addPetSchema = z.object({
  body: z.object({
    id: z.number().int().optional(),
    name: z.string().min(1),
    photoUrls: z.array(z.string()),
    status: z.enum(['available', 'pending', 'sold']).optional().describe('pet status in the store'),
  }).describe('Create a new pet in the store'),
});
export type AddPetInput = z.infer<typeof addPetSchema>;

export const deletePetSchema = z.object({
  api_key: z.string().optional(),
  pet_id: z.number().int().describe('Pet id to delete'),
});
export type DeletePetInput = z.infer<typeof deletePetSchema>;`,
  },
  {
    id: 'module-app',
    path: 'src/modules/pet/application/pet.use-cases.ts',
    label: 'src/modules/pet/application/pet.use-cases.ts',
    layer: 'Module App',
    summary: 'Pure application use cases delegating to repository ports via shared runUseCase, decoupled from fetch and the MCP SDK.',
    language: 'typescript',
    code: `import { runUseCase } from '@shared/application/run-use-case.js';
import type { ToolOutput } from '@shared/domain/tool-module.port.js';
import type { PetRepositoryPort } from '../domain/pet.repository.port.js';
import type {
  FindPetsByStatusInput,
  GetPetByIdInput,
  AddPetInput,
  DeletePetInput,
} from '../domain/pet.schemas.js';

/**
 * Casos de uso del módulo \`pet\`.
 * Desacoplados de \`fetch\` y de \`@modelcontextprotocol/sdk\`.
 */
export class PetUseCases {
  constructor(private readonly repository: PetRepositoryPort) {}

  findPetsByStatus(input: FindPetsByStatusInput): Promise<ToolOutput> {
    return runUseCase(() => this.repository.findPetsByStatus(input));
  }

  getPetById(input: GetPetByIdInput): Promise<ToolOutput> {
    return runUseCase(() => this.repository.getPetById(input));
  }

  addPet(input: AddPetInput): Promise<ToolOutput> {
    return runUseCase(() => this.repository.addPet(input));
  }

  deletePet(input: DeletePetInput): Promise<ToolOutput> {
    return runUseCase(() => this.repository.deletePet(input));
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
import { toCallToolResult } from '@mcp/tool-result.mapper.js';
import type { McpToolModule } from '@shared/domain/tool-module.port.js';
import type { PetUseCases } from '../application/pet.use-cases.js';
import {
  findPetsByStatusSchema,
  getPetByIdSchema,
  addPetSchema,
  deletePetSchema,
} from '../domain/pet.schemas.js';

export class PetMcpTools implements McpToolModule<McpServer> {
  readonly group = 'pet';
  readonly toolNames = ['find_pets_by_status', 'get_pet_by_id', 'add_pet', 'delete_pet'] as const;

  constructor(private readonly useCases: PetUseCases) {}

  register(server: McpServer): void {
    server.registerTool(
      'find_pets_by_status',
      {
        title: 'Finds Pets by status.',
        description: 'GET /pet/findByStatus — Finds Pets by status. Multiple status values can be provided with comma separated strings.',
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
    server.registerTool(
      'get_pet_by_id',
      {
        title: 'Find pet by ID.',
        description: 'GET /pet/{petId} — Returns a single pet.',
        inputSchema: getPetByIdSchema,
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: true,
        },
      },
      async (args) => toCallToolResult(await this.useCases.getPetById(args)),
    );
    server.registerTool(
      'add_pet',
      {
        title: 'Add a new pet to the store.',
        description: 'POST /pet — Add a new pet to the store.',
        inputSchema: addPetSchema,
        annotations: {
          readOnlyHint: false,
          destructiveHint: false,
          idempotentHint: false,
          openWorldHint: true,
        },
      },
      async (args) => toCallToolResult(await this.useCases.addPet(args)),
    );
    server.registerTool(
      'delete_pet',
      {
        title: 'Deletes a pet.',
        description: 'DELETE /pet/{petId} — Delete a pet.',
        inputSchema: deletePetSchema,
        annotations: {
          readOnlyHint: false,
          destructiveHint: true,
          idempotentHint: true,
          openWorldHint: true,
        },
      },
      async (args) => toCallToolResult(await this.useCases.deletePet(args)),
    );
  }
}`,
  },
  {
    id: 'env-example',
    path: '.env.example',
    label: '.env.example',
    layer: 'Root',
    summary: 'Environment contract for API base URL, timeout, transport mode, host/port, and auth credentials.',
    language: 'dotenv',
    code: `# URL base de la API destino (default detectado del spec).
API_BASE_URL=https://petstore3.swagger.io/api/v3
# Timeout por petición HTTP a la API, en milisegundos.
API_TIMEOUT_MS=30000

# Transporte MCP: stdio (default, clientes locales/IDEs) | http (Streamable HTTP en /mcp).
MCP_TRANSPORT=stdio
# Solo para MCP_TRANSPORT=http. MCP_PORT=0 elige un puerto efímero libre.
MCP_HOST=127.0.0.1
MCP_PORT=3001

# Autenticación (nunca se escriben credenciales en el código generado).
# api_key (apiKey en header "api_key") — usado por: get_inventory
PETSTORE_API_KEY=`,
  },
  {
    id: 'package-json',
    path: 'package.json',
    label: 'package.json',
    layer: 'Root',
    summary: 'ESM package with tsc + tsc-alias build, typecheck, dev:inspect, and pinned MCP SDK, Zod v4, TypeScript, tsx deps.',
    language: 'json',
    code: `{
  "name": "petstore-mini-mcp",
  "version": "1.0.0",
  "description": "MCP server de referencia sobre un subconjunto de Swagger Petstore v3.",
  "private": true,
  "type": "module",
  "bin": {
    "petstore-mini-mcp": "dist/index.js"
  },
  "engines": {
    "node": ">=20"
  },
  "scripts": {
    "build": "tsc -p tsconfig.json && tsc-alias -p tsconfig.json",
    "dev": "tsx src/index.ts",
    "dev:inspect": "npx -y @modelcontextprotocol/inspector npx tsx src/index.ts",
    "start": "node dist/index.js",
    "start:http": "MCP_TRANSPORT=http node dist/index.js",
    "typecheck": "tsc -p tsconfig.json --noEmit"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.32.2",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@types/node": "^24.19.5",
    "tsc-alias": "^1.8.16",
    "tsx": "^4.23.16",
    "typescript": "^7.0.2"
  }
}`,
  },
  {
    id: 'tsconfig',
    path: 'tsconfig.json',
    label: 'tsconfig.json',
    layer: 'Root',
    summary: 'Strict NodeNext ESM config with @/*, @config/*, @mcp/*, and @shared/* path aliases resolved by tsc-alias on build.',
    language: 'json',
    code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": ["ES2023"],
    "types": ["node"],
    "rootDir": "src",
    "outDir": "dist",
    "paths": {
      "@/*": ["./src/*"],
      "@config/*": ["./src/config/*"],
      "@mcp/*": ["./src/mcp/*"],
      "@shared/*": ["./src/shared/*"]
    },
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "exactOptionalPropertyTypes": false,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "declaration": false,
    "sourceMap": true
  },
  "include": ["src/**/*.ts"]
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
