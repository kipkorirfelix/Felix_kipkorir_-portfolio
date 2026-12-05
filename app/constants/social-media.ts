import type { StaticImageData } from "next/image";
import githubBadge from "../../public/img/social_media/github-badge.svg";
import linkedinBadge from "../../public/img/social_media/linkedin-badge.svg";
import mailBadge from "../../public/img/social_media/mail-badge.svg";

export type SocialKind = "git" | "linkedin" | "mail";

export interface SocialMediaItem {
  num: number;
  kind: SocialKind;
  svgSrc: StaticImageData;
  href: string;
  download?: boolean;
}

export const SOCIAL_MEDIA_ITEMS: SocialMediaItem[] = [
  {
    num: 1,
    kind: "git",
    svgSrc: githubBadge,
    href: "https://github.com/kipkorirfelix",
  },
  {
    num: 2,
    kind: "linkedin",
    svgSrc: linkedinBadge,
    href: "tel:+254797751084",
  },
  {
    num: 3,
    kind: "mail",
    svgSrc: mailBadge,
    href: "mailto:Felixtyler530@gmail.com",
  },
];

export const PORTFOLIO_LINKS = {
  website: "https://felix-kipkorir-portfolio.vercel.app",
  cv: "/FELIX_KIPKORIR_CV.pdf",
  github: "https://github.com/kipkorirfelix",
  email: "mailto:Felixtyler530@gmail.com",
  phone: "tel:+254797751084",
};
