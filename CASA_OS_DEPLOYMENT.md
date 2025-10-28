# TechTeacherHub Casa OS Deployment Guide

This guide provides specific instructions for deploying TechTeacherHub on Casa OS, a home server operating system.

## What is Casa OS?

Casa OS is a simple, elegant home server operating system that makes it easy to self-host applications and services. It provides a user-friendly interface for managing Docker containers and services.

## Prerequisites

1. **Casa OS Server**: A working Casa OS installation
2. **SSH Access**: SSH access to your Casa OS server
3. **Docker**: Casa OS comes with Docker pre-installed
4. **Docker Compose**: Usually pre-installed with Casa OS

## Quick Start

### 1. Access Your Casa OS Server

```bash
ssh username@your-casa-os-ip
```

### 2. Navigate to App Directory

Casa OS typically stores applications in `/var/lib/casaos/apps` or a similar directory. Create a directory for your app:

```bash
cd /var/lib/casaos/apps
mkdir techteacherhub
cd techteacherhub
```

### 3. Upload Your Project Files

You can upload your project files using SCP or Git:

**Option A: Using SCP**
```bash
# From your local machine
scp -r /path/to/TechTeacherHub/* username@your-casa-os-ip:/var/lib/casaos/apps/techteacherhub/
```

**Option B: Using Git**
```bash
git clone <your-repository-url> .
```

### 4. Configure Environment Variables

```bash
cp .env.example .env
nano .env
```

Update the following variables:
- `DB_USER`: Database username
- `DB_PASSWORD`: Database password (use a strong password)
- `DB_NAME`: Database name
- `SESSION_SECRET`: Generate a random string for this

### 5. Deploy the Application

```bash
chmod +x deploy.sh
./deploy.sh --with-nginx
```

### 6. Access Your Application

Your application will be available at: `http://your-casa-os-ip`

## Casa OS Integration

### Adding to Casa OS Dashboard

To make your application appear in the Casa OS dashboard:

1. **Create a Casa OS App Definition**:

Create a file named `app.yaml` in your project directory:

```yaml
name: "TechTeacherHub"
version: "1.0.0"
description: "Electronics Expert Portfolio and Teaching Platform"
icon: "https://your-icon-url.png"
port: 80
title: "TechTeacherHub"
author: "Your Name"
category: "Education"
```

2. **Restart Casa OS Service**:

```bash
sudo systemctl restart casaos
```

### Using Casa OS Port Management

Casa OS manages ports automatically. If you want to use a specific port:

1. **Edit docker-compose.yml**:
   - Change the external port mapping
   - Use ports that are not used by other Casa OS apps

2. **Update Casa OS Configuration**:
   - Casa OS will automatically detect the port changes
   - The app will appear in the dashboard with the correct port

## Storage Management

### Persistent Storage

Casa OS provides persistent storage for Docker containers. Your application data will be stored in:

- **Database**: `/var/lib/casaos/apps/techteacherhub/postgres_data`
- **Uploads**: `/var/lib/casaos/apps/techteacherhub/uploads`
- **Logs**: `/var/lib/casaos/apps/techteacherhub/logs`

### Backup Strategy

Casa OS has built-in backup capabilities. To backup your TechTeacherHub data:

1. **Using Casa OS Backup**:
   - Go to Casa OS dashboard
   - Navigate to Backup section
   - Select your app directory
   - Create backup

2. **Manual Backup**:
   ```bash
   ./manage.sh backup
   ```

### Restore from Backup

1. **Using Casa OS Restore**:
   - Go to Casa OS dashboard
   - Navigate to Backup section
   - Select your backup file
   - Restore

2. **Manual Restore**:
   ```bash
   ./manage.sh restore /path/to/backup/file.tar.gz
   ```

## Monitoring and Logs

### Casa OS Monitoring

Casa OS provides built-in monitoring:

1. **Resource Usage**:
   - CPU, Memory, Disk usage in dashboard
   - Container-specific metrics

2. **Application Logs**:
   - Access logs through Casa OS interface
   - Or use command line: `./manage.sh logs`

### Custom Monitoring

For advanced monitoring, you can integrate with:

1. **Prometheus + Grafana**:
   ```bash
   # Add to docker-compose.yml
   prometheus:
     image: prom/prometheus
     ports:
       - "9090:9090"
     volumes:
       - ./monitoring/prometheus.yml:/etc/prometheus/prometheus.yml
   
   grafana:
     image: grafana/grafana
     ports:
       - "3000:3000"
     volumes:
       - grafana_data:/var/lib/grafana
   ```

2. **Health Checks**:
   The application includes health checks at `/api/health`

## Security Considerations

