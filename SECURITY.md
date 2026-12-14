# Security policy / 安全問題回報

This project is experimental and has no verified stable release or guaranteed support window. Report issues against the exact commit or version tested.

## Reporting

For suspected vulnerabilities or privacy leaks, use the repository's Security → Report a vulnerability option if private reporting is enabled. If it is unavailable, open a public issue requesting a private contact channel **without** exploit details, credentials, personal data or recordings. Do not assume private reporting is enabled or that a response deadline is guaranteed.

Include the affected commit, browser/OS, minimal reproduction using synthetic data, impact and suggested mitigation if known. Do not test against other people's devices or data. Coordinate disclosure with the maintainer.

## Known boundaries

Camera inference is intended to run locally, but CDN scripts and remote model hosts are external dependencies; speech services may use remote processing. History is opt-in and stored in browser localStorage, accessible to same-origin scripts. Version pinning is not integrity verification. No comprehensive vulnerability audit or privacy guarantee is claimed.

若發現安全漏洞或隱私外洩，優先使用 GitHub 私人漏洞回報（若已啟用）；否則公開 issue 僅請求私人聯絡方式，不公開敏感細節。
