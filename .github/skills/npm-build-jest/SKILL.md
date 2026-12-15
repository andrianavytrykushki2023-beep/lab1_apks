---
name: npm-build-jest
description: Збирання на npm scripts, лаунчери hello / hello.cmd, модульні тести Jest (BasicAddition, Greeting, Multiply) і CI-скрипти ci.sh / ci.bat.
---

# Skill: npm-build-jest

## Коли застосовувати
- Після `js-project-setup`, коли вже є `package.json` і `src/hello.js`.
- Запускається командою `create-build` (3-й крок оркестратора `init`).

## Вхідні дані
| Параметр | Значення |
|---|---|
| `package.json` | створено на попередньому кроці |
| `src/hello.js` | експортує `add`, `mul`, `greet` |
| `TEST_NAME` | `BasicAddition` |

## Що створює
- npm scripts у `package.json`: `build` (`node scripts/build.js`), `test` (`jest`), `check` (`node scripts/check.js`);
- `devDependencies.jest ^29.7.0` і `package-lock.json` (через `npm install`);
- `jest.config.js` (середовище node, тести в `tests/`);
- `tests/hello.test.js` — `describe('HelloNodeSuite')` з тестами `BasicAddition`, `Greeting`, `Multiply`;
- `scripts/build.js` — копіює `src/` у `build/app/`, створює `build/hello` (chmod 755) і `build/hello.cmd`;
- `scripts/ci.sh` (Linux/macOS) та `scripts/ci.bat` (Windows): install → build → run → test → check;
- `.gitattributes` — LF для `*.sh`, CRLF для `*.bat/*.cmd`.

## Ідемпотентність
- npm scripts додаються лише тоді, коли їх ще немає.
- Каталог `build/` повністю перестворюється при кожному `npm run build`.

## Перевірки
```bash
npm ci
npm run build && ./build/hello      # Hello, World!
npm test                            # HelloNodeSuite: 3 passed
git check-ignore -q build/          # build/ у списку ігнорованих
```

## Приклад
Вхід: проєкт після `create-project`.
Результат: `Tests: 3 passed, 3 total`, `build/hello` друкує `Hello, World!`.

## Типовий сценарій помилки
- Падає тест (наприклад, `expect(add(2,3)).toBe(5)`) → зупинитися і показати вивід Jest;
  змінювати сам тест, щоб він «пройшов», заборонено.
- Не-ASCII коментарі в `.bat` псуються в cmd.exe → у `.bat` коментарі тільки англійською.
