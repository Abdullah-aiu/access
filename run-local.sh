#!/usr/bin/env bash
set -e

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"

copy_if_missing() {
  local source_file="$1"
  local target_file="$2"

  if [ ! -f "$target_file" ]; then
    cp "$source_file" "$target_file"
    echo "Created $target_file"
  else
    echo "$target_file already exists, skipping"
  fi
}

copy_if_missing "$ROOT_DIR/backend/.env.example" "$ROOT_DIR/backend/.env"
copy_if_missing "$ROOT_DIR/frontend/.env.local.example" "$ROOT_DIR/frontend/.env.local"

cd "$ROOT_DIR"

docker compose up -d --build

echo "\nAll services are starting."
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:3001"
