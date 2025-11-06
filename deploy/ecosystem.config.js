// PM2 конфигурация для VideoFy проекта
module.exports = {
  apps: [
    {
      name: 'videofy-backend',
      cwd: '/var/www/videofy/2dip-back',
      script: 'dist/src/main.js',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '2G',
      env: {
        NODE_ENV: 'production',
        PORT: 4200
      },
      error_file: '/var/log/pm2/videofy-backend-error.log',
      out_file: '/var/log/pm2/videofy-backend-out.log',
      time: true,
      merge_logs: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z'
    },
    {
      name: 'videofy-frontend',
      cwd: '/var/www/videofy/2dip-front',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      },
      error_file: '/var/log/pm2/videofy-frontend-error.log',
      out_file: '/var/log/pm2/videofy-frontend-out.log',
      time: true,
      merge_logs: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z'
    }
  ]
}


