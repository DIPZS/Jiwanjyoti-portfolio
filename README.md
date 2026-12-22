# Jiwanjyoti Banerjee Portfolio

Static, responsive portfolio site for deployment on Netlify, Vercel, GitHub Pages, or any standard web host.

The main page is the global B2B growth and enterprise sales portfolio. `it-services.html` is a separate technical services page covering AI implementation, full UI/UX, frontend web apps, Android, iOS, backend engineering, cloud DevOps, secure integrations, data platforms including Databricks/Spark, platform automation, and quality engineering. `real-estate.html` is a separate Banerjee Real Estate property advisory page linked from the main navigation.

## Run locally

Open `index.html` directly, or serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
```

## Contact form

The form submits to FormSubmit's AJAX endpoint for delivery to `jiwanjyotibanerjee@gmail.com`, with a direct email fallback visible in the contact section. The first live submission may require FormSubmit's one-time email confirmation for the destination inbox.

## Before launch

- Replace `https://jiwanjyoti.com/` in `index.html`, `robots.txt`, and `sitemap.xml` with the final domain.
- Add Jiwanjyoti's approved portrait in place of the portrait placeholder.
- The supplied portrait is stored at `assets/jiwanjyoti-portrait.jpg` and the JB favicon at `assets/favicon.svg`.
- Add the real LinkedIn profile URL in `index.html`.
- Review the real-estate page content and update any service coverage, location, or compliance language before launch.
- Optionally add Google Analytics 4 by placing the GA4 script in the `<head>` and keeping the existing `gtag` event hooks.
