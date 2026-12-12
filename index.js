#!/usr/bin/env node
/**
 * EVLease.net MCP server over stdio.
 *
 * Lets a local MCP client (Claude Desktop, Cursor, VS Code, any stdio client) use EVLease.net's EV offer data:
 * electric car leases, UK salary sacrifice, EV loans and home chargers in 14 countries, with each country's EV
 * company-car tax rule. Its tools are EVLease.net's own: this server asks https://evlease.net/api/mcp (free, no key)
 * which tools it has and runs each call there, so a local install always offers the same tools as the remote server.
 *
 * Set EVLEASE_MCP_URL to point it at another copy of the endpoint.
 */
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { readFileSync } from "node:fs";

const ENDPOINT = process.env.EVLEASE_MCP_URL || "https://evlease.net/api/mcp";
const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));

let nextId = 1;

/** One JSON-RPC request to the remote endpoint; returns its result or throws its error. */
async function remote(method, params) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "User-Agent": `evlease-mcp/${version} (stdio)`,
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`EVLease.net answered HTTP ${response.status}`);
  const type = response.headers.get("content-type") || "";
  const text = await response.text();
  // A Streamable HTTP server may answer as one SSE event; read its data line.
  const body = type.includes("text/event-stream")
    ? JSON.parse(text.split("\n").find((line) => line.startsWith("data:")).slice(5))
    : JSON.parse(text);
  if (body.error) throw new Error(body.error.message || "EVLease.net returned an error");
  return body.result;
}

const server = new Server(
  { name: "evlease-mcp", title: "EVLease.net EV lease offers", version },
  {
    capabilities: { tools: {} },
    instructions:
      "Tools for comparing electric car leases, UK EV salary sacrifice, EV loans and home chargers in 14 countries, with each country's EV company-car tax rule. Data from EVLease.net (https://evlease.net).",
  },
);

server.setRequestHandler(ListToolsRequestSchema, async (request) => remote("tools/list", request.params ?? {}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    return await remote("tools/call", request.params);
  } catch (error) {
    return { content: [{ type: "text", text: `EVLease.net could not answer: ${error.message}` }], isError: true };
  }
});

await server.connect(new StdioServerTransport());
