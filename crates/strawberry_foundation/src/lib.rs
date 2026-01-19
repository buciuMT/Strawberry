use crate::{clock::Clock, rand::Rand};

pub mod clock;
pub mod rand;
pub mod secret;

pub trait Context: Send + Sync + 'static {
    type Clock: Clock;
    type Rand: Rand;
}
