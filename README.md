# Sri Rajalaksmi Hospital

A client-side React prototype for exploring hospital services. All images, staff, services, prices and stories are fictional. The anatomy is stylised and has no clinical purpose. The emergency page cannot contact a hospital.

## Run locally

Use Node 22.18 or later and npm. Run `npm install` followed by `npm run dev`. The project includes its processed image and model assets in public/.

Run `npm run build` for type checking and a production build. Deploy dist/ with a history fallback to index.html for direct links, including /specialities/cardiology and /doctors/arun-krishnan.

Run `npm test` after building. The script starts a local Vite preview and opens installed Google Chrome through Playwright. It visits the 16 fixed pages, seven departments and nine doctor profiles at two viewport widths, checks internal link targets, tries demo interactions, and loads the WebGL scenes. SITE_URL can point the script at a running local build instead. SKIP_WEBGL=1 skips the final WebGL run on machines without graphics support.

## Data and privacy

The demo has no backend, messaging integration, analytics or authentication. Booking saves a fictional visit in sessionStorage for the current tab. The portal can display and cancel it. Contact uses preset selections and simulates confirmation locally. No forms ask for identifiers or medical history. Search terms only filter the local UI.

## Rendering

The artwork, including portraits, interiors and organ textures, was generated for this prototype. The GLBs use original geometry with hand-placed ellipsoid fields and contour rounding. They share a front and back texture and are intended for visual navigation. scripts/assets.mjs documents how they were made from the original image generation outputs. They are already compiled and do not require that script at build time.

Three.js and its GLB assets load as the visual enters the viewport. Small mobile heroes, reduced motion and unsupported WebGL use a static rendering. The department list always works. The explorer allows drag and left/right keyboard controls when WebGL is active.

Lenis and Space Grotesk are optional npm packages so the project also builds with an offline cache. A connected npm install supplies the requested smooth scrolling and title font. The offline build uses native scrolling and checks for locally installed Space Grotesk before falling back to the bundled Inter font. Inter is distributed under the SIL Open Font License.

