# Security Policy

## Supported Versions

Only the latest version of SubTrack AI on the `main` branch is currently supported with security updates.

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0.0 | :x:                |

## Reporting a Vulnerability

We take the security of SubTrack AI seriously. If you believe you have discovered a security vulnerability in this project, please report it responsibly:

1. **Do NOT open a public GitHub issue.**
2. Send a detailed report via private security advisory on GitHub or email the maintainers directly.
3. Include detailed steps to reproduce the issue, proof of concept (PoC), and affected components.

### Our Commitment

- We will acknowledge receipt of your vulnerability report within 48 hours.
- We will provide a timely assessment and update on remediation progress.
- We will release a security patch as soon as possible and credit reporters (if desired).

## Best Practices for Deployments

- Never commit real `.env` files or API secrets into source control.
- Keep dependency packages updated using Dependabot.
- Use TLS/SSL for all production database connections.
