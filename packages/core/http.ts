import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export type Request = { params: Record<string, string>; body: any; raw: IncomingMessage };
type Handler = (req: Request, res: ServerResponse) => unknown;

/** A very small router: "GET /api/parcels/:id" -> handler. A returned value is sent as JSON. */
export function createRouter(fallback?: (path: string, res: ServerResponse) => Promise<void>) {
  const routes: { method: string; pattern: RegExp; keys: string[]; handler: Handler }[] = [];

  const on = (route: string, handler: Handler) => {
    const [method, path] = route.split(" ") as [string, string];
    const keys = [...path.matchAll(/:(\w+)/g)].map((m) => m[1]!);
    const pattern = new RegExp(`^${path.replace(/:\w+/g, "([^/]+)")}$`);
    routes.push({ method, pattern, keys, handler });
  };

  const handle = async (raw: IncomingMessage, res: ServerResponse) => {
    const path = new URL(raw.url ?? "/", "http://localhost").pathname;
    try {
      for (const route of routes) {
        const match = route.method === raw.method && path.match(route.pattern);
        if (!match) continue;
        const params = Object.fromEntries(route.keys.map((k, i) => [k, match[i + 1]!]));
        const result = await route.handler({ params, body: await readJson(raw), raw }, res);
        if (!res.writableEnded) sendJson(res, 200, result ?? { ok: true });
        return;
      }
      if (fallback && raw.method === "GET") return await fallback(path, res);
      throw new HttpError(404, "Not found");
    } catch (error) {
      const status = error instanceof HttpError ? error.status : 500;
      sendJson(res, status, { error: (error as Error).message });
    }
  };

  return { on, listen: (port: number) => listen(createServer(handle), port) };
}

export function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

async function readJson(req: IncomingMessage) {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(chunk as Buffer);
  if (chunks.length === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    throw new HttpError(400, "Body is not valid JSON");
  }
}

function listen(server: Server, port: number): Promise<Server> {
  return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
}
