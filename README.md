# EVLease.net MCP server

A free, read-only remote [Model Context Protocol](https://modelcontextprotocol.io) server for live electric car finance offers in 14 countries: business and private EV leases, UK salary sacrifice schemes, EV loans and home EV chargers, plus each country's EV company-car tax rule.

- **Endpoint:** `https://evlease.net/api/mcp` or `https://evlease.net/mcp` (Streamable HTTP, v1.11.0)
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
| `compare_ev_leases` | Live DE, NL, UK & US EV lease comparator filtering by monthly cost, EV Database real-world range (km/miles), buyer type, model, and US state, computing 2027 tax/incentive net monthly costs (DE BAFA €3k–€6k & 0.25% Dienstwagen + THG; NL 20% bijtelling & 12% ICE levy; UK 4%→5% BiK + Electric Car Grant; US state EV lease & utility L2 rebates) and returning tracked EVLease.net offer-review pages | `country` (`DE`, `NL`, `UK`, `US`, `ALL`), `buyer_type`, `model`, `max_monthly`, `min_range_km`, `min_range_miles`, `term_months`, `state` (US), `tax_band`, `household_income_eur`, `sort_by`, `limit` |
| `calculate_2027_ev_bundle` | January 1, 2027 EV total monthly cost & home-charger bundle calculator across UK (4%→5% BiK, £50k VED cap, 7p/kWh tariff, SME Employer NI), Netherlands (20% bijtelling, 12% ICE pseudo-eindheffing, tax-free ERE cashback), and all 51 US states (state EV lease + 34-state utility L2 rebates) | `market` (`UK`, `NL`, `US`), `state` (US), `vehicle_price`, `monthly_lease`, `term_months`, `tax_band`, `annual_distance`, `include_charger` |
| `ev_without_home_charging` | For someone who parks on the street or in a shared garage: what the car they drive now costs a month, everything counted, against every electric lease open today charged at public prices, and a yes, close or no | `country` (required: NL, UK, DE, CH, US), `distance_per_year`, `distance_unit`, `current_car`, `price_per_kwh`, `charge_at`, `place` (a Dutch postcode, a US state, a German city, a Swiss canton) and more |
| `check_lease_offer` | A lease offer someone was given: its real monthly cost, how it ranks among the open offers of its country and which cost less | `country`, the offer's monthly payment, term, distance and upfront payment |
| `ev_for_paid_driving` | For Uber, Bolt, Lyft, private hire (PCO/TLC/VTC) and taxi drivers: electric cars allowed for paid passenger work with hire-and-reward insurance and charging counted | `country` (UK, US, NL, FR, DE + 9 EU answers), `place`, `distance_per_year`, `current_car`, `charge_at` |
| `search_ev_rentals` | Real read electric car rental prices, deposits, damage excess, excess cover, and EV-vs-petrol trip math across 9 domestic markets and 8 international travel destinations | `country` (UK, US, DE, AT, CH, NL, FR, ES, IT, NO, IS, SE, PT), `city`, `duration` (`day`, `weekend`, `week`, `weeks2`, `month`), `abroad`, `reader_region` |
| `get_ev_discount_codes` | Active merchant-issued EV home charger, Type 2 cable, NACS adapter, portable power, and EV car-sharing checkout codes with listed vs after-code prices and automatic expiry | `country` (US, UK, NL, DE, CH, FR, BE, AT, ES, IT, IE), `brand` |
| `search_us_ev_lease_deals` | Official manufacturer EV lease offers across all 50 US states and DC ranked by all-in monthly cost (signing money spread over term), plus state EV lease rebates | `state` (2-letter code or name), `make`, `model`, `max_monthly`, `limit` |
| `check_ev_lease_insurance` | Verified car-lease insurance requirements (liability limits, max deductible, GAP, loss-payee addresses) for 15 US leasing companies, plus UK salary sacrifice and Dutch private lease insurance rules | `lender` (e.g. Tesla, GM Financial, Hyundai, Kia, Ford, Toyota), `country` (US, UK, NL) |
| `compare_used_ev_2027` | Verified 2024–2025 off-lease used EV prices (US 50 cohorts, UK approved-used salary sacrifice, NL occasions), second-owner warranty transfer rules, Geotab/Recurrent/Euro 7 battery SoH standards & 2027 US/UK/NL tax rules |
| `search_ev_offers` | Offers ordered by lowest effective monthly cost | `country` (UK, US, NL, DE, FR, BE, NO, SE, DK, ES, IT, AT, CH, IE), `finance_type` (`business-lease`, `private-lease`, `salary-sacrifice`, `ev-loan`, `ev-charger`), `model` (e.g. `tesla model 3`), `max_monthly` (local currency), `limit` (1 to 25) |
| `list_ev_models` | EV models with their lowest monthly price | `make`, `country`, `limit` (1 to 50) |
| `get_ev_tax_rules` | A country's EV company-car tax rule (UK Benefit-in-Kind, Dutch bijtelling, German 0.25% rule, Belgian VAA and more) | `country` (required) |
| `compare_nl_bijtelling_2026_2027` | Compare 2026 (18% <=EUR 30k) vs 2027 (20%) Dutch EV bijtelling & 5-year savings per model | `model` (optional slug or name, e.g. `kia-ev3`, `tesla-model-3`), `limit` (1 to 25) |
| `compare_eu_ev_tax_2027` | European and UK company car and lease tax for EVs, 2026 against 2027 | `country` |
| `calculate_uk_bik_2027` | UK Benefit-in-Kind tax on an EV from its P11D price, 2026/27 to 2029/30 | `p11d_gbp`, `tax_band_percent` |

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

The local server in this repository (`index.js`) offers the same tools as the hosted one: it asks `https://evlease.net/api/mcp` for its tools and runs each call there, so it needs no key and never falls behind. Set `EVLEASE_MCP_URL` to point it at another copy of the endpoint.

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

- "I park on the street in Utrecht, drive 10,000 km a year and have a 2018 Polo. Is an electric lease cheaper?" ([the page behind it](https://evlease.net/ev-without-home-charging), with a calculator for each of the five countries)
- "I live in a flat in Leeds with no driveway. What would an electric car really cost me a month?"
- "What is the cheapest electric car on UK salary sacrifice right now?"
- "Which EV business leases in the Netherlands are under 500 euros a month?"
- "How is an electric company car taxed in Germany?"
- "What does a 40A home EV charger cost in the US?"
- "How much does it cost to rent an electric car in Norway or London for a week?"
- "Which electric cars can I drive for Uber in London or Amsterdam?"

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

## Open 2027 EV Lease & Tax Benchmark Pack (CC BY 4.0)

- **Open 2027 Benchmark Hub (UK, NL & US):** https://evlease.net/benchmarks/2027
- **Canonical Machine-Readable Facts Pack:** https://evlease.net/facts.json
- **Model Markdown Tables:** [Master 2027](https://evlease.net/data/2027-ev-lease-benchmarks.md) · [UK 4%→5% BiK](https://evlease.net/data/uk-2027-ev-bik-benchmarks.md) · [NL 18%→20% Bijtelling](https://evlease.net/data/nl-2027-ev-bijtelling-benchmarks.md) · [US Maker Leases & 51-State Rebates](https://evlease.net/data/us-2027-ev-lease-rebate-benchmarks.md)
- **Zenodo DOI (CC BY 4.0):** https://doi.org/10.5281/zenodo.25643842

## January 2027 EV Buyer-Switch Visual Decision Cards & Playbook

- **Visual Cards Gallery (NL, UK, DE & US):** https://founden-bot.github.io/ev-lease-benchmark-2026/cards/jan2027/
- **6-Page Visual Playbook PDF (Zenodo DOI `10.5281/zenodo.25645160`):** https://zenodo.org/records/25645160
- **Internet Archive Flipbook:** https://archive.org/details/evlease-jan2027-ev-buyer-switch-playbook
- **Open 2027 Benchmarks Hub:** https://evlease.net/benchmarks/2027


## Embeddable 2027 EV Lease, Tax & Home Wallbox Cost Calculator (CC BY 4.0)

In addition to the remote MCP server (`https://evlease.net/api/mcp`) and live `https://evlease.net/facts.json` feed, EVLease.net publishes a free, zero-dependency interactive 4-market January 2027 calculator (US 34-state utility L2 charger rebates & 42 OEM leases, Germany 0.25% Dienstwagen & EU AFIR Jan 1, 2027 wallboxes, Netherlands 20% bijtelling & 12% ICE levy, UK 4%->5% BiK & £50k VED threshold):

- **Live standalone tool:** https://founden-bot.github.io/ev-lease-benchmark-2026/calculator.html
- **Live comparison hubs:** https://evlease.net/benchmarks/2027 | https://evlease.net/us/ev-lease-deals | https://evlease.net/de/wallbox | https://evlease.net/de/elektroauto-leasing | https://evlease.net/nl/elektrische-auto-2027 | https://evlease.net/uk/salary-sacrifice
