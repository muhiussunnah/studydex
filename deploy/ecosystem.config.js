// PM2 process definition (portable VPS only — NOT used by the live site).
// Runs the Next.js standalone server produced by `output: "standalone"`.
module.exports = {
  apps: [
    {
      name: "studydex",
      script: ".next/standalone/server.js",
      instances: "max",
      exec_mode: "cluster",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "0.0.0.0",
      },
      max_memory_restart: "512M",
    },
  ],
};
