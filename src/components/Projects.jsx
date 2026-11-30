import Link from "next/link";
import { FiExternalLink, FiBookOpen, FiGithub } from "react-icons/fi";
import TechStack from "./TechStack";

const projectsList = [
    { title: "BuildFlow", description: "Build & deploy vite/react apps end-to-end with isolated upload and deploy servers.", techStack: ["Node.js", "Cloudflare", "Redis"], liveLink: "https://buildflow.rushilpatel.tech", codeLink: "https://github.com/rushil-b-patel/Build-Flow" },
    { title: "Tracerate", description: "CLI tool - speed, ping, jitter, bufferbloat, latency & DNS info in one shot.", techStack: ["Python", "Pytest"], liveLink: "https://pypi.org/project/tracerate", codeLink: "https://github.com/rushil-b-patel/tracerate", writingLink: "/writing/tracerate" },
    { title: "Whisper", description: "Anonymous discussion platform for students to share opinions privately.", techStack: ["React", "Node.js", "MongoDB", "Tailwind"], liveLink: "https://whisper.rushilpatel.tech/", codeLink: "https://github.com/rushil-b-patel/Whisper" },
    { title: "ChatGPT Prompt Indexer", description: "Browser extension to index & search your ChatGPT prompts.", techStack: ["JavaScript", "CSS", "HTML"], liveLink: null, codeLink: "https://github.com/rushil-b-patel/chatGPT-prompt-indexer" },
];

export default function Projects() {
    return (
        <section id="Projects">
            <h2 className="section-title">Side Quests</h2>
            <div className="divide-y divide-dashed divide-rule">
                {projectsList.map((project, index) => (
                    <div key={index} className="py-4">
                        <div className="flex items-baseline justify-between gap-4 mb-3">
                            {/* Inline so the description sits beside the title; wraps under it on narrow screens. */}
                            <div className="min-w-0 text-sm text-app-muted leading-relaxed">
                                <h3 className="inline mr-1.5 text-base font-medium text-app-primary">{project.title}</h3>{" "}
                                {project.description}
                            </div>
                            <div className="flex items-center gap-3 shrink-0 text-app-muted">
                                {project.writingLink && <Link href={project.writingLink} className="link-app -m-1 p-1" title="Read the write-up" aria-label={`Read the ${project.title} write-up`}><FiBookOpen size={15} /></Link>}
                                {project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="link-app -m-1 p-1" aria-label={`${project.title} live`}><FiExternalLink size={15} /></a>}
                                {project.codeLink && <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="link-app -m-1 p-1" aria-label={`${project.title} source`}><FiGithub size={15} /></a>}
                            </div>
                        </div>
                        <TechStack items={project.techStack} />
                    </div>
                ))}
            </div>
        </section>
    );
}
