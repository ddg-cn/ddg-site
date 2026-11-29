// Checklist for the Due Diligence Handbook (ZH/EN), grouped by the six OECD steps.
// Roles: b = buyer, f = factory, a = auditor / verifier

export const DD_PHASES = {
  zh: [
    { k: 1, label: '① 政策与管理体系' }, { k: 2, label: '② 识别与评估' }, { k: 3, label: '③ 停止、预防、减轻' },
    { k: 4, label: '④ 跟踪成效' }, { k: 5, label: '⑤ 对外沟通' }, { k: 6, label: '⑥ 补救' },
  ],
  en: [
    { k: 1, label: '1 Policy and management' }, { k: 2, label: '2 Identify and assess' }, { k: 3, label: '3 Cease, prevent, mitigate' },
    { k: 4, label: '4 Track' }, { k: 5, label: '5 Communicate' }, { k: 6, label: '6 Remediate' },
  ],
}

export const DD_ROLES = {
  zh: [{ k: 'b', label: '买方' }, { k: 'f', label: '工厂' }, { k: 'a', label: '审核员/核查员' }],
  en: [{ k: 'b', label: 'Buyer' }, { k: 'f', label: 'Factory' }, { k: 'a', label: 'Auditor / verifier' }],
}

// [id, phase, roles, en, zh, ref]
const ITEMS = [
  ['p1', 1, 'bf', 'A due diligence policy is approved by top management and published', '尽责管理政策已由最高管理层批准并发布', '4.1'],
  ['p2', 1, 'bf', 'A named person is responsible, with a RACI for key activities', '有明确责任人，关键活动有 RACI 分工', '4.3'],
  ['p3', 1, 'b', 'The supplier code of conduct is in contracts and signed by suppliers', '供应商行为准则已写入合同并由供应商签署', '4.2'],
  ['p4', 1, 'f', 'Our own policies cover the topics our customers audit, and are consistent with each other', '本厂制度覆盖客户审核的议题，且相互一致', '4'],
  ['p5', 1, 'a', 'Check: policy approval, date, and whether staff know it', '核查：政策批准人、日期，员工是否知晓', '12.4'],
  ['r1', 2, 'b', 'Direct suppliers listed by spend; high-risk categories traced upstream', '按采购额列出直接供应商；高风险品类已向上追溯', '5'],
  ['r2', 2, 'f', 'Key raw materials, subcontractors and outsourced processes are listed', '已列出关键原料、分包和外发加工', '5'],
  ['r3', 2, 'bf', 'Suppliers screened against sanctions and entity lists', '已对照制裁与实体名单筛查供应商', '5.2'],
  ['r4', 2, 'b', 'Each supplier has a risk score; severe signals are escalated regardless of score', '每家供应商有风险分；严重信号不论分数一律升级', '5.3'],
  ['r5', 2, 'a', 'Check: how the risk assessment was done and what it found', '核查：风险评估如何开展、结果是什么', '12.4'],
  ['m1', 3, 'b', 'High-risk suppliers have an audit or verification scheduled', '高风险供应商已安排审核或核查', '6.1'],
  ['m2', 3, 'f', 'Documents for the next audit are ready (see the pre-audit list)', '下一次审核的文件已备齐（见审核前文件清单）', '6.3'],
  ['m3', 3, 'bf', 'Every finding has a CAP with root cause, owner and deadline', '每个发现项都有含根本原因、责任人和期限的 CAP', '6.5'],
  ['m4', 3, 'b', 'Zero-tolerance findings trigger suspension within 48 hours and legal review', '零容忍问题在48小时内暂停采购并提交法务评估', '6.6'],
  ['m5', 3, 'a', 'Interviews held without managers present; records cross-checked', '工人访谈时无管理人员在场；记录已交叉核对', '6.4'],
  ['t1', 4, 'bf', 'CAPs are closed only with medium or strong evidence', 'CAP 只有在中等或强证据下才关闭', '7.2'],
  ['t2', 4, 'b', 'Quarterly KPIs: coverage, on-time CAP closure, grievances', '季度 KPI：覆盖率、CAP 按时关闭率、申诉', '7.3'],
  ['t3', 4, 'a', 'Check: one closed CAP and the evidence that it worked', '核查：一个已关闭的 CAP 及其有效性证据', '12.4'],
  ['c1', 5, 'b', 'Annual report says what was found, not only what was done', '年度报告写明识别到了什么，而不只是做了什么', '8.1'],
  ['c2', 5, 'f', 'Answers to customer questionnaires and CMRT are consistent and evidenced', '客户问卷和 CMRT 答复前后一致且有证据', '8.2'],
  ['g1', 6, 'bf', 'A grievance channel workers can use without fear, and its records', '有工人敢用的申诉渠道，并有处理记录', '9.1'],
  ['g2', 6, 'b', 'An exit procedure with notice period and impact check exists', '有含通知期和影响评估的退出程序', '9.3'],
  ['g3', 6, 'f', 'Wages, social insurance and severance could be paid if the largest customer left', '若失去最大客户，仍能足额支付工资、社保和经济补偿', '12.3'],
  ['g4', 6, 'a', 'Check: the most recent grievance and how it was resolved', '核查：最近一次申诉及处理结果', '12.4'],
]

export function ddItems(lang) {
  const z = lang === 'zh'
  return ITEMS.map(([id, phase, roles, en, zh, ref]) => ({
    id, phase, roles: roles.split(''), text: z ? zh : en, ref: (z ? '第 ' : '§') + ref + (z ? ' 节' : ''),
  }))
}
