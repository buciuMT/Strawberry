pub mod middleware;
mod otel;
mod req_id;
mod root_span;
mod root_span_macro;

pub use middleware::TracingLogger as TracingLayer;
pub use root_span::{RootSpan, RootSpanBuilder, RootSpanError};
pub use tracing::Level;
