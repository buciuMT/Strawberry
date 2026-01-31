use aws_config::Region;
use aws_sdk_s3::presigning::PresigningConfigError;
use aws_sdk_s3::{Client, config::Credentials, types::ObjectCannedAcl};
use uuid::Uuid;

#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error("S3 configuration error: {0}")]
    Config(String),

    #[error(transparent)]
    S3(#[from] aws_sdk_s3::Error),

    #[error(transparent)]
    Sdk(#[from] aws_sdk_s3::error::SdkError<aws_sdk_s3::operation::put_object::PutObjectError>),

    #[error(transparent)]
    GetSdk(#[from] aws_sdk_s3::error::SdkError<aws_sdk_s3::operation::get_object::GetObjectError>),

    #[error(transparent)]
    DeleteSdk(
        #[from]
        aws_sdk_s3::error::SdkError<aws_sdk_s3::operation::delete_object::DeleteObjectError>,
    ),

    #[error(transparent)]
    ByteStream(#[from] aws_sdk_s3::primitives::ByteStreamError),

    #[error("Unexpected S3 error: {0}")]
    Unexpected(#[from] anyhow::Error),

    #[error("Presigning configuration error: {0}")]
    Presigning(#[from] PresigningConfigError),
}

pub trait Config {
    fn s3_access_key(&self) -> &str;
    fn s3_secret_key(&self) -> &str;
    fn s3_region(&self) -> &str;
    fn s3_public_bucket(&self) -> &str;
    fn s3_private_bucket(&self) -> &str;
    fn s3_endpoint(&self) -> &str;
}

#[derive(Debug, Clone, Copy)]
pub enum BucketType {
    Public,
    Private,
}

#[derive(Debug, Clone)]
pub struct S3 {
    client: Client,
    public_bucket: String,
    private_bucket: String,
}

#[derive(Debug, Clone)]
pub struct PresignedUpload {
    pub url: String,
    pub key: String,
}

impl S3 {
    #[tracing::instrument(skip_all)]
    pub async fn from_config(config: &impl Config) -> Result<Self, Error> {
        let credentials = Credentials::new(
            config.s3_access_key().to_string(),
            config.s3_secret_key().to_string(),
            None,
            None,
            "static",
        );

        let sdk_config = aws_config::from_env()
            .region(Region::new(config.s3_region().to_string()))
            .credentials_provider(credentials)
            .endpoint_url(config.s3_endpoint())
            .load()
            .await;

        let s3_config = aws_sdk_s3::config::Builder::from(&sdk_config)
            .force_path_style(true)
            .build();

        let client = Client::from_conf(s3_config);

        tracing::info!("s3.connected");

        Ok(Self {
            client,
            public_bucket: config.s3_public_bucket().to_string(),
            private_bucket: config.s3_private_bucket().to_string(),
        })
    }

    #[tracing::instrument(skip_all)]
    pub async fn init_buckets(&self) -> Result<(), Error> {
        let buckets = [&self.public_bucket, &self.private_bucket];

        for bucket_name in buckets {
            let head_res = self.client.head_bucket().bucket(bucket_name).send().await;

            if head_res.is_err() {
                tracing::info!(bucket = %bucket_name, "s3.creating_bucket");
                self.client
                    .create_bucket()
                    .bucket(bucket_name)
                    .send()
                    .await
                    .map_err(|e| Error::Config(e.to_string()))?;

                tracing::info!(bucket = %bucket_name, "s3.bucket_created");
            } else {
                tracing::debug!(bucket = %bucket_name, "s3.bucket_already_exists");
            }
        }
        Ok(())
    }

    fn get_bucket_meta(&self, bucket_type: BucketType) -> (&str, ObjectCannedAcl) {
        match bucket_type {
            BucketType::Public => (&self.public_bucket, ObjectCannedAcl::PublicRead),
            BucketType::Private => (&self.private_bucket, ObjectCannedAcl::Private),
        }
    }

    #[tracing::instrument(skip(self, body))]
    pub async fn upload_file(
        &self,
        bucket_type: BucketType,
        key: &str,
        body: Vec<u8>,
    ) -> Result<(), Error> {
        let (bucket_name, acl) = self.get_bucket_meta(bucket_type);

        self.client
            .put_object()
            .bucket(bucket_name)
            .key(key)
            .body(body.into())
            .acl(acl)
            .send()
            .await?;

        Ok(())
    }

    #[tracing::instrument(skip(self))]
    pub async fn read_file(&self, bucket_type: BucketType, key: &str) -> Result<Vec<u8>, Error> {
        let (bucket_name, _) = self.get_bucket_meta(bucket_type);

        let output = self
            .client
            .get_object()
            .bucket(bucket_name)
            .key(key)
            .send()
            .await?;

        let data = output.body.collect().await?.into_bytes();
        Ok(data.to_vec())
    }

    #[tracing::instrument(skip(self))]
    pub async fn delete_file(&self, bucket_type: BucketType, key: &str) -> Result<(), Error> {
        let (bucket_name, _) = self.get_bucket_meta(bucket_type);

        self.client
            .delete_object()
            .bucket(bucket_name)
            .key(key)
            .send()
            .await?;

        Ok(())
    }

    #[tracing::instrument(skip(self))]
    pub async fn get_upload_params(
        &self,
        bucket_type: BucketType,
        extension: &str,
        expires: std::time::Duration,
    ) -> Result<PresignedUpload, Error> {
        let (bucket_name, _) = self.get_bucket_meta(bucket_type);

        let uuid = Uuid::new_v4();
        let key = format!("archives/{}.{}", uuid, extension);

        let presigned_req = self
            .client
            .put_object()
            .bucket(bucket_name)
            .key(&key)
            .presigned(aws_sdk_s3::presigning::PresigningConfig::expires_in(
                expires,
            )?)
            .await?;

        Ok(PresignedUpload {
            url: presigned_req.uri().to_string(),
            key,
        })
    }
}
