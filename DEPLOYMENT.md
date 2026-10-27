# Deployment

Source repository: https://github.com/MdAbdullah2023/bd-maintenance-service

The existing Next.js application is preserved. The normal `npm run build`,
`npm run dev`, and `npm run start` commands continue to use Next.js normally.

For static hosting, set `STATIC_EXPORT=true` before running `npm run build`.
This generates all service routes and static assets in `out/`, with directory
indexes for direct links. For example, in PowerShell:

```powershell
$env:STATIC_EXPORT='true'
npm.cmd run build
```

The Sites project and static output directory are recorded in
`.openai/hosting.json`. The assigned hosting origin is:

https://bd-maintenance-mdabdullah2023.civilmoss128.chatgpt.site

Deploy the generated `out/` directory, rather than the source, `node_modules/`
or `.next/`. Local audit reports, backups, build output and environment files
are excluded from Git.

Business details remain in `src/lib/site-config.ts`; service and pricing data
remain in `src/data/`. The hosting URL was configured for canonical metadata.
The existing placeholder brand and contact information still need the owner's
real business details.
