# Northgate Cyber website

Static site for a small-business cyber security and GRC consultancy. Plain HTML, no build step, hosted on Netlify.

## Files

- `index.html`: the whole site. Pages switch via the hamburger menu (`#services`, `#grc`, `#ai`, `#contact` and so on).
- `thanks.html`: shown after someone submits the consult form.
- `netlify.toml`: deploy settings and security headers.

## Inbox: consult requests

The form on the Book a Consult page uses **Netlify Forms** (form name `consult`). Netlify detects it on deploy automatically.

To get submissions in your inbox:
Netlify → your site → **Forms** → **Form notifications** → **Add notification** → **Email notification** → pick the `consult` form and enter your email.

Your assistant agent then works from that inbox: triaging requests, replying, and offering meeting times.

Each submission includes:
- `source`: `contact-page`, or `cyber-score-quiz` if they came from the quiz
- `cyber_score`: their quiz score, risk band and top 3 priorities (blank if they skipped the quiz)
- `consent`: `yes` (required tick-box agreeing to the Privacy Policy)

## Site settings

At the top of the `<script>` in `index.html` there's a `CONFIG` block:

- `ABN`: your ABN once registered. Left blank, the footer shows no ABN.
- `BOOKING_URL`: your booking page. Left blank, the booking box stays hidden.

## Scheduling: booking link

1. Create a booking page:
   - **Google Calendar:** Calendar → Create → **Appointment schedule** → 30 min, your available hours → copy the booking page link, or
   - **Cal.com:** create a free 30-min event and copy its link.
2. Paste it into `BOOKING_URL` in the `CONFIG` block.
3. Commit and push. Netlify redeploys automatically, and a "Pick a time on our calendar" button appears on the contact page.

## Search & sharing

`favicon.svg`, `og-image.png` (link preview image), `robots.txt`, `sitemap.xml` and `404.html` are in the repo root. The canonical URL, share tags, robots and sitemap all assume **https://northgatecyber.com.au**. If your domain is different, find and replace it across those files.

## Before going live

- Confirm the domain and `hello@` email address are real and receiving mail.
- Add your ABN in `CONFIG`.
- Have the draft Privacy Policy and Terms (footer) reviewed.
- Point your domain at Netlify: Site configuration → Domain management.
- Send a test form submission and check it reaches your inbox.
