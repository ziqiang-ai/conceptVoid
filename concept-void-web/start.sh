#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$APP_DIR"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

log()  { echo -e "${CYAN}[start]${NC} $*"; }
ok()   { echo -e "${GREEN}  ✓${NC} $*"; }
warn() { echo -e "${YELLOW}  ⚠${NC} $*"; }
fail() { echo -e "${RED}  ✗ $*${NC}"; exit 1; }

# ── Prerequisites ──────────────────────────────────────────────
log "Checking prerequisites..."

command -v node  >/dev/null 2>&1 || fail "Node.js not found. Install Node 18+ first."
command -v npm   >/dev/null 2>&1 || fail "npm not found."
command -v docker >/dev/null 2>&1 || fail "Docker not found. Install Docker Desktop first."

NODE_MAJOR=$(node -v | sed 's/v\([0-9]*\).*/\1/')
if [ "$NODE_MAJOR" -lt 18 ]; then
  fail "Node.js 18+ required (current: $(node -v))"
fi
ok "Node $(node -v)  npm $(npm -v)  Docker $(docker --version | awk '{print $3}' | tr -d ',')"

# ── Environment ────────────────────────────────────────────────
if [ ! -f .env.local ]; then
  log "Creating .env.local from .env.example..."
  cp .env.example .env.local
  ok ".env.local created — edit it to add your AI_API_KEY, etc."
else
  ok ".env.local already exists"
fi

# ── Dependencies ───────────────────────────────────────────────
if [ ! -d node_modules ]; then
  log "Installing npm dependencies..."
  npm install
else
  ok "node_modules present (run 'npm install' manually to update)"
fi

# ── PostgreSQL via Docker Compose ──────────────────────────────
log "Starting PostgreSQL..."

if docker compose ps --status running 2>/dev/null | grep -q concept-void-postgres; then
  ok "PostgreSQL already running"
else
  docker compose up -d
  log "Waiting for PostgreSQL to be ready..."
  RETRIES=0
  MAX_RETRIES=30
  until docker compose exec -T postgres pg_isready -U postgres -d concept_void >/dev/null 2>&1; do
    RETRIES=$((RETRIES + 1))
    if [ "$RETRIES" -ge "$MAX_RETRIES" ]; then
      fail "PostgreSQL did not become ready in time"
    fi
    sleep 1
  done
  ok "PostgreSQL ready"
fi

# ── Prisma ─────────────────────────────────────────────────────
log "Generating Prisma client..."
npx prisma generate
ok "Prisma client generated"

log "Applying database migrations..."
npx prisma migrate dev --skip-generate 2>/dev/null || {
  warn "No migrations found or migration skipped — run 'npm run prisma:migrate' to create one"
}

# ── Start dev server ───────────────────────────────────────────
echo ""
echo -e "${GREEN}══════════════════════════════════════════════════${NC}"
echo -e "${GREEN}  Concept Void — starting dev server on :3000${NC}"
echo -e "${GREEN}══════════════════════════════════════════════════${NC}"
echo ""

exec npm run dev
