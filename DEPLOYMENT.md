# TechTeacherHub Deployment Guide for Casa OS

This guide will help you deploy TechTeacherHub to your Casa OS server using Docker and Docker Compose.

## Prerequisites

Before you begin, make sure you have the following installed on your Casa OS server:

- Docker
- Docker Compose
- Git (optional, for cloning the repository)

## Quick Start

### 1. Clone the Repository (if not already done)

```bash
git clone <your-repository-url>
cd TechTeacherHub
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Edit the `.env` file with your configuration:

```bash
nano .env
```

Important variables to configure:
- `DB_USER`: Database username
- `DB_PASSWORD`: Database password (use a strong password)
- `DB_NAME`: Database name
- `SESSION_SECRET`: Secret key for session management (generate a random string)

### 3. Deploy the Application

#### Option A: Simple Deployment (Application Only)

```bash
chmod +x deploy.sh
./deploy.sh
```

The application will be available at: `http://your-server-ip:5000`

#### Option B: With Nginx Reverse Proxy

```bash
chmod +x deploy.sh
./deploy.sh --with-nginx
```

The application will be available at: `http://your-server-ip`

## Management Commands

Use the `manage.sh` script to manage your application:

```bash
chmod +x manage.sh
```

### Common Commands

```bash
# Start services
./manage.sh start                    # Without nginx
./manage.sh start with-nginx         # With nginx

# Stop services
./manage.sh stop

# Restart services
./manage.sh restart
./manage.sh restart with-nginx

# View logs
./manage.sh logs                     # All logs
./manage.sh logs app                 # App logs only
./manage.sh logs postgres            # Database logs only

# Check status
./manage.sh status

# Update application
./manage.sh update

# Create backup
./manage.sh backup

# Restore from backup
./manage.sh restore /path/to/backup/file.tar.gz

# Open shell in container
./manage.sh shell app                # App container
./manage.sh shell postgres           # Database container

# Reset all data (WARNING: Deletes all data!)
./manage.sh reset

# Show help
./manage.sh help
```

## Manual Deployment (Without Scripts)

### 1. Create Environment File

```bash
cp .env.example .env
# Edit .env with your configuration
```

### 2. Start Services

```bash
# Without nginx
docker-compose up -d --build

# With nginx
docker-compose --profile with-nginx up -d --build
```

### 3. Run Database Migrations

```bash
docker-compose exec app npm run db:push
```

## SSL/HTTPS Configuration

### Option 1: Using Let's Encrypt with Nginx

1. Create SSL directory:
```bash
mkdir -p ssl
```

2. Install Certbot:
```bash
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock -v $(pwd)/ssl:/etc/letsencrypt certbot/certbot certonly --standalone -d your-domain.com
```

3. Update nginx.conf to use SSL certificates.

### Option 2: Self-Signed Certificate (For Development)

```bash
openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout ssl/key.pem -out ssl/cert.pem
```

## Backup and Restore

### Creating Backups

The application includes automated backup functionality:

```bash
# Create backup
./manage.sh backup
```

This will create a backup file in the `./backups` directory containing:
- Database dump
- Upload files
- Environment configuration

### Restoring from Backup

```bash
# Restore from backup
./manage.sh restore ./backups/techteacherhub_backup_YYYYMMDD_HHMMSS.tar.gz
```

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   # Check what's using the port
   sudo lsof -i :5000
   sudo lsof -i :80
   sudo lsof -i :443
   
   # Kill the process if needed
   sudo kill -9 <PID>
   ```

2. **Permission Issues**
   ```bash
   # Fix script permissions
   chmod +x deploy.sh manage.sh
   
   # Fix directory permissions
   sudo chown -R $USER:$USER uploads/
   sudo chown -R $USER:$USER logs/
   ```

3. **Database Connection Issues**
   ```bash
   # Check database logs
   ./manage.sh logs postgres
   
   # Check database container status
   docker-compose ps postgres
   
   # Restart database
   docker-compose restart postgres
   ```

4. **Application Won't Start**
   ```bash
   # Check application logs
   ./manage.sh logs app
   
   # Check container status
   docker-compose ps
   
   # Restart application
   docker-compose restart app
   ```

### Health Checks

The application includes health checks:

```bash
# Check application health
curl http://localhost:5000/api/health

# Check nginx health (if using nginx)
curl http://localhost/health
```

### Viewing Logs

```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs app
docker-compose logs postgres
docker-compose logs nginx

# Follow logs in real-time
docker-compose logs -f app
```

## Performance Optimization

### Database Optimization

1. **Enable Connection Pooling**:
   The application uses connection pooling by default. You can adjust the pool size in the environment variables.

2. **Regular Maintenance**:
   ```bash
   # Run database vacuum
   docker-compose exec postgres psql -U techteacher -d techteacherhub -c "VACUUM ANALYZE;"
   ```

### Application Optimization

1. **Enable Caching**:
   The application uses Redis for session storage. You can add additional caching layers as needed.

2. **Static File Caching**:
   Nginx configuration includes static file caching with a 1-year expiration.

### Server Optimization

1. **Resource Limits**:
   Adjust resource limits in `docker-compose.yml` based on your server specifications.

2. **Monitoring**:
   Consider adding monitoring tools like Prometheus and Grafana for production deployments.

## Security Considerations

### Basic Security

1. **Change Default Passwords**:
   Always change the default database password in your `.env` file.

2. **Use HTTPS**:
   Always use SSL/TLS in production environments.

3. **Firewall Configuration**:
   Only expose necessary ports (80, 443 for nginx; 5000 for direct app access).

### Advanced Security

1. **Rate Limiting**:
   The nginx configuration includes rate limiting for API endpoints.

2. **Security Headers**:
   The nginx configuration includes security headers like XSS protection, CSP, etc.

3. **Database Security**:
   - Use strong passwords
   - Regularly update PostgreSQL
   - Consider using connection encryption

## Scaling

### Horizontal Scaling

For high-availability deployments:

1. **Load Balancer**:
   Add a load balancer in front of multiple application instances.

2. **Database Replication**:
   Set up PostgreSQL replication for database scaling.

3. **File Storage**:
   Consider using cloud storage for uploads instead of local storage.

### Vertical Scaling

1. **Resource Allocation**:
   Increase CPU and memory limits in `docker-compose.yml`.

2. **Database Optimization**:
   Increase PostgreSQL shared buffers and other memory settings.

## Support

If you encounter any issues during deployment:

1. Check the troubleshooting section above
2. Review the logs using `./manage.sh logs`
3. Check the GitHub issues for similar problems
4. Create a new issue with detailed information about your problem

## Contributing

If you have suggestions for improving the deployment process:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License. See the LICENSE file for details.