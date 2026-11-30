"use client";
import { useEffect, useRef, useState } from "react";
import { FiCopy, FiCheck, FiEye } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import { formatPostDate } from "@/lib/utils";
import TableOfContents from "@/components/TableOfContents";
import ImageLightbox from "@/components/ImageLightbox";
import { links } from "@/components/SocialMedia";
import { SITE_NAME, JOB_TITLE, RESUME_PDF_URL } from "@/config/site";

const EMAIL = links.find(({ label }) => label === "Email").href;

export function Pre(props) {
    const ref = useRef(null);
    const [copied, setCopied] = useState(false);
    const copy = () => {
        navigator.clipboard.writeText(ref.current.textContent.replace(/\n$/, ""));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    return (
        <div className="relative">
            <pre ref={ref} {...props} />
            <button onClick={copy} aria-label="Copy code" className="absolute top-2.5 right-2.5 rounded-md p-1.5 text-neutral-400 hover:text-neutral-100 bg-neutral-800/70 cursor-pointer transition-colors">
                {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
            </button>
        </div>
    );
}

// `children` is the post body, already rendered to HTML on the server (page.jsx).
export default function WritingPostContent({ post, headings, more = [], children }) {
    const [preview, setPreview] = useState(null);
    const [views, setViews] = useState(null);

    useEffect(() => {
        fetch(`/api/views/${post.slug}`, { method: "POST" })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => data && setViews(data.views))
            .catch(() => {});
    }, [post.slug]);

    const date = (
        <span>
            By <Link href="/" rel="author" className="hover:text-app-primary">{SITE_NAME}</Link> · <time dateTime={post.date}>{formatPostDate(post.date, "long")}</time>
            {post.updated && <> · <span className="whitespace-nowrap">Updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time></span></>}
        </span>
    );
    const readTime = (
        <span className="inline-flex items-center gap-3">
            <span>{post.readingMinutes} min read</span>
            {views !== null && <span className="inline-flex items-center gap-1"><FiEye aria-hidden />{views.toLocaleString()}<span className="sr-only"> views</span></span>}
        </span>
    );

    return (
        <>
            <TableOfContents headings={headings} />
            <ImageLightbox image={preview} onClose={() => setPreview(null)} />
            <article className="writing-post font-geist">
                <header className="mb-10">
                    {post.cover && (
                        <figure className="mb-8 cursor-zoom-in bg-surface p-[2%] pb-0 shadow-sm ring-1 ring-rule" onClick={() => setPreview({ src: post.cover, alt: "" })}>
                            <Image src={post.cover} alt="" width={1200} height={675} preload sizes="(min-width: 672px) 672px, 100vw" className="w-full h-auto" />
                            <figcaption className="flex flex-wrap items-center justify-between gap-x-3 py-2 text-sm text-app-muted">{date}{readTime}</figcaption>
                        </figure>
                    )}
                    <h1 className="text-2xl md:text-3xl font-bold text-app-primary leading-snug">{post.title}</h1>
                    {!post.cover && <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-app-muted">{date}<span aria-hidden>·</span>{readTime}</div>}
                </header>
                <div
                    className="prose prose-neutral max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-headings:font-semibold prose-p:leading-relaxed prose-li:leading-relaxed prose-code:text-app-primary prose-code:before:content-none prose-code:after:content-none prose-pre:p-0 prose-pre:bg-transparent prose-pre:border-0 prose-blockquote:border-app-muted prose-blockquote:text-app-secondary"
                    onClick={(e) => e.target.tagName === "IMG" && setPreview({ src: e.target.getAttribute("src"), alt: e.target.alt })}
                >
                    {children}
                </div>
                <footer className="mt-12 border-t border-dashed border-rule pt-6 text-sm text-app-muted">
                    <p>
                        Written by <Link href="/" rel="author" className="writing-link">{SITE_NAME}</Link>, {JOB_TITLE} at Odoo. <a href={EMAIL} className="writing-link">Email me</a> · <a href={RESUME_PDF_URL} target="_blank" rel="noopener noreferrer" className="writing-link">Resume</a>
                    </p>
                    {post.frames && <p className="mt-2"><Link href={`/frames/${post.frames}`} className="writing-link">See the photos →</Link></p>}
                    {more.length > 0 && (
                        <nav aria-label="More writing" className="mt-6">
                            <h2 className="font-semibold text-app-primary">More writing</h2>
                            <ul className="mt-2 space-y-1">
                                {more.map((p) => <li key={p.slug}><Link href={`/writing/${p.slug}`} className="writing-link">{p.title}</Link></li>)}
                            </ul>
                        </nav>
                    )}
                </footer>
            </article>
        </>
    );
}
