-- 1. Create Schemas
CREATE SCHEMA IF NOT EXISTS auth;
CREATE SCHEMA IF NOT EXISTS api;

-- 2. Create Auth User
-- This user has full control over the 'auth' schema
CREATE USER auth_user WITH PASSWORD 'strawberry_auth';
GRANT USAGE ON SCHEMA auth TO auth_user;
GRANT CREATE ON SCHEMA auth TO auth_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA auth TO auth_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA auth TO auth_user;
ALTER ROLE auth_user SET search_path TO auth, public;

