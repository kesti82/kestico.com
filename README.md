# kestico.com

The website of Kestico BV: one page, no cookies, no trackers, nothing loaded from other companies.

- `docs/index.html`: the text
- `docs/style.css`: the looks, light and dark
- `docs/icon.svg`: the logo in the browser tab and at the top
- `docs/404.html`: shown for links that don't exist

To look at it on your own computer, run this in this folder and open http://localhost:8000:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Not online yet. The site can be put on any host for static files; the folder to publish is `docs/`. When the domain is pointed at it, change only the website records (A, AAAA, HTTPS and `www`) at Squarespace. Leave the MX and TXT records alone: they are for email.
