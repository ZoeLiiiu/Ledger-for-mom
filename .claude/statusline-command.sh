#!/bin/bash
# Claude Code status line script
# Shows: project_basename | model_name | context_remaining%
set -euo pipefail

input=$(cat)

# Extract fields from JSON input
project_dir=$(echo "$input" | jq -r '.workspace.project_dir // empty')
model_name=$(echo "$input" | jq -r '.model.display_name // empty')
remaining=$(echo "$input" | jq -r '.context_window.remaining_percentage // empty')

# Get basename of project directory
if [ -n "$project_dir" ]; then
  project_basename=$(basename "$project_dir")
else
  project_basename=""
fi

# Build output parts
parts=""

if [ -n "$project_basename" ]; then
  parts="$project_basename"
fi

if [ -n "$model_name" ]; then
  if [ -n "$parts" ]; then
    parts="$parts | $model_name"
  else
    parts="$model_name"
  fi
fi

if [ -n "$remaining" ]; then
  # Round to integer
  rounded=$(printf '%.0f' "$remaining")
  if [ -n "$parts" ]; then
    parts="$parts | ${rounded}%"
  else
    parts="${rounded}%"
  fi
fi

printf "%s" "$parts"