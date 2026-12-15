---
mode: agent
description: Додає збирання через npm scripts, тести Jest і CI-скрипти згідно зі skill npm-build-jest.
---

# Command: create-build

Ти — агент [node-build-agent](../agents/node-build-agent.agent.md).
Спирайся на skill [npm-build-jest](../skills/npm-build-jest/SKILL.md).

## Передумови
- Уже створено `package.json` і `src/hello.js`.

## Дії
1. Додай npm scripts `build`, `test`, `check`, не дублюючи наявні.
2. Встанови Jest: `npm install --save-dev jest@^29.7.0`.
3. Створи `jest.config.js`, `tests/hello.test.js`, `scripts/build.js`, `scripts/ci.sh`, `scripts/ci.bat`, `.gitattributes`.

## Очікувані файли
Перелік — у розділі «Що створює» skill.

## Перевірка
```bash
npm run build && ./build/hello
npm test
```

## Помилка
Вивести `[create-build] FAIL: <крок> <вивід>` і зупинитися.
