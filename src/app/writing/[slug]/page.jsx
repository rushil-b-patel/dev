import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import "highlight.js/styles/github-dark.css";
import QueryDemo from "@/components/QueryDemo";
import { getPostBySlug, getAllSlugs, getAllPosts, extractHeadings } from "@/lib/writing";
import { textToId } from "@/lib/utils";
import { SITE_NAME, SITE_URL, PERSON_ID, DEFAULT_OG_IMAGE, breadcrumbs } from "@/config/site";
import WritingPostContent, { Pre } from "./WritingPostContent";

function extractText(node) {
    if (!node) return "";
    if (typeof node === "string") return node;
    if (typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(extractText).join("");
    if (typeof node === "object" && node.props) return extractText(node.props.children);
    return "";
}

export function generateStaticParams() {
    return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return { title: "Post not found" };
    const canonical = `${SITE_URL}/writing/${post.slug}`;
    return {
        title: post.title,
        description: post.description || `${post.title} - ${SITE_NAME}`,
        authors: [{ name: SITE_NAME, url: SITE_URL }],
        alternates: { canonical },
        openGraph: { title: post.title, description: post.description || post.title, url: canonical, type: "article", publishedTime: post.date, modifiedTime: post.updated || post.date, authors: [SITE_NAME] },
        twitter: { card: "summary_large_image", title: post.title, description: post.description || post.title, creator: "@rushil_b_patel" },
    };
}

export default async function WritingPost({ params }) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) notFound();

    const { content, ...meta } = post;
    const url = `${SITE_URL}/writing/${post.slug}`;
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BlogPosting",
                "@id": url,
                headline: post.title,
                description: post.description || undefined,
                image: [post.cover ? `${SITE_URL}${post.cover}` : DEFAULT_OG_IMAGE],
                datePublished: post.date,
                dateModified: post.updated || post.date,
                author: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL },
                publisher: { "@id": PERSON_ID },
                mainEntityOfPage: { "@type": "WebPage", "@id": url },
            },
            breadcrumbs(["Writing", "/writing"], [post.title, `/writing/${post.slug}`]),
        ],
    };
    const more = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 2).map(({ slug, title }) => ({ slug, title }));

    // Markdown renders here on the server, so react-markdown and highlight.js never ship to the browser.
    // `node` (the syntax tree) is dropped before client components, or it would be serialized into the page.
    let imgIndex = post.cover ? 1 : 0;
    const components = {
        a: ({ href, title, children, node, ...rest }) => {
            if (href?.startsWith("/")) return <Link href={href} className="writing-link" {...rest}>{children}</Link>;
            // [term](# "definition") is a tooltip with nothing to click through to.
            const link = href === "#"
                ? <span tabIndex={0} className="cursor-help underline decoration-dotted underline-offset-4">{children}</span>
                : <a href={href} target="_blank" rel="noopener noreferrer" className="writing-link" {...rest}>{children}</a>;
            if (!title) return link;
            return (
                <span className="group lg:relative">
                    {link}
                    <span className="pointer-events-none fixed inset-x-4 bottom-4 z-50 rounded-lg border border-rule bg-surface p-3 text-sm font-normal leading-snug text-app-secondary opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 lg:absolute lg:inset-x-auto lg:bottom-full lg:left-1/2 lg:mb-2 lg:w-max lg:max-w-64 lg:-translate-x-1/2"><span className="sr-only"> (</span>{title}<span className="sr-only">)</span></span>
                </span>
            );
        },
        p: ({ children, node, ...rest }) => {
            const hasImg = node?.children?.some((c) => c.tagName === "img");
            if (hasImg) return <>{children}</>;
            if (extractText(children).trim() === "[query-demo]") return <QueryDemo />;
            return <p {...rest}>{children}</p>;
        },
        img: ({ src, alt, title, node, ...rest }) => {
            const first = imgIndex++ === 0;
            return (
                <figure className="my-6">
                    <img src={src} alt={alt ?? ""} className="rounded-xl border border-rule w-full h-auto cursor-zoom-in" loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} {...rest} />
                    {title && <figcaption className="mt-2 text-center text-sm text-app-muted">{title}</figcaption>}
                </figure>
            );
        },
        h2: ({ children, node, ...rest }) => { const id = textToId(extractText(children)); return <h2 id={id} {...rest}>{children}</h2>; },
        h3: ({ children, node, ...rest }) => { const id = textToId(extractText(children)); return <h3 id={id} {...rest}>{children}</h3>; },
        pre: ({ node, ...rest }) => <Pre {...rest} />,
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <WritingPostContent post={meta} headings={extractHeadings(content)} more={more}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[[rehypeHighlight, { detect: true }]]} components={components}>
                    {content}
                </ReactMarkdown>
            </WritingPostContent>
        </>
    );
}
