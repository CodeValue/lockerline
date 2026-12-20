// One small MCP server that plays five roles: node tools/mcp/server.mjs <role>
import { createInterface } from "node:readline";
import { catalog } from "./catalog.mjs";

const role = process.argv[2];
const server = catalog[role];
if (!server) throw new Error(`Unknown role: ${role}`);

const send = (message) =>
  process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);

const handlers = {
  initialize: ({ protocolVersion }) => ({
    protocolVersion,
    capabilities: { tools: {} },
    serverInfo: { name: role, version: "1.0.0" },
    instructions: server.instructions,
  }),
  ping: () => ({}),
  "tools/list": () => ({
    tools: server.tools.map(({ name, description, inputSchema }) => ({
      name,
      description,
      inputSchema,
    })),
  }),
  "tools/call": ({ name, arguments: args = {} }) => {
    const tool = server.tools.find((t) => t.name === name);
    if (!tool) return { isError: true, content: [{ type: "text", text: `No tool ${name}` }] };
    return { content: [{ type: "text", text: JSON.stringify(tool.answer(args), null, 2) }] };
  },
};

createInterface({ input: process.stdin }).on("line", (line) => {
  if (!line.trim()) return;
  const { id, method, params = {} } = JSON.parse(line);
  if (id === undefined) return;
  const handler = handlers[method];
  if (handler) send({ id, result: handler(params) });
  else send({ id, error: { code: -32601, message: `Method not found: ${method}` } });
});
