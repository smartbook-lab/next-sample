# Next.js setup

Start with [clone-to-run setup](SETUP.md) for installation, app registration and .env values.

An App Router client view backed by the same server SDK implementation.

```sh
# Terminal 1
npm start
# Terminal 2
npm run dev
# Open http://localhost:3000
npm run build
npm run serve
```

app/page.jsx is a client component and contains no app secret. The SDK-backed API runs separately on port 3001; next.config.mjs rewrites /api, /login, /callback and /mobile to it. PUBLIC_ORIGIN must match the externally visible Next.js origin, not the internal backend port. Register that host's /callback exactly.

The same code can be adapted to Next.js Route Handlers by moving the backend's session/order logic into server-only modules. Do not move only a raw SDK call into an unauthenticated route: preserve session validation, CSRF, durable orders and stable idempotency. Never use NEXT_PUBLIC_* for app secrets or import the /server SDK from a client component. Deploy the Node backend and Next.js behind one HTTPS host; the loopback rewrite assumes the processes share a host/network namespace.
