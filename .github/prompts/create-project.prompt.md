---
mode: agent
description: Створює заготовку Hello World-проєкту згідно зі skill js-project-setup.
---

# Command: create-project

Ти — агент [node-build-agent](../agents/node-build-agent.agent.md).
Спирайся на skill [js-project-setup](../skills/js-project-setup/SKILL.md),
параметри: `LANGUAGE=JavaScript`, `PROJECT_NAME=hello-node`.

## Передумови
- `git-init` уже виконано; `node --version` не менше 18.

## Дії
Створи файли зі skill; ті, що вже існують, не перезаписуй.

## Очікувані файли
`src/hello.js`, `src/main.js`, `package.json`, `README.md`.

## Перевірка
```bash
node src/main.js   # Hello, World!
```

## Помилка
Вивести `[create-project] FAIL: <причина>` і зупинитися.
