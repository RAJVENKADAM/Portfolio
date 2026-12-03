# Rajvenkadam S — Portfolio

A static, multi-page portfolio presenting Rajvenkadam S's background, skills, projects, experience, leadership activities, gallery, and contact details.

## Pages

- `index.html` — profile and selected highlights
- `about.html` — background and development timeline
- `skills.html` — technical skills loaded from `data/skills.json`
- `projects.html` — project cards and case-study dialogs loaded from `data/projects.json`
- `experience.html` — professional experience
- `leadership.html` — leadership activities
- `gallery.html` — photos and events
- `contact.html` — contact links and a form that prepares a WhatsApp message

## Project structure

```text
assets/       Images and gallery media
css/          Shared and page-specific stylesheets
data/         JSON content used by the Skills and Projects pages
js/           Shared and page-specific browser scripts
robots.txt    Search-crawler instructions
sitemap.xml   Public page index for search crawlers
```

## Run locally

There is no build step or package installation. Serve the project root using a local static HTTP server, such as the VS Code Live Server extension, then open the local address it provides. The Skills and Projects pages fetch JSON files, so opening the HTML files directly with a `file://` URL will not load their content reliably.

## Publish updates

This workspace tracks `https://github.com/RAJVENKADAM/Portfolio.git` on the `main` branch. After editing the site, commit and push changes with:

```powershell
git add -A
git commit -m "Describe the portfolio update"
git push origin main
```

GitHub Pages must be enabled for the repository's `main` branch for pushed changes to update the public site.

## Shared behavior

- Responsive navigation and light/dark theme selection
- Scroll reveals, a page progress indicator, and a footer quote
- A browser-local visit count stored in `localStorage` and `sessionStorage`; it is not a shared analytics service
- Project case-study dialogs and skill categories rendered from local JSON

Lucide icons and Google Fonts are loaded from their public CDNs. The contact page also embeds Google Maps.
