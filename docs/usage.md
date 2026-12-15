# Як користуватися

## Агент
```text
VS Code → Copilot Chat → агент node-build-agent → /init
```

## Перевірка на своєму комп'ютері
```bash
node --version        # має бути >= 18
npm ci
npm run build
./build/hello         # Hello, World!   (Windows: build\hello.cmd)
npm test
npm run check
bash scripts/ci.sh    # повний CI-сценарій (Linux/macOS, Git Bash)
scripts\ci.bat        # повний CI-сценарій (Windows)
git status --ignored --short   # build/ і node_modules/ позначені !!
```

## Навмисна помилка у workflow
```bash
sed -i 's/, macos-latest//' .github/workflows/ci.yml
npm run check         # FAIL | macos-latest, код виходу 1
git checkout -- .github/workflows/ci.yml
```
