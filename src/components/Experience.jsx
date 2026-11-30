"use client";
import { useState } from "react";
import { FiChevronDown, FiExternalLink } from "react-icons/fi";
import TechStack from "./TechStack";

const experiences = [
    { title: "Software Developer Engineer", company: "Odoo", period: "Jul 2025 - Present", current: true, techStack: ["JavaScript", "Python", "XML", "PSQL", "jQuery", "SCSS", "CSS"], description: [
        { text: "Built query-param form prefill with multi-form support via unique form-ids.", url: "https://github.com/odoo/odoo/pull/264921" },
        { text: "Integrated Google Maps Places API & AdvancedMarkerElement.", url: "https://github.com/odoo/odoo/pull/242765" },
        { text: "Added breadcrumb support in the website editor.", url: "https://github.com/odoo/odoo/pull/224247" },
        { text: "Multi-select dropdown options for forms.", url: "https://github.com/odoo/odoo/pull/255671" },
        { text: "Icon List snippet with FontAwesome support", url: "https://github.com/odoo/odoo/pull/225823" },
        { text: "Built number of production features for Odoo Website Builder.", url: "https://github.com/odoo/odoo/commits/master?author=rushil-b-patel" },
    ] },
    { title: "Software Developer Intern", company: "Odoo", period: "Jan 2025 - Jun 2025", current: false, techStack: ["JavaScript", "Python", "XML", "PSQL", "SCSS"], description: [
        { text: "Added a search & refresh functionality to the mail client extension of outlook.", url: "https://github.com/odoo/mail-client-extensions/pull/47" },
        { text: "Built Real Estate module end-to-end models, views, controllers, actions & PDF reports.", url: "https://github.com/odoo-dev/tutorials/commits/18.0-training-rusp" },
        { text: "Learned full Odoo stack: ORM, QWeb, XML views, access rights, server actions & OWL." },
    ] },
    { title: "Frontend Developer Intern", company: "Codentic Software", period: "May 2023 - Jun 2023", current: false, techStack: ["Next.js", "React", "Tailwind", "Bootstrap", "Git"], description: [
        { text: "Built dynamic, responsive UIs with React." },
        { text: "Identified and fixed front-end bugs for smoother UX." },
    ] },
];

export default function Experience() {
    const [expanded, setExpanded] = useState(0);
    return (
        <section id="Experience">
            <h2 className="section-title">The journey so far</h2>
            <div className="divide-y divide-dashed divide-rule">
                {experiences.map((exp, index) => {
                    const isOpen = expanded === index;
                    return (
                        <div key={index}>
                            <button onClick={() => setExpanded(isOpen ? null : index)} aria-expanded={isOpen} className="w-full text-left cursor-pointer py-4">
                                <div className="flex items-center gap-2 mb-0.5">
                                    <p className="font-medium text-app-primary">{exp.company}</p>
                                    {exp.current && <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-saffron" /></span>}
                                </div>
                                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                                    <h3 className="text-base font-medium text-app-secondary leading-snug">{exp.title}</h3>
                                    <div className="flex items-center gap-2 shrink-0 sm:ml-4">
                                        <span className="text-xs text-app-muted font-mono">{exp.period}</span>
                                        <FiChevronDown className={`text-app-muted transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} size={14} />
                                    </div>
                                </div>
                            </button>
                            <div className="grid transition-[grid-template-rows] duration-500 ease-in-out" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                                <div className="overflow-hidden">
                                    <div className="pb-4">
                                        <ul className="space-y-2 mb-4">
                                            {exp.description.map((item, i) => {
                                                return (
                                                    <li key={i} className="flex gap-2 text-sm text-app-muted leading-relaxed group/item">
                                                        <span className="mt-2.5 w-1 h-1 rounded-full bg-(--text-muted) shrink-0" />
                                                        {item.url ? (
                                                            <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-app-primary transition-colors">
                                                                {item.text}
                                                                <FiExternalLink className="opacity-60 group-hover/item:opacity-100 transition-opacity shrink-0" size={12} />
                                                            </a>
                                                        ) : item.text}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                        <TechStack items={exp.techStack} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
