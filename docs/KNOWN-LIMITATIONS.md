# Known limitations

- **Map location is approximate.** The exact Google Maps pin was not supplied, so the map searches the street address. See `MISSING-INFORMATION.md`.
- **Photos are cropped from Instagram screenshots**, so the resolution is limited, and the tutor portrait comes from a poster. A duotone treatment keeps them on-palette. Replace them with the originals.
- **The logo is a vector redraw** of the THE monogram, not the original file.
- **No exam results or testimonials are shown**, because none were supplied in verifiable form. The Results page explains this and is ready to display them.
- **Enquiries depend on WhatsApp.** The site stores nothing. If a visitor doesn't press send in WhatsApp, the institute receives nothing. The completion screen says so clearly and offers *copy message* and a phone number as fallbacks.
- **No CV uploads.** Teacher applications accept a CV link instead. Real uploads would need secure storage, access control and a server, which this static site does not have.
- **Analytics are prepared but inactive** until IDs are added. The events are defined, but a WhatsApp click is an enquiry, not an enrolment.
- **Lighthouse performance on image-led pages.** Real (observed) loading is fast. Lighthouse's simulated slow-4G model scores the tutor and gallery pages lower (≈70–76) because the large hero image is queued behind JavaScript in its simulation. With real DevTools throttling, LCP is ≈3 s. See `PERFORMANCE.md`.
- **3D hero in testing.** The cloud test machine has only 2 CPU cores, so by design it receives the static SVG hero. The WebGL tiers were tested by forcing `?hero=full` and `?hero=lite` with a software GPU. Test on a real mid-range Android phone before launch.
- **Draft wording**: mission/vision, the three articles, the Privacy notice and the Terms are marked as drafts for the owner to approve.
- Not tested on physical iOS/Android devices or Safari. Chrome desktop and mobile emulation (390 px) were tested.
