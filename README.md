# AngularWithASP

ASP.NET Core (.NET 8) Web API backend + Angular frontend, as in the Microsoft tutorial
"Create an ASP.NET Core app with Angular in Visual Studio".

## Prerequisites
- Visual Studio 2022 17.8+ (Community is fine) with the **ASP.NET and web development** workload
- .NET 8 SDK (installed with Visual Studio)
- Node.js **22.22.3+ or 24.15+** (required by Angular 22) - check with `node -v`

## Run
1. Open `AngularWithASP.sln` in Visual Studio.
2. Set `AngularWithASP.Server` as the startup project and choose the **https** profile.
3. Press F5. The first run restores NuGet and npm packages, so it takes a while.
   The backend starts and launches the Angular dev server (https://localhost:4200) via the SpaProxy;
   your browser opens on the Angular page showing the weather forecast.
4. The first time, accept the prompt to trust the ASP.NET Core HTTPS development certificate
   (or run `dotnet dev-certs https --trust`).

## Publish
Right-click `AngularWithASP.Server` > Publish. The Angular app is built with `npm run build`
and served from the ASP.NET Core project.

## Troubleshooting
- Proxy error (ECONNREFUSED): the frontend started before the backend. Refresh once the backend is up.
- Data does not load: make sure the port in `angularwithasp.client/proxy.conf.js` matches the https
  `applicationUrl` in `AngularWithASP.Server/Properties/launchSettings.json` (7001 by default).
