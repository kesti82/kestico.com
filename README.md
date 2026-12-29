# kestico.com

The website of Kestico BV: three pages, no cookies, no trackers, nothing loaded from other companies.

- `docs/index.html`: the home page
- `docs/imprint/index.html`: the company details
- `docs/imprint/email.js`: shows the email address after a click, so spam robots don't find it. Don't write the address in full anywhere in this folder
- `docs/privacy/index.html`: the privacy policy for this website and its email. Change it, and its date, when the hosting, the email service or anything else it describes changes
- `docs/style.css`: the looks, light and dark
- `docs/icon.svg`: the logo in the browser tab and at the top
- `docs/404.html`: shown for links that don't exist

To look at it on your own computer, run this in this folder and open http://localhost:8000:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## Online

GitHub Pages publishes the `docs/` folder of the `main` branch; a change is online a few minutes after it's pushed. `docs/CNAME` holds the domain name. This repository is public, so put nothing private in it.

At Squarespace (kestico.com > DNS), these records belong to the website:

| Type | Name | Data |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `kesti82.github.io` |

Leave the MX and TXT records alone: they are for email.
