use std::sync::Arc;

use strawberry_foundation::{clock::SystemClock, rand::RandGenerator};
use strawberry_tracing::{RootSpan, RootSpanError};

use crate::{
    config::{self, AppConfig, Config},
    db::Db,
    nats::{self, Nats},
    s3::S3,
};

pub trait Context: Clone + Send + Sync + 'static + strawberry_foundation::Context {
    fn s3(&self) -> &S3;
    fn db(&self) -> &Db;
    fn queue(&self) -> &Nats;
    fn clock(&self) -> Self::Clock;
    fn rand(&self) -> Self::Rand;
}

#[derive(Clone)]
pub struct AppContext {
    config: Arc<AppConfig>,
    clock: SystemClock,
    rand: RandGenerator,
    db: Arc<Db>,
    s3: Arc<S3>,
    queue: Arc<Nats>,
}

impl strawberry_foundation::Context for AppContext {
    type Clock = SystemClock;
    type Rand = RandGenerator;
}

impl Context for AppContext {
    fn db(&self) -> &Db {
        &self.db
    }

    fn s3(&self) -> &S3 {
        &self.s3
    }

    fn queue(&self) -> &Nats {
        &self.queue
    }

    fn clock(&self) -> Self::Clock {
        self.clock
    }

    fn rand(&self) -> Self::Rand {
        self.rand
    }
}

impl AppContext {
    pub async fn new(config: AppConfig) -> Result<Self, anyhow::Error> {
        let clock = SystemClock;
        let rand = RandGenerator;

        let db = Db::from_config(&config).await?;

        let s3 = S3::from_config(&config).await?;
        s3.init_buckets().await?;

        let nats = Nats::from_config(&config).await?;

        Ok(Self {
            clock,
            rand,
            config: Arc::new(config),
            db: Arc::new(db),
            s3: Arc::new(s3),
            queue: Arc::new(nats),
        })
    }
}

#[derive(Clone)]
pub struct ReqContext<C> {
    pub ctx: C,
    pub span: RootSpan,
}

impl<C> std::ops::Deref for ReqContext<C> {
    type Target = C;

    fn deref(&self) -> &Self::Target {
        &self.ctx
    }
}
