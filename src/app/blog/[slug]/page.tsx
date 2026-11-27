import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Root as AnnotationRoot } from "@/components/annotation/annotation";
import { Footer } from "@/components/footer";
import { Separator } from "@/components/ui/separator";
import { Heading, Para } from "@/components/utils/texts";
import { blogPosts } from "@/lib/blog";
import "./post.css";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

async function findPost(params: PageProps<"/blog/[slug]">["params"]) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await findPost(params);
  return {
    title: `${post.title} · Scrunity Labs`,
    description: post.summary,
    authors: post.author ? [{ name: post.author.name }] : undefined,
    alternates: { types: { "text/markdown": `${post.route}.md` } },
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const post = await findPost(params);
  const { default: Content } = await post.load();

  return (
    <>
      <article aria-labelledby="post-title" className="my-12">
        <header id="hero" className="mb-8 scroll-mt-14">
          <Link href="/blog" className="eyebrow transition-colors hover:text-accent motion-reduce:transition-none">← Blog</Link>
          <Heading as="h1" id="post-title" className="mt-5">{post.title}</Heading>
          <Para className="mt-4 max-w-[52ch] leading-[1.5]">{post.summary}</Para>
          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {post.author && (
              <p className="text-[13px] text-foreground/75">
                <span className="font-medium text-foreground">{post.author.name}</span>, {post.author.role}
              </p>
            )}
            <time dateTime={post.date} className="eyebrow">{post.dateLabel}</time>
          </div>
        </header>
        <Separator />
        <AnnotationRoot data-blog-prose className="mt-8 max-w-[64ch]">
          <Content />
        </AnnotationRoot>
      </article>
      <Footer />
    </>
  );
}
