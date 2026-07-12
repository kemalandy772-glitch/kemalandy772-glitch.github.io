# 水稻微区试验 | Rice Microplot Experiment

中英双语科研展示网站，用于呈现 44 个水稻微区的空间布局、3 个试验组别，以及 15 类处理的每小区施肥用量。

## 在线访问

- GitHub Pages: <https://kemalandy772-glitch.github.io/>
- 中文主页: `/`
- English page: `/en/`

## 主要功能

- 4 列 × 11 行微区布局与中央通道重绘
- 按 I、II、III 组及 N/P/K/M/C/S 处理代码筛选
- 点击地块查看处理内容和施肥投入
- 中英双语内容与移动端适配
- 搜索引擎元信息、`robots.txt`、站点地图和分享预览图

## 数据说明

布局依据原始水稻微区处理安排图转录；施肥数值依据《水稻微区各小区施肥用量表》录入。公开版本不包含人员、单位、地点和日期信息。

## 本地运行

需要 Node.js `>=22.13.0`。

```bash
npm install
npm run dev
npm run build
npm run export:static
```

`npm run export:static` 会在 `static-site/` 中生成可直接发布到 GitHub Pages 的静态版本。
