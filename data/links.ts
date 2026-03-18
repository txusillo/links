export type IconName =
  | "globe"
  | "github"
  | "instagram"
  | "youtube"
  | "linkedin"
  | "mail";

export interface Link {
  label: string;
  url: string;
  icon?: IconName;
  sublabel?: string;
}

export const links: Link[] = [
  {
    label: "website",
    url: "https://txusillo.cl",
    icon: "globe",
    sublabel: "txusillo.cl",
  },
  {
    label: "instagram",
    url: "https://www.instagram.com/txusillo",
    icon: "instagram",
    sublabel: "@txusillo",
  },
  {
    label: "github",
    url: "https://github.com/txusillo",
    icon: "github",
    sublabel: "@txusillo",
  },
  {
    label: "youtube",
    url: "https://www.youtube.com/@txusillo9922",
    icon: "youtube",
    sublabel: "@txusillo9922",
  },
  {
    label: "linkedin",
    url: "https://www.linkedin.com/in/césar-alfonso-flores-cano-21119714/",
    icon: "linkedin",
    sublabel: "César Flores",
  },
];
