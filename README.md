# hello-node — ЛР №1 з АПКС, варіант 3

**Виконала:** Витрикуш Андріана Андріївна, група КІ-409
**Дисципліна:** Автоматизоване проєктування комп'ютерних систем
**Варіант 3:** JavaScript (Node.js) + npm scripts + Jest

Hello World, який однаково збирається і тестується на Windows, Linux і macOS. Проєкт згенеровано
AI-агентом `node-build-agent` (GitHub Copilot Chat, режим Agent у VS Code). Агент складається з manifest,
трьох skills, п'яти commands та оркестратора `init`.

## Як запустити агента
1. Відкрити репозиторій у VS Code, де встановлено GitHub Copilot Chat.
2. У Copilot Chat обрати агента **node-build-agent**.
3. Надіслати `/init` — оркестратор по черзі виконає `/git-init`, `/create-project`, `/create-build`, `/create-actions`, `/check`.

Кожну команду можна викликати й окремо: `/git-init`, `/create-project`, `/create-build`, `/create-actions`, `/check`.

## Як зібрати і перевірити проєкт
```bash
npm ci
npm run build
./build/hello          # Linux/macOS → Hello, World!
build\hello.cmd        # Windows     → Hello, World!
npm test               # Jest: HelloNodeSuite › BasicAddition, Greeting, Multiply
npm run check          # перевірка структури (22 пункти)
```
Той самий сценарій, що й у CI: `bash scripts/ci.sh` (Linux/macOS) або `scripts\ci.bat` (Windows).

## Документація
- [docs/architecture.md](docs/architecture.md) — як влаштований агент
- [docs/usage.md](docs/usage.md) — команди для запуску
- [docs/ai-log.md](docs/ai-log.md) — журнал роботи з AI
