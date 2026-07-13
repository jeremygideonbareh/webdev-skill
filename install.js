/**
 * webdev-skill — post-install setup script
 * Installs all sub-skills, configures integrations, and validates the environment.
 *
 * Usage:
 *   npx skills add roguecodes/webdev
 *   node install.js          # auto-runs via postinstall
 */

const { execSync } = require('child_process')
const { existsSync, mkdirSync, writeFileSync, readFileSync } = require('fs')
const { homedir } = require('os')
const path = require('path')

const SKILLS_DIR = path.join(homedir(), '.config', 'opencode', 'skills')
const CONFIG_PATH = path.join(homedir(), '.config', 'opencode', 'opencode.jsonc')

const DEPENDENCIES = [
  'writing-plans', 'brainstorming', 'plan-ceo-review', 'plan-eng-review',
  'plan-design-review', 'cso', 'qa', 'dispatching-parallel-agents',
  'subagent-driven-development', 'executing-plans', 'impeccable',
  'frontend-design', 'vercel-react-best-practices', 'vercel-composition-patterns',
  'vercel-web-design-guidelines', 'web-perf', 'writing-guidelines',
  'supabase-postgres-best-practices', 'netlify-forms', 'auth-patterns',
  'audit-context-building', 'openai-security', 'vercel-firewall',
  'cloudflare', 'deploy-to-vercel', 'deployments-cicd', 'env-vars',
  'test-driven-development', 'agent-browser', 'coderabbit-code-review',
  'vercel-optimize', 'requesting-code-review', 'finishing-a-development-branch',
  'ship', 'using-git-worktrees', 'project-memory', 'task-observer',
  'find-skills', 'systematic-debugging', 'diagnosing-bugs', 'refactor-cleaner',
  'verification-before-completion',
]

function log(label, msg) {
  const colors = { ok: '\x1b[32m', warn: '\x1b[33m', err: '\x1b[31m', info: '\x1b[36m', reset: '\x1b[0m' }
  const c = colors[label] || colors.info
  console.log(`${c}[${label.toUpperCase()}]${colors.reset} ${msg}`)
}

function run(cmd) {
  try { return execSync(cmd, { stdio: 'pipe', encoding: 'utf-8' }).trim() }
  catch { return null }
}

function checkEnvVar(name) {
  return !!(process.env[name] || '')
}

function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
}

// ─── Step 1: Install sub-skills ─────────────────────────────────────────────
log('info', 'Installing 42 sub-skills...')
let installed = 0
let failed = 0

for (const skill of DEPENDENCIES) {
  const targetDir = path.join(SKILLS_DIR, skill)
  if (existsSync(targetDir)) {
    log('ok', `  ${skill} — already installed`)
    installed++
    continue
  }
  log('info', `  ${skill} — installing...`)
  const result = run(`npx skills add ${skill}`)
  if (result !== null && existsSync(targetDir)) {
    log('ok', `  ${skill} — done`)
    installed++
  } else {
    log('warn', `  ${skill} — skipped (not found in skills.sh, may be local-only)`)
    failed++
  }
}

log('info', `Sub-skills: ${installed} installed, ${failed} skipped`)

// ─── Step 2: Check required plugins ─────────────────────────────────────────
log('info', 'Checking required plugins...')
const plugins = ['opencode-supermemory', 'opencode-websearch-cited', 'opencode-vibeguard', 'oh-my-opencode']

if (existsSync(CONFIG_PATH)) {
  let config = readFileSync(CONFIG_PATH, 'utf-8')
  for (const plugin of plugins) {
    if (config.includes(`"${plugin}"`)) {
      log('ok', `  ${plugin} — registered in opencode.jsonc`)
    } else {
      log('warn', `  ${plugin} — not found in opencode.jsonc. Add it to the "plugin" array.`)
    }
  }
}

// ─── Step 3: Check environment variables ────────────────────────────────────
log('info', 'Checking required environment variables...')
const requiredEnv = ['GEMINI_API_KEY', 'Z_AI_API_KEY', '21ST_API_KEY', 'GITHUB_TOKEN']
const optionalEnv = ['FIRECRAWL_API_KEY', 'SUPABASE_URL', 'SUPABASE_SERVICE_KEY', 'SENTRY_AUTH_TOKEN', 'STRIPE_API_KEY']

let allRequired = true
for (const key of requiredEnv) {
  if (checkEnvVar(key)) {
    log('ok', `  ${key} — set`)
  } else {
    log('warn', `  ${key} — not set. Set via: [Environment]::SetEnvironmentVariable("${key}", "value", "User")`)
    allRequired = false
  }
}

for (const key of optionalEnv) {
  if (checkEnvVar(key)) {
    log('ok', `  ${key} — set (optional)`)
  }
}

// ─── Step 4: Summary ────────────────────────────────────────────────────────
console.log('\n────────────────────────────────────────')
if (allRequired) {
  log('ok', 'webdev-skill setup complete! Run /webdev full to verify.')
} else {
  log('warn', 'Setup complete with warnings. Set missing env vars before first use.')
}
console.log('────────────────────────────────────────')
