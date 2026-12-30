# CamiLingual

The marketing website for [CamiLingual](https://camilingual.com), an English and Spanish tutoring business offering private lessons, group classes, and staff language training.

The site presents the course offerings and instructor, and includes a contact form that emails inquiries to the business. It is built with Next.js, React, TypeScript, and Tailwind CSS.

## Prerequisites

- [Node.js](https://nodejs.org/) 20.19 or later
- npm
- A [Resend](https://resend.com/) API key, needed only to send email from the contact form

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. To send email from the contact form, create a `.env` file in the project root:

   ```dotenv
   RESEND_API_KEY=your_api_key
   ```

   Git ignores `.env` files. Don't commit API keys.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open <http://localhost:3000>.

Before committing, run `npm run lint` and `npm run build` to catch lint and type errors.

## Configuration

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | For the contact form | Authenticates requests to Resend. The site builds and runs without it, but contact form submissions fail. |

The sender and recipient addresses are set in `app/api/contact/route.ts`. Resend only sends from verified domains, so the API key must belong to an account where the sender's domain is verified.

With a valid API key, submitting the form in development sends a real email to the business inbox.

## Updating content

Site content is stored in the source files; there is no CMS or database.

| Content | Location |
| --- | --- |
| Course summaries on the home page | `app/components/Courses.tsx` |
| Course details and pricing on `/courses` | `app/components/CourseCards.tsx` |
| Testimonials | `app/components/Testimonials.tsx` |
| Instructor biography | `app/about/page.tsx` |
| FAQs | `app/contact/page.tsx` |
| Contact form options | `app/components/ContactForm.tsx` |
| Navigation links | `app/components/Navbar.tsx` and `app/components/Footer.tsx` |
| Colors, fonts, and shadows | `app/globals.css` |

Some details appear in more than one file. Update them together:

- **Courses:** `Courses.tsx` and `CourseCards.tsx`
- **Phone number:** `app/contact/page.tsx` and `Footer.tsx`
- **Email address:** `ContactForm.tsx`, `Footer.tsx`, and `app/api/contact/route.ts`

To link to a specific course with its details open, use `/courses?course=<slug>`, where `<slug>` is `english`, `spanish`, `group`, or `staff`.

## Deployment

Deploy to a host that supports the Next.js server runtime, and set `RESEND_API_KEY` in its environment. A static export won't work because the contact form depends on a server route.

## License

Copyright © 2026. All rights reserved. This code is not licensed for reuse or redistribution.
