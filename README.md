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
- Customer support offers the official Warkfin WhatsApp Business line (+234 816 601 7588) and tawk.to private one-to-one website live chat, with separate agent logins for staff.

## Public service catalogue
- UNICAL Post-UTME registration and screening assistance; school-fee payment guidance for freshers and returning students; school-fee reprints; sundry payments; inter-university transfer; admission PINs and letters; acceptance-fee assistance; O'Level verification; profile creation and online screening; UNICAL files and file bags.
- JAMB change of institution/course, result slips and admission-letter assistance.
- NYSC NERD registration, mobilisation, call-up-letter and camp-document assistance.
- EDC business-plan support; EDC, GST, ENT and GSS/GST registration assistance.
- Research and project documents, assignments, term papers, group work, presentations, book/chapter reviews, data analysis/management and IT/SIWES registration.
- Typing, document editing, official letters, professional CVs, black-and-white/colour printing, project/general/online printing, photocopying, scanning/sending, binding/spiral binding/lamination, NIN slips/ID cards, WAEC/NECO scratch cards where available, envelopes and stationery.
- Internet browsing, computer assistance, passport photographs, graphic design, computer training and digital-literacy support.

Public prices are intentionally not displayed. Current charges, external portal fees, availability and requirements are confirmed with the team before work begins.

## Customer classification for 2027
The enquiry form asks customers to identify their relationship with Warkfin (new, existing/returning, or unsure) and their UNICAL/customer category (fresher, continuing/returning student, finalist, graduate, other/non-UNICAL, or prefer not to say). These values are included only in the enquiry summary the visitor chooses to copy into the private live chat. The static public website does not store customer profiles or maintain an active-customer database. Staff should mark a customer as **Active** only inside an approved operational customer-record system when a real enquiry/job is being handled; do not infer active status from an old Gmail contact. Keep the owner's personal Gmail contacts private and do not bulk-import them into a shared workspace.

## Website features
- Responsive homepage, About, Services, Team, FAQ and Contact sections.
- Detailed service directory and quick Service Guide.
- Enquiry form prepares a summary for customers to copy into the private tawk.to live chat.\n- Dedicated in-page tawk.to Customer Support Desk with a branded, quiet floating launcher. The third-party chat script loads only after a visitor clicks; there is no timed welcome popover or automatic chat invitation.\n- Staff Login information page, separate from the public customer website.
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

## Private customer support chat

- Customer-facing support is provided through official WhatsApp Business (+234 816 601 7588) and the tawk.to live chat widget.
- tawk.to property/widget identifier: `6b377927ddf5454313e23562/1kb8b2hle`.
- Staff use separate tawk.to agent accounts; the owner's WhatsApp Business account is not connected to the staff workspace.
- Website enquiry forms prepare a message for the customer to review and send manually through WhatsApp; no enquiry is silently submitted or stored by the static website.
- The Cloudflare Pages Content Security Policy explicitly allows the tawk.to widget resources required for chat, frames, fonts, images and websocket connections.
