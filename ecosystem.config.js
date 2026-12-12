module.exports = {
  apps: [
    {
      name: "sokphal-portfolio",
      script: ".next/standalone/server.js",
      cwd: "/var/www/sokphal.site",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: "3010",
        HOSTNAME: "127.0.0.1",
      },
      error_file: "/var/log/pm2/sokphal-error.log",
      out_file: "/var/log/pm2/sokphal-out.log",
      merge_logs: true,
      time: true,
    },
  ],
};
