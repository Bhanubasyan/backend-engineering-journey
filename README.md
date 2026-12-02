<div align="center">

# 🚀 Backend Engineering Journey

### Learn. Build. Contribute. Grow.

**An open-source collection of practical backend engineering implementations, built by developers for developers.**

[![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-Backend-000000?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[![Issues](https://img.shields.io/github/issues/Bhanubasyan/backend-engineering-journey)](https://github.com/Bhanubasyan/backend-engineering-journey/issues)
[![Stars](https://img.shields.io/github/stars/Bhanubasyan/backend-engineering-journey?style=flat)](https://github.com/Bhanubasyan/backend-engineering-journey/stargazers)
[![Forks](https://img.shields.io/github/forks/Bhanubasyan/backend-engineering-journey?style=flat)](https://github.com/Bhanubasyan/backend-engineering-journey/forks)

[Explore Code](#-whats-inside) · [Start Contributing](#-make-your-first-contribution) · [Good First Issues](https://github.com/Bhanubasyan/backend-engineering-journey/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)

</div>

---

## 🎯 About the project

Backend Engineering Journey is a collaborative learning initiative for students, freshers and aspiring software engineers. Our goal is to turn backend concepts into small, understandable, reusable code examples that anyone can explore, improve and contribute to.

You don't need professional experience to participate. A useful function, a bug fix, a test or a clear explanation is a valuable contribution.

## 📦 What's inside

| Module | Concepts | Status |
| :--- | :--- | :--- |
| 🌐 [HTTP server](app/main.js) | TCP, routing, HTTP parsing | Available |
| 🔌 [REST API](app/API/crud.js) | CRUD, validation, status codes | Available |
| 🗄️ [MongoDB](app/DB/query.js) | Persistence, Mongoose | Available |
| 📬 [HTTP headers](app/ReadHeader.js) | Request headers | Available |
| 🧪 [Tests](test/) | HTTP and CRUD regression tests | Available |
| 🔐 Authentication | Password hashing, authorization | Planned |
| ⚡ Caching & rate limiting | TTL, throttling | Planned |
| 📊 SQL & optimization | Parameterized queries, pagination | Planned |
| 🛠️ Observability | Logging, error handling | Planned |

## 🧰 Tech stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB / Mongoose
- **Testing:** Node.js test runner
- **Collaboration:** Git, GitHub, GitHub Actions

Additional languages and technologies are welcome after discussion with the maintainer.

## ⚙️ Quick start

Install Node.js 22 (22.12 or newer) and npm.

```bash
git clone https://github.com/Bhanubasyan/backend-engineering-journey.git
cd backend-engineering-journey
npm ci
npm run check
npm test
```

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Raw HTTP server on port 4221 |
| `npm run crud` | Express REST API on port 3000 |
| `npm run db` | MongoDB example (requires local .env) |

For MongoDB, copy `.env.example` to `.env` and supply your own connection URI. Never commit credentials. Run examples independently.

```bash
curl -i http://localhost:4221/
curl -i http://localhost:4221/echo/hello
curl -i -H "User-Agent: demo" http://localhost:4221/user-agent
```

## 🤝 Make your first contribution

**Fork → Pick an issue → Create a branch → Code & test → Open a PR → Review**

1. Read the [contribution guidelines](CONTRIBUTING.md).
2. Choose a [good first issue](https://github.com/Bhanubasyan/backend-engineering-journey/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) and discuss your approach.
3. Fork the repository and create a feature branch.
4. Implement a focused change with documentation and tests.
5. Submit a pull request for review.

## 💡 Starter contribution ideas

| Topic | Issue |
| :--- | :--- |
| Request logging | [#3](https://github.com/Bhanubasyan/backend-engineering-journey/issues/3) |
| API pagination | [#4](https://github.com/Bhanubasyan/backend-engineering-journey/issues/4) |
| Rate limiting | [#5](https://github.com/Bhanubasyan/backend-engineering-journey/issues/5) |
| Error handling | [#6](https://github.com/Bhanubasyan/backend-engineering-journey/issues/6) |
| Password hashing | [#7](https://github.com/Bhanubasyan/backend-engineering-journey/issues/7) |
| Parameterized SQL | [#8](https://github.com/Bhanubasyan/backend-engineering-journey/issues/8) |
| Health check API | [#9](https://github.com/Bhanubasyan/backend-engineering-journey/issues/9) |
| TTL cache | [#10](https://github.com/Bhanubasyan/backend-engineering-journey/issues/10) |

## 🌱 Why contribute?

- Build practical backend engineering skills.
- Learn Git workflows and collaborative code reviews.
- Develop a meaningful open-source portfolio.
- Help other developers learn through your work.

## 📚 Project guidelines

[Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Starter Ideas](docs/starter-ideas.md) · [MIT License](LICENSE)

These examples are educational, not production-ready. The raw HTTP examples originated as a CodeCrafters learning exercise; this independent project is not affiliated with CodeCrafters. MIT applies to original contributions subject to applicable third-party terms.

---

<div align="center">

### ⭐ Every great project starts with a small contribution.

**Maintained by [Bhanu](https://github.com/Bhanubasyan) · Built for the developer community**

If you find this project useful, consider starring it and sharing it with fellow developers.

</div>
