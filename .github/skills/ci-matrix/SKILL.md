---
name: ci-matrix
description: Створення .github/workflows/ci.yml з матрицею Windows / Linux / macOS, у якому є лише виклик scripts/ci.sh або scripts/ci.bat і завантаження артефактів збирання.
---

# Skill: ci-matrix

## Коли застосовувати
- Після `npm-build-jest`, коли вже є `scripts/ci.sh` і `scripts/ci.bat`.
- Запускається командою `create-actions` (4-й крок оркестратора `init`).

## Вхідні дані
| Параметр | Значення |
|---|---|
| `CI_OS` | `ubuntu-latest`, `windows-latest`, `macos-latest` |
| `NODE_VERSION` | `22` |
| CI-скрипти | `scripts/ci.sh`, `scripts/ci.bat` |

## Що створює
`.github/workflows/ci.yml`:
- тригери: `push` у `develop`, `master`, `main`, `feature/**`; `pull_request` у `develop`, `master`, `main`;
- `permissions: contents: read`;
- job `build-test` з `strategy.matrix.os` (три ОС) і `fail-fast: false`;
- кроки: `actions/checkout@v4` → `actions/setup-node@v4` →
  `bash scripts/ci.sh` (Linux/macOS) або `scripts\ci.bat` (Windows, `shell: cmd`) →
  `actions/upload-artifact@v4` з каталогом `build/` (артефакт `hello-build-<os>`).

**У workflow немає прямих команд `npm`/`node` — тільки виклик CI-скриптів.**

## Ідемпотентність
Якщо `ci.yml` уже існує — звірити його з вимогами і доповнити, другий workflow не створювати.

## Перевірки
```bash
npm run check   # пункт "Workflow: 3 OS, checkout, only ci.sh/ci.bat"
```
Після push у вкладці Actions мають бути три зелені job і артефакти `hello-build-<os>`.

## Приклад
Вхід: `CI_OS` з трьох ОС. Результат: job `build-test (ubuntu-latest | windows-latest | macos-latest)`.

## Типовий сценарій помилки
- У матриці бракує ОС → `check` показує `FAIL | macos-latest` і повертає код 1.
- На runner у `ci.sh` немає біта виконання → скрипт запускається як `bash scripts/ci.sh`.
- Секрети у workflow не допускаються; знайдено `token`/`password` — зупинитися.
