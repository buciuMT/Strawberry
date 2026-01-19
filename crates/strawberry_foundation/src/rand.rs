use std::time::Duration;

use rand::Rng;

pub trait Rand: Send + Sync + 'static {
    fn jitter(&self, max: Duration) -> Duration;
}

#[derive(Debug, Clone, Copy)]
pub struct RandGenerator;

impl Rand for RandGenerator {
    fn jitter(&self, max: Duration) -> Duration {
        rand::rng().random_range(Duration::ZERO..max)
    }
}
