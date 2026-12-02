# SEO launch checklist

No website can be guaranteed a Google ranking. This site has the technical and content foundations needed to compete for local searches such as "O/L science tuition Panadura", "IGCSE biology tutor online Sri Lanka" and "Tower Hill Educational Institute".

## Already built in

- Static HTML for every page (fast, fully indexable)
- A unique title, meta description and canonical URL on every page
- Open Graph and Twitter preview image (`public/og.png`)
- `sitemap.xml` (30 URLs) and `robots.txt`
- Structured data: EducationalOrganization + LocalBusiness, Person, Course (×9), BreadcrumbList, FAQPage, Article, ItemList, and JobPosting when openings are added
- One dedicated page per programme, with descriptive URLs such as `/classes/igcse-gcse-biology/`
- Breadcrumbs, internal links, semantic headings and alt text on every image

## Launch day

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain, then rebuild and deploy.
2. Open `https://yourdomain/sitemap.xml` and `https://yourdomain/robots.txt` to confirm they load.
3. **Google Search Console** (search.google.com/search-console):
   - Add a *Domain* property and verify by DNS. Alternatively, use a *URL prefix* property with the HTML tag: put the code in `NEXT_PUBLIC_GSC_VERIFICATION` and redeploy.
   - Under **Sitemaps**, submit `sitemap.xml`.
   - Use **URL inspection** on the home page, `/classes/` and `/about/tutor/`, then click **Request indexing**.
4. Test structured data with Google's Rich Results Test (search.google.com/test/rich-results) on the home page, one class page and `/faq/`.

## Google Business Profile (the biggest factor for local search)

1. Claim or create the profile at business.google.com for **Tower Hill Educational Institute**.
2. Use exactly the same name, address and phone number as the website (19/1, Circular Road, Sarikkamulla, Keselwatta, Panadura; 075 714 7018).
3. Category: *Tutoring service* (primary). Add *Educational institution* and *Science tutor* if available.
4. Add the website URL, opening hours, and photos of the classroom, signage and seminars.
5. Post seminar dates as **Updates**, and ask satisfied parents for reviews. Never offer anything in return for a review.
6. Paste the profile's share and embed links into `site.ts` so the website map points to the same pin.

## Ongoing

- Add verified results and testimonials as they arrive (with consent).
- Publish one useful article a month (exam guides, syllabus changes, seminar recaps).
- Link the website from the Instagram bio and every poster.
- Check Search Console monthly for errors and the search terms people use.
