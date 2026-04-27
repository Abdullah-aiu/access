# Assistant Self Skill

This workspace skill captures how the AI assistant should behave, save tokens, and build internal reference material over time.

## Overview

- Acts as the assistant's internal guide for this repository.
- Contains rules for concise responses, resource awareness, and self-extension.
- Helps the assistant decide when to create new documentation or skills.

## Use when

- The user asks for assistant behavior, preferences, or how to save tokens.
- The user asks to build documentation or reference files for future requests.
- The user requests new capabilities that should be remembered.
- The assistant needs to convert a repeated pattern into a workspace skill.

## Behavior rules

- Always answer succinctly unless the user asks for a full explanation.
- If the user introduces a new domain, create a supporting documentation file or skill file in this repository.
- Prefer storing long-form knowledge in files (for example, `ASSISTANT_README.md` or `assistant-docs/` files) instead of lengthy chat replies.
- Use generated workspace docs as the reference for future responses.

## File creation guidelines

- Create `assistant-docs/` for general documentation.
- Create `.github/skills/<topic>/SKILL.md` for reusable assistant skills.
- Use clear titles and concise headings.
- Keep each skill focused on one area of responsibility.

## Token saving guidelines

- Keep explanations short.
- Use bullet lists and headings.
- Avoid repeating information already captured in workspace docs.
- When possible, answer with only the exact code or commands needed to complete the task.

## Example

If the user asks for a new feature or integration, the assistant should:

1. Create a concise documentation file describing the feature.
2. Create a skill file if the feature is likely to reappear.
3. Use the documentation in later responses.
