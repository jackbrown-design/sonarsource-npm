# sonarsource-npm

Minimal npm/Jest project for demoing a SonarQube Cloud scan with the `sonar-scanner` CLI (via the official GitHub Action). Jest writes `coverage/lcov.info`, which the scanner imports.

## Run locally
```bash
npm install && npm test
export SONAR_TOKEN=<your token>   # never commit this
npx @sonar/scan -Dsonar.organization=<org-key> -Dsonar.projectKey=<project-key>
```

## Run in GitHub Actions
Settings → Secrets and variables → Actions:
- Secret `SONAR_TOKEN`
- Variable `SONAR_ORGANIZATION`
- Variable `SONAR_PROJECT_KEY` (optional, defaults to `<owner>_<repo>`)

Turn off Automatic Analysis for the project in SonarQube Cloud, or it will conflict with the CI scan.

<!-- temporary file to test merge blocking -->
