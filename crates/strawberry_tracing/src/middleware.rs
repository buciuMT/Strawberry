use core::{
    marker::PhantomData,
    pin::Pin,
    task::{Context, Poll},
};

use axum::{
    body::{Body, Bytes},
    http::{Request, Response},
};
use pin_project::pin_project;

use crate::{
    req_id::ReqId,
    root_span::{DefaultRootSpanBuilder, RootSpan, RootSpanBuilder},
};

pub struct TracingLogger<RootSpan> {
    _marker: PhantomData<RootSpan>,
}

impl<RootSpan> Clone for TracingLogger<RootSpan> {
    fn clone(&self) -> Self {
        Self::new()
    }
}

impl Default for TracingLogger<DefaultRootSpanBuilder> {
    fn default() -> Self {
        Self::new()
    }
}

impl<RootSpan> TracingLogger<RootSpan> {
    pub fn new() -> Self {
        Self {
            _marker: PhantomData,
        }
    }
}

impl<S, RootSpan> tower::Layer<S> for TracingLogger<RootSpan> {
    type Service = TracingLoggerService<S, RootSpan>;

    fn layer(&self, inner: S) -> Self::Service {
        TracingLoggerService {
            inner,
            _marker: PhantomData,
        }
    }
}

pub struct TracingLoggerService<S, RootSpan> {
    inner: S,
    _marker: PhantomData<RootSpan>,
}

impl<S: Clone, RootSpan> Clone for TracingLoggerService<S, RootSpan> {
    fn clone(&self) -> Self {
        Self {
            inner: self.inner.clone(),
            _marker: PhantomData,
        }
    }
}

impl<S, ResB, RootSpanType> tower::Service<Request<Body>> for TracingLoggerService<S, RootSpanType>
where
    S: tower::Service<Request<Body>, Response = Response<ResB>>,
    S::Future: Send + 'static,
    S::Error: std::fmt::Display + std::fmt::Debug + 'static,
    RootSpanType: RootSpanBuilder,
{
    type Error = S::Error;
    type Future = TracingResponse<S::Future, RootSpanType>;
    type Response = Response<StreamSpan<ResB>>;

    fn poll_ready(&mut self, cx: &mut std::task::Context<'_>) -> Poll<Result<(), Self::Error>> {
        self.inner.poll_ready(cx)
    }

    fn call(&mut self, mut req: Request<Body>) -> Self::Future {
        req.extensions_mut().insert(ReqId::generate());

        let root_span = RootSpanType::on_request(&req);
        req.extensions_mut()
            .insert(RootSpan::new(root_span.clone()));

        let fut = root_span.in_scope(|| self.inner.call(req));
        TracingResponse {
            fut,
            span: root_span,
            _root_span_type: PhantomData,
        }
    }
}

#[doc(hidden)]
#[pin_project::pin_project]
pub struct TracingResponse<F, RootSpanType> {
    #[pin]
    fut: F,
    span: tracing::Span,
    _root_span_type: std::marker::PhantomData<RootSpanType>,
}

impl<F, B, Error, RootSpanType> Future for TracingResponse<F, RootSpanType>
where
    F: Future<Output = Result<Response<B>, Error>>,
    RootSpanType: RootSpanBuilder,
    Error: std::fmt::Debug + std::fmt::Display,
{
    type Output = Result<Response<StreamSpan<B>>, Error>;

    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output> {
        let this = self.project();

        let fut = this.fut;
        let span = this.span;

        span.in_scope(|| match fut.poll(cx) {
            Poll::Pending => Poll::Pending,
            Poll::Ready(outcome) => {
                RootSpanType::on_response(tracing::Span::current(), &outcome);

                emit_event_on_error(&outcome);

                Poll::Ready(outcome.map(|service_response| {
                    service_response.map(|body| StreamSpan {
                        body,
                        span: span.clone(),
                    })
                }))
            }
        })
    }
}

#[pin_project]
pub struct StreamSpan<B> {
    #[pin]
    body: B,
    span: tracing::Span,
}

impl<B> axum::body::HttpBody for StreamSpan<B>
where
    B: axum::body::HttpBody<Data = Bytes>,
{
    type Data = Bytes;
    type Error = B::Error;

    fn poll_frame(
        self: Pin<&mut Self>,
        cx: &mut Context<'_>,
    ) -> Poll<Option<Result<http_body::Frame<Self::Data>, Self::Error>>> {
        let this = self.project();
        let _enter = this.span.enter();
        this.body.poll_frame(cx)
    }
}

fn emit_event_on_error<B, E: std::fmt::Debug>(outcome: &Result<Response<B>, E>) {
    match outcome {
        Ok(res) => {
            let status = res.status();
            if status.is_server_error() {
                tracing::error!(%status, "request.server_error");
            } else if status.is_client_error() {
                tracing::warn!(%status, "request.client_error");
            }
        }
        Err(err) => {
            tracing::error!(error = ?err, "request.error");
        }
    }
}
