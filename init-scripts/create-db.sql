SELECT 'CREATE DATABASE certificate_db' 
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname='certificate_db')\gexec

\c certificate_db;

CREATE TYPE request_status AS ENUM ('pending', 'rejected', 'validated');

CREATE TYPE role AS ENUM ('agent', 'admin');

CREATE TYPE user_status AS ENUM ('active', 'inactive', 'banned');

CREATE TYPE certificate_type AS ENUM ('AN', 'CJ', 'CR');