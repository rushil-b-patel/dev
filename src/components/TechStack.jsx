// Shared by "The journey so far" and "Side Quests" so both stacks look the same.
export default function TechStack({ items }) {
    return (
        <div className="flex flex-wrap gap-1.5">
            {items.map((tech) => <span key={tech} className="px-2 py-0.5 text-xs font-medium bg-surface text-app-secondary rounded-md border border-rule">{tech}</span>)}
        </div>
    );
}
