# Tower Hill website: owner's guide

## What you're getting

- **A premium brand presence.** A 3D "observatory" built from your THE crescent, with an object for each subject: biology, chemistry, physics, maths and psychology. Visitors click an object to see those classes.
- **A registration system that runs around the clock.** Parents and students choose a class in four short steps. Their details arrive in your WhatsApp as a neatly formatted message with name, grade, subject, class and format.
- **A credibility page for parents.** Your qualifications, your career timeline, and a record built only from your own posts: seminars, scholarships, the 2023 Ifthar with 100+ students, and the Batch of '22.
- **A recruitment channel.** Teachers apply through a form that arrives in WhatsApp.
- **Google-ready foundations.** A page for every class, structured data, a sitemap, and fast loading on phones.

## Pages

Home · Classes (searchable) · 9 class pages · About the tutor · About the institute · Faculty (+ profiles) · Results & record · Register · Careers · Gallery · Resources (+ 3 articles) · Contact & location · FAQ · Privacy · Terms · custom 404

## What happens when someone registers

1. They complete four steps and review their details.
2. They tap **Send on WhatsApp**. WhatsApp opens with their message ready.
3. They press send. **Only then** do you receive it.
4. You reply with the trial time, schedule and fees.

The website never tells anyone they are enrolled. Enrolment is confirmed by you.

## Everyday changes

Ask your web person to edit the files in `src/content/` (plain text) and redeploy. Common changes:

- New seminar or class → `programmes.ts`
- Fees or timetable → `programmes.ts` (`fee`, `schedule`)
- New exam results → `record.ts`
- New photos → `public/images/` + `gallery.ts`
- New article → `posts.ts`
- Phone or WhatsApp number → `site.ts`

## Before going live

See `MISSING-INFORMATION.md`. The most important items are your exact Google Maps pin, your domain, original photos and logo, and which WhatsApp number should receive registrations.

## Costs

None are built in. Hosting on Vercel, Netlify or Cloudflare Pages is free at this size. You pay only for the domain name.
