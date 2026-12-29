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

## Publishing and deployment checks

- Use the same canonical URL in the article head, structured data, cards and
  sitemap. A story's editorial section can differ from its original URL folder.
  Check that the section name agrees across the article, breadcrumbs and cards.
- Keep original publication dates. Update the visible revision date, article
  metadata and sitemap `lastmod` when a substantive revision is published.
- Review the rendered article after reusing a template. Check the summary,
  section headings, source notes, and share text for content from the old page.
- Link specific claims to the release, filing, vote or other record that
  supports them. For developing stories, check the main record for the latest
  action and add a dated update when the outcome changes. Explain what the
  record establishes and what action or decision readers can track next.
  In roundups, use the underlying records to explain how the developments
  compare, such as which deals closed and which still need approval.
- Use `Article` for evergreen profiles and explainers. Match the visible
  author credit in article markup. Add a `Person` type to the author only after
  verifying the identity. Credit a group as an organization when it is the
  actual credited author.
- Keep the news sitemap separate if you enable one. Generate it from original
  publication dates, refresh it as news is published, and remove entries once
  they are more than two days old.
- After deploying, check the public response directly. Confirm the corrected
  Nvidia headline at
  `/technology/nvidia-ceo-huang-resigns-data-center-backlash-microsoft-outage`,
  and verify the formerly published `/finance` and `/markets` redirects. Use
  Search Console for index coverage, manual actions and Google News performance.

### Commercial and sourcing disclosures

On a confirmed paid or commissioned article, place a visible disclosure above
the headline. Use the same indicator on every homepage and category card that
links to it. The label is static HTML, so it is visible before scripts load.

```html
<p class="article-context-label article-context-label--sponsored">
  <strong>Sponsored</strong> Commissioned by [confirmed sponsor].
</p>
```

Use the sponsor's public name and describe what it commissioned, paid for or
provided. On cards, show at least the bold `Sponsored` label. Use the regular
`article-context-label` class for source credits, such as a statement or
photographs supplied by an organization. Record how interviews or statements
were obtained and any material production support in the article's sourcing
section.
