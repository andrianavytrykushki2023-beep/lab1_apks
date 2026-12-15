# Журнал роботи з AI

Інструмент: GitHub Copilot Chat у VS Code, режим Agent, агент `node-build-agent`.

| # | Запит | Що відповів AI | Рішення |
|---|---|---|---|
| 1 | Склади manifest агента для JS/npm/Jest: роль, межі, заборони, критерії завершення | Згенеровано `node-build-agent.agent.md` | прийнято; додано пункт, що коміти робить студентка, а не агент |
| 2 | Опиши три skills (js-project-setup, npm-build-jest, ci-matrix): вхід, результат, перевірки, типова помилка | Три файли `SKILL.md` | прийнято, дописано розділ «Ідемпотентність» |
| 3 | Створи commands git-init, create-project, create-build, create-actions, check і оркестратор init | Шість файлів `*.prompt.md` | прийнято |
| 4 | Запуск `/init` у порожньому репозиторії | Код, тести, скрипти, workflow | частину виправлено (див. нижче) |
| 5 | Як зробити виконуваний файл для JS-програми? | Порада використати `pkg` | відхилено: `pkg` більше не підтримується; зроблено лаунчери `build/hello` і `build/hello.cmd` |
| 6 | Додай ще один тест, крім BasicAddition | Тест `Multiply` для функції `mul` | прийнято; у `check.js` додано пункт «Test Multiply present» |

## Помилки та виправлення
1. **У першій версії ci.yml викликались `npm ci` і `npm test` напряму**, хоча workflow має лише запускати ci.sh/ci.bat.
   Виправлено skill ci-matrix, а в `check.js` з'явилась перевірка на `run: npm|node`.
2. **Українські коментарі в `ci.bat`** некоректно відображались у cmd.exe (кодові сторінки 866/1251). Тепер коментарі в `.bat` англійською, правило записано в skill npm-build-jest.
3. **`ci.sh` не запускається на Windows runner** — для Windows додано окремий крок `shell: cmd` з умовою `runner.os == 'Windows'`.

## Підтвердження
- `npm run check` → `CHECK PASSED (22 checks)`
- `npm test` → `Tests: 3 passed, 3 total`
- GitHub Actions: три успішні job `build-test` (посилання — у PR `lab1/finish`)
