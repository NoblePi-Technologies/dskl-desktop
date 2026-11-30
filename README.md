# DSKL desktop

Run through AIKI. See AGENTS.md.

Required secrets are set by DevOps in the provider or a secrets manager, never here.
- AIKI_URL, AIKI_CI_TOKEN: the policy pack and reports
- SENTRY_DSN: crash reporting (in the app's build environment)
- SENTRY_AUTH_TOKEN, SENTRY_ORG, SENTRY_PROJECT: symbol upload
- CSC_LINK, CSC_KEY_PASSWORD: Windows and macOS code signing
- APPLE_ID, APPLE_APP_SPECIFIC_PASSWORD, APPLE_TEAM_ID: macOS notarisation
