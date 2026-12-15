---
mode: agent
description: Оркестратор. По черзі викликає git-init, create-project, create-build, create-actions і check.
---

# Command: init (orchestrator)

Ти — агент [node-build-agent](../agents/node-build-agent.agent.md). Виконай увесь сценарій від початку до кінця.

## Передумови (перевірити до старту)
1. Встановлено `git` (`git --version`).
2. Встановлено Node.js ≥ 18 і npm (`node --version`, `npm --version`).
3. Робочий каталог — корінь репозиторію або порожній каталог для нового проєкту.
Якщо чогось бракує — виведи `[init] PRECONDITION FAILED: <чого саме>` і зупинись.

## Послідовність
| Крок | Command | Що отримує від попереднього кроку | Умова переходу |
|---|---|---|---|
| 1 | [git-init](git-init.prompt.md) | — | є репозиторій, `.gitignore` коректний |
| 2 | [create-project](create-project.prompt.md) | шлях до репозиторію | `node src/main.js` → `Hello, World!` |
| 3 | [create-build](create-build.prompt.md) | `package.json`, `src/hello.js` | `npm run build` і `npm test` завершуються з кодом 0 |
| 4 | [create-actions](create-actions.prompt.md) | `scripts/ci.sh`, `scripts/ci.bat` | є `ci.yml` з трьома ОС |
| 5 | [check](check.prompt.md) | увесь проєкт | `CHECK PASSED` |

## Правила
- Кроки виконуються **тільки в цьому порядку**. Якщо крок завершився помилкою, **наступні не запускаються**,
  а виводиться `[init] STOPPED at step N (<command>): <причина>`.
- Повторний `init` не повинен ламати або дублювати те, що вже створено (усі commands ідемпотентні).
- `git commit` / `git push` не виконуються — користувачці пропонується список змін і рекомендовані коміти.

## Підсумковий звіт
```
[init] REPORT
1 git-init        PASS
2 create-project  PASS
3 create-build    PASS (tests: 3 passed)
4 create-actions  PASS
5 check           PASS
Створені/змінені файли: ...
Рекомендовані коміти: ...
```
