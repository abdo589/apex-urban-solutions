# APEX Urban Solutions

Run python3 -m http.server 8000 from this folder and open http://localhost:8000. No build or dependencies. After owner approval, deploy the folder unchanged to a static HTTPS host with index.html as the entry point.

## Prototype and launch checklist

- The home page follows the supplied illustrated brief. GSAP ScrollTrigger pins the scene for 325vh on desktop and 220vh at widths up to 768px. Native scroll controls the entire reversible sequence. The plan draws from 0–18%, the structure rises from 18–42%, materials resolve from 42–68%, the camera moves from 68–88% and enters the residence from 88–100%. Reduced motion skips the pin and shows the finished exterior.
- The page continues into About, Services, Process, the concept showcase and Contact. Top navigation also preserves standalone destinations. Keep the vendor directory with the site. It includes GSAP 3.13 and ScrollTrigger with their original notices.
- The editorial images are AI concepts. The animated facade, balcony, camera path, lighting and apartment are modeled in Blender. The skyline is an illustrative environment. The promotional concepts do not document an actual project.
- model.js projects the construction lines onto canvas. The handoff blends those lines into the first Cycles frame. The camera then moves through one 3D scene. The web edition uses 51 denoised 768 x 432 WebP frames with interpolation. The gallery and three desktop keyframes use higher-resolution 1440 × 810 renders in assets/hd. The compromise is some softness and fine-detail shimmer, especially on large screens. Reduced motion and missing frames use static artwork.
- APEX-Tour.blend is an optional editable source, delivered separately. Open in Blender 4.3+, select camera view, then play 0–100. For higher quality, increase resolution and samples and enable denoising if supported. Export every second frame as assets/fly/00.webp through 50.webp to replace the web sequence. The HTML site needs no Blender runtime.
- Confirm service scope, bilingual copy, simplified vector logo traced from the supplied reference, portfolio and image approvals.
- The owner deferred contact integration. The form only copies a draft locally. Add approved contact channels and a server-side submission service with validation, abuse protection and verified delivery feedback before launch.
- Chromium local checks at 375, 768 and 1440 px. Measure LCP and CLS on production hosting before release. Verify on physical touch devices.

## Local verification

Single Chromium runs on localhost without network or CPU throttling. These measurements are not production field results.

| Viewport | LCP | CLS |
| --- | --- | --- |
| 375 × 812 | 1088 ms | 0.0134 |
| 768 × 1024 | 652 ms | 0.0153 |
| 1440 × 900 | 756 ms | 0.0105 |

Checked forward and reverse stage selection, unpinning, one H1, horizontal overflow, Arabic controls, form validation and copy feedback, and reduced motion. Recheck the deployed version with a cold mobile cache for LCP ≤ 2.5 s and CLS ≤ 0.1.
