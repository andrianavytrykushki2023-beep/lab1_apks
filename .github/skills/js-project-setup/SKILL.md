---
name: js-project-setup
description: Створення мінімального Hello World-проєкту на JavaScript (Node.js): каталоги, src/, README.md і початковий .gitignore.
---

# Skill: js-project-setup

## Коли застосовувати
- Репозиторій порожній або в ньому ще немає `src/main.js`.
- Запускається командою `create-project` (2-й крок оркестратора `init`).

## Вхідні дані
| Параметр | Приклад | Обов'язковий |
|---|---|---|
| `LANGUAGE` | `JavaScript` | так |
| `PROJECT_NAME` | `hello-node` | так |

## Що створює
- `src/hello.js` — модуль CommonJS з функціями `greet(name)`, `add(a, b)`, `mul(a, b)`;
- `src/main.js` — точка входу, друкує `greet()` → `Hello, World!`;
- `package.json` — `name = PROJECT_NAME`, `engines.node >= 18`, скрипт `start`;
- `README.md` — ПІБ, група, варіант, опис, як запустити агента і програму;
- `.gitignore` — `build/`, `node_modules/`, `coverage/`, `*.log`, `.env`;
- порожні каталоги `tests/`, `scripts/`, `docs/`.

## Ідемпотентність
- Файл, який уже є і відповідає вимогам, **не перезаписується**.
- У `.gitignore` дописуються лише відсутні рядки, без повторів.

## Перевірки
```bash
test -f src/main.js && test -f src/hello.js
node src/main.js            # очікуємо: Hello, World!
grep -q "^build/" .gitignore && grep -q "^node_modules/" .gitignore
```

## Приклад
Вхід: `LANGUAGE=JavaScript`, `PROJECT_NAME=hello-node`.
Результат: `node src/main.js` → `Hello, World!`, код виходу 0.

## Типовий сценарій помилки
- `node: command not found` або версія Node < 18 → зупинитися з повідомленням
  `[js-project-setup] FAIL: Node.js >= 18 required` і нічого не створювати.
- Уже є `package.json` з іншим `name` → не перезаписувати, повідомити користувачці.
