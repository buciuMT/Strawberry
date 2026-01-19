use std::time::Duration;

use opentelemetry::{KeyValue, trace::TracerProvider as _};
use opentelemetry_otlp::{ExporterBuildError, WithTonicConfig, tonic_types::metadata::MetadataMap};
use opentelemetry_sdk::{
    Resource, logs::SdkLoggerProvider, metrics::SdkMeterProvider, trace::SdkTracerProvider,
};
use strawberry_foundation::secret::Secret;
use tracing_subscriber::{
    EnvFilter, filter::ParseError, layer::SubscriberExt, util::SubscriberInitExt,
};

use crate::config::Environment;

pub trait Config {
    fn environment(&self) -> Environment;
    fn clickstack_ingestion_api_key(&self) -> &Secret<String>;

    fn o11y_logs_enable(&self) -> bool;
    fn o11y_logs_level(&self) -> &str;

    fn o11y_metrics_enable(&self) -> bool;
    fn o11y_metrics_read_interval(&self) -> Duration;

    fn o11y_tracing_enable(&self) -> bool;
}

fn resource(config: &impl Config) -> Resource {
    Resource::builder()
        .with_service_name(env!("CARGO_PKG_NAME"))
        .with_attributes(vec![
            KeyValue::new("service.version", env!("CARGO_PKG_VERSION")),
            KeyValue::new("deployment.environment.name", config.environment().as_str()),
        ])
        .build()
}

#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error("Invalid ingestion API key")]
    InvalidIngestionApiKey,

    #[error(transparent)]
    ExporterBuild(#[from] ExporterBuildError),

    #[error(transparent)]
    InvalidLogsLevel(#[from] ParseError),
}

pub fn from_config(config: &impl Config) -> Result<ObservabilityGuard, Error> {
    opentelemetry::global::set_text_map_propagator(
        opentelemetry_sdk::propagation::TraceContextPropagator::new(),
    );

    let mut metadata = MetadataMap::new();
    let key = config
        .clickstack_ingestion_api_key()
        .expose()
        .parse()
        .map_err(|_| Error::InvalidIngestionApiKey)?;
    metadata.insert("authorization", key);
    let metadata = metadata;

    let logs = config
        .o11y_logs_enable()
        .then(|| init_logging(config, metadata.clone()))
        .transpose()?;

    let metrics = config
        .o11y_metrics_enable()
        .then(|| init_metrics(config, metadata.clone()))
        .transpose()?;

    let tracing = config
        .o11y_tracing_enable()
        .then(|| init_tracing(config, metadata.clone()))
        .transpose()?;

    tracing_subscriber::registry()
        .with(EnvFilter::builder().parse(config.o11y_logs_level())?)
        .with(tracing_subscriber::fmt::layer().json())
        .with(
            logs.as_ref()
                .map(opentelemetry_appender_tracing::layer::OpenTelemetryTracingBridge::new),
        )
        .with(
            metrics
                .as_ref()
                .map(|it| tracing_opentelemetry::MetricsLayer::new(it.clone())),
        )
        .with(tracing.as_ref().map(|it| {
            tracing_opentelemetry::OpenTelemetryLayer::new(it.tracer(env!("CARGO_PKG_NAME")))
        }))
        .init();

    Ok(ObservabilityGuard {
        logs,
        metrics,
        tracing,
    })
}

fn init_logging(
    config: &impl Config,
    metadata: MetadataMap,
) -> Result<SdkLoggerProvider, ExporterBuildError> {
    let exporter = opentelemetry_otlp::LogExporter::builder()
        .with_tonic()
        .with_metadata(metadata)
        .build()?;
    let provider = SdkLoggerProvider::builder()
        .with_resource(resource(config))
        .with_batch_exporter(exporter)
        .build();

    Ok(provider)
}

fn init_metrics(
    config: &impl Config,
    metadata: MetadataMap,
) -> Result<SdkMeterProvider, ExporterBuildError> {
    let exporter = opentelemetry_otlp::MetricExporter::builder()
        .with_tonic()
        .with_metadata(metadata)
        .build()?;

    let reader = opentelemetry_sdk::metrics::PeriodicReader::builder(exporter)
        .with_interval(config.o11y_metrics_read_interval())
        .build();

    let provider = SdkMeterProvider::builder()
        .with_resource(resource(config))
        .with_reader(reader)
        .build();

    opentelemetry::global::set_meter_provider(provider.clone());
    Ok(provider)
}

fn init_tracing(
    config: &impl Config,
    metadata: MetadataMap,
) -> Result<SdkTracerProvider, ExporterBuildError> {
    let exporter = opentelemetry_otlp::SpanExporter::builder()
        .with_tonic()
        .with_metadata(metadata.clone())
        .build()?;

    let provider = SdkTracerProvider::builder()
        .with_resource(resource(config))
        .with_batch_exporter(exporter)
        .build();

    opentelemetry::global::set_tracer_provider(provider.clone());
    Ok(provider)
}

pub struct ObservabilityGuard {
    logs: Option<SdkLoggerProvider>,
    metrics: Option<SdkMeterProvider>,
    tracing: Option<SdkTracerProvider>,
}

impl Drop for ObservabilityGuard {
    fn drop(&mut self) {
        let _ = self.logs.as_ref().map(|it| it.shutdown());

        if let Some(logs) = self.logs.take() {
            let _ = logs.shutdown();
        }
        if let Some(metrics) = self.metrics.take() {
            let _ = metrics.shutdown();
        }
        if let Some(tracing) = self.tracing.take() {
            let _ = tracing.shutdown();
        }
    }
}
