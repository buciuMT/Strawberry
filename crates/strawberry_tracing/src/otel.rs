use axum::http::Request;
use opentelemetry::propagation::Extractor;

pub(crate) struct ReqHeaderCarrier<'a> {
    headers: &'a axum::http::header::HeaderMap,
}

impl<'a> ReqHeaderCarrier<'a> {
    pub(crate) fn new(headers: &'a axum::http::header::HeaderMap) -> Self {
        Self { headers }
    }
}

impl Extractor for ReqHeaderCarrier<'_> {
    fn get(&self, key: &str) -> Option<&str> {
        self.headers.get(key).and_then(|it| it.to_str().ok())
    }

    fn keys(&self) -> Vec<&str> {
        self.headers.keys().map(|it| it.as_str()).collect()
    }
}

pub(crate) fn set_otel_parent<B>(req: &Request<B>, span: &tracing::Span) {
    use opentelemetry::trace::TraceContextExt as _;
    use tracing_opentelemetry::OpenTelemetrySpanExt as _;

    let parent_ctx = opentelemetry::global::get_text_map_propagator(|propagator| {
        propagator.extract(&ReqHeaderCarrier::new(req.headers()))
    });
    let _ = span.set_parent(parent_ctx);

    let trace_id = {
        let id = span.context().span().span_context().trace_id();
        format!("{:032x}", id)
    };

    span.record("trace_id", tracing::field::display(trace_id));
}
