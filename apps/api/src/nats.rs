use async_nats;

pub trait Config {
    fn nats_user(&self) -> &str;
    fn nats_password(&self) -> &str;
    fn nats_endpoint(&self) -> &str;
}

#[derive(Debug, Clone)]
pub struct Nats {
    jetstream: async_nats::jetstream::Context,
}
#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error("Invalid ingestion API key")]
    Config(String),
    #[error("Nats unknow Error")]
    Nats,
    #[error(transparent)]
    NatsError(anyhow::Error),
}

impl From<async_nats::error::Error<async_nats::ConnectErrorKind>> for Error {
    fn from(error: async_nats::error::Error<async_nats::ConnectErrorKind>) -> Error {
        tracing::error!("Nats issued error: {}", error.to_string());
        Error::Nats
    }
}

impl Nats {
    pub async fn from_config(config: &impl Config) -> Result<Nats, Error> {
        let client = async_nats::ConnectOptions::new()
            .user_and_password(config.nats_user().into(), config.nats_password().into())
            .connect(config.nats_endpoint())
            .await?;
        let jetstream = async_nats::jetstream::new(client);
        jetstream
            .get_or_create_stream(async_nats::jetstream::stream::Config {
                name: "stbry".to_string(),
                max_messages: 10_000,
                ..Default::default()
            })
            .await
            .map_err(|_| Error::Nats)?;
        Ok(Self { jetstream })
    }
    fn get_jetstream(&mut self) -> &async_nats::jetstream::Context {
        &mut self.jetstream
    }
}
