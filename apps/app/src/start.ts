import { SpanStatusCode, trace } from "@opentelemetry/api";
import { createMiddleware, createStart } from "@tanstack/react-start";

const tracer = trace.getTracer("strawberry_app");

const tracing = createMiddleware().server(async ({ next, request }) => {
  const url = new URL(request.url);
  console.info("Entered in span");
  return tracer.startActiveSpan(`${request.method} ${url.pathname}`, async (span) => {
    span.setAttributes({
      "http.method": request.method,
      "http.url": request.url,
      "http.route": url.pathname,
    });

    try {
      const response = await next();
      span.setAttribute("http.status_code", response.response.status);
      span.setStatus({ code: SpanStatusCode.OK });
      return response;
    } catch (error) {
      span.recordException(error);
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error.message,
      });
      throw error;
    } finally {
      span.end();
    }
  });
});

export const startInstance = createStart(() => ({
  requestMiddleware: [tracing],
  functionMiddleware: [tracing],
}));
