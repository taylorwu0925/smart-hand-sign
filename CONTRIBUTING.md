# Contributing / 貢獻指南

Smart Hand Sign is an experimental browser gesture classifier, not a complete sign-language translator. Contributions from sign-language users and accessibility testers are welcome; participation and sharing recordings must be voluntary.

## Workflow

1. Search existing issues and PRs. Discuss substantial changes before implementation.
2. Fork or clone the repository, fetch the intended base branch and create a focused branch. For the current development series, coordinate with the maintainer before choosing a base; stacked draft PRs are not released code.
3. Follow the local startup instructions in [README](README.md). Use Node.js 22 for CI parity and run `node --test tests/app.test.cjs`.
4. For UI changes, check both languages, keyboard access, mobile layout and status announcements. For camera, speech or history changes, also test permission denial, stopping, cleanup and storage errors as applicable.
5. Open a PR with actual test results, environment, limitations and licensing details. Mark unrun tests as not run. Do not force-push shared branches or merge without review.

## Models and data

Only contribute weights and datasets with documented redistribution rights, source, version, license, attribution and consent where applicable. MIT licensing of code does not grant rights to third-party models or recordings. Do not commit private recordings, credentials or personal data. Report measured accuracy only with documented evaluation data and method.

## Review

Keep changes focused and preserve existing behavior unless the PR explains the change. Use [security reporting guidance](SECURITY.md) for sensitive issues. Be respectful; do not claim accessibility conformance or real-world accuracy without evidence.

繁體中文摘要：先確認既有 issue／PR，再建立分支；執行單元測試，並依功能進行實機驗證。模型與資料須有合法授權及必要同意，不得提交個資或未授權影像。未執行的測試請明確標記，待維護者審查後再合併。
