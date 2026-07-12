"use client";

import { useMemo, useState } from "react";
import {
  plots,
  treatmentByCode,
  treatments,
  type FertilizerDose,
  type Group,
  type Plot,
} from "./experiment-data";

type Locale = "zh" | "en";
type GroupFilter = "ALL" | Group;

const copy = {
  zh: {
    lang: "zh-CN",
    navOverview: "试验概览",
    navLayout: "微区布局",
    navTreatments: "施肥用量",
    switchLabel: "English",
    switchHref: "/en",
    eyebrow: "水稻田间试验 · 数字化档案",
    titleLine1: "一块稻田，",
    titleLine2: "四十四种精确坐标。",
    intro: "以可交互的空间布局呈现水稻微区处理安排，并将每小区施肥投入与地块位置一一对应。",
    explore: "查看微区布局",
    viewDoses: "查看施肥用量",
    verified: "资料已核对",
    verifiedText: "布局依据原始处理安排图重绘；施肥用量来自项目原始用量表。",
    stats: [
      ["44", "独立微区"],
      ["3", "处理组别"],
      ["15", "处理类型"],
      ["2", "试验区域"],
    ],
    overviewKicker: "EXPERIMENT AT A GLANCE",
    overviewTitle: "从空间安排到投入细节",
    overviewBody: "本页将试验分布与处理用量置于同一数据结构中。选择任一微区，即可查看其组别、方位、处理代码与对应的每小区施肥投入。",
    overviewCards: [
      ["空间可追溯", "每个处理对应唯一的行列编号，保留北向与东向关系。"],
      ["处理可筛选", "按 I、II、III 组或 N/P/K/M/C/S 代码快速定位。"],
      ["投入可核对", "尿素、磷肥、钾肥及有机物料均以 g/小区展示。"],
    ],
    layoutKicker: "INTERACTIVE FIELD MAP",
    layoutTitle: "水稻微区分布",
    layoutBody: "筛选只会弱化不匹配地块，不改变原始空间位置。点击任一微区查看详情。",
    groupLabel: "处理组别",
    codeLabel: "代码筛选",
    all: "全部",
    matched: "匹配微区",
    west: "西侧试验区",
    east: "东侧试验区",
    centralAisle: "中央通道",
    north: "北",
    eastMark: "东",
    plotDetails: "微区详情",
    group: "组别",
    position: "位置",
    zone: "区域",
    rowColumn: (row: number, column: number) => `第 ${row} 行 · 第 ${column} 列`,
    doseTitle: "每小区施肥投入",
    noInput: "该处理各项投入均为 0",
    unit: "g/小区",
    filterHint: "当前筛选",
    treatmentsKicker: "FERTILIZER SCHEDULE",
    treatmentsTitle: "15 类处理施肥用量",
    treatmentsBody: "所有数值均按每个微区计。基肥与追肥分别列示；0 表示该处理不投入对应材料。",
    treatment: "处理",
    meaning: "处理内容",
    ureaBase: "尿素（基肥）",
    ureaTopdress: "尿素（追肥）",
    superphosphateBase: "过磷酸钙（基肥）",
    potassiumChlorideBase: "氯化钾（基肥）",
    biochar: "生物炭",
    straw: "秸秆",
    pigManure: "猪粪",
    sourceTitle: "数据说明",
    sourceBody: "微区布局依据原始处理安排图人工转录并重绘；施肥数值依据《水稻微区各小区施肥用量表》录入。为保护隐私，本公开版本不展示人员、单位、地点和日期信息。",
    codeNote: "代码说明",
    codeBody: "C₁/C₂ 表示两级生物炭投入，S₁/S₂ 表示两级秸秆投入，M₁NPK 为猪粪配施 NPK。I、II、III 为试验分组标识。",
    footer: "水稻微区试验数字展示",
    footerNote: "公开版 · 科研事实优先",
  },
  en: {
    lang: "en",
    navOverview: "Overview",
    navLayout: "Field map",
    navTreatments: "Application rates",
    switchLabel: "中文",
    switchHref: "/",
    eyebrow: "RICE FIELD EXPERIMENT · DIGITAL RECORD",
    titleLine1: "One rice field.",
    titleLine2: "Forty-four exact coordinates.",
    intro: "An interactive record linking the spatial arrangement of rice microplots to the fertilizer inputs applied to every plot.",
    explore: "Explore the field map",
    viewDoses: "View application rates",
    verified: "Source-checked",
    verifiedText: "The layout is redrawn from the original arrangement; application rates come from the project source table.",
    stats: [
      ["44", "microplots"],
      ["3", "treatment groups"],
      ["15", "treatment types"],
      ["2", "field zones"],
    ],
    overviewKicker: "EXPERIMENT AT A GLANCE",
    overviewTitle: "From spatial design to input detail",
    overviewBody: "The field arrangement and treatment rates share one data model. Select a microplot to see its group, coordinates, treatment code, and per-plot fertilizer inputs.",
    overviewCards: [
      ["Spatially traceable", "Every treatment has a unique row and column while preserving north–east orientation."],
      ["Fast filtering", "Locate plots by groups I–III or N/P/K/M/C/S treatment markers."],
      ["Auditable inputs", "Urea, P and K fertilizers, and organic materials are reported in g per plot."],
    ],
    layoutKicker: "INTERACTIVE FIELD MAP",
    layoutTitle: "Rice microplot layout",
    layoutBody: "Filters dim non-matching plots without changing their original positions. Select any plot for details.",
    groupLabel: "Treatment group",
    codeLabel: "Code filter",
    all: "All",
    matched: "matching plots",
    west: "West experimental zone",
    east: "East experimental zone",
    centralAisle: "Central aisle",
    north: "North",
    eastMark: "East",
    plotDetails: "Plot details",
    group: "Group",
    position: "Position",
    zone: "Zone",
    rowColumn: (row: number, column: number) => `Row ${row} · Column ${column}`,
    doseTitle: "Inputs per plot",
    noInput: "All listed inputs are zero for this treatment",
    unit: "g/plot",
    filterHint: "Current filter",
    treatmentsKicker: "FERTILIZER SCHEDULE",
    treatmentsTitle: "Application rates for 15 treatments",
    treatmentsBody: "All values are reported per microplot. Basal and topdressing inputs are separated; zero means that the material is not applied.",
    treatment: "Treatment",
    meaning: "Treatment detail",
    ureaBase: "Urea (basal)",
    ureaTopdress: "Urea (topdress)",
    superphosphateBase: "Superphosphate (basal)",
    potassiumChlorideBase: "Potassium chloride (basal)",
    biochar: "Biochar",
    straw: "Straw",
    pigManure: "Pig manure",
    sourceTitle: "Data provenance",
    sourceBody: "The spatial layout was manually transcribed and redrawn from the original field arrangement. Application rates were entered from the source fertilizer table. Names, affiliations, location, and dates are intentionally excluded from this public edition.",
    codeNote: "Reading the codes",
    codeBody: "C₁/C₂ denote two biochar levels, S₁/S₂ two straw levels, and M₁NPK pig manure combined with NPK. I, II, and III identify experimental groups.",
    footer: "Rice Microplot Experiment",
    footerNote: "Public edition · Research facts first",
  },
} as const;

