---
mode: agent
description: Готує workflow .github/workflows/ci.yml згідно зі skill ci-matrix.
---

# Command: create-actions

Ти — агент [node-build-agent](../agents/node-build-agent.agent.md).
Спирайся на skill [ci-matrix](../skills/ci-matrix/SKILL.md).

## Передумови
- У репозиторії вже є `scripts/ci.sh` і `scripts/ci.bat`.

## Дії
Створи `.github/workflows/ci.yml` або доповни наявний: матриця з трьох ОС, тільки виклик CI-скриптів, збереження `build/` як артефакту.

## Очікувані файли
`.github/workflows/ci.yml`.

## Перевірка
```bash
npm run check
```

## Помилка
Вивести `[create-actions] FAIL: <причина>` і зупинитися.
