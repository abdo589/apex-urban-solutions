# APEX Urban Solutions

Run python3 -m http.server 8000 from this folder and open http://localhost:8000. No build or dependencies. After owner approval, deploy the folder unchanged to a static HTTPS host with index.html as the entry point.

## Prototype and launch checklist

- The opening preview combines a drawing and a lit facade. The home page builds the tower as you scroll. The final view holds on the exterior. Choose Explore interior to enter the apartment or scroll back to reverse the build. Reduced motion uses a static exterior. The navigation links open separate HTML pages.
- The opening poster and editorial illustrations are AI concepts. The animated facade, balcony, camera path, lighting and apartment are modeled in Blender. The skyline is an illustrative environment. The promotional concepts do not document an actual project.
- model.js projects the construction lines onto canvas. The handoff blends those lines into the first Cycles frame. The camera then moves through one 3D scene. The web edition uses 51 denoised 768 x 432 WebP frames with interpolation. The compromise is some softness and fine-detail shimmer, especially on large screens. Reduced motion and missing frames use static artwork.
- APEX-Tour.blend is an optional editable source, delivered separately. Open in Blender 4.3+, select camera view, then play 0–100. For higher quality, increase resolution and samples and enable denoising if supported. Export every second frame as assets/fly/00.webp through 50.webp to replace the web sequence. The HTML site needs no Blender runtime.
- Confirm service scope, bilingual copy, simplified vector logo traced from the supplied reference, portfolio and image approvals.
- The owner deferred contact integration. The form only copies a draft locally. Add approved contact channels and a server-side submission service with validation, abuse protection and verified delivery feedback before launch.
- Chromium local checks at 375, 768 and 1440 px. Measure LCP and CLS on production hosting before release. Verify on physical touch devices.
