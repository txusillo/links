"use client";

import { ExternalLink, Globe, Github, Instagram, Youtube, Linkedin, Mail } from "lucide-react";
import type { Link, IconName } from "@/data/links";

const iconMap: Record<IconName, React.ElementType> = {
  globe: Globe,
  github: Github,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
  mail: Mail,
};

interface LinkCardProps {
  link: Link;
}

export function LinkCard({ link }: LinkCardProps) {
  const { label, url, icon, sublabel } = link;
  const Icon = icon ? iconMap[icon] : null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-4 py-3 rounded-md text-sm tracking-wide w-full"
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        color: "var(--muted)",
        transition: "border-color 0.15s, color 0.15s, background-color 0.15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--green)";
        e.currentTarget.style.color = "var(--foreground)";
        e.currentTarget.style.backgroundColor = "var(--surface-hover)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.color = "var(--muted)";
        e.currentTarget.style.backgroundColor = "var(--surface)";
      }}
    >
      <span style={{ color: "var(--green)" }} aria-hidden="true">&gt;</span>

      {Icon && <Icon size={16} strokeWidth={1.5} />}

      <span className="flex-1 min-w-0 truncate">
        {label}
        {sublabel && (
          <span className="ml-2 text-xs" style={{ color: "var(--muted)" }}>
            {sublabel}
          </span>
        )}
      </span>

      <ExternalLink size={12} strokeWidth={1.5} style={{ color: "var(--border)" }} />
    </a>
  );
}
