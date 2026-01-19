import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { OTLPMetricExporter } from "@opentelemetry/exporter-metrics-otlp-http";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { PeriodicExportingMetricReader } from "@opentelemetry/sdk-metrics";
import { NodeSDK } from "@opentelemetry/sdk-node";
import handler from "@tanstack/react-start/server-entry";

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    "service.name": "strawberry_app",
    "service.version": "1.0.0",
  }),
  // traceExporter: new ConsoleSpanExporter(),
  traceExporter: new OTLPTraceExporter({
    headers: {
      authorization: "f031b354-e78b-4877-bd76-e562f344ab91",
      Authorization: "f031b354-e78b-4877-bd76-e562f344ab91",
    },
  }),
  metricReader: new PeriodicExportingMetricReader({
    exporter: new OTLPMetricExporter({
      headers: {
        authorization: "f031b354-e78b-4877-bd76-e562f344ab91",
        Authorization: "f031b354-e78b-4877-bd76-e562f344ab91",
      },
    }),
  }),
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();

export default {
  fetch(request: Request) {
    return handler.fetch(request);
  },
};
