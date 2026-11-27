This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Writing a blog post

Add the body as an `.mdx` file in `src/content/blog/` and register it alongside the published posts in `src/lib/blog.ts`. The registry supplies the title, summary, date, slug, and byline. Use `##` for article sections so they appear in the site's “On this page” navigation. The article template provides the page title.

Use `InlineAnnotation` anywhere a phrase fits inside a Markdown paragraph. Keep it within the paragraph, with no blank lines before or after the tag.

```mdx
Record the <InlineAnnotation label="Example" note="Include the amount and currency.">expected outcome</InlineAnnotation> before running an eval.
```

The note works with a mouse, touch, or the keyboard. The same post supplies `/blog/<slug>.md` and Agent view, where annotations appear under **Notes**. Other embedded components can supply a plain-text `agentText` prop for their Markdown fallback.

For a source annotation, use `href` and the source page’s `og:image` URL in `image`. When the source has no preview image, omit `image`. The linked phrase remains a standard Markdown link in Agent view.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
