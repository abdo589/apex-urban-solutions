# APEX Urban Solutions

Run `python3 -m http.server 8000` in this directory and visit http://localhost:8000. The site is static. No package installation or build is needed. The GitHub Pages deployment uses the main branch and relative links.

## Site files

Ship the eight HTML documents, style.css, app.js, model.js, vendor, assets/mark.svg, assets/fonts, assets/profile, assets/editorial, assets/community and assets/sequence. The remaining images in the repository are from earlier versions. The downloadable archive excludes them. If the site moves, update canonical and social URLs in the page heads.

- The supplied company profile is the source for branding, contact information, service scope, company values and sectors. The site uses the source logo and urban illustrations. Higher-resolution editorial images are AI illustrations based on the profile. They do not establish portfolio credits.
- The residential project is a concept study. Open Projects to compare the site, courtyard and interior. Use the expand control for full-screen viewing. Swipe or use arrow keys in that view. Escape closes it.
- Open email prepares a draft for info@apexurban.co. The visitor must send it. The copy control and direct phone and email links are available separately. No form data goes to a web server. The language preference is saved in local storage.
- Local fonts are Manrope and IBM Plex Sans Arabic. License text is under assets/fonts. The GSAP and ScrollTrigger distribution files retain their notices.

## Motion assets

APEX-Compound-HQ.blend is the editable Blender source supplied separately. It contains the camera and scene for frames 0–50. The site uses optimized WebP files, with two sets named 00.webp through 50.webp.

| Directory | Resolution | Purpose |
| --- | --- | --- |
| assets/sequence | 1280 × 720, with 00, 24 and 50 at 1920 × 1080 | Higher-resolution scroll animation and gallery |
| assets/community | 768 × 432 | Smaller screens, constrained connections and fallback |

The viewer stores compressed images and decodes a moving window around the requested position. The first camera matches the seven buildings drawn in model.js. If you change their dimensions or location, update the plan too. The Render menu in Blender can be used to produce higher-sample stills for print.

GSAP ScrollTrigger maps scrolling to the plan (0–18%), the structure (18–42%), materials (42–68%), camera movement (68–88%) and entry (88–100%). The reduced-motion setting skips pinning and shows a static exterior.

## Local verification

Automated Chromium checks cover six viewport sizes, English and Arabic navigation, gallery controls, process details and form validation. A focused axe-core check of the desktop home page found no violations for the WCAG 2 A, AA and WCAG 2.1 A, AA rules run. This is not a full accessibility audit. Use physical phones and field measurements to confirm performance after deployment.