const doseKeys: Array<keyof FertilizerDose> = [
  "ureaBase",
  "ureaTopdress",
  "superphosphateBase",
  "potassiumChlorideBase",
  "biochar",
  "straw",
  "pigManure",
];

const groupFilters: GroupFilter[] = ["ALL", "I", "II", "III"];
const codeFilters = ["ALL", "N", "P", "K", "M", "C", "C1", "C2", "S", "S1", "S2"];
const rows = Array.from({ length: 11 }, (_, index) => index + 1);

function displayCode(code: string) {
  return code.replaceAll("1", "₁").replaceAll("2", "₂");
}

function PlotButton({
  plot,
  selected,
  matched,
  locale,
  onSelect,
}: {
  plot: Plot;
  selected: boolean;
  matched: boolean;
  locale: Locale;
  onSelect: (plot: Plot) => void;
}) {
  const label = locale === "zh"
    ? `${displayCode(plot.code)}，第${plot.row}行第${plot.column}列`
    : `${displayCode(plot.code)}, row ${plot.row}, column ${plot.column}`;

  return (
    <button
      type="button"
      className={`plot-card group-${plot.group.toLowerCase()} ${selected ? "is-selected" : ""} ${matched ? "" : "is-muted"}`}
      aria-label={label}
      aria-pressed={selected}
      onClick={() => onSelect(plot)}
      data-plot-id={plot.id}
    >
      <span className="plot-row-index">{String(plot.row).padStart(2, "0")}</span>
      <strong>{displayCode(plot.code)}</strong>
      <span className="plot-group-mark">G{plot.group}</span>
    </button>
  );
}

