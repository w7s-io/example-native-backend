type Env = {
  W7S_REPOSITORY?: string;
  W7S_ENVIRONMENT?: string;
  PUBLIC_GREETING?: string;
};

const json = (body: unknown, init: ResponseInit = {}) => {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set("cache-control", "no-store");

  return new Response(JSON.stringify(body, null, 2), {
    ...init,
    headers,
  });
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/api/health") {
      return json({
        status: "ok",
        service: "example-native-backend",
        repository: env.W7S_REPOSITORY,
        environment: env.W7S_ENVIRONMENT,
      });
    }

    if (url.pathname === "/api/greeting") {
      return json({
        message: env.PUBLIC_GREETING ?? "Hello from a W7S native backend.",
      });
    }

    return json({status: "error", error: "Not found"}, {status: 404});
  },
};

