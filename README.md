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

## Scheduling: booking link

1. Create a booking page:
   - **Google Calendar:** Calendar → Create → **Appointment schedule** → 30 min, your available hours → copy the booking page link, or
   - **Cal.com:** create a free 30-min event and copy its link.
2. In `index.html`, find `const BOOKING_URL = "";` and paste the link between the quotes.
3. Commit and push. Netlify redeploys automatically, and a "Pick a time on our calendar" button appears on the contact page.

## Before going live

- Replace the placeholder business name, ABN (`00 000 000 000`) and email address.
- Have the draft Privacy Policy and Terms (footer) reviewed.
- Point your domain at Netlify: Site configuration → Domain management.
