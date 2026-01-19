use strawberry_foundation::rand::Rand;
use tokio::time::sleep;
use tokio_util::sync::CancellationToken;

use crate::{
    context::{Config, Context},
    jwks::JwksStorage,
};

pub struct BackgroundRefresher {
    task: tokio::task::JoinHandle<()>,
    shutdown: CancellationToken,
}

impl BackgroundRefresher {
    pub fn start<C: Context>(jwks: C::Jwks, rand: C::Rand, config: &C::Config) -> Self {
        let shutdown = CancellationToken::new();
        let cancel = shutdown.clone();

        let interval = config.jwks_refresh_interval();
        let jitter = config.jwks_refresh_jitter();

        let task = tokio::spawn(async move {
            tracing::info!("jwks.background.started");

            loop {
                let sleep_dur = interval + rand.jitter(jitter);

                tokio::select! {
                    _ = sleep(sleep_dur) => {
                        match jwks.refresh(false).await {
                            Ok(()) => {
                                tracing::debug!("jwks.background.refresh_ok");
                            }
                            Err(err) => {
                                tracing::warn!(error = ?err, "jwks.background.refresh_failed");
                            }
                        }
                    }
                    _ = cancel.cancelled() => {
                        tracing::info!("jwks.background.task_shutdown");
                        break;
                    }
                }
            }
        });

        Self { task, shutdown }
    }

    pub async fn shutdown(self) {
        self.shutdown.cancel();

        match self.task.await {
            Ok(()) => {
                tracing::info!("jwks.background.stopped");
            }
            Err(e) if e.is_panic() => {
                tracing::error!(error = %e,"jwks.background.panic");
            }
            Err(e) => {
                tracing::error!(error = %e,"jwks.background.error");
            }
        }
    }
}
