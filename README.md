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
| `compare_nl_bijtelling_2026_2027` | Compare 2026 (18% <=EUR 30k) vs 2027 (20%) Dutch EV bijtelling & 5-year savings per model | `model` (optional slug or name, e.g. `kia-ev3`, `tesla-model-3`), `limit` (1 to 25) |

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

## v1.2.0 European Hubs, A2A Agent Card & Open Data (CC BY 4.0)

- **A2A Agent Card:** `https://evlease.net/.well-known/agent-card.json`
- **AI Catalog:** `https://evlease.net/.well-known/ai-catalog.json` · [`llms.txt`](https://evlease.net/llms.txt) · [`llms-full.txt`](https://evlease.net/llms-full.txt)
- **Live CC BY 4.0 Datasets:**
  - NL Bijtelling 2026 (18%) vs 2027 (20%): [`/data/nl-bijtelling-2026-2027.csv`](https://evlease.net/data/nl-bijtelling-2026-2027.csv) · [`/data/nl-bijtelling-2026-2027.json`](https://evlease.net/data/nl-bijtelling-2026-2027.json)
  - European & UK Home EV Chargers: [`/data/eu-home-ev-chargers.csv`](https://evlease.net/data/eu-home-ev-chargers.csv)
- **Native European Comparison Hubs Returned by MCP Tools:**
  - Netherlands: [Bijtelling 2026/2027](https://evlease.net/nl/zakelijk-leasen/bijtelling-2026-2027) · [Voorraad 2026 (pre-Dec 31)](https://evlease.net/nl/zakelijk-leasen/voorraad-2026) · [Zakelijk Leasen](https://evlease.net/nl/zakelijk-leasen) · [Private Lease](https://evlease.net/nl/private-lease) · [Thuislaadpaal DLB](https://evlease.net/nl/thuislaadpaal/dynamische-load-balancing)
  - United Kingdom: [Salary Sacrifice (4% BiK, 114 EVs)](https://evlease.net/uk/salary-sacrifice) · [Ohme vs zappi vs Easee](https://evlease.net/uk/ev-chargers/ohme-vs-zappi-vs-easee) · [Intelligent Octopus Go Chargers](https://evlease.net/ev-chargers/octopus-intelligent-go)
  - Germany: [Elektroauto Leasing](https://evlease.net/de/elektroauto-leasing) · [0,25-%-Dienstwagenregel](https://evlease.net/de/elektroauto-leasing/0-25-prozent-regel) · [Wallbox PV-Überschussladen](https://evlease.net/de/wallbox/pv-ueberschussladen)
  - Switzerland, Belgium & Norway: [CH Leasing](https://evlease.net/ch/elektroauto-leasing) · [BE Bedrijfswagen](https://evlease.net/be/elektrisch-leasen) · [NO Elbil MVA](https://evlease.net/no/elbil-leasing)

## v1.3.0 Tools (Added 2026-12-19)

- `compare_eu_ev_tax_2027`: 13-country 2026 vs 2027 European & UK EV company-car, bijtelling, BiK, VAT, and corporate deductibility matrix paired with live lowest verified EV lease & charger deals (`https://evlease.net/eu-ev-tax-2027`).
- `calculate_uk_bik_2027`: Exact HMRC UK EV BiK calculator for 2026/27 (4%), 2027/28 (5%), 2028/29 (7%), and 2029/30 (9%) plus HM Treasury's GBP 50,000 zero-emission VED Expensive Car Supplement 5-year saving (GBP 2,200 on GBP 40k-50k EVs).
