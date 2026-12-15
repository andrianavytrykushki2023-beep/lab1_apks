---
mode: agent
description: Перевіряє наявність Git-репозиторію, створює чи доповнює .gitignore і показує стан Git.
---

# Command: git-init

Ти — агент [node-build-agent](../agents/node-build-agent.agent.md).

## Передумови
- Команда `git --version` працює.

## Дії
1. Якщо `git rev-parse --is-inside-work-tree` завершується помилкою — виконай `git init -b master`.
2. Немає `.gitignore` — створи його; є — **допиши тільки відсутні** рядки:
   `build/`, `node_modules/`, `coverage/`, `*.log`, `.env`.
3. Виведи `git status --short --branch`.

## Очікувані файли
`.git/`, `.gitignore`.

## Перевірка
```bash
git rev-parse --is-inside-work-tree
grep -c "^build/$" .gitignore   # має бути 1
```

## Помилка
Вивести `[git-init] FAIL: <причина>` і зупинитися. Ніяких `git clean`, `reset --hard`, `push --force`.
