// Starts `ng serve` over HTTPS using the certificate exported by aspnetcore-https.js (cross-platform).
const { spawn } = require('child_process');
const path = require('path');

const baseFolder =
  process.env.APPDATA !== undefined && process.env.APPDATA !== ''
    ? `${process.env.APPDATA}/ASP.NET/https`
    : `${process.env.HOME}/.aspnet/https`;

const name = process.env.npm_package_name || 'angularwithasp.client';
const cert = path.join(baseFolder, `${name}.pem`);
const key = path.join(baseFolder, `${name}.key`);

const args = ['ng', 'serve', '--port', '4200', '--ssl', '--ssl-cert', `"${cert}"`, '--ssl-key', `"${key}"`];
spawn('npx', args, { stdio: 'inherit', shell: true })
  .on('exit', (code) => process.exit(code ?? 0));
