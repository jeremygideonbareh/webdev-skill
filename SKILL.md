---
name: webdev
description: Master web development skill — full-stack planning, frontend, backend, security, deploy, test, optimize, and ship. Loads sub-skills on demand from the opencode ecosystem. Includes orchestrated team critique, dynamic skill discovery, and a continuous quality loop.
package: jeremygideonbareh/webdev-skill
version: 2.0.0
install: npx skills add roguecodes/webdev
dependencies:
  - writing-plans
  - brainstorming
  - plan-ceo-review
  - plan-eng-review
  - plan-design-review
  - cso
  - qa
  - dispatching-parallel-agents
  - subagent-driven-development
  - executing-plans
  - impeccable
  - frontend-design
  - vercel-react-best-practices
  - vercel-composition-patterns
  - vercel-web-design-guidelines
  - web-perf
  - writing-guidelines
  - supabase-postgres-best-practices
  - netlify-forms
  - auth-patterns
  - audit-context-building
  - openai-security
  - vercel-firewall
  - cloudflare
  - deploy-to-vercel
  - deployments-cicd
  - env-vars
  - test-driven-development
  - agent-browser
  - coderabbit-code-review
  - vercel-optimize
  - requesting-code-review
  - finishing-a-development-branch
  - ship
  - using-git-worktrees
  - project-memory
  - task-observer
  - find-skills
  - systematic-debugging
  - diagnosing-bugs
  - refactor-cleaner
  - verification-before-completion
plugins:
  - opencode-supermemory
  - opencode-websearch-cited
  - opencode-vibeguard
  - oh-my-opencode
mcps:
  - playwright-mcp
  - github-mcp
  - context7
---

## Usage

Call via `/webdev [phase]` where phase is one of:
- `plan` — brainstorm + orchestrated team critique + skill discovery
- `frontend` — React/UI build with impeccable + 21st.dev + Vercel best practices
- `backend` — database schema, Supabase MCP, RLS, auth patterns
- `secure` — security audit, VibeGuard scan, threat model, WAF
- `deploy` — Cloudflare or Vercel, GitHub MCP CI/CD, DNS, env vars
- `test` — Playwright MCP E2E, TDD, agent-browser, QA
- `optimize` — Core Web Vitals, Sentry MCP, caching, bundle analysis
- `verify` — code review, security diff, finishing branch, ship
- `loop` — run deep critique loop on current codebase (Phase 9)
- `continuous` — stay in loop: auto-fix CRITICAL/HIGH issues, re-enter until clean
- `observe` — observability, monitoring, analytics audit (Phase 10)
- `full` — run phases 1-8, then deep critique loop, then ship

## Installation

```bash
npx skills add roguecodes/webdev
```

This installs the webdev orchestration skill plus all 40+ sub-skills listed in the dependencies. Required MCP servers (Playwright, GitHub, Context7) and plugins (supermemory, websearch-cited, vibeguard, oh-my-opencode) are configured automatically.

Required environment variables:
- `GEMINI_API_KEY` — used by nano-banana-pro and vision MCPs
- `Z_AI_API_KEY` — used by zai-mcp-server and zai-coding-plan provider
- `21ST_API_KEY` — used by magic-dev-21st MCP for UI components
- `GITHUB_TOKEN` — used by github-mcp for PRs, issues, Actions

## Phase 0: Load Context

1. Load `project-memory` → walk up from cwd to find global memory at `Hybrid_Second_Brain/.opencode/memory/`, load it, then load `cwd/.opencode/memory/` (local project memory). Present both to user.
2. Load `opencode-supermemory` plugin → persistent cross-session memory
3. Load `opencode-websearch-cited` plugin → enable cited web searches for research
4. Load `opencode-vibeguard` plugin → redact secrets/PII before LLM calls
5. Load `oh-my-opencode` plugin → enable background multi-agent orchestration
6. Load `task-observer` skill → start tracking
7. Load `find-skills` skill → search `npx skills find <task-domain>` based on user's request. Install any relevant uninstalled skills.
8. Load `context7` MCP → enable live library documentation lookups
9. Inform user of previous session state, pending items

## Phase 1: Plan & Team Critique

1. Load `writing-plans` → write structured implementation plan before starting
2. Load `brainstorming` → generate 3+ approaches
3. Use `find-skills` to discover any specialized skills relevant to the task domain (e.g., `npx skills find mobile react native` for mobile work)
4. For each approach, orchestrate **parallel team critique** via `dispatching-parallel-agents`:
   - **CEO review**: load `plan-ceo-review` → challenge problem framing, check scope
   - **Eng review**: load `plan-eng-review` → validate architecture, data flow
   - **Design review**: load `plan-design-review` → audit UX/UI dimensions
   - **Security review**: load `cso` → OWASP Top 10 + STRIDE threat model
   - **QA review**: load `qa` → test scenarios, edge cases
