---
aside: false
title: 工具
description: scdd.pro 上的浏览器端质检与参考工具
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# 🧰 工具

按手头的任务选工具。所有检查都在您的浏览器中运行：文件在本机读取，不会上传。每个工具都在页面上列出检查结果，并可导出为 Excel。"步骤"一栏表示该工具在[尽职调查六步](/zh/start#怎么做-六步一张图)中的位置。

<!-- 英文页 /en/tools.md 为准；修改时请同步本页。 -->

## 我要核对审核或评级报告

| 工具 | 用途 | 输入 | 步骤 | English |
|------|------|------|------|------|
| [🧾 **报告质检**](/zh/tools/report-qc.html) | 可同时拖入 Clarity、RBA、SMETA、amfori BSCI、EcoVadis 和 CDP 的 PDF，自动识别类型并检查。每类报告另有专门页面说明规则和数据含义（如 RBA 估算得分） | PDF（可多个、可混合） | ③ | [English](/en/report-qc.html) |
| [🗂️ 报告数据提取](/zh/tools/data-extract.html) | 把多份报告、SLCP 工具和碳足迹表格整理成每类一张 Excel 表，列可自选 | PDF / .xlsx / .xlsm | ④ | [English](/en/data-extract.html) |

## 我要准备或检查自己的文件

| 工具 | 用途 | 输入 | 步骤 | English |
|------|------|------|------|------|
| [📚 制度文件一致性检查](/zh/tools/policy-qc.html) | 一套政策、手册、程序和表单：同一规定数字不同、引用的文件名称或编号错误、术语两种定义、保存期限、中国法定最低要求 | .docx / PDF / .txt（多个） | ① | [English](/en/policy-qc.html) |
| [🧪 SLCP 工具在线质检](/zh/tools/slcp-qc.html) | 已填写的离线 SLCP 工厂工具或核查工具 1.7.x（自动识别）；核查工具检查包括 SLCP 平台的自动数据质量检查 | .xlsm | ③ | [English](/en/slcp-qc.html) |
| [🌡️ 碳足迹表格检查](/zh/tools/carbon-qc.html) | 产品碳足迹表格（欧盟电池碳足迹模板、客户 PCF 模板、LCI 数据表），按所选标准检查（欧盟电池、PEF、ISO 14067、GHG Protocol、PACT、Catena-X、TfS）：数据集与部件对应、TeR / GeR / TiR / P、DQR 计算、排放因子范围、数量 × 排放因子 | .xlsx / .xlsm（多个） | ③ | [English](/en/carbon-qc.html) |

## 我要筛查国家、供应商或审核项目

| 工具 | 用途 | 步骤 | English |
|------|------|------|------|
| [🌐 国家与地区参考](/zh/tools/country-ref.html) | 清廉指数、世界银行治理分数、美国劳工部货物清单和 CBP 暂扣令，并链接 UFLPA 实体清单等 | ② | [English](/en/country-ref.html) |
| [🗺️ 气候与 ESG 评级一览](/zh/tools/esg-glance.html) | 按地区、行业和规模查看 SBTi 目标；CDP A 名单；EcoVadis 奖牌；IRMA 矿山；RMI 冶炼厂 | ② | [English](/en/esg-glance.html) |
| [📈 主要社会责任审核项目一览](/zh/tools/peer-programs.html) | SLCP、SMETA、amfori BSCI、RBA、SA8000、Better Work、FLA、Fair Wear 等项目的审核数量与覆盖范围 | ② | [English](/en/peer-programs.html) |

## 我要做行业对标

| 工具 | 用途 | 步骤 | English |
|------|------|------|------|
| [📊 电池行业 ESG 对标](/zh/benchmarks/battery.html) | 上市电池、电池材料和锂企业的排放、能源、用水、废弃物和安全数据，按单位增加值与全球及本国同行评分，可下载工作簿 | ② | [English](/en/benchmarks/battery.html) |

## 我要审阅可持续发展报告

| 工具 | 用途 | 步骤 | English |
|------|------|------|------|
| [🔍 ESG 报告透镜](/zh/tools/esg-lens.html) | 对不上的数字、需要证据的说法、与报告标准的差距；A–E 内容评级 | ⑤ | [English](/en/esg-lens.html) |

## 我需要快速估算碳排放

| 工具 | 用途 | 步骤 | English |
|------|------|------|------|
| [🥬 农产品碳足迹计算器](/zh/tools/farm-carbon.html) | 根据化肥、燃料、电力和地膜用量估算蔬菜、水果、茶叶和粮食的农场端碳足迹；IPCC 2019 Tier 1 田间 N2O 和稻田 CH4；排放因子可修改，可导出 Excel | ③ | [English](/en/farm-carbon.html) |

本地运行的 Streamlit 工具套件（供应商风险评分、制裁筛查、CMRT 差距分析等）另见 [DD Tools 工具套件](/zh/dd-toolkit.html)。
