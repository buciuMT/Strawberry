use utoipa::OpenApi;

pub fn main() {
    let doc = strawberry_api::routes::ApiDoc::openapi()
        .to_pretty_json()
        .unwrap();
    std::fs::write("./packages/api-sdk/openapi.json", doc).unwrap();
}