5. Aggregate results from all parallel reviewers
6. Each reviewer identifies issues with the others' approaches (cross-review)
7. Score approaches: security × efficiency × accuracy
8. Select best approach, document rationale
9. Use `dispatching-parallel-agents` if work divides cleanly

## Phase 2: Frontend

1. Load `find-skills` → search for framework-specific skills (`npx skills find react animation`, etc.)
2. Load `impeccable` skill → use `craft`, `shape`, `layout`, `typeset`, `animate`, `colorize` as needed
3. Load `frontend-design` skill → UI/UX patterns
4. Load `vercel-react-best-practices` → React patterns, component composition, hooks
5. Load `vercel-composition-patterns` → compound components, render props, slots
6. Load `vercel-web-design-guidelines` → design quality guardrails, accessibility
7. Load `web-perf` skill → Core Web Vitals audit
8. Load `writing-guidelines` → UX copywriting, microcopy
9. Use `magic-dev-21st` MCP → search and build UI components from 21st.dev component library
10. Apply impeccable's absolute bans (no gradient text, no glassmorphism, no side-stripe borders, no eyebrow kickers, OKLCH color)
11. Responsive from the start — test at mobile, tablet, desktop breakpoints
12. Semantic HTML, accessible, contrast verified (4.5:1 body, 3:1 large text)
13. Premium motion: purposeful, staggered reveals, prefers-reduced-motion respected
14. Quality check: run impeccable's critique + audit sub-commands

## Phase 3: Backend & Database

1. Load `find-skills` → search for platform-specific skills (Supabase, Stripe, etc.)
2. Load `supabase-postgres-best-practices` → schema design, RLS policies, indexes, connection pooling, query optimization
3. Use `context7` MCP → look up library/framework docs in real-time
4. Load `netlify-forms` → static form handling patterns
5. Load `auth-patterns` → authentication, session management, JWT, RBAC
6. Input validation at every boundary
7. Error handling: catch, log, user-friendly message, no stack leaks
8. Optional: use `supabase-mcp` (if configured) for direct database operations
9. Optional: use `stripe-mcp` (if configured) for payment/subscription integration

## Phase 4: Security

1. Load `opencode-vibeguard` → scan for hardcoded secrets, API keys, tokens in code
2. Load `audit-context-building` → deep code analysis pass
3. Load `openai-security` → language-specific vulnerability scan (JS/Python)
4. Load `cso` → Chief Security Officer: OWASP Top 10 + STRIDE
5. Load `vercel-firewall` → WAF rules, DDoS protection, IP blocking, rate limiting
6. Use `context7` MCP → look up security best practices for specific frameworks
7. Check for: XSS, CSRF, SQL injection, IDOR, hardcoded secrets, insecure defaults, missing auth checks
8. Rate limiting on all endpoints
9. Security headers: CSP, X-Frame-Options, HSTS, Permissions-Policy
10. Constant-time comparison for auth tokens
11. Error messages don't leak sensitive data
12. Output: prioritized vulnerability report with fix instructions

## Phase 5: Deploy

1. Load `find-skills` → search for deployment-specific skills
2. Load `cloudflare` → Pages, Workers, D1, KV, R2
3. Load `deploy-to-vercel` → Vercel deployment as alternative target
4. Load `deployments-cicd` → CI/CD pipeline patterns, GitHub Actions
5. Load `env-vars` → environment variable management, secrets
6. Use `github-mcp` → create PRs, manage Actions, review CI status
7. Use `context7` MCP → look up platform-specific deploy docs
8. Configure wrangler.jsonc or vercel.json
9. DNS setup: custom domain, SSL
10. Verify: site loads, HTTPS works, forms submit, auth flows

## Phase 6: Test

1. Load `find-skills` → search for testing-specific skills
2. Load `test-driven-development` → RED/GREEN/IMPROVE cycle
3. Load `playwright-mcp` → browser automation, form fill, screenshot, click, assertions
4. Load `agent-browser` → additional browser automation for exploratory testing
5. Load `qa` → QA Lead: find bugs, fix with atomic commits, auto-generate regression tests
6. Load `coderabbit-code-review` → AI code review on diff
7. Load `subagent-driven-development` → split test writing across parallel agents
8. Coverage check: all critical user flows tested
9. Use `dispatching-parallel-agents` for independent test suites

## Phase 7: Optimize

1. Load `find-skills` → search for optimization-specific skills
2. Load `vercel-optimize` → Core Web Vitals, bundle analysis, image optimization
3. Load `web-perf` → Lighthouse, performance budgets, loading strategies
4. Use `context7` MCP → look up performance optimization docs for frameworks in use
5. Check: LCP < 2.5s, FID < 100ms, CLS < 0.1
6. Image optimization: formats (avif/webp), responsive srcset, lazy loading
7. Bundle analysis: code splitting, tree shaking, dynamic imports
8. Cache strategy: CDN, service worker, SWR/stale-while-revalidate
9. Optional: use `sentry-mcp` (if configured) for error tracking and performance monitoring

