# HAOBIN LUO · ANALYSIS OS

罗浩彬的个人档案终端：把履历、开源作品、工程实践、行业项目与研究记录，编排成可检索、可阅读、可导出的三维档案阵列。

- **五列分类**：个人档案 / 开源作品 / 工程实践 / 项目实践 / 研究记录，共 28 份档案
- **完整交互**：启动序列、三维档案阵列、抽取解密、360° 模型查看、检索收藏与离线 PWA
- **内容同源**：`content/archives.json` 同时驱动页面与 TXT 导出，可校验、可离线安装
- **技术栈**：TypeScript、Three.js、Vite，GitHub Actions 自动构建

## 来源与致谢

界面、三维模型与动效系统基于 [LBEILC/RhineLabUI](https://github.com/LBEILC/RhineLabUI)（MIT License）改造，保留原有交互与视觉语言；品牌标识、界面文案、档案内容与导出文本已替换为罗浩彬的个人内容。原项目版权归原作者所有，详见 [LICENSE](LICENSE)。

## 本地运行

```sh
npm ci
npm run dev
npm run check:content
npm run build
```

档案内容维护说明见 [content/README.md](content/README.md)。
