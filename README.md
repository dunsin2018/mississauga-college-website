# Mississauga College of Technology

College website and production build for GitHub Pages. Designed for responsive desktop and mobile browsing, with fifteen programs, admissions, institutional information, student services, partnerships, contact and college policies.

## Development
Requires Node.js 22.12+ (or a supported newer LTS).

```sh
npm ci
npm run dev
npm run build
npm test
```

The production build is emitted to `docs/` with relative URLs, local images, and redirects from the college's former program and policy paths. The homepage works under a GitHub Pages project URL and at the root of a custom domain.

## Deployment
GitHub Pages can serve the `main` branch's `/docs` directory. Rebuild before publishing any source changes and commit the resulting `docs/` directory alongside the updated source. No database, third-party form service, or admission payment collection is configured. The admissions pathway opens a real email addressed to the college, and telephone links call the college directly.

The supplied college domain stays unchanged until its owner authorizes DNS cutover. Before changing DNS, confirm program and tuition information, contact inbox operation, policy content, photo rights, and registrar access. Preserve current email-related DNS records (MX, SPF, DKIM and DMARC). Follow GitHub Pages custom-domain setup, verify the domain, wait for DNS propagation, and enable HTTPS.

The original college crest and illustrative imagery are hosted as local files. Source information is listed in ASSET_SOURCES.md. Institutional policy text is carried over from the college's existing published policy; maintain it as the college updates its approved policy.
