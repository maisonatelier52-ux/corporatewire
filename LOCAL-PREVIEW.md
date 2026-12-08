# Local preview

Use the included preview server so extensionless URLs behave like production:

```powershell
npm run preview
```

Then open `http://127.0.0.1:8765/`.

On Windows, you can also double-click `start-preview.cmd`.

To use another port:

```powershell
node preview-server.js 5500
```

The server maps clean URLs such as `/business` and
`/health/cyclospora-outbreak-declining-fda-foreign-inspections` to the existing
HTML files. It redirects `.html` and trailing-slash variants to the clean URL,
matching the production URL policy.

The shared browser script also converts clean internal links to `.html` only
when the site is opened through localhost or a private-network IP. This keeps
navigation working in basic static servers such as VS Code Live Server without
changing production URLs, canonical tags, the sitemap, or the HTML source links.

## Production deployment

Deploy the contents of this project directory as the site root. Enable the included `.htaccess` on Apache with `mod_rewrite` and `mod_headers`, or use the included `vercel.json` on Vercel. Verify the returned headers at the public HTTPS endpoint after deployment.

Markets & Finance lives at `/markets-and-finance`. The old category URLs `/finance` and `/markets` redirect permanently to the new page. The old article URLs redirect to the corresponding articles under `/markets-and-finance/`.

If deploying over an existing copy, keep a backup outside the site root and replace the deployed project with this release. The previous `finance/` and `markets/` folders and their former landing pages are retired. Publish the updated sitemap from the canonical host.

For any new Markets & Finance article, put its HTML file in `markets-and-finance/` and add a link from the category landing page `markets-and-finance.html`. Add the article's canonical URL to `sitemap.xml`.
