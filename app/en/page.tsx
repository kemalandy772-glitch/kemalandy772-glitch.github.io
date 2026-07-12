import type { Metadata } from "next";
import ExperimentPage from "../ExperimentPage";

export const metadata: Metadata = {
  title: "Rice Microplot Experiment | Layout and Application Rates",
  description: "An interactive record of 44 rice microplots, three experimental groups, and per-plot fertilizer rates for 15 treatments.",
  keywords: ["rice microplot experiment", "rice field trial", "fertilizer treatment", "biochar", "straw incorporation", "NPK"],
  alternates: {
    canonical: "/en",
    languages: { "zh-CN": "/", en: "/en" },
  },
  openGraph: {
    title: "Rice Microplot Experiment",
    description: "An interactive archive of 44 microplots, three groups, and 15 treatments.",
    locale: "en_US",
    alternateLocale: "zh_CN",
    type: "website",
    images: [{ url: "/og.png", width: 1729, height: 910, alt: "Rice Microplot Experiment: 44 microplots, 3 groups, 15 treatments" }],
  },
  twitter: { card: "summary_large_image", title: "Rice Microplot Experiment", description: "An interactive archive of 44 microplots, three groups, and 15 treatments.", images: ["/og.png"] },
};

export default function EnglishHome() {
  return <ExperimentPage locale="en" />;
}
