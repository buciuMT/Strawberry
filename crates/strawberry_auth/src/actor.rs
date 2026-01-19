#[derive(Debug, serde::Serialize, serde::Deserialize)]
pub struct Actor {
    pub(crate) id: String,
    pub(crate) email: Option<String>,
    pub(crate) name: Option<String>,
}

impl Actor {
    pub fn id(&self) -> &str {
        &self.id
    }
    pub fn name(&self) -> &Option<String> {
        &self.name
    }

    pub fn email(&self) -> &Option<String> {
        &self.email
    }
}
