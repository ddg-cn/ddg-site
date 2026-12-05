import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  title: 'Supply Chain Guides',
  description: 'Responsible Supply Chain Management — Practical Guidance on Supply Chain Due Diligence',
  ignoreDeadLinks: true,

  // Self-check lists: "- [ ] item" becomes a tick box the reader can use (not saved)
  head: [['style', {}, `
    li.task-item { list-style: none; }
    li.task-item input.task-cb { margin: 0 .5em 0 -1.4em; vertical-align: -1px; accent-color: var(--vp-c-brand-1); }
  `]],
  markdown: {
    config(md) {
      md.core.ruler.after('inline', 'task-lists', state => {
        const t = state.tokens
        for (let i = 2; i < t.length; i++) {
          if (t[i].type !== 'inline' || t[i - 1].type !== 'paragraph_open' || t[i - 2].type !== 'list_item_open') continue
          const first = t[i].children && t[i].children[0]
          const m = first && first.type === 'text' && /^\[([ xX])\] /.exec(first.content)
          if (!m) continue
          first.content = first.content.slice(4)
          const box = new state.Token('html_inline', '', 0)
          box.content = `<input type="checkbox" class="task-cb"${m[1] === ' ' ? '' : ' checked'}>`
          t[i].children.unshift(box)
          t[i - 2].attrJoin('class', 'task-item')
        }
      })
    },
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      themeConfig: {
        nav: [
          { text: 'Start here', link: '/en/start' },
          { text: 'Guides', items: [
            { text: 'Overview', link: '/en/ddg' },
            { text: 'Due Diligence Handbook', link: '/en/dd-guide' },
            { text: 'CSR Auditing', link: '/en/csr-guide' },
            { text: 'Environmental Compliance', link: '/en/env-guide' },
            { text: 'Supply Chain Security', link: '/en/security-guide' },
            { text: 'IP Protection', link: '/en/ip-guide' },
            { text: 'Ethics & Financial Resilience', link: '/en/ethics-guide' },
          ]},
          { text: 'Tools', link: '/en/tools' },
          { text: 'About', link: '/en/about' },
        ],
        sidebar: [
          {
            text: 'Start here',
            collapsed: true,
            items: [
              { text: 'Why, what and how', link: '/en/start' },
              { text: 'Overview: six topics, DD and BCM', link: '/en/ddg' },
            ],
          },
          {
            text: '1. Policy and management',
            collapsed: true,
            items: [
              { text: '📘 Due Diligence Handbook', link: '/en/dd-guide' },
              { text: '🧰 Policy Consistency Check', link: '/en/policy-qc' },
            ],
          },
          {
            text: '2. Identify and assess',
            collapsed: true,
            items: [
              { text: '🧰 Country Reference', link: '/en/country-ref' },
              { text: '🧰 ESG Ratings at a Glance', link: '/en/esg-glance' },
              { text: '🧰 Social Compliance Programs', link: '/en/peer-programs' },
              { text: '🧰 Battery Industry ESG Benchmark', link: '/en/tools#i-am-benchmarking-companies' },
            ],
          },
          {
            text: '3. Cease, prevent, mitigate',
            collapsed: true,
            items: [
              { text: '📘 CSR Auditing', link: '/en/csr-guide' },
              { text: '📘 Environmental Compliance', link: '/en/env-guide' },
              { text: '📘 Supply Chain Security', link: '/en/security-guide' },
              { text: '📘 IP Protection', link: '/en/ip-guide' },
              { text: '📘 Ethics & Financial Resilience', link: '/en/ethics-guide' },
              { text: '🧰 Report QC', link: '/en/report-qc' },
              { text: '🧰 SLCP Verifier Tool QC', link: '/en/slcp-qc' },
              { text: '🧰 Carbon Footprint Form Check', link: '/en/carbon-qc' },
              { text: '🧰 Farm Produce Carbon', link: '/en/farm-carbon' },
            ],
          },
          {
            text: '4. Track',
            collapsed: true,
            items: [
              { text: '🧰 Report Data Extractor', link: '/en/data-extract' },
            ],
          },
          {
            text: '5. Communicate',
            collapsed: true,
            items: [
              { text: '🧰 ESG Report Lens', link: '/en/esg-lens' },
            ],
          },
          {
            text: '6. Remediate',
            collapsed: true,
            items: [
              { text: '📘 Grievance Channels', link: '/en/grievance-guide' },
              { text: '📘 Responsible Exit Guide', link: '/en/exit-guide' },
              { text: '📄 Responsible Exit Checklist', link: '/en/exit-checklist' },
              { text: '📄 Sample Exit Policies', link: '/en/exit-policies' },
              { text: '📘 Responsible Contracting', link: '/en/contract-guide' },
            ],
          },
          {
            text: 'Reference',
            collapsed: true,
            items: [
              { text: 'All tools', link: '/en/tools' },
              { text: 'Cost Guide', link: '/en/cost-guide' },
              { text: 'AI prompts', link: '/en/ai-prompts' },
              { text: 'Downloads', link: '/en/downloads' },
              { text: 'Glossary', link: '/en/glossary' },
              { text: 'All pages', link: '/en/toc' },
            ],
          },
        ],
      },
    },
    zh: {
      label: '中文',
      lang: 'zh-CN',
      link: '/zh/',
      themeConfig: {
        nav: [
          { text: '从这里开始', link: '/zh/start' },
          { text: '指南', items: [
            { text: '全景图谱', link: '/zh/ddg' },
            { text: '尽职调查实操指南', link: '/zh/dd-guide' },
            { text: '劳工与社会责任', link: '/zh/csr-guide' },
            { text: '环境合规', link: '/zh/env-guide' },
            { text: '供应链安全', link: '/zh/security-guide' },
            { text: '知识产权保护', link: '/zh/ip-guide' },
            { text: '商业道德与财务韧性', link: '/zh/ethics-guide' },
          ]},
          { text: '工具', link: '/zh/tools/' },
          { text: '模板', link: '/zh/templates/' },
          { text: '案例', link: '/zh/cases/' },
          { text: '关于/联系', link: '/zh/about' },
        ],
        sidebar: [
          {
            text: '从这里开始',
            collapsed: true,
            items: [
              { text: '为什么、做什么、怎么做', link: '/zh/start' },
              { text: '全景图谱：六大议题与BCM', link: '/zh/ddg' },
            ],
          },
          {
            text: '① 政策与管理体系',
            collapsed: true,
            items: [
              { text: '📘 尽职调查实操指南', link: '/zh/dd-guide' },
              { text: '📄 政策模板', link: '/zh/templates/policies' },
              { text: '📄 供应商行为准则', link: '/zh/templates/supplier-code' },
              { text: '🧰 制度文件一致性检查', link: '/zh/tools/policy-qc' },
            ],
          },
          {
            text: '② 识别与评估风险',
            collapsed: true,
            items: [
              { text: '📘 国际法规框架', link: '/zh/international/ddg' },
              { text: '📄 供应商自评问卷（SAQ）', link: '/zh/templates/saq' },
              { text: '📄 行业专项模板', link: '/zh/industry/' },
              { text: '🧰 国家与地区参考', link: '/zh/tools/country-ref' },
              { text: '🧰 气候与ESG评级一览', link: '/zh/tools/esg-glance' },
              { text: '🧰 社会责任审核项目一览', link: '/zh/tools/peer-programs' },
              { text: '🧰 电池行业 ESG 对标', link: '/zh/tools/#我要做行业对标' },
            ],
          },
          {
            text: '③ 停止、预防与减轻',
            collapsed: true,
            items: [
              { text: '📘 劳工与社会责任', link: '/zh/csr-guide' },
              { text: '📘 环境合规', link: '/zh/env-guide' },
              { text: '📘 供应链安全', link: '/zh/security-guide' },
              { text: '📘 知识产权保护', link: '/zh/ip-guide' },
              { text: '📘 商业道德与财务韧性', link: '/zh/ethics-guide' },
              { text: '📘 欧盟电池法实操指南', link: '/zh/eubr-dd-guide' },
              {
                text: '🌎 国际实践参考',
                collapsed: true,
                items: [
                  { text: '劳工与社会责任', link: '/zh/international/csr' },
                  { text: '环境合规', link: '/zh/international/env' },
                  { text: '供应链安全', link: '/zh/international/security' },
                  { text: '知识产权保护', link: '/zh/international/ip' },
                  { text: '商业道德', link: '/zh/international/ethics' },
                ],
              },
              { text: '📄 审核前文件清单', link: '/zh/templates/audit-checklist' },
              { text: '📄 访谈问题库', link: '/zh/templates/interview-questions' },
              { text: '🧰 报告质检', link: '/zh/tools/report-qc' },
              { text: '🧰 SLCP 核查工具质检', link: '/zh/tools/slcp-qc' },
              { text: '🧰 碳足迹表格检查', link: '/zh/tools/carbon-qc' },
              { text: '🧰 农产品碳足迹计算器', link: '/zh/tools/farm-carbon' },
            ],
          },
          {
            text: '④ 跟踪成效',
            collapsed: true,
            items: [
              { text: '📄 操作表单（含CAP）', link: '/zh/templates/forms' },
              { text: '🧰 报告数据提取', link: '/zh/tools/data-extract' },
            ],
          },
          {
            text: '⑤ 对外沟通',
            collapsed: true,
            items: [
              { text: '🧰 ESG 报告透镜', link: '/zh/tools/esg-lens' },
              { text: '📄 演示文稿下载', link: '/zh/downloads' },
            ],
          },
          {
            text: '⑥ 补救',
            collapsed: true,
            items: [
              { text: '📘 申诉渠道', link: '/zh/grievance-guide' },
              { text: '📘 负责任退出指南', link: '/zh/exit-guide' },
              { text: '📄 负责任退出核对清单', link: '/zh/exit-checklist' },
              { text: '📄 负责任退出政策范本', link: '/zh/exit-policies' },
              { text: '📘 负责任签约', link: '/zh/contract-guide' },
            ],
          },
          {
            text: '参考',
            collapsed: true,
            items: [
              { text: '全部工具', link: '/zh/tools/' },
              { text: '全部模板', link: '/zh/templates/' },
              { text: '案例研究', link: '/zh/cases/' },
              { text: '💰 尽职调查成本', link: '/zh/cost-guide' },
              { text: '用AI生成定制文件', link: '/zh/ai-prompts' },
              { text: '指南生成器', link: '/zh/guide-builder/' },
              { text: '名词解释', link: '/zh/glossary' },
              { text: '全站内容目录', link: '/zh/toc' },
              { text: '关于我们 / 服务条款', link: '/zh/about' },
            ],
          },
        ],
      },
    },
  },

  themeConfig: {
    search: {
      provider: 'local',
    },
    outline: {
      level: [2, 3],
      label: 'On this page',
    },
    socialLinks: [],
    footer: {
      message: '本站内容仅供参考，不构成法律意见。法规要求随时可能变化，使用前请以官方来源为准，并咨询具备资质的合规或法律专业人员。 <a href="/zh/terms">服务条款</a> · <a href="/zh/about">联系我们</a>',
      copyright: 'Supply Chain Due Diligence Guides — For informational purposes only. Not legal advice. <a href="/en/terms">Terms and Conditions</a> · <a href="/en/about">About Us</a>',
    },
  },

  mermaid: {
    theme: 'base',
    // System fonts are available at once, so mermaid measures labels with the same font it renders
    fontFamily: 'Arial, "Microsoft YaHei", "PingFang SC", sans-serif',
    // Light business blue, matching the site's blocks and tables
    themeVariables: {
      fontFamily: 'Arial, "Microsoft YaHei", "PingFang SC", sans-serif',
      primaryColor: '#eaf2fb', primaryBorderColor: '#4a7fb8', primaryTextColor: '#1b2b40',
      secondaryColor: '#dbe8f7', tertiaryColor: '#f4f8fd',
      lineColor: '#4a7fb8', clusterBkg: '#f4f8fd', clusterBorder: '#9dbbe0',
      edgeLabelBackground: '#ffffff',
    },
    htmlLabels: false,
    flowchart: { padding: 12, wrappingWidth: 220, htmlLabels: false },
  },
}))
