// Files: ecosystem.config.cjs

module.exports = {
    apps: [
        {
            name: "swagarent",
            script: "node_modules/next/dist/bin/next",
            args: "start -H 0.0.0.0 -p 7000",
            instances: 5,
            exec_mode: "fork",
            autorestart: true,
            watch: false,
            max_memory_restart: "768M",
            kill_timeout: 5000,
            env: {
                NODE_ENV: "production",
                PORT: 7000,
                HOSTNAME: "0.0.0.0",
            },
        },
    ],
};
