const { env } = require('process');

// Points at the ASP.NET Core backend. Visual Studio passes ASPNETCORE_URLS from launchSettings.json.
const target = env.ASPNETCORE_HTTPS_PORT ? `https://localhost:${env.ASPNETCORE_HTTPS_PORT}` :
  env.ASPNETCORE_URLS ? env.ASPNETCORE_URLS.split(';')[0] : 'https://localhost:7001';

const PROXY_CONFIG = [
  {
    context: ['/weatherforecast'],
    target,
    secure: false
  }
];

module.exports = PROXY_CONFIG;
