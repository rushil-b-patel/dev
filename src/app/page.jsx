import Intro from "@/components/Intro";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import WritingList from "@/components/WritingList";
import Work from "@/components/Work";
import Quote from "@/components/Quote";
import GithubContributions from "@/components/GithubContributions";
import { links as socialLinks } from "@/components/SocialMedia";
import { getAllPosts } from "@/lib/writing";
import { SITE_NAME, SITE_URL, PERSON_ID, WEBSITE_ID, JOB_TITLE, DEFAULT_TITLE, DEFAULT_DESCRIPTION, pageMetadata } from "@/config/site";

export const metadata = pageMetadata({ description: DEFAULT_DESCRIPTION, path: "" });

export default function Home() {
    const personSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": PERSON_ID,
                name: SITE_NAME,
                alternateName: ["Rushil Bhaveshkumar Patel", "Rushil B Patel"],
                url: SITE_URL,
                image: `${SITE_URL}/profile.jpg`,
                jobTitle: JOB_TITLE,
                worksFor: { "@type": "Organization", name: "Odoo", url: "https://www.odoo.com" },
                description: DEFAULT_DESCRIPTION,
                sameAs: socialLinks.filter(({ href }) => href.startsWith("http")).map(({ href }) => href),
                knowsAbout: ["JavaScript", "TypeScript", "Next.js", "React", "Odoo", "AWS", "Java", "Python", "C/C++", "Git", "GitHub", "Linux", "Web Development"],
            },
            { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL, publisher: { "@id": PERSON_ID } },
            { "@type": "ProfilePage", "@id": `${SITE_URL}/#profile`, url: SITE_URL, name: DEFAULT_TITLE, isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": PERSON_ID } },
        ],
    };

    return (
        // One gap sets the rhythm between every section.
        <div className="flex flex-col gap-12 md:gap-16">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
            <Intro />
            <Experience />
            <Work />
            <Projects />
            {/* List fields only: passing `content` would serialize every post's markdown into this page. */}
            <WritingList posts={getAllPosts().map(({ slug, title, date, description, readingMinutes }) => ({ slug, title, date, description, readingMinutes }))} />
            <GithubContributions />
            <Quote />
        </div>
    );
}
