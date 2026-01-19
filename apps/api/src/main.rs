use anyhow::Context as _;
use dotenvy::dotenv;
use strawberry_api::{
    config::AppConfig,
    context::{AppContext, Context},
    o11y,
    server::Server,
};
use strawberry_auth::{Context as _, background_refresher::BackgroundRefresher};

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    dotenv().ok();
    let config = AppConfig::from_env().context("Failed to load configuration")?;

    let _o11y = o11y::from_config(&config).context("Failed to initialize observability")?;

    let ctx = AppContext::new(config).await?;

    let jwks_refresher = BackgroundRefresher::start::<AppContext>(
        ctx.auth().jwks().clone(),
        ctx.rand(),
        ctx.config(),
    );

    let server = Server::from_ctx(ctx)
        .await
        .context("Failed to create server")?;

    tracing::info!(
        address = ?server.local_addr()?,
        "server.listening"
    );

    server.run().await.context("Server error")?;

    jwks_refresher.shutdown().await;

    tracing::info!("shutdown.complete");
    Ok(())
}
