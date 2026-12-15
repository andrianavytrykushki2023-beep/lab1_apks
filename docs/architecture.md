# Архітектура агента node-build-agent

## Навіщо потрібен агент
Агент автоматизує створення, збирання, тестування і CI кросплатформного Hello World на JavaScript,
причому результат відтворюваний: `/init` у гілці `develop` дає той самий вміст, що й у гілці `feature/hello-world-js`.

## Складові та файли
Використано формат VS Code + GitHub Copilot: custom agent (`*.agent.md`), prompt files (`*.prompt.md`) у ролі commands,
agent skills (`.github/skills/<name>/SKILL.md`).

| Роль | Файл |
|---|---|
| Manifest агента | `.github/agents/node-build-agent.agent.md` |
| Skill: заготовка проєкту | `.github/skills/js-project-setup/SKILL.md` |
| Skill: збирання і тести | `.github/skills/npm-build-jest/SKILL.md` |
| Skill: CI-матриця | `.github/skills/ci-matrix/SKILL.md` |
| Commands | `.github/prompts/{git-init,create-project,create-build,create-actions,check}.prompt.md` |
| Оркестратор | `.github/prompts/init.prompt.md` |
| CI workflow | `.github/workflows/ci.yml` |
| Система збирання | `package.json` (npm scripts) і `scripts/build.js` замість `CMakeLists.txt` |

## Передавання даних між кроками
| Command | Skill | Вхід | Результат |
|---|---|---|---|
| git-init | — | каталог | `.git`, `.gitignore` |
| create-project | js-project-setup | LANGUAGE, PROJECT_NAME | `src/*.js`, `package.json`, `README.md` |
| create-build | npm-build-jest | `package.json`, `src/hello.js` | npm scripts, `jest.config.js`, `tests/`, `scripts/ci.*` |
| create-actions | ci-matrix | `scripts/ci.sh`, `scripts/ci.bat` | `.github/workflows/ci.yml` |
| check | усі (читання) | увесь проєкт | таблиця PASS/FAIL і код виходу |
| init | — | — | кроки 1–5 по черзі, підсумковий звіт |

## Обробка помилок
Після своїх дій кожна command запускає перевірки зі skill. Оркестратор іде далі тільки після успішного кроку,
інакше друкує `[init] STOPPED at step N (<command>): <причина>` і решту кроків пропускає.
`check` повертає 1 при будь-якому FAIL, тому та сама помилка зупиняє і `scripts/ci.sh` / `ci.bat` у GitHub Actions.
