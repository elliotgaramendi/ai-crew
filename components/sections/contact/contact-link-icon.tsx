import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

type ContactLinkIconProps = {
  label: string;
};

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: Mail,
  mail: Mail,
};

export function ContactLinkIcon({ label }: ContactLinkIconProps) {
  const Icon = iconMap[label.toLowerCase() as keyof typeof iconMap] ?? Mail;

  return <Icon aria-hidden="true" className="size-4" />;
}
