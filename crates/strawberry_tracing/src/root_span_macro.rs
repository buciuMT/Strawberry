#[macro_export]
macro_rules! root_span {
    ($req:ident) => {
        $crate::root_span!($req,)
    };
    (level = $lvl:expr, $req:ident) => {
        $crate::root_span!(level = $lvl, $req,)
    };
    ($req:ident, $($field:tt)*) => {
        $crate::root_span!(level = $crate::Level::INFO, $req, $($field)*)
    };
    (level = $lvl:expr, $req:ident, $($field:tt)*) => {
      {
        let user_agent = $req
          .headers()
          .get("User-Agent")
          .map(|h| h.to_str().unwrap_or(""))
          .unwrap_or("");
        let http_route: std::borrow::Cow<'static, str> = $req
            .extensions()
            .get::<axum::extract::MatchedPath>()
            .map(|p| std::borrow::Cow::Owned(p.as_str().to_owned()))
            .unwrap_or_else(|| std::borrow::Cow::Borrowed("default"));

        let http_method = $crate::root_span_macro::private::http_method_str($req.method());
        let req_id = $crate::root_span_macro::private::get_req_id($req);

        macro_rules! inner_span {
          ($level:expr) => {
              $crate::root_span_macro::private::tracing::span!(
                  $level,
                  "HTTP request",
                  http.method = %http_method,
                  http.route = %http_route,
                  http.flavor = %$crate::root_span_macro::private::http_flavor($req.version()),
                  http.user_agent = %user_agent,
                  http.target = %$req.uri().path_and_query().map(|p| p.as_str()).unwrap_or(""),
                  http.status_code = $crate::root_span_macro::private::tracing::field::Empty,
                  otel.name = %format!("{} {}", http_method, http_route),
                  otel.kind = "server",
                  otel.status_code = $crate::root_span_macro::private::tracing::field::Empty,
                  trace_id = $crate::root_span_macro::private::tracing::field::Empty,
                  request_id = %req_id,
                  exception.message = $crate::root_span_macro::private::tracing::field::Empty,
                  // Not proper OpenTelemetry, but their terminology is fairly exception-centric
                  exception.details = $crate::root_span_macro::private::tracing::field::Empty,
                  $($field)*
              )
          };
        }

        let span = match $lvl {
            $crate::Level::TRACE => inner_span!($crate::Level::TRACE),
            $crate::Level::DEBUG => inner_span!($crate::Level::DEBUG),
            $crate::Level::INFO => inner_span!($crate::Level::INFO),
            $crate::Level::WARN => inner_span!($crate::Level::WARN),
            $crate::Level::ERROR => inner_span!($crate::Level::ERROR),
        };

        $crate::root_span_macro::private::set_otel_parent(&$req, &span);

        span
      }
    };
}

pub mod private {
    use axum::http::{Method, Request, Version};
    pub use tracing;

    use crate::req_id::ReqId;

    pub fn set_otel_parent<B>(req: &Request<B>, span: &tracing::Span) {
        crate::otel::set_otel_parent(req, span);
    }

    #[inline]
    pub fn http_method_str(method: &Method) -> std::borrow::Cow<'static, str> {
        match method {
            &Method::OPTIONS => "OPTIONS".into(),
            &Method::GET => "GET".into(),
            &Method::POST => "POST".into(),
            &Method::PUT => "PUT".into(),
            &Method::DELETE => "DELETE".into(),
            &Method::HEAD => "HEAD".into(),
            &Method::TRACE => "TRACE".into(),
            &Method::CONNECT => "CONNECT".into(),
            &Method::PATCH => "PATCH".into(),
            other => other.to_string().into(),
        }
    }

    #[inline]
    pub fn http_flavor(version: Version) -> std::borrow::Cow<'static, str> {
        match version {
            Version::HTTP_09 => "0.9".into(),
            Version::HTTP_10 => "1.0".into(),
            Version::HTTP_11 => "1.1".into(),
            Version::HTTP_2 => "2.0".into(),
            Version::HTTP_3 => "3.0".into(),
            other => format!("{other:?}").into(),
        }
    }

    #[inline]
    #[allow(unused)]
    pub fn http_scheme(scheme: &str) -> std::borrow::Cow<'static, str> {
        match scheme {
            "http" => "http".into(),
            "https" => "https".into(),
            other => other.to_string().into(),
        }
    }

    #[doc(hidden)]
    pub fn get_req_id<B>(req: &Request<B>) -> ReqId {
        req.extensions().get::<ReqId>().cloned().unwrap()
    }
}
