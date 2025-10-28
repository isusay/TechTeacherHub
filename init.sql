-- TechTeacherHub Database Initialization Script
-- This script will be run when the PostgreSQL container is first created

-- Create database if it doesn't exist
-- Note: This is handled by docker-compose environment variables
-- CREATE DATABASE IF NOT EXISTS techteacherhub;

-- Connect to the database
-- \c techteacherhub;

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create user for the application
-- Note: This is handled by docker-compose environment variables
-- CREATE USER techteacher WITH PASSWORD 'techteacher123';
-- GRANT ALL PRIVILEGES ON DATABASE techteacherhub TO techteacher;
-- GRANT ALL ON SCHEMA public TO techteacher;
-- GRANT ALL ON ALL TABLES IN SCHEMA public TO techteacher;
-- GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO techteacher;
-- ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO techteacher;
-- ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO techteacher;

-- Create table for storing file uploads
CREATE TABLE IF NOT EXISTS uploads (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL,
    mime_type VARCHAR(100),
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    uploaded_by VARCHAR(100)
);

-- Create table for application logs
CREATE TABLE IF NOT EXISTS app_logs (
    id SERIAL PRIMARY KEY,
    level VARCHAR(10) NOT NULL,
    message TEXT NOT NULL,
    context JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    source VARCHAR(50) DEFAULT 'application'
);

-- Create table for user sessions (if using database sessions)
CREATE TABLE IF NOT EXISTS sessions (
    id VARCHAR(255) PRIMARY KEY,
    user_id INTEGER,
    session_data JSONB,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_uploads_filename ON uploads(filename);
CREATE INDEX IF NOT EXISTS idx_uploads_uploaded_at ON uploads(uploaded_at);
CREATE INDEX IF NOT EXISTS idx_app_logs_level ON app_logs(level);
CREATE INDEX IF NOT EXISTS idx_app_logs_created_at ON app_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

-- Create function to clean up expired sessions
CREATE OR REPLACE FUNCTION cleanup_expired_sessions()
RETURNS void AS $$
BEGIN
    DELETE FROM sessions WHERE expires_at < CURRENT_TIMESTAMP;
END;
$$ LANGUAGE plpgsql;

-- Create function to clean up old logs (older than 30 days)
CREATE OR REPLACE FUNCTION cleanup_old_logs()
RETURNS void AS $$
BEGIN
    DELETE FROM app_logs WHERE created_at < CURRENT_TIMESTAMP - INTERVAL '30 days';
END;
$$ LANGUAGE plpgsql;

-- Grant permissions on new tables
GRANT ALL ON uploads TO techteacher;
GRANT ALL ON app_logs TO techteacher;
GRANT ALL ON sessions TO techteacher;
GRANT ALL ON uploads_id_seq TO techteacher;
GRANT ALL ON app_logs_id_seq TO techteacher;

-- Set default permissions for future tables
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO techteacher;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO techteacher;

-- Insert initial data if needed
-- This section can be used to populate initial data for your application

-- Example: Insert default admin user (if applicable)
-- INSERT INTO users (username, email, password_hash, role, created_at)
-- VALUES ('admin', 'admin@example.com', 'hashed_password', 'admin', CURRENT_TIMESTAMP)
-- ON CONFLICT (username) DO NOTHING;

-- Create view for active sessions
CREATE OR REPLACE VIEW active_sessions AS
SELECT 
    id,
    user_id,
    session_data,
    expires_at,
    created_at
FROM sessions 
WHERE expires_at > CURRENT_TIMESTAMP;

-- Grant select permission on views
GRANT SELECT ON active_sessions TO techteacher;

-- Create function to get database statistics
CREATE OR REPLACE FUNCTION get_database_stats()
RETURNS TABLE(
    table_name TEXT,
    row_count BIGINT,
    table_size TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        schemaname||'.'||tablename as table_name,
        n_tup_ins - n_tup_del as row_count,
        pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as table_size
    FROM pg_stat_user_tables 
    WHERE schemaname = 'public'
    ORDER BY row_count DESC;
END;
$$ LANGUAGE plpgsql;

-- Grant execute permission on functions
GRANT EXECUTE ON FUNCTION cleanup_expired_sessions() TO techteacher;
GRANT EXECUTE ON FUNCTION cleanup_old_logs() TO techteacher;
GRANT EXECUTE ON FUNCTION get_database_stats() TO techteacher;
GRANT SELECT ON get_database_stats TO techteacher;

-- Add comments for documentation
COMMENT ON TABLE uploads IS 'Stores information about uploaded files';
COMMENT ON TABLE app_logs IS 'Application logs for debugging and monitoring';
COMMENT ON TABLE sessions IS 'User session data for authentication';
COMMENT ON VIEW active_sessions IS 'View showing currently active sessions';
COMMENT ON FUNCTION cleanup_expired_sessions() IS 'Cleans up expired session records';
COMMENT ON FUNCTION cleanup_old_logs() IS 'Cleans up log entries older than 30 days';
COMMENT ON FUNCTION get_database_stats() IS 'Returns statistics about database tables';

-- Create trigger for automatic session cleanup (optional)
-- This would require a cron job or scheduled task to run periodically
-- For now, sessions will be cleaned up by the application

-- Create trigger for automatic log cleanup (optional)
-- This would require a cron job or scheduled task to run periodically
-- For now, logs will be cleaned up by the application

-- Database initialization complete
-- The actual schema will be created by Drizzle ORM when the application starts