export default function ExperimentPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [activeGroup, setActiveGroup] = useState<GroupFilter>("ALL");
  const [activeCode, setActiveCode] = useState("ALL");
  const [selectedId, setSelectedId] = useState(plots[0].id);

  const selectedPlot = plots.find((plot) => plot.id === selectedId) ?? plots[0];
  const selectedTreatment = treatmentByCode[selectedPlot.treatmentCode];
  const matchedIds = useMemo(
    () => new Set(
      plots
        .filter((plot) => activeGroup === "ALL" || plot.group === activeGroup)
        .filter((plot) => activeCode === "ALL" || plot.tags.includes(activeCode))
        .map((plot) => plot.id),
    ),
    [activeCode, activeGroup],
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: locale === "zh" ? "水稻微区试验" : "Rice Microplot Experiment",
        inLanguage: locale === "zh" ? "zh-CN" : "en",
        description: t.intro,
      },
      {
        "@type": "WebPage",
        name: locale === "zh" ? "水稻微区试验处理布局与施肥用量" : "Rice microplot layout and fertilizer application rates",
        description: t.intro,
        about: {
          "@type": "Thing",
          name: locale === "zh" ? "水稻微区田间试验" : "Rice microplot field experiment",
        },
      },
    ],
  };

  return (
    <main lang={t.lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="site-header">
        <a className="brand" href={locale === "zh" ? "/" : "/en"} aria-label={t.footer}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span><strong>{locale === "zh" ? "水稻微区" : "RICE MICROPLOTS"}</strong><small>{locale === "zh" ? "试验数字档案" : "EXPERIMENT ARCHIVE"}</small></span>
        </a>
        <nav aria-label={locale === "zh" ? "主导航" : "Primary navigation"}>
          <a href="#overview">{t.navOverview}</a>
          <a href="#layout">{t.navLayout}</a>
          <a href="#treatments">{t.navTreatments}</a>
        </nav>
        <a className="language-link" href={t.switchHref} lang={locale === "zh" ? "en" : "zh-CN"}>{t.switchLabel}<span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-field" aria-hidden="true">
          {Array.from({ length: 24 }, (_, index) => <span key={index} />)}
        </div>
        <div className="hero-copy">
          <p className="eyebrow"><span />{t.eyebrow}</p>
          <h1 id="hero-title"><span>{t.titleLine1}</span>{t.titleLine2}</h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="primary-action" href="#layout">{t.explore}<span aria-hidden="true">↓</span></a>
            <a className="text-action" href="#treatments">{t.viewDoses}<span aria-hidden="true">→</span></a>
          </div>
          <div className="source-check"><span aria-hidden="true">✓</span><p><strong>{t.verified}</strong>{t.verifiedText}</p></div>
        </div>
        <div className="hero-index" aria-hidden="true"><span>FIELD / 01</span><strong>44</strong><small>MICROPLOTS</small></div>
      </section>

      <section className="stat-strip" aria-label={locale === "zh" ? "试验统计" : "Experiment statistics"}>
        {t.stats.map(([value, label], index) => <div key={label}><small>0{index + 1}</small><strong>{value}</strong><span>{label}</span></div>)}
      </section>

      <section className="overview section-shell" id="overview">
        <div className="section-heading">
          <p className="section-kicker">{t.overviewKicker}</p>
          <h2>{t.overviewTitle}</h2>
          <p>{t.overviewBody}</p>
        </div>
        <div className="overview-grid">
          {t.overviewCards.map(([title, body], index) => (
            <article key={title}>
              <span className="card-number">0{index + 1}</span>
              <div className="mini-field" aria-hidden="true"><i /><i /><i /><i /></div>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="map-section" id="layout">
        <div className="section-shell map-shell">
          <div className="section-heading map-heading">
            <div>
              <p className="section-kicker">{t.layoutKicker}</p>
              <h2>{t.layoutTitle}</h2>
            </div>
            <p>{t.layoutBody}</p>
          </div>

          <div className="filter-panel" aria-label={locale === "zh" ? "微区筛选" : "Plot filters"}>
            <div className="filter-set">
              <span className="filter-title">{t.groupLabel}</span>
              <div className="filter-buttons">
                {groupFilters.map((group) => (
                  <button key={group} type="button" aria-pressed={activeGroup === group} onClick={() => setActiveGroup(group)}>
                    {group === "ALL" ? t.all : group}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-set filter-set-wide">
              <span className="filter-title">{t.codeLabel}</span>
              <div className="filter-buttons code-buttons">
                {codeFilters.map((code) => (
                  <button key={code} type="button" aria-pressed={activeCode === code} onClick={() => setActiveCode(code)}>
                    {code === "ALL" ? t.all : displayCode(code)}
                  </button>
                ))}
              </div>
            </div>
            <div className="match-count" aria-live="polite"><strong>{matchedIds.size}</strong><span>{t.matched}</span></div>
          </div>

          <div className="map-workspace">
            <div className="field-map-scroll">
              <div className="field-map" role="group" aria-label={t.layoutTitle}>
                <div className="orientation" aria-hidden="true"><span>↑ {t.north}</span><span>→ {t.eastMark}</span></div>
                <div className="zone-headings"><strong>{t.west}</strong><span>{t.centralAisle}</span><strong>{t.east}</strong></div>
                <div className="plot-grid">
                  {rows.map((row) => {
                    const rowPlots = plots.filter((plot) => plot.row === row);
                    return (
                      <div className="plot-row" key={row}>
                        <PlotButton plot={rowPlots[0]} selected={selectedId === rowPlots[0].id} matched={matchedIds.has(rowPlots[0].id)} locale={locale} onSelect={(plot) => setSelectedId(plot.id)} />
                        <PlotButton plot={rowPlots[1]} selected={selectedId === rowPlots[1].id} matched={matchedIds.has(rowPlots[1].id)} locale={locale} onSelect={(plot) => setSelectedId(plot.id)} />
                        <div className="aisle" aria-hidden="true"><span>{String(row).padStart(2, "0")}</span></div>
                        <PlotButton plot={rowPlots[2]} selected={selectedId === rowPlots[2].id} matched={matchedIds.has(rowPlots[2].id)} locale={locale} onSelect={(plot) => setSelectedId(plot.id)} />
                        <PlotButton plot={rowPlots[3]} selected={selectedId === rowPlots[3].id} matched={matchedIds.has(rowPlots[3].id)} locale={locale} onSelect={(plot) => setSelectedId(plot.id)} />
                      </div>
                    );
                  })}
                </div>
                <div className="group-legend" aria-label={locale === "zh" ? "组别图例" : "Group legend"}>
                  {(["I", "II", "III"] as Group[]).map((group) => <span key={group} className={`legend-${group.toLowerCase()}`}><i />Group {group}</span>)}
                </div>
              </div>
            </div>

            <aside className={`plot-detail detail-${selectedPlot.group.toLowerCase()}`} aria-live="polite">
              <div className="detail-topline"><span>{t.plotDetails}</span><small>{selectedPlot.id.replace("plot-", "").toUpperCase()}</small></div>
              <div className="detail-code"><span>GROUP {selectedPlot.group}</span><strong>{displayCode(selectedPlot.code)}</strong><p>{locale === "zh" ? selectedTreatment.nameZh : selectedTreatment.nameEn}</p></div>
              <dl className="detail-facts">
                <div><dt>{t.group}</dt><dd>{selectedPlot.group}</dd></div>
                <div><dt>{t.position}</dt><dd>{t.rowColumn(selectedPlot.row, selectedPlot.column)}</dd></div>
                <div><dt>{t.zone}</dt><dd>{selectedPlot.zone === "west" ? t.west : t.east}</dd></div>
              </dl>
              <div className="dose-list">
                <h3>{t.doseTitle}<span>{t.unit}</span></h3>
                {doseKeys.some((key) => selectedTreatment[key] > 0) ? doseKeys.filter((key) => selectedTreatment[key] > 0).map((key) => (
                  <div key={key}><span>{t[key]}</span><strong>{selectedTreatment[key].toFixed(1).replace(".0", "")}</strong></div>
                )) : <p className="zero-note">{t.noInput}</p>}
              </div>
              <div className="active-filter-note"><span>{t.filterHint}</span><strong>{activeGroup === "ALL" ? t.all : `G${activeGroup}`} · {activeCode === "ALL" ? t.all : displayCode(activeCode)}</strong></div>
            </aside>
          </div>
        </div>
      </section>

      <section className="treatments section-shell" id="treatments">
        <div className="section-heading treatments-heading">
          <div><p className="section-kicker">{t.treatmentsKicker}</p><h2>{t.treatmentsTitle}</h2></div>
          <p>{t.treatmentsBody}</p>
        </div>
        <div className="table-scroll" tabIndex={0} aria-label={t.treatmentsTitle}>
          <table>
            <thead><tr><th>{t.treatment}</th><th>{t.meaning}</th>{doseKeys.map((key) => <th key={key}>{t[key]}<small>{t.unit}</small></th>)}</tr></thead>
            <tbody>
              {treatments.map((treatment) => (
                <tr key={treatment.code}>
                  <th scope="row">{displayCode(treatment.code)}</th>
                  <td>{locale === "zh" ? treatment.nameZh : treatment.nameEn}</td>
                  {doseKeys.map((key) => <td key={key} className={treatment[key] === 0 ? "is-zero" : ""}>{treatment[key].toFixed(1).replace(".0", "")}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="notes section-shell">
        <article><span aria-hidden="true">01</span><div><h2>{t.codeNote}</h2><p>{t.codeBody}</p></div></article>
        <article><span aria-hidden="true">02</span><div><h2>{t.sourceTitle}</h2><p>{t.sourceBody}</p></div></article>
      </section>

      <footer>
        <div className="footer-mark" aria-hidden="true"><i /><i /><i /></div>
        <p><strong>{t.footer}</strong><span>{t.footerNote}</span></p>
        <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} aria-label={locale === "zh" ? "返回顶部" : "Back to top"}>↑</a>
      </footer>
    </main>
  );
}
