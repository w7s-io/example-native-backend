# W7S Native Backend Example

Minimal JavaScript/TypeScript native backend for W7S.

Live endpoints:

- https://w7s-io.w7s.cloud/example-native-backend/
- https://w7s-io.w7s.cloud/example-native-backend/api/health
- https://w7s-io.w7s.cloud/example-native-backend/api/greeting

The backend is a single `backend/index.ts` module that default-exports a `fetch(request, env, ctx)` handler. It does not start a server or bind a port; W7S owns request dispatch and calls the exported handler.

```ts
export default {
  async fetch(request, env) {
    return Response.json({status: "ok"});
  },
};
```

