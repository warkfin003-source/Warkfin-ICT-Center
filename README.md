# Warkfin ICT Center — Official Website

Public website for Warkfin ICT Center, the student-facing ICT and digital services centre serving the University of Calabar community.

## Website
- GitHub Pages project URL: https://warkfin003-source.github.io/Warkfin-ICT-Center/
- Intended custom domain: warkfinictcenter.com (activate after domain registration and DNS configuration).

## Included
- Responsive public homepage and service descriptions.
- Team section using service-focused roles rather than invented staff identities.
- Service Guide (a browser-side guided FAQ, not an AI chatbot).
- WhatsApp enquiry form; visitors review and send the prepared message themselves.
- Staff Login information page. The Business OS remains private behind the authorised NetBird network.
- Public prices are intentionally omitted. Current charges and customer history belong in authenticated customer profiles.

## Deployment
GitHub Actions workflow: `.github/workflows/deploy.yml`
1. Push website changes to `main`.
2. The workflow validates the files and deploys the repository root to GitHub Pages.
3. Configure Pages under Settings → Pages → Build and deployment → GitHub Actions.

## Domain
After purchasing `warkfinictcenter.com`, configure the custom domain in Settings → Pages and add the GitHub Pages DNS records at the domain registrar. The CNAME file and HTTPS configuration will be added after domain ownership is confirmed.

## Privacy and security
- No public database, API credentials, customer records, staff credentials or payment secrets.
- The enquiry form does not store submitted data.
- Staff must connect to NetBird before opening the private Business OS.


Deployment configuration is maintained in `.github/workflows/deploy.yml`.
