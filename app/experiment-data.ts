export type Group = "I" | "II" | "III";
export type Zone = "west" | "east";

export type FertilizerDose = {
  ureaBase: number;
  ureaTopdress: number;
  superphosphateBase: number;
  potassiumChlorideBase: number;
  biochar: number;
  straw: number;
  pigManure: number;
};

export type Treatment = FertilizerDose & {
  code: string;
  nameZh: string;
  nameEn: string;
};

export type Plot = {
  id: string;
  row: number;
  column: number;
  zone: Zone;
  group: Group;
  code: string;
  treatmentCode: string;
  tags: string[];
};

const treatmentRows: Treatment[] = [
  { code: "CK", nameZh: "不施肥对照", nameEn: "Unfertilized control", ureaBase: 0, ureaTopdress: 0, superphosphateBase: 0, potassiumChlorideBase: 0, biochar: 0, straw: 0, pigManure: 0 },
  { code: "N", nameZh: "氮肥处理", nameEn: "Nitrogen treatment", ureaBase: 51.8, ureaTopdress: 51.8, superphosphateBase: 0, potassiumChlorideBase: 0, biochar: 0, straw: 0, pigManure: 0 },
  { code: "NP", nameZh: "氮磷处理", nameEn: "Nitrogen + phosphorus", ureaBase: 51.8, ureaTopdress: 51.8, superphosphateBase: 200, potassiumChlorideBase: 0, biochar: 0, straw: 0, pigManure: 0 },
  { code: "NK", nameZh: "氮钾处理", nameEn: "Nitrogen + potassium", ureaBase: 51.8, ureaTopdress: 51.8, superphosphateBase: 0, potassiumChlorideBase: 40.6, biochar: 0, straw: 0, pigManure: 0 },
  { code: "PK", nameZh: "磷钾处理", nameEn: "Phosphorus + potassium", ureaBase: 0, ureaTopdress: 0, superphosphateBase: 200, potassiumChlorideBase: 40.6, biochar: 0, straw: 0, pigManure: 0 },
  { code: "NPK", nameZh: "氮磷钾处理", nameEn: "Nitrogen + phosphorus + potassium", ureaBase: 51.8, ureaTopdress: 51.8, superphosphateBase: 200, potassiumChlorideBase: 40.6, biochar: 0, straw: 0, pigManure: 0 },
  { code: "C1", nameZh: "生物炭一级处理", nameEn: "Biochar level 1", ureaBase: 0, ureaTopdress: 0, superphosphateBase: 0, potassiumChlorideBase: 0, biochar: 321, straw: 0, pigManure: 0 },
  { code: "C2", nameZh: "生物炭二级处理", nameEn: "Biochar level 2", ureaBase: 0, ureaTopdress: 0, superphosphateBase: 0, potassiumChlorideBase: 0, biochar: 642, straw: 0, pigManure: 0 },
  { code: "S1", nameZh: "秸秆一级处理", nameEn: "Straw level 1", ureaBase: 0, ureaTopdress: 0, superphosphateBase: 0, potassiumChlorideBase: 0, biochar: 0, straw: 963, pigManure: 0 },
  { code: "S2", nameZh: "秸秆二级处理", nameEn: "Straw level 2", ureaBase: 0, ureaTopdress: 0, superphosphateBase: 0, potassiumChlorideBase: 0, biochar: 0, straw: 1926, pigManure: 0 },
  { code: "C1NPK", nameZh: "生物炭一级配施 NPK", nameEn: "Biochar level 1 + NPK", ureaBase: 46.8, ureaTopdress: 51.8, superphosphateBase: 178.6, potassiumChlorideBase: 30.7, biochar: 321, straw: 0, pigManure: 0 },
  { code: "C2NPK", nameZh: "生物炭二级配施 NPK", nameEn: "Biochar level 2 + NPK", ureaBase: 41.9, ureaTopdress: 51.8, superphosphateBase: 157.3, potassiumChlorideBase: 20.7, biochar: 642, straw: 0, pigManure: 0 },
  { code: "S1NPK", nameZh: "秸秆一级配施 NPK", nameEn: "Straw level 1 + NPK", ureaBase: 35.0, ureaTopdress: 51.8, superphosphateBase: 174.5, potassiumChlorideBase: 24.8, biochar: 0, straw: 963, pigManure: 0 },
  { code: "S2NPK", nameZh: "秸秆二级配施 NPK", nameEn: "Straw level 2 + NPK", ureaBase: 18.1, ureaTopdress: 51.8, superphosphateBase: 149.0, potassiumChlorideBase: 9.0, biochar: 0, straw: 1926, pigManure: 0 },
  { code: "M1NPK", nameZh: "猪粪一级配施 NPK", nameEn: "Pig manure level 1 + NPK", ureaBase: 10.0, ureaTopdress: 51.8, superphosphateBase: 135.0, potassiumChlorideBase: 10.0, biochar: 0, straw: 0, pigManure: 1575 },
];

export const treatments = treatmentRows;
export const treatmentByCode = Object.fromEntries(
  treatments.map((treatment) => [treatment.code, treatment]),
) as Record<string, Treatment>;

const layout = [
  ["I-NK", "I-NPK", "II-CK", "II-S1NPK"],
  ["I-PK", "I-C1NPK", "II-N", "II-S1"],
  ["I-CK", "I-C1", "II-NP", "II-NPK"],
  ["I-NP", "I-S1NPK", "II-NK", "II-C1NPK"],
  ["I-N", "I-S1", "II-PK", "II-C1"],
  ["III-NP", "III-PK", "II-C2", "I-C2NPK"],
  ["III-NPK", "I-M1NPK", "II-C2NPK", "I-S2"],
  ["III-S1NPK", "III-S1", "II-S2NPK", "I-C2"],
  ["III-C1", "III-CK", "II-S2", "I-S2NPK"],
  ["III-C1NPK", "III-N", "III-C2", "III-C2NPK"],
  ["III-M1NPK", "III-NK", "III-S2NPK", "III-S2"],
] as const;

function tagsFor(code: string) {
  const tags = ["ALL"];
  for (const key of ["N", "P", "K", "M", "C", "S"]) {
    if (code.includes(key)) tags.push(key);
  }
  for (const key of ["C1", "C2", "S1", "S2"]) {
    if (code.includes(key)) tags.push(key);
  }
  return tags;
}

export const plots: Plot[] = layout.flatMap((row, rowIndex) =>
  row.map((code, columnIndex) => {
    const separator = code.indexOf("-");
    const group = code.slice(0, separator) as Group;
    const treatmentCode = code.slice(separator + 1);
    const column = columnIndex + 1;
    return {
      id: `plot-r${rowIndex + 1}-c${column}`,
      row: rowIndex + 1,
      column,
      zone: column <= 2 ? "west" : "east",
      group,
      code,
      treatmentCode,
      tags: tagsFor(treatmentCode),
    };
  }),
);

export const dataQuality = {
  plotCount: plots.length,
  groupCounts: plots.reduce<Record<Group, number>>(
    (counts, plot) => ({ ...counts, [plot.group]: counts[plot.group] + 1 }),
    { I: 0, II: 0, III: 0 },
  ),
  treatmentCount: treatments.length,
};
