/* Product copy. Every factual claim, number, command and code sample here comes
   from the product repo (github.com/dood1ebyte/stateguard, branch main): the
   README and docs/start/*.md. If a fact is not there, it is not on the site.

   Wording rules: say "never re-sends an uncertain write" — never "runs once",
   "exactly once" or "guaranteed" (a client's own retries are forwarded as new
   requests). Every number carries EVIDENCE_LABEL. No version numbers, test
   counts or roadmap dates: link to GitHub instead, so the site does not go
   stale. */

import { UVX_FROM } from '../config/install.js';
import { COMPAT_MATRIX_URL, PHASE2_REPORT_URL, readmeSection, repoDoc } from '../constants.js';

export const EVIDENCE_LABEL = 'Controlled tests with injected faults · not production data';

/* ---------------------------------------------------------------- problem */

export const PUBLIC_REPORTS = [
  { label: 'CrewAI #8932', href: 'https://github.com/crewAIInc/crewAI/issues/8932' },
  { label: 'Vercel AI SDK #25765', href: 'https://github.com/vercel/ai/issues/25765' },
  {
    label: 'OpenAI Agents SDK #6366',
    href: 'https://github.com/openai/openai-agents-python/issues/6366',
  },
  {
    label: "Square's MCP server #31",
    href: 'https://github.com/square/square-mcp-server/issues/31',
  },
];

/* ----------------------------------------------------------- how it works */

export const MODES = [
  {
    icon: '◌',
    title: 'Shadow Mode',
    body: 'Observes and logs what StateGuard would do. It never changes a call.',
  },
  {
    icon: '↻',
    title: 'Auto Mode',
    body: 'Resends a call only when that is safe: a declared read, or a call the server deduplicates by idempotency key. Any other write whose response is lost is never resent. The client gets an explicit “outcome unknown” instead of a false success or failure.',
  },
  {
    icon: '⌗',
    title: 'Keyed servers',
    body: 'Return the original result for a re-issued call instead of running it again. `--keys auto` keys Python servers, and Node servers on the TypeScript SDK 1.x, with no code change.',
  },
  {
    icon: '≣',
    title: 'Evidence you can share',
    body: '`stateguard capture` and `stateguard report` produce a masked record of what happened.',
  },
];

/* ------------------------------------------------------- try it (#try) --
   Copied from the README's "Try it in two minutes". The install source comes
   from src/config/install.js; today it renders byte-for-byte as the README. */

export const TRY_STEPS = [
  {
    title: 'Wrap one server in Shadow Mode.',
    intro: 'Claude Desktop, Cursor and Claude Code all accept this `mcpServers` entry:',
    cards: [
      {
        id: 'try-1',
        label: 'mcpServers entry',
        copyLabel: 'Copy the mcpServers entry',
        lang: 'json',
        code: `{
  "mcpServers": {
    "files": {
      "command": "uvx",
      "args": ["--from", "${UVX_FROM}",
               "stateguard", "relay", "stdio", "--shadow",
               "--audit", "/tmp/stateguard-audit.jsonl",
               "--", "npx", "-y", "@modelcontextprotocol/server-filesystem", "/path/to/dir"]
    }
  }
}`,
      },
    ],
  },
  {
    title: 'Use your client as usual, then see what StateGuard saw:',
    intro: null,
    cards: [
      {
        id: 'try-2',
        label: 'terminal',
        copyLabel: 'Copy the stateguard incidence command',
        lang: 'bash',
        code: `uvx --from ${UVX_FROM} \\
  stateguard incidence /tmp/stateguard-audit.jsonl`,
      },
    ],
    outro: "It counts each request's faults and how each ended: answered, recovered, unresolved or failed.",
  },
  {
    title: 'Protect the server.',
    intro: 'Drop `--shadow` and declare which tools are reads and which are writes:',
    cards: [
      {
        id: 'try-3',
        label: 'terminal',
        copyLabel: 'Copy the stateguard relay command',
        lang: 'bash',
        code: `stateguard relay stdio --retry auto --effects effects.json \\
  --restart 2 --restart-policy after-unknown -- <your server command>`,
      },
      {
        id: 'try-3-effects',
        label: 'effects.json',
        copyLabel: 'Copy the example effects.json',
        lang: 'json',
        code: `{"tools": [{"name": "read_text_file", "effect": "read_only"},
           {"name": "write_file", "effect": "non_idempotent"}]}`,
      },
    ],
  },
];

