"use client";
import { useState } from "react";
import Pagination from "./Pagination";

const PAGE_SIZE = 5;

const prs = [
    { title: "Add copy button to code blocks in markdown preview", url: "https://github.com/microsoft/vscode/pull/323609" },
    { title: "Include the proper error validation for jobs", url: "https://github.com/rq/rq/pull/2601" },
    { title: "Fixed overlapping text with button", url: "https://github.com/openstatusHQ/openstatus/pull/2442" },
    { title: "Proposed a multi select dropdown in bootstrap", url: "https://github.com/rushil-b-patel/bootstrap/commit/703d998cad23197ae90393e3b759f161130a7167" },
];

const repoOf = (url) => url.split("/").slice(3, 5).join("/");

export default function Work() {
    const [page, setPage] = useState(0);
    const totalPages = Math.ceil(prs.length / PAGE_SIZE);
    const visible = prs.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

    return (
        <section id="Work">
            <div className="flex items-center gap-3">
                <h2 className="section-title">Where I&apos;ve been contributing</h2>
                <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
            <div className="divide-y divide-dashed divide-rule">
                {visible.map((pr, index) => (
                    <a key={page * PAGE_SIZE + index} href={pr.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-4 transition-transform duration-200 hover:translate-x-2">
                        <div className="flex items-center gap-3 min-w-0">
                            <span className="text-app-muted text-xs font-mono w-5 shrink-0">{String(page * PAGE_SIZE + index + 1).padStart(2, "0")}</span>
                            <span className="text-sm text-app-primary truncate group-hover:text-app-secondary transition-colors duration-200">{pr.title}</span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0 ml-4">
                            <span className="text-xs font-mono text-app-muted hidden md:inline">{repoOf(pr.url)}</span>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}
