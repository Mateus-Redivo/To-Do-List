#!/usr/bin/env bash
# Exercita o CRUD de ponta a ponta. Uso: bash scripts/smoke-test.sh http://localhost:8080
set -euo pipefail
API="${1:-http://localhost:8080}/api/tasks"

CREATED=$(curl -sf -X POST "$API" -H "Content-Type: application/json" -d '{"title":"Smoke test"}')
ID=$(echo "$CREATED" | sed -E 's/.*"id":([0-9]+).*/\1/')
echo "criada: $CREATED"

curl -sf "$API/$ID" > /dev/null
curl -sf -X PATCH "$API/$ID/toggle" | grep -q '"completed":true'
curl -sf -X PUT "$API/$ID" -H "Content-Type: application/json" -d '{"title":"Renomeada"}' | grep -q '"title":"Renomeada"'
curl -sf -X DELETE "$API/$ID"
test "$(curl -s -o /dev/null -w '%{http_code}' "$API/$ID")" = "404"

echo "Smoke test OK"