/* ---------------------------------------------------- what it does not do --
   The README's five points, shortened only a little. */

export const LIMITS = [
  {
    title: 'It does not stop your client from re-sending.',
    body: 'If your framework retries tool calls on its own (CrewAI does by default; the Vercel AI SDK and the OpenAI Agents SDK do when retries are switched on), each retry reaches StateGuard as a new request, and it is forwarded. Turn those retries off for write tools, and set `--answer-timeout` below your client’s own timeout, so the client gets “outcome unknown” before it gives up. A client that sends its own idempotency key, reused on every retry, is deduplicated by a keyed server.',
  },
  {
    title: 'It cannot close every crash window.',
    body: 'On a server that keeps no idempotency keys, a write interrupted mid-call stays “outcome unknown”. Replaying the original result needs a keyed server.',
  },
  {
    title: 'Node servers on the TypeScript SDK v2 run unkeyed for now.',
    body: 'StateGuard does not re-send their writes and reports “outcome unknown”, but it cannot replay the result.',
  },
  {
    title: '`--keys auto` needs a plain `python ...` or `node <entry.js>` command.',
    body: 'A server launched through `npx` or `uvx` runs unkeyed, and the relay says why.',
  },
  {
    title: 'No production reliability figure exists yet.',
    body: 'Every result on this page comes from controlled tests with injected faults on pinned servers. Field reports are how we will get one.',
  },
];

/* --------------------------------------------------------------- evidence --
   The README's three facts, numbers exactly as written there. */

export const EVIDENCE = [
  {
    title: 'Compatibility',
    figure: '0 unsafe outcomes',
    body: 'in 315 rows on 10 public MCP servers.',
    link: { label: 'Compatibility matrix', href: COMPAT_MATRIX_URL },
  },
  {
    title: 'Validation under a fixed statistical protocol',
    figure: '0 safety violations',
    body: 'in 27 StateGuard runs, against 292 for a raw client at the same injected fault rates.',
    link: { label: 'Phase 2 report', href: PHASE2_REPORT_URL },
  },
  {
    title: 'Overhead',
    figure: 'under 1 ms',
    body: 'per call for the stdio relay, and about 4 to 5 ms for a keyed write.',
    link: { label: 'Evidence in the README', href: readmeSection('evidence-from-controlled-tests') },
  },
];

/* ------------------------------------------------------------- start here --
   The four docs/start/ pages, under their own titles. */

export const START_HERE = [
  {
    title: 'You saw a tool call run twice',
    body: 'You arrived from a GitHub issue where an MCP tool call was sent again after a timeout, a 5xx or a dropped connection, and the tool ran twice. Or the agent was told the call failed when it had run.',
    href: repoDoc('docs/start/from-an-issue.md'),
  },
  {
    title: 'You broke your agent on purpose. Now protect it.',
    body: 'For users of fault-injection tools: put StateGuard in front of the server under test, run the same fault schedule with and without it, and compare.',
    href: repoDoc('docs/start/fault-injection.md'),
  },
  {
    title: 'The 2026-07-28 MCP revision and re-issued tool calls',
    body: 'The rule, the gap and the consequence: why a re-issued `tools/call` is a new request to the server.',
    href: repoDoc('docs/start/mcp-spec.md'),
  },
  {
    title: 'Make your MCP server answer “did it run?”',
    body: 'For server authors: keep each idempotency key with its result, and return the first result to a second call with the same key.',
    href: repoDoc('docs/start/server-authors.md'),
  },
];

/* --------------------------------------------------------- contract repair --
   Verbatim from the README's "Contract repair" section. */

export const CONTRACT_REPAIR_CODE = `from stateguard import ContractGuard
from pydantic import BaseModel

class Weather(BaseModel):
    temperature: float
    humidity: int

guard = ContractGuard.with_pydantic()

# Tool returned the wrong field name — StateGuard repairs it automatically.
result = guard.repair(Weather, {"temp_celsius": 31.5, "humidity": 80})
# result.status        → RepairStatus.SUCCESS
# result.repaired_output → {"temperature": 31.5, "humidity": 80}`;