### Casa OS Security

1. **Network Security**:
   - Casa OS provides firewall management
   - Use Casa OS interface to manage network access

2. **User Management**:
   - Create separate users for different access levels
   - Use Casa OS user management

3. **SSL/TLS**:
   - Casa OS provides Let's Encrypt integration
   - Enable SSL through Casa OS interface

### Application Security

1. **Environment Variables**:
   - Keep `.env` file secure
   - Use Casa OS secrets management if available

2. **Database Security**:
   - Change default passwords
   - Use strong passwords in `.env`

3. **File Permissions**:
   ```bash
   # Set proper permissions
   chmod 600 .env
   chmod 755 uploads/
   chmod 755 logs/
   ```

## Performance Optimization

### Casa OS Resource Management

1. **Resource Limits**:
   - Casa OS allows setting resource limits per app
   - Configure limits in Casa OS dashboard

2. **Auto-scaling**:
   - Casa OS doesn't provide auto-scaling
   - Monitor resources and adjust manually

### Application Optimization

1. **Database Optimization**:
   ```bash
   # Connect to database
   docker-compose exec postgres psql -U techteacher -d techteacherhub
   
   # Run optimization commands
   VACUUM ANALYZE;
   REINDEX DATABASE techteacherhub;
   ```

2. **Caching**:
   - The application uses Redis for sessions
   - Consider adding Redis for application caching

## Troubleshooting

### Common Casa OS Issues

1. **Port Conflicts**:
   ```bash
   # Check used ports
   sudo netstat -tulpn | grep :80
   sudo netstat -tulpn | grep :443
   
   # Change port in docker-compose.yml if needed
   ```

2. **Permission Issues**:
   ```bash
   # Fix permissions
   sudo chown -R casaos:casaos /var/lib/casaos/apps/techteacherhub
   sudo chmod -R 755 /var/lib/casaos/apps/techteacherhub
   ```

3. **Docker Issues**:
   ```bash
   # Restart Docker service
   sudo systemctl restart docker
   
   # Check Docker status
   sudo systemctl status docker
   ```

### Application Issues

1. **Database Connection**:
   ```bash
   # Check database logs
   ./manage.sh logs postgres
   
   # Test database connection
   docker-compose exec postgres psql -U techteacher -d techteacherhub -c "SELECT 1;"
   ```

2. **Application Won't Start**:
   ```bash
   # Check application logs
   ./manage.sh logs app
   
   # Restart application
   docker-compose restart app
   ```

3. **Nginx Issues**:
   ```bash
   # Check nginx configuration
   docker-compose exec nginx nginx -t
   
   # Check nginx logs
   ./manage.sh logs nginx
   ```

## Updates and Maintenance

### Application Updates

1. **Manual Update**:
   ```bash
   ./manage.sh update
   ```

2. **Automated Updates**:
   - Set up cron job for automatic updates
   - Create script in `/etc/cron.daily/techteacherhub-update`

### System Updates

1. **Casa OS Updates**:
   - Use Casa OS dashboard to update the system
   - Updates include security patches and new features

2. **Docker Updates**:
   ```bash
   # Update Docker
   sudo apt update && sudo apt upgrade docker.io
   
   # Update Docker Compose
   sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   ```

## Integration with Other Casa OS Apps

### Database as Separate Service

If you want to use a shared database:

1. **Create Database Service**:
   ```yaml
   # In docker-compose.yml
   services:
     postgres:
       external:
         name: casaos-postgres
   ```

2. **Update Connection String**:
   ```bash
   # In .env
   DATABASE_URL=postgresql://techteacher:password@casaos-postgres:5432/techteacherhub
   ```

### Shared Storage

If you want to use shared storage:

1. **Create Storage Volume**:
   ```bash
   docker volume create techteacherhub-uploads
   ```

2. **Update docker-compose.yml**:
   ```yaml
   volumes:
     - techteacherhub-uploads:/app/uploads
   ```

## Support

### Casa OS Support

1. **Official Documentation**: https://docs.casaos.io
2. **Community Forum**: Casa OS community forums
3. **GitHub Issues**: Casa OS GitHub repository

### Application Support

1. **Application Documentation**: See `DEPLOYMENT.md`
2. **Issue Tracker**: Create issues in the application repository
3. **Community Support**: Application-specific forums or communities

## Conclusion

Deploying TechTeacherHub on Casa OS provides a robust, self-hosted solution with easy management through the Casa OS dashboard. The combination of Docker containers and Casa OS management makes it easy to maintain, update, and scale your application.

Remember to:
- Regularly backup your data
- Keep your system updated
- Monitor resource usage
- Follow security best practices

Happy hosting!