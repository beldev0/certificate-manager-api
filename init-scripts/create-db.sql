SELECT 'CREATE DATABASE certificate_db' 
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname='certificate_db')\gexec

CREATE TYPE request_status AS ENUM ('pending', 'rejected', 'validated')

CREATE TYPE role AS ENUM ('agent', 'admin')