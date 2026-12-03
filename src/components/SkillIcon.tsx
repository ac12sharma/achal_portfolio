import {
  siArm, siC, siClaude, siCplusplus, siDocker, siFlask, siJavascript, siLinux, siMysql,
  siOllama, siPostgresql, siPython, siReact, siRedis, siScikitlearn, siTypescript,
} from "simple-icons";
import { Cloud, Database, FileSearch, Workflow, type LucideIcon } from "lucide-react";
import type { SkillIcon as SkillIconName } from "@/content/career";

const brands = {
  python: siPython, typescript: siTypescript, javascript: siJavascript, c: siC, cplusplus: siCplusplus,
  arm: siArm, flask: siFlask, react: siReact, postgresql: siPostgresql, mysql: siMysql, redis: siRedis,
  docker: siDocker, linux: siLinux, claude: siClaude, ollama: siOllama, scikitlearn: siScikitlearn,
} as const;

// No brand mark: generic concepts, and AWS (not in simple-icons for trademark reasons).
const generic: Record<string, LucideIcon> = { sql: Database, cicd: Workflow, aws: Cloud, rag: FileSearch };

const SkillIcon = ({ name, size = 16 }: { name: SkillIconName; size?: number }) => {
  const Generic = generic[name];
  if (Generic) return <Generic size={size} aria-hidden="true" className="shrink-0" />;
  const icon = brands[name as keyof typeof brands];
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" className="shrink-0">
      <path d={icon.path} fill="currentColor" />
    </svg>
  );
};

export default SkillIcon;
