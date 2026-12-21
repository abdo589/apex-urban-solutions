# APEX Urban Solutions

Serve this folder with `python3 -m http.server 8000` and open http://localhost:8000. No build step. Publish the HTML, JS and CSS files with vendor, assets/community, assets/compound and assets/profile. Use relative paths to support GitHub Pages.

## Company profile

The company name, logo, illustrations, contact information and business scope come from APEX Urban Solutions Company Profile (13 pages). The website summarizes the bilingual content. The printable profile is profile.html. The six sectors include hospitality as a business sector. The featured development is an illustrative residential compound and is not represented as a completed client project.

The contact form validates locally. Open email starts a draft to info@apexurban.co in the visitor's mail app. The visitor must send it. A copy option and direct telephone and email links remain available. No form data is submitted to a server.

## Cinematic sequence

The concept has seven residential buildings facing shared paths, landscaping and a water feature. The first camera and block coordinates in model.js match the Blender model delivered separately as APEX-Compound.blend. Render frames 0 through 50 to replace the 768 × 432 WebP sequence. The project gallery uses three 1440 × 810 views. GSAP ScrollTrigger controls the pinned canvas with native scroll and reversible scrubbing. The plan draws from 0–18%, buildings rise from 18–42%, materials appear from 42–68%, the camera moves from 68–88% and enters a home from 88–100%. Reduced motion displays a static view.

## Local verification

Chromium checks with a local server, without throttling. Sample measurements for the new scene, before final styling adjustments. Recheck on production devices.

| Viewport | LCP | CLS |
| --- | --- | --- |
| 375 × 812 | 944 ms | 0.0134 |
| 768 × 1024 | 832 ms | 0.0153 |
| 1440 × 900 | 1032 ms | 0.0105 |
