import { useRef } from "react";
import { skills } from "@/data/content";
import { SkillCategoryCard } from "@/components/skills/SkillCategoryCard";
import { SkillsLaptopReveal } from "@/components/skills/SkillsLaptopReveal";

const categoryClass: Record<string, string> = {
  "Programming & Core": "skill-group--core",
  "AI / ML": "skill-group--ai",
  "Development & APIs": "skill-group--dev",
  "Tools & DevOps": "skill-group--tools",
  "Data & Cloud": "skill-group--data",
};

const leadingCategories = new Set(["Programming & Core", "AI / ML"]);

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const leading = skills.filter((group) => leadingCategories.has(group.category));
  const trailing = skills.filter((group) => !leadingCategories.has(group.category));

  return (
    <section id="skills" ref={sectionRef} className="skills-section">
      <div className="skills-scroll-track">
        <div className="skills-sticky scroll-section-sticky">
          <div className="skills-layout">
            <header className="skills-header skills-header--scroll">
              <div className="skills-header-copy">
                <h2 className="skills-title skills-title--scroll">My Skills</h2>
              </div>
            </header>

            <div className="skills-board">
              {leading.map((group) => (
                <SkillCategoryCard
                  key={group.category}
                  category={group.category}
                  items={group.items}
                  className={categoryClass[group.category]}
                />
              ))}

              <div className="skills-board__laptop">
                <SkillsLaptopReveal sectionRef={sectionRef} />
              </div>

              {trailing.map((group) => (
                <SkillCategoryCard
                  key={group.category}
                  category={group.category}
                  items={group.items}
                  className={categoryClass[group.category]}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
