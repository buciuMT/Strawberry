use nats;
use uuid::Uuid;

pub trait Config {
    fn nats_user(&self) -> &str;
    fn nats_password(&self) -> &str;
    fn nats_endpoint(&self) -> &str;
}

#[derive(Debug, Clone)]
pub struct Nats {
    connection: nats::Connection,
}

impl Nats {}
