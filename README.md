# EVLease.net MCP server

A free, read-only remote [Model Context Protocol](https://modelcontextprotocol.io) server for live electric car finance offers in 14 countries: business and private EV leases, UK salary sacrifice schemes, EV loans and home EV chargers, plus each country's EV company-car tax rule.

- **Endpoint:** `https://evlease.net/api/mcp` (Streamable HTTP)
- **Authentication:** none
- **Official MCP Registry:** `net.evlease/ev-lease-offers`
- **Website:** [evlease.net](https://evlease.net)
- **Local install (stdio):** `npx -y github:founden-bot/evlease-mcp`
- **Glama:** [glama.ai/mcp/connectors/net.evlease/ev-lease-offers](https://glama.ai/mcp/connectors/net.evlease/ev-lease-offers)

[![EVLease.net MCP server on Glama](https://glama.ai/mcp/connectors/net.evlease/ev-lease-offers/badges/score.svg)](https://glama.ai/mcp/connectors/net.evlease/ev-lease-offers)

The data behind it is the same catalog [EVLease.net](https://evlease.net) shows: about 1,000 offers across 100 EV models from 180+ providers in the UK, US, Netherlands, Germany, France, Belgium, Norway, Sweden, Denmark, Spain, Italy, Austria, Switzerland and Ireland. Every price is given as an effective monthly cost (the deposit spread over the term), with the date it was read.

## Tools

| Tool | What it does | Arguments |
|------|--------------|-----------|
| `search_ev_offers` | Offers ordered by lowest effective monthly cost | `country` (UK, US, NL, DE, FR, BE, NO, SE, DK, ES, IT, AT, CH, IE), `finance_type` (`business-lease`, `private-lease`, `salary-sacrifice`, `ev-loan`, `ev-charger`), `model` (e.g. `tesla model 3`), `max_monthly` (local currency), `limit` (1 to 25) |
| `list_ev_models` | EV models with their lowest monthly price | `make`, `country`, `limit` (1 to 50) |
| `get_ev_tax_rules` | A country's EV company-car tax rule (UK Benefit-in-Kind, Dutch bijtelling, German 0.25% rule, Belgian VAA and more) | `country` (required) |

Each answer links to the matching page on evlease.net, where the offer and its provider can be opened.

## Connect

**Claude (claude.ai, Claude Desktop):** Settings, Connectors, Add custom connector, URL `https://evlease.net/api/mcp`.

**Cursor** (`~/.cursor/mcp.json`) and other clients that take a remote URL:

```json
{
  "mcpServers": {
    "evlease": { "url": "https://evlease.net/api/mcp" }
  }
}
```

**VS Code** (`.vscode/mcp.json`):

```json
{
  "servers": {
    "evlease": { "type": "http", "url": "https://evlease.net/api/mcp" }
  }
}
```

**Run it locally over stdio** (Claude Desktop, Cursor, Windsurf, Zed or any client that starts a command; needs Node.js 18 or later):

```json
{
  "mcpServers": {
    "evlease": { "command": "npx", "args": ["-y", "github:founden-bot/evlease-mcp"] }
  }
}
```

The local server in this repository (`index.js`) offers the same three tools as the hosted one: it asks `https://evlease.net/api/mcp` for its tools and runs each call there, so it needs no key and never falls behind. Set `EVLEASE_MCP_URL` to point it at another copy of the endpoint.

To run it from a clone:

```bash
git clone https://github.com/founden-bot/evlease-mcp && cd evlease-mcp
npm install
node index.js
```

## Try it

```bash
curl -s https://evlease.net/api/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_ev_offers","arguments":{"country":"UK","finance_type":"salary-sacrifice","limit":3}}}'
```

Example questions an assistant answers with it:

- "What is the cheapest electric car on UK salary sacrifice right now?"
- "Which EV business leases in the Netherlands are under 500 euros a month?"
- "How is an electric company car taxed in Germany?"
- "What does a 40A home EV charger cost in the US?"

## Data API

The same offers as plain JSON, with no key and CORS open to every origin:

```bash
curl -s 'https://evlease.net/api/v1/prices?country=UK&type=salary-sacrifice'
curl -s 'https://evlease.net/api/v1/sellers?country=NL'
```

OpenAPI: `https://evlease.net/openapi.json`. Documentation: [evlease.net/developers](https://evlease.net/developers).

## Glama

The server is listed on Glama, where you can browse its tools, see its quality score and try it online with Glama's MCP Inspector before installing: [glama.ai/mcp/connectors/net.evlease/ev-lease-offers](https://glama.ai/mcp/connectors/net.evlease/ev-lease-offers).

## Notes

- Read-only: the server never writes anything and needs no account.
- Offers are as EVLease.net tracks them, with each offer's date in every answer. Check the provider's own page before you sign.
- `index.js` is the local stdio server; the hosted server runs at evlease.net.

## License

The code and documentation in this repository are MIT licensed. Offer data is served by EVLease.net under CC BY 4.0: credit EVLease.net with a link to evlease.net.
