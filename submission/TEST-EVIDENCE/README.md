# Test evidence

Run from the repository root:

```text
npm ls --depth=0
node_modules/.bin/tsc.cmd --noEmit -p tsconfig.server.json
npm test
npm run build
```

Observed verification after hardening:

- `npm ls --depth=0`: dependency tree resolved.
- Server TypeScript check: exit code 0.
- `npm test`: 1 test file passed, 16 tests passed.
- `npm run build`: completed successfully with SvelteKit/ Vite production output.

The API tests exercise login, logout, session expiry, role checks, cross-student access denial, comment and attachment ownership, status permissions, upload size/type/signature checks, generic unknown-resource errors, and origin rejection.
