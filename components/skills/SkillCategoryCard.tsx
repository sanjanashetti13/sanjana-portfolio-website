import { SkillItemIcon } from "./SkillIcons";

interface SkillItem {
  name: string;
  icon: string;
}

interface SkillCategoryCardProps {
  category: string;
  items: SkillItem[];
  className?: string;
}

export function SkillCategoryCard({
  category,
  items,
  className = "",
}: SkillCategoryCardProps) {
  return (
    <article className={`skill-group ${className}`.trim()}>
      <header className="skill-group__header">
        <h3 className="skill-group__title">{category}</h3>
      </header>
      <ul className="skill-group__list">
        {items.map((item) => (
          <li key={item.name}>
            <span className="skill-pill">
              <SkillItemIcon name={item.icon} />
              <span className="skill-pill__label">{item.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
