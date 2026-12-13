import {
  Code2,
  Cpu,
  Database,
  Layers,
} from "lucide-react";

const skillLogos: Record<string, string> = {
  cpp: "/logos/skills/cpp.svg",
  java: "/logos/skills/java.svg",
  oop: "/logos/skills/oop.svg",
  ml: "/logos/skills/ml.svg",
  genai: "/logos/skills/genai.svg",
  agents: "/logos/skills/agents.svg",
  api: "/logos/skills/api.svg",
  postman: "/logos/skills/postman.svg",
  rag: "/logos/skills/rag.svg",
  git: "/logos/skills/git.svg",
  github: "/logos/skills/github.svg",
  docker: "/logos/skills/docker.svg",
  mysql: "/logos/skills/mysql.svg",
  databricks: "/logos/skills/databricks.svg",
};

export function SkillCategoryIcon({ name }: { name: string }) {
  const iconProps = { size: 18, strokeWidth: 2.1 };

  switch (name) {
    case "code":
      return <Code2 {...iconProps} />;
    case "ai":
      return <Cpu {...iconProps} />;
    case "layers":
      return <Layers {...iconProps} />;
    case "tools":
      return <Code2 {...iconProps} />;
    case "data":
      return <Database {...iconProps} />;
    default:
      return <Code2 {...iconProps} />;
  }
}

export function SkillItemIcon({ name }: { name: string }) {
  const src = skillLogos[name];
  if (!src) return null;

  return (
    <span className={`skill-mark skill-mark--${name}`} aria-hidden="true">
      <img src={src} alt="" width="24" height="24" />
    </span>
  );
}
