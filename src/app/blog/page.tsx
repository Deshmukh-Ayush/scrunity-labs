import type { Metadata } from "next";
import Link from "next/link";
import { Typewriter } from "@/components/blog/typewriter/typewriter";
import { Footer } from "@/components/footer";
import { Separator } from "@/components/ui/separator";
import { Heading, Label, Para } from "@/components/utils/texts";
import { blogPosts, blogSummary, blogTitle } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: { types: { "text/markdown": "/blog.md" } },
  title: blogTitle,
  description: blogSummary,
};

export default function BlogPage() {
  return (
    <>
      <section id="hero" aria-labelledby="blog-title" className="my-12 scroll-mt-14">
        <p className="eyebrow">Blog</p>
        <Heading as="h1" id="blog-title" className="mt-5">Field notes</Heading>
        <Para className="mt-4 max-w-[52ch] leading-[1.5]">{blogSummary}</Para>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {blogPosts.map(({ route, title, summary, date, dateLabel }) => (
            <li key={route}>
              <Link
                href={route}
                className="group block py-5 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <time dateTime={date} className="eyebrow">{dateLabel}</time>
                <Label as="h2" className="mt-2 transition-colors group-hover:text-accent group-focus-visible:text-accent motion-reduce:transition-none">
                  {title}
                </Label>
                <Para className="mt-2 max-w-[56ch] text-[15px] leading-[1.6]">{summary}</Para>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Separator />
      <section id="workbench" aria-labelledby="workbench-title" className="my-12 scroll-mt-14">
        <Label as="h2" id="workbench-title">On the workbench</Label>
        <Typewriter className="mt-6" />
      </section>
      <Footer />
    </>
  );
}
