use async_nats;
use bytes::Bytes;

pub trait Config {
    fn nats_token(&self) -> &str;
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
    NatsErrorConnect(#[from] async_nats::ConnectError),
    #[error(transparent)]
    NatsPublishError(#[from] async_nats::PublishError),
    #[error(transparent)]
    NatsCreateStreamError(#[from] async_nats::jetstream::context::CreateStreamError),
    #[error[transparent]]
    NatsJetstreamPublishError(
        #[from] async_nats::error::Error<async_nats::jetstream::context::PublishErrorKind>,
    ),
}

impl Nats {
    pub async fn from_config(config: &impl Config) -> Result<Nats, Error> {
        let client = async_nats::ConnectOptions::new()
            .token(config.nats_token().into())
            .connect(config.nats_endpoint())
            .await?;
        let jetstream = async_nats::jetstream::new(client);
        jetstream
            .get_or_create_stream(async_nats::jetstream::stream::Config {
                name: "stbry".to_string(),
                max_messages: 10_000,
                ..Default::default()
            })
            .await?;
        Ok(Self { jetstream })
    }
    async fn publish(&self, subject: async_nats::Subject, payload: Bytes) -> Result<(), Error> {
        self.jetstream.publish(subject, payload).await?;
        Ok(())
    }
}
