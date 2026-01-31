mod config;
mod context;
mod nats;
use anyhow::Context;
mod db;
mod o11y;
mod s3;

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    dotenvy::dotenv().ok();

    let config = config::AppConfig::from_env().context("Failed to load configuration")?;

    let _o11y = o11y::from_config(&config).context("Failed to initialize observability")?;

    Ok(())
}
