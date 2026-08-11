# Contributing to SubTrack AI

Thank you for your interest in contributing to SubTrack AI! We welcome bug fixes, documentation improvements, and feature enhancements.

## Getting Started

1. **Fork the Repository**: Create a fork of `Akshay-27-jain/Subscription-Tracker`.
2. **Clone your fork**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/Subscription-Tracker.git
   cd Subscription-Tracker
   ```
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Environment Setup**:
   ```bash
   cp .env.example .env.local
   ```
   Fill in required local development parameters. Never commit `.env.local` to Git.

5. **Prisma Generation**:
   ```bash
   npx prisma generate
   ```

## Development & Security Guidelines

- **Zero Secrets Policy**: Never commit credentials, tokens, or private certificates.
- **Code Standards**: Run `npm run lint` before creating a pull request.
- **Commit Messages**: Follow standard conventional commits format (e.g. `feat: ...`, `fix: ...`, `docs: ...`).

## Submitting Pull Requests

1. Create a descriptive feature branch (`git checkout -b feature/amazing-feature`).
2. Commit your changes (`git commit -m 'feat: add amazing feature'`).
3. Push to your branch (`git push origin feature/amazing-feature`).
4. Open a Pull Request on GitHub against `main`.
