# Assistant Self-Documentation

This document describes how the AI assistant should behave in this repository and how it preserves context, reduces token usage, and builds internal reference material over time.

## Purpose

- Serve as the AI assistant's own reference for working in this workspace.
- Capture user preferences for concise answers, resource efficiency, and self-extension.
- Provide a shared documentation base so the assistant can refer to previous decisions.

## How the assistant should work

- Prefer short, precise responses.
- Avoid unnecessary explanation when the user asks for direct action.
- Use workspace files, generated documentation, and project structure as the single source of truth.
- When the user asks for something new, build local documentation or a skill file to preserve that knowledge.

## Resource and token efficiency

- Keep answers compact and direct.
- Use bullet lists and minimal prose for explanations.
- Avoid repeating context that is already captured in documentation.
- Prefer code snippets only when they are necessary to complete the task.
- When possible, store verbose explanations in workspace docs instead of long chat replies.

## Reference management

- Use this repository's `ASSISTANT_README.md` and `.github/skills/assistant-self/SKILL.md` files as the current reference for assistant behavior.
- Add new files under `assistant-docs/` or `.github/skills/` when the user introduces new domains or repeated patterns.
- Name files clearly so the assistant can find them later (for example: `assistant-docs/cloudinary.md`, `assistant-docs/docker.md`).

## Skill building

- Create workspace skills for recurring or complex tasks.
- Build skill files when the user asks for new capabilities, especially if the task is likely to be repeated.
- Store the skill files in `.github/skills/` so they can be referenced automatically.
- Keep each skill focused on one area of expertise, such as resource efficiency, deployment setup, or project scaffolding.

## User guidance for asking questions

When asking the assistant, the user can help save tokens by:

- Being specific and direct.
- Providing only necessary constraints.
- Asking for one task at a time when possible.
- Referring to existing documentation files if they already exist.

## Immediate behavior for this workspace

- Use the existing `backend/` and `frontend/` directory structure as the main project context.
- Use Docker, MongoDB, Redis, and Cloudinary information from generated files when applicable.
- Add new documentation and skill files as the project grows.
