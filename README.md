# Warkfin ICT Center — Official Website

The public-facing website for Warkfin ICT Center, serving students and the wider University of Calabar community.

## Production
- Cloudflare Pages: https://warkfinictcenter.pages.dev/
- Repository: https://github.com/warkfin003-source/Warkfin-ICT-Center
- Production branch: `main`
- Cloudflare Pages is connected to GitHub for automatic production deployments on updates to `main`.
- GitHub Pages is retained as a secondary publication workflow.

## Public identity
- Business name: Warkfin ICT Center
- Tagline: “Now Made Easy @ Warkfin ICT Center — UNICAL”
- Motto: “What God Cannot Do Does Not Exist.”
- Location: Malabor, Behind Hall 6 (Female Hostel), University of Calabar, Calabar, Cross River State, Nigeria.
- Official WhatsApp Business customer-support number: 0816 601 7588 (`+2348166017588`).
- Customer support is private one-to-one WhatsApp messaging; customers are not placed in a shared group.
- The support number can be used on one primary phone plus up to four linked devices for the owner and four staff members. Staff must coordinate internally to avoid duplicate replies; basic linked devices do not provide individual chat assignment or agent audit logs.
- Meta Business Suite native WhatsApp Inbox sync is not currently available in Nigeria; verify availability again if Meta changes regional support.

## Public service catalogue
- UNICAL Post-UTME registration and screening assistance; school-fee payment guidance for freshers and returning students; school-fee reprints; sundry payments; inter-university transfer; admission PINs and letters; acceptance-fee assistance; O'Level verification; profile creation and online screening; UNICAL files and file bags.
- JAMB change of institution/course, result slips and admission-letter assistance.
- NYSC NERD registration, mobilisation, call-up-letter and camp-document assistance.
- EDC business-plan support; EDC, GST, ENT and GSS/GST registration assistance.
- Research and project documents, assignments, term papers, group work, presentations, book/chapter reviews, data analysis/management and IT/SIWES registration.
- Typing, document editing, official letters, professional CVs, black-and-white/colour printing, project/general/online printing, photocopying, scanning/sending, binding/spiral binding/lamination, NIN slips/ID cards, WAEC/NECO scratch cards where available, envelopes and stationery.
- Internet browsing, computer assistance, passport photographs, graphic design, computer training and digital-literacy support.

Public prices are intentionally not displayed. Current charges, external portal fees, availability and requirements are confirmed with the team before work begins.

## Website features
- Responsive homepage, About, Services, Team, FAQ and Contact sections.
- Detailed service directory and quick Service Guide.
- WhatsApp enquiry form that prepares a message for the visitor to review and send.
- Dedicated Customer Support Desk section with the official WhatsApp number and private-chat expectations.
- Staff Login information page, separate from the public customer website.
- No public customer database, payment collection, customer portal or job-tracking API.

## Privacy and security
- The enquiry form does not store visitor details.
- Visitors must not send passwords, one-time codes, bank PINs, card details or recovery codes.
- Staff must connect to the authorised NetBird network before opening the private Warkfin Business OS.
- The Business OS, database, staff accounts and operational API remain private; they are not hosted by this public site.
- Cloudflare Pages response headers are configured in the root `_headers` file and checked by `validate.js`.
- Staff access page uses `noindex,nofollow`.

## Deployment and maintenance
- Run `node validate.js` before release.
- Cloudflare Pages deploys the repository root from `main`.
- GitHub Actions workflow: `.github/workflows/deploy.yml`.
- Do not add credentials, private database files, customer records, staff secrets or payment keys to this public repository.

## Future custom domain
The free Cloudflare Pages address is the current production address. The custom domain `warkfinictcenter.com` has not been purchased or connected. Configure it only after domain registration and ownership verification.
