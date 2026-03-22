/** PM2: https://fashionhoteljoy.com/stock_dash/ で公開する想定 */
module.exports = {
  apps: [
    {
      name: "stock-dash",
      script: "server.js",
      instances: 1,
      autorestart: true,
      watch: false,
      env: {
        NODE_ENV: "production",
        PORT: 3003,
        BASE_PATH: "/stock_dash",
      },
    },
  ],
};
