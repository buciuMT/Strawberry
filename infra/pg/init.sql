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

-- 3. Create API User
-- This user has full control over the 'api' schema
CREATE USER api_user WITH PASSWORD 'strawberry_api';
GRANT USAGE ON SCHEMA api TO api_user;
GRANT CREATE ON SCHEMA api TO api_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA api TO api_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA api TO api_user;
ALTER ROLE api_user SET search_path TO api, public;

-- 4. Cross-Schema Permissions
-- Allow 'api_user' to ACCESS tables in 'auth' schema
GRANT USAGE ON SCHEMA auth TO api_user;

-- Ensure that for any NEW table created by 'auth_user' in 'auth' schema,
-- 'api_user' automatically gets ALL permissions.
ALTER DEFAULT PRIVILEGES FOR ROLE auth_user IN SCHEMA auth
GRANT ALL PRIVILEGES ON TABLES TO api_user;
ALTER DEFAULT PRIVILEGES FOR ROLE auth_user IN SCHEMA auth
GRANT ALL PRIVILEGES ON SEQUENCES TO api_user;

-- Ensure that for any NEW table created by the current user (postgres) in 'auth' schema,
-- 'api_user' automatically gets ALL permissions.
ALTER DEFAULT PRIVILEGES IN SCHEMA auth
GRANT ALL PRIVILEGES ON TABLES TO api_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA auth
GRANT ALL PRIVILEGES ON SEQUENCES TO api_user;

-- Ensure auth_user has access to tables created by postgres
ALTER DEFAULT PRIVILEGES IN SCHEMA auth
GRANT ALL PRIVILEGES ON TABLES TO auth_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA auth
GRANT ALL PRIVILEGES ON SEQUENCES TO auth_user;
