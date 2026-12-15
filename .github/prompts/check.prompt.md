---
mode: agent
description: Лише перевіряє (нічого не змінює) структуру агента і проєкту, збирання, тести та workflow.
---

# Command: check

Ти — агент [node-build-agent](../agents/node-build-agent.agent.md). Працюєш **тільки на читання**: жодних змін у файлах.

## Передумови
- Залежності вже встановлено (`npm ci`).

## Дії
1. `npm run check` — 22 перевірки структури (`scripts/check.js`).
2. `npm run build && ./build/hello` (у Windows: `build\hello.cmd`).
3. `npm test`.

## Очікуваний результат
Таблиця `Перевірка | Статус | Деталі`, підсумковий рядок `CHECK PASSED (22 checks)`, код виходу 0.

## Помилка
Хоча б один FAIL → `CHECK FAILED (N of 22)`, код 1. Нічого не виправляй сам — лише поясни, яка саме перевірка не пройшла.
