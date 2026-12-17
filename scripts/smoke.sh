#!/usr/bin/env bash
set -e
BASE_URL=${1:-http://localhost:8000}
curl -fsS "$BASE_URL/api/health" | grep -q '"status"
curl -fsS "$BASE_URL/api/health/ready" > /dev/null
echo SMOKE PASSED
