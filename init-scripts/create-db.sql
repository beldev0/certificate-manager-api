SELECT 'CREATE DATABASE certificate_db' 
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname='certificate_db')\gexec