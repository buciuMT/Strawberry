use std::net::{Ipv4Addr, SocketAddr};

use anyhow::Context as _;
use axum::Router;
use tokio::{net::TcpListener, signal};

use crate::{config::HttpConfig, context::Context, routes};

pub struct Server {
    listener: TcpListener,
    app: Router,
}

impl Server {
    pub async fn from_ctx(ctx: impl Context) -> Result<Self, anyhow::Error> {
        tracing::info!("server.initializing");

        let http_port = ctx.config().http_port();

        let addr = SocketAddr::from((Ipv4Addr::UNSPECIFIED, http_port));

        let listener = TcpListener::bind(addr)
            .await
            .context("Failed to bind to address")?;

        tracing::info!(address = ?listener.local_addr()?, "server.bound");

        Ok(Self {
            listener,
            app: routes::new(ctx),
        })
    }

    pub fn local_addr(&self) -> Result<SocketAddr, std::io::Error> {
        self.listener.local_addr()
    }

    pub async fn run(self) -> Result<(), std::io::Error> {
        let addr = self.local_addr()?;

        tracing::info!(address = ?addr, port = addr.port(), "server.starting");

        axum::serve(self.listener, self.app)
            .with_graceful_shutdown(shutdown_signal())
            .await?;

        tracing::info!("server.stopped");
        Ok(())
    }
}

async fn shutdown_signal() {
    let ctrl_c = async {
        signal::ctrl_c()
            .await
            .expect("Failed to install Ctrl+C handler");
    };

    #[cfg(unix)]
    let terminate = async {
        signal::unix::signal(signal::unix::SignalKind::terminate())
            .expect("Failed to install signal handler")
            .recv()
            .await;
    };

    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();

    tokio::select! {
        _ = ctrl_c => {
            tracing::info!("signal.ctrl_c");
        }
        _ = terminate => {
            tracing::info!("signal.sigterm");
        }
    }
}
