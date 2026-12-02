# Backend Engineering Journey

A beginner-friendly collection of small, practical backend engineering examples. Learn by building, testing and reviewing code together.

## Getting started

Install Node.js 22 (22.12 or newer) and npm.

```bash
git clone https://github.com/Bhanubasyan/backend-engineering-journey.git
cd backend-engineering-journey
npm ci
npm test
```

| Example | Run | Concepts |
| --- | --- | --- |
| Raw HTTP server | npm run dev | TCP, HTTP parsing, routing |
| REST API | npm run crud | CRUD, validation, status codes |
| MongoDB | npm run db | Persistence, Mongoose, configuration |
| Header demo | node app/ReadHeader.js | Request headers |

Examples run independently. HTTP uses port 4221; Express uses 3000. For MongoDB, copy .env.example to .env and supply your own connection URI. Never commit credentials.

## Try the HTTP server

```bash
curl -i http://localhost:4221/
curl -i http://localhost:4221/echo/hello
curl -i -H "User-Agent: demo" http://localhost:4221/user-agent
```

## Contribute

Students, freshers and first-time contributors are welcome! Small, focused contributions are encouraged.

1. Read [CONTRIBUTING.md](CONTRIBUTING.md).
2. Choose an [open issue](https://github.com/Bhanubasyan/backend-engineering-journey/issues) or propose an idea.
3. Fork, implement, test and submit a pull request.

## Roadmap

HTTP and networking, REST APIs, middleware, databases and SQL, authentication, security, caching, logging, testing and background jobs. Additional languages are welcome after discussion with the maintainer.

See [starter ideas](docs/starter-ideas.md) and [security guidance](SECURITY.md).

The raw HTTP examples originated as a CodeCrafters learning exercise. This independent project is not affiliated with CodeCrafters. Examples are educational, not production-ready.

License: MIT for original contributions, subject to applicable third-party terms.
