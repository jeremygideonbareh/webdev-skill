# webdev-skill 🚀

**Master web development orchestration skill** for the opencode agent ecosystem.

Full-stack planning, frontend, backend, security, deploy, test, optimize, and ship. Orchestrated team critique with 5 parallel reviewers. Dynamic skill discovery via skills.sh. Continuous quality loop that runs until zero critical/high issues remain.

## Installation

```bash
npx skills add roguecodes/webdev
```

The post-install script auto-installs all 42 sub-skills and validates your configuration.

### Required Environment Variables

Set these before first use (Windows PowerShell):

```powershell
[Environment]::SetEnvironmentVariable("GEMINI_API_KEY", "your-key", "User")
[Environment]::SetEnvironmentVariable("Z_AI_API_KEY", "your-key", "User")
[Environment]::SetEnvironmentVariable("21ST_API_KEY", "your-key", "User")
[Environment]::SetEnvironmentVariable("GITHUB_TOKEN", "your-token", "User")
```

### Required MCP Servers

The skill expects these MCPs in your `opencode.jsonc`:

| MCP | Type | Config |
|-----|------|--------|
| **playwright-mcp** | local | `npx -y @playwright/mcp@latest` |
| **github-mcp** | local | `npx -y @modelcontextprotocol/server-github` + `GITHUB_TOKEN` env |
| **context7** | remote | `https://context7-mcp.vercel.app/sse` |

### Required Plugins

```json
"plugin": [
  "opencode-supermemory",
  "opencode-websearch-cited",
  "opencode-vibeguard",
  "oh-my-opencode"
]
```

## Usage

```
/webdev plan       — Phase 0 + Phase 1: brainstorm, orchestrated team critique, skill discovery
/webdev frontend   — Phase 2: React/UI build, 21st.dev components, Vercel best practices
/webdev backend    — Phase 3: database schema, Supabase, auth, forms
/webdev secure     — Phase 4: security audit, VibeGuard scan, threat model, WAF
/webdev deploy     — Phase 5: Cloudflare/Vercel, GitHub CI/CD, DNS, env vars
/webdev test       — Phase 6: Playwright E2E, TDD, agent-browser, QA
/webdev optimize   — Phase 7: Core Web Vitals, Sentry, caching, bundle analysis
/webdev verify     — Phase 8: code review, security diff, finishing branch, ship
/webdev loop       — Phase 9: deep critique loop (6 parallel reviewers)
/webdev continuous — Phase 9 continuous mode — auto-fix until clean
/webdev observe    — Phase 10: observability, monitoring, analytics audit
/webdev full       — Phases 0-8 + Phase 9 critique loop
```

## Phases

| Phase | Name | Key Tools |
|-------|------|-----------|
| 0 | Load Context | project-memory, find-skills, supermemory, Context7 MCP |
| 1 | Plan & Team Critique | writing-plans, brainstorming, 5 parallel reviewers via dispatching-parallel-agents |
| 2 | Frontend | impeccable, frontend-design, 21st.dev, Vercel best practices, web-perf |
| 3 | Backend & Database | Supabase Postgres, auth-patterns, Context7 docs lookup |
| 4 | Security | audit-context-building, openai-security, VibeGuard, vercel-firewall |
| 5 | Deploy | cloudflare, deploy-to-vercel, GitHub MCP CI/CD, env-vars |
| 6 | Test | Playwright MCP, TDD, agent-browser, coderabbit-code-review |
| 7 | Optimize | vercel-optimize, web-perf, Sentry MCP, bundle analysis |
| 8 | Verify & Ship | code review, finishing-a-development-branch, GitHub MCP, ship |
| 9 | Deep Critique Loop | 6 parallel reviewers, auto-loop until zero CRITICAL/HIGH |
| 10 | Observability | analytics audit, error tracking, RUM, alerting review |

## Architecture

```
/webdev command
     │
     ▼
webdev SKILL.md
     │
     ├── Phase 0 → Load context, discover skills, init memory
     ├── Phase 1 → Orchestrate 5 parallel reviewers
     ├── Phase 2 → Frontend build with 21st.dev + impeccable
     ├── Phase 3 → Backend + database
     ├── Phase 4 → Security audit + VibeGuard scan
     ├── Phase 5 → Deploy + CI/CD
     ├── Phase 6 → Test (Playwright + TDD)
     ├── Phase 7 → Optimize (Core Web Vitals)
     ├── Phase 8 → Verify + ship
     ├── Phase 9 → Critique loop (repeat until clean)
     └── Phase 10 → Observability audit
```

Each phase delegates to specialized sub-skills. Phases 2-8 can be run independently. Phase 9 auto-repeats until zero CRITICAL/HIGH issues remain.

## Dependencies

42 sub-skills from the opencode ecosystem, including: brainstorm team critique (5 roles), frontend design system (impeccable, Vercel best practices), backend (Supabase Postgres, auth), security (OWASP, VibeGuard, WAF), deploy (Cloudflare, Vercel), test (TDD, Playwright, agent-browser), optimize (Web Vitals, bundle), and verification (code review, ship).

## License

MIT
