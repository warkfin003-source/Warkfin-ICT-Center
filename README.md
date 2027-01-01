# Warkfin ICT Center — Official Website

Public website for Warkfin ICT Center, the student-facing ICT and digital services centre serving the University of Calabar community.

## Website
- Production website (Cloudflare Pages): https://warkfinictcenter.pages.dev/
- GitHub Pages address: https://warkfin003-source.github.io/Warkfin-ICT-Center/
- Intended custom domain: warkfinictcenter.com (activate after domain registration and DNS configuration).

## Included
- Responsive public homepage and service descriptions.
- Team section using service-focused roles rather than invented staff identities.
- Service Guide (a browser-side guided FAQ, not an AI chatbot).
- WhatsApp enquiry form; visitors review and send the prepared message themselves.
- Staff Login information page. The Business OS remains private behind the authorised NetBird network.
- Public prices are intentionally omitted. Current charges and customer history belong in authenticated customer profiles.

## Deployment
- Cloudflare Pages is connected to the GitHub repository and automatically builds and deploys updates pushed to the `main` branch.
- GitHub Actions workflow: `.github/workflows/deploy.yml`
- The workflow validates the files and deploys the repository root to GitHub Pages.
- Configure GitHub Pages under Settings → Pages → Build and deployment → GitHub Actions.

## Privacy and security
- No public database, API credentials, customer records, staff credentials or payment secrets.
- The enquiry form does not store submitted data.
- Staff must connect to NetBird before opening the private Business OS.
- Cloudflare Pages security response headers are configured in the root `_headers` file and checked by `validate.js`.

## Domain
After purchasing `warkfinictcenter.com`, configure the custom domain in Cloudflare Pages and add the required DNS records at the domain registrar. Confirm domain ownership before changing DNS or enabling HTTPS.

Deployment configuration is maintained in `.github/workflows/deploy.yml`.
