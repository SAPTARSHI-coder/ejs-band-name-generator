# ejs-band-name-generator

Server-rendered Express + EJS application demonstrating reusable layout partials, POST form handling, and session history.

## Key Engineering Highlights

- Server-side HTML rendering with EJS reusable partials (`views/partials/header.ejs` & `footer.ejs`).
- Clean POST form cycle maintaining an in-memory rolling history of recent generated names.
- Deterministic RNG injection for reproducible HTTP integration tests.

## Quick Start

```bash
npm install && npm start  # http://127.0.0.1:3002
```

## Automated Tests

```bash
npm test
```

## License

MIT © [Saptarshi Sadhu](https://github.com/SAPTARSHI-coder)