## Phase 8: Verify & Ship

1. Load `audit-context-building` → security-focused diff review
2. Load `verification-before-completion` → validate before finalizing
3. Load `requesting-code-review` → prepare code for review: self-review, test coverage, PR description
4. Use `opencode-websearch-cited` → research similar PR patterns for description quality
5. Load `coderabbit-code-review` → final review pass
6. Load `finishing-a-development-branch` → branch close checklist: tests, commit, PR, review
7. Use `github-mcp` → create or update PR with summary, assign reviewers
8. Load `ship` → release engineer: sync, test, push, PR
9. Use `using-git-worktrees` when running parallel agent sessions on separate branches
10. Save session to project memory (ask user first)

## Phase 9: Deep Critique Loop

A continuous quality feedback loop that runs after any implementation phase. All reviewers run in parallel; the loop only exits when zero CRITICAL/HIGH issues remain.

### Loop entry
Enter this phase after any implementation work (Phase 2-7) or on demand via `/webdev loop`.

### Parallel reviewers (all run simultaneously)

| Reviewer | Skill(s) | Scope |
|----------|----------|-------|
| **CodeRabbit** | `code-review` | Code quality, bugs, logic errors, anti-patterns, redundant code |
| **Security** | `cso` + `openai-security` + `security-reviewer` + `opencode-vibeguard` | XSS, CSRF, SQLi, IDOR, hardcoded secrets, auth flaws, injection |
| **Database** | `supabase-postgres-best-practices` + `database-reviewer` | Redundant data, missing indexes, normalization, query perf |
| **Visual** | `web-design-guidelines` + `impeccable` + `frontend-design` | Layout, accessibility, contrast, responsive, visual hierarchy |
| **Bug Hunt** | `qa` + `systematic-debugging` + `diagnosing-bugs` | Edge cases, error states, crash paths, unhandled exceptions |
| **Redundancy** | `refactor-cleaner` | Dead code, duplicate logic, oversized files, tangled responsibilities |

### Loop logic

1. All 6 reviewers launch **in parallel** via `dispatching-parallel-agents`
2. Each returns: a ranked issue list (CRITICAL / HIGH / MEDIUM / LOW) with file paths and line references
3. Use `opencode-supermemory` to check if any issues appeared in previous loops (prevent regression)
4. Aggregate all findings into a single report:
   - **CRITICAL** — security vulnerabilities, data loss, crash bugs
   - **HIGH** — logic errors, broken features, major UX failures, redundancy
   - **MEDIUM** — minor bugs, code smells, design nits
   - **LOW** — style, formatting, non-blocking improvements
5. Save full report to `.opencode/memory/last-critique-loop.json`
6. **Decision gate:**
   - If CRITICAL or HIGH issues exist → fix them → **re-enter the loop** from step 1
   - If only MEDIUM/LOW remain → optionally fix or defer → **exit loop**
7. Exit condition: **zero CRITICAL and zero HIGH issues**

### Fix workflow
1. Address all CRITICAL issues first (automated fix + manual where needed)
2. Then all HIGH issues
3. Re-run loop after fixes to verify resolution
4. Previously fixed issues must not reappear — if they do, flag as regression

### Continuous mode (`/webdev continuous`)
- Auto-enters the loop after every file change
- Auto-fixes CRITICAL and HIGH issues without prompting
- Only pauses for MEDIUM/LOW items (user decision)
- Exits only when the full report shows zero issues at all severity levels

## Phase 10: Observability & Monitoring

Run when optimizing a deployed application or diagnosing production issues.

1. Load `find-skills` → search for observability-specific skills
2. Load `web-perf` → RUM data, Core Web Vitals from real users
3. Use `context7` MCP → look up analytics/observability platform docs
4. Audit analytics setup:
   - Plausible, Google Analytics, or custom tracking
   - Event tracking coverage for key user actions
   - Dashboard readability and actionable insights
5. Check error tracking:
   - Console errors in production
   - Uncaught exceptions
   - Network request failures
6. Review logging strategy:
   - Server-side request logging
   - Error aggregation
   - Log retention policy
7. Performance monitoring:
   - Real User Monitoring (RUM) data
   - Server response times (p50, p95, p99)
   - CDN cache hit ratio
8. Alerting:
   - Critical error notifications
   - Performance degradation alerts
   - Uptime monitoring
9. Output: observability report with gaps and recommended improvements

## Team Critique Loop

When encountering a complex decision:
1. Present the problem to 3+ persona agents (architect, designer, security, QA)
2. Each produces independent analysis via `dispatching-parallel-agents`
3. Each critiques the others' output
4. Use `opencode-websearch-cited` to research industry patterns
5. Consensus scoring → best path forward
6. Document tradeoffs made
7. Use `dispatching-parallel-agents` to run critiques in parallel
