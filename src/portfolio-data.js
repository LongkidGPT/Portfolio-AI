import { activeVariant } from "./variants/active.js";

export function resolveProjectArtwork(
  project,
  { canHover, hoverRequested },
) {
  if (canHover === null) {
    return {
      defaultSrc: undefined,
      hoverSrc: undefined,
    };
  }

  if (!canHover) {
    return {
      defaultSrc: undefined,
      hoverSrc: project.hoverImage,
    };
  }

  return {
    defaultSrc: project.defaultImage,
    hoverSrc: hoverRequested ? project.hoverImage : undefined,
  };
}

// 共享部分：图片、比例、id 等（各变体通用；会变的标题/描述放在 variants/<岗>.js）
const projectBase = {
  brand: {
    id: "brand",
    caseId: "brand",
    defaultImage: "/assets/work-brand-default.webp",
    hoverImage: "/assets/work-brand-hover.webp",
    artworkRatio: "3600 / 1860",
    temporaryArtworkRatio: "3600 / 1246",
  },
  marketing: {
    id: "marketing",
    caseId: "marketing",
    defaultImage: "/assets/work-marketing-default.webp",
    hoverImage: "/assets/work-marketing-hover.webp",
    artworkRatio: "1748 / 1602",
    temporaryArtworkRatio: "1748 / 929",
  },
  system: {
    id: "system",
    caseId: "system",
    defaultImage: "/assets/work-system-default.webp",
    hoverImage: "/assets/work-system-hover.webp",
    artworkRatio: "1748 / 1602",
    temporaryArtworkRatio: "1748 / 929",
  },
};

// 按当前变体的顺序 + 内容组合出 projects；宽卡由变体的 featured 决定
export const projects = activeVariant.projectOrder.map((id) => {
  const isFeatured = id === activeVariant.featured;
  const className = isFeatured ? "project-card--wide" : "";
  return {
    ...projectBase[id],
    ...activeVariant.projectContent[id],
    className,
  };
});

// 变体控制的文案（供 HeroSection / ContactSection 使用）
export const heroSubtitle = activeVariant.heroSubtitle;
export const footerTagline = activeVariant.footerTagline;
export const workIntro =
  activeVariant.workIntro ??
  "以三个代表项目，呈现从业务拆解到全渠道落地的架构与闭环能力";

export const experience = [
  {
    company: "安克创新 Anker Innovations",
    role: "资深视觉设计师",
    period: "2023 – 2026",
  },
  {
    company: "林氏家居 Linsy",
    role: "创意设计主管",
    period: "2021 – 2023",
  },
  {
    company: "熠思霆创意 Extend",
    role: "创意设计组长",
    period: "2019 – 2020",
  },
];
