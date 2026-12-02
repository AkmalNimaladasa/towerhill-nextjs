# Performance results

Measured on 2 December 2026 with Lighthouse 13.6.0, mobile preset (simulated slow 4G, 4× CPU slowdown), against the production static build. The test machine has 2 CPU cores, so the home page served the static SVG hero tier.

| Page | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| / | 87 | 100 | 100 | 100 | 1.5 s | 490 ms | 0 |
| /classes/ | 99 | 100 | 100 | 100 | 1.2 s | 110 ms | 0 |
| /classes/igcse-gcse-biology/ | 97 | 100 | 100 | 100 | 1.2 s | 180 ms | 0 |
| /register/ | 99 | 100 | 100 | 100 | 1.2 s | 130 ms | 0 |
| /about/tutor/ | 74 | 100 | 100 | 100 | 6.6 s | 180 ms | 0 |
| /about/institute/ | 100 | 100 | 100 | 100 | 1.2 s | 80 ms | 0 |
| /results/ | 88 | 100 | 100 | 100 | 1.2 s | 470 ms | 0 |
| /faculty/ | 96 | 100 | 100 | 100 | 1.2 s | 230 ms | 0 |
| /faculty/nadeeka/ | 98 | 100 | 100 | 100 | 1.2 s | 100 ms | 0 |
| /careers/ | 97 | 100 | 100 | 100 | 1.2 s | 170 ms | 0 |
| /gallery/ | 74 | 100 | 100 | 100 | 8.3 s | 150 ms | 0 |
| /resources/ | 97 | 100 | 100 | 100 | 1.2 s | 180 ms | 0 |
| /resources/managing-exam-anxiety/ | 99 | 100 | 100 | 100 | 1.2 s | 140 ms | 0 |
| /contact/ | 93 | 100 | 100 | 100 | 1.2 s | 310 ms | 0 |
| /faq/ | 95 | 100 | 100 | 100 | 1.2 s | 270 ms | 0 |
| /privacy/ | 99 | 100 | 100 | 100 | 1.2 s | 100 ms | 0 |
| /terms/ | 99 | 100 | 100 | 100 | 1.2 s | 110 ms | 0 |

Home page, desktop preset: Performance 100, Accessibility 100, Best Practices 100, SEO 100 (LCP 0.4 s, TBT 0 ms, CLS 0).

## Notes

- The /about/tutor/ and /gallery/ rows were measured before high fetch priority was added to their hero images. Re-runs still score ≈70–76, because Lighthouse's *simulated* model queues the image behind script chunks. The **observed** LCP in the same runs was ≈0.16 s. With real DevTools throttling (slow 4G), LCP was 3.0 s (tutor), 2.8 s (gallery) and 3.0 s (home).
- Fixes made during testing: content no longer waits for JavaScript on first load (it previously caused an LCP of 8 s), counters above the fold no longer animate, the display font is self-hosted and preloaded (removing a CLS of 0.24), the noise overlay was removed, and WhatsApp buttons were darkened to pass contrast.
- Total image weight across all photos: about 350 KB (WebP).
- The Three.js scene loads as a separate chunk, only after the page is idle, and only on capable devices.

Field data (real visitors, 75th percentile) will appear in Search Console's Core Web Vitals report a few weeks after launch.
