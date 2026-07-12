import type { Metadata } from "next";
import ExperimentPage from "./ExperimentPage";

export const metadata: Metadata = {
  title: "水稻微区试验｜处理布局与施肥用量",
  description: "交互展示44个水稻微区的处理布局、试验分组及15类处理的每小区施肥用量。",
  keywords: ["水稻微区试验", "水稻田间试验", "施肥处理", "生物炭", "秸秆还田", "NPK"],
  alternates: {
    canonical: "/",
    languages: { "zh-CN": "/", en: "/en" },
  },
  openGraph: {
    title: "水稻微区试验",
    description: "44个微区、3个试验组与15类处理的交互式数字档案。",
    locale: "zh_CN",
    alternateLocale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1729, height: 910, alt: "水稻微区试验：44个微区、3个组别、15类处理" }],
  },
  twitter: { card: "summary_large_image", title: "水稻微区试验", description: "44个微区、3个试验组与15类处理的交互式数字档案。", images: ["/og.png"] },
};

export default function Home() {
  return <ExperimentPage locale="zh" />;
}
