import type { IconType } from "react-icons";
import {
  SiAnthropic,
  SiAstro,
  SiDatabricks,
  SiDocker,
  SiFastapi,
  SiFigma,
  SiGithub,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiN8N,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPytorch,
  SiReact,
  SiSinglestore,
  SiSpringboot,
  SiTrino,
} from "react-icons/si";

import { cn } from "@/lib/utils";

type TechnologyIconProps = {
  icon?: string | null;
  name: string;
  className?: string;
};

const iconMap: Record<string, IconType> = {
  SiAnthropic,
  SiAstro,
  SiDatabricks,
  SiDocker,
  SiFastapi,
  SiFigma,
  SiGithub,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiN8N,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPytorch,
  SiReact,
  SiSinglestore,
  SiSpringboot,
  SiTrino,
};

export function TechnologyIcon({
  icon,
  name,
  className,
}: TechnologyIconProps) {
  const Icon = icon ? iconMap[icon] : undefined;

  return (
    <span
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-2xl border border-surface-border bg-background/60 text-brand shadow-ai-soft",
        className,
      )}
    >
      {Icon ? (
        <Icon aria-hidden="true" className="size-5" />
      ) : (
        <span className="font-mono text-sm font-semibold">
          {name.slice(0, 1)}
        </span>
      )}
    </span>
  );
}
