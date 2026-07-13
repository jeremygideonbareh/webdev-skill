# webdev-skill

**Master web development orchestration skill** for the [opencode](https://opencode.ai) agent ecosystem.

Orchestrates full-stack planning, frontend, backend, security, deploy, test, optimize, and ship — with an automated team critique loop, dynamic skill discovery, and continuous quality enforcement.

---

## Quick Install

```bash
npx skills add jeremygideonbareh/webdev-skill
```

The post-install script auto-installs all 42 sub-skills, checks plugins, and validates your environment.

---

## What It Does

Run `/webdev` with any of these phases:

| Command | What happens |
|---------|-------------|
| `/webdev plan` | Brainstorm + 5 parallel reviewers critique your plan |
| `/webdev frontend` | Build UI with 21st.dev components, Vercel best practices |
| `/webdev backend` | Schema design, Supabase, auth, forms |
| `/webdev secure` | VibeGuard scan, threat model, WAF config |
| `/webdev deploy` | Cloudflare/Vercel + GitHub CI/CD + env vars |
| `/webdev test` | Playwright E2E, TDD, agent-browser, QA |
| `/webdev optimize` | Core Web Vitals, Sentry, caching, bundle analysis |
| `/webdev verify` | Code review, security diff, ship |
| `/webdev loop` | Deep critique — 6 parallel reviewers, auto-fix until clean |
| `/webdev observe` | Analytics audit, error tracking, RUM, alerting |
| `/webdev full` | Everything: phases 0–8 + critique loop |

---

## Required API Keys

These **must** be set as environment variables before first use:

```powershell
# Windows PowerShell (User-level)
[Environment]::SetEnvironmentVariable("GEMINI_API_KEY", "your-key", "User")
[Environment]::SetEnvironmentVariable("Z_AI_API_KEY", "your-key", "User")
[Environment]::SetEnvironmentVariable("21ST_API_KEY", "your-key", "User")
[Environment]::SetEnvironmentVariable("GITHUB_TOKEN", "your-token", "User")
```

```bash
# macOS / Linux
echo 'export GEMINI_API_KEY="your-key"' >> ~/.zshrc
echo 'export Z_AI_API_KEY="your-key"' >> ~/.zshrc
echo 'export 21ST_API_KEY="your-key"' >> ~/.zshrc
echo 'export GITHUB_TOKEN="your-token"' >> ~/.zshrc
source ~/.zshrc
```

### Where to Get Keys

| Key | Get it from |
|-----|-------------|
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) — free tier available |
| `Z_AI_API_KEY` | [Z AI](https://z.ai) — required for opencode's default model |
| `21ST_API_KEY` | [21st.dev](https://21st.dev) — for UI component generation |
| `GITHUB_TOKEN` | GitHub → Settings → Developer settings → [Personal access tokens](https://github.com/settings/tokens) (classic, `repo` scope) |

### Optional Keys

These unlock additional features but are not required to run:

| Key | Get it from | Enables |
|-----|-------------|---------|
| `FIRECRAWL_API_KEY` | [Firecrawl](https://firecrawl.dev) | Deep web research |
| `SUPABASE_URL` + `SUPABASE_SERVICE_KEY` | [Supabase](https://supabase.com) Dashboard | Database operations |
| `SENTRY_AUTH_TOKEN` | [Sentry](https://sentry.io) → Settings → Auth Tokens | Error tracking |
| `STRIPE_API_KEY` | [Stripe](https://dashboard.stripe.com/apikeys) Dashboard | Payment integration |
| `ANTHROPIC_API_KEY` | [Anthropic Console](https://console.anthropic.com) | Claude models |
| `OPENAI_API_KEY` | [OpenAI Platform](https://platform.openai.com/api-keys) | GPT models |

---

## Required MCP Servers

Add these to your `opencode.jsonc`:

```jsonc
"mcp": {
  "servers": {
    "playwright-mcp": {
      "type": "local",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    },
    "github-mcp": {
      "type": "local",
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "${GITHUB_TOKEN}"
      }
    },
    "context7": {
      "type": "remote",
      "url": "https://context7-mcp.vercel.app/sse"
    }
  }
}
```

### Optional MCPs (add when needed)

```jsonc
"supabase-mcp": {
  "type": "local",
  "command": "npx",
  "args": ["-y", "@anthropic/mcp-supabase"],
  "env": {
    "SUPABASE_URL": "${SUPABASE_URL}",
    "SUPABASE_SERVICE_KEY": "${SUPABASE_SERVICE_KEY}"
  }
},
"sentry-mcp": {
  "type": "local",
  "command": "npx",
  "args": ["-y", "sentry-mcp"],
  "env": { "SENTRY_AUTH_TOKEN": "${SENTRY_AUTH_TOKEN}" }
},
"stripe-mcp": {
  "type": "local",
  "command": "npx",
  "args": ["-y", "@stripe/mcp"],
  "env": { "STRIPE_API_KEY": "${STRIPE_API_KEY}" }
},
"firecrawl-mcp": {
  "type": "local",
  "command": "npx",
  "args": ["-y", "@anthropic/mcp-firecrawl"],
  "env": { "FIRECRAWL_API_KEY": "${FIRECRAWL_API_KEY}" }
}
```

---

## Required Plugins

```jsonc
"plugin": [
  "opencode-supermemory",
  "opencode-websearch-cited",
  "opencode-vibeguard",
  "oh-my-opencode"
]
```

---

## Architecture

```
/webdev command
     │
     ▼
webdev SKILL.md (orchestrator)
     │
     ├── Phase 0 → Load context, discover skills, init memory
     ├── Phase 1 → Orchestrate 5 parallel reviewers (CEO + Eng + Design + Security + QA)
     ├── Phase 2 → Frontend: 21st.dev components, impeccable, Vercel best practices
     ├── Phase 3 → Backend: Supabase Postgres, auth, forms
     ├── Phase 4 → Security: VibeGuard scan, WAF, threat model
     ├── Phase 5 → Deploy: Cloudflare Workers, Vercel, GitHub CI/CD
     ├── Phase 6 → Test: Playwright E2E, TDD, agent-browser
     ├── Phase 7 → Optimize: Core Web Vitals, Sentry, bundle
     ├── Phase 8 → Verify & ship: code review, security diff, branch finish
     ├── Phase 9 → Critique loop: repeat Phases 2–8 until zero CRITICAL/HIGH issues
     └── Phase 10 → Observability: analytics, error tracking, RUM, alerting
```

Each phase delegates to specialized sub-skills loaded on demand. Phase 9 auto-repeats until all issues are resolved.

---

## Dependencies

42 sub-skills from the opencode ecosystem including: writing-plans, brainstorming, plan-ceo-review, plan-eng-review, plan-design-review, cso, qa, dispatching-parallel-agents, subagent-driven-development, impeccable, frontend-design, vercel-react-best-practices, vercel-composition-patterns, web-design-guidelines, web-perf, writing-guidelines, supabase-postgres-best-practices, auth-patterns, audit-context-building, security-best-practices, cloudflare, deploy-to-vercel, test-driven-development, agent-browser, code-review, and more.

---

## License

MIT
