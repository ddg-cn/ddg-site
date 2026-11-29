// Checklist for the Business Ethics and Financial Resilience Guide (ZH/EN).
// Roles: f = factory / supplier, b = buyer, a = auditor

export const ETH_PHASES = {
  zh: [
    { k: 'ab', label: '反贿赂与中间人' }, { k: 'gh', label: '礼品招待与回扣' }, { k: 'co', label: '利益冲突' },
    { k: 'sa', label: '制裁与出口管制' }, { k: 'fi', label: '财务健康' }, { k: 'wb', label: '举报与调查' },
  ],
  en: [
    { k: 'ab', label: 'Anti-bribery and intermediaries' }, { k: 'gh', label: 'Gifts, hospitality, kickbacks' }, { k: 'co', label: 'Conflicts of interest' },
    { k: 'sa', label: 'Sanctions and export control' }, { k: 'fi', label: 'Financial health' }, { k: 'wb', label: 'Speak-up and investigations' },
  ],
}

export const ETH_ROLES = {
  zh: [{ k: 'f', label: '工厂/供应商' }, { k: 'b', label: '买方' }, { k: 'a', label: '审核员' }],
  en: [{ k: 'f', label: 'Factory / supplier' }, { k: 'b', label: 'Buyer' }, { k: 'a', label: 'Auditor' }],
}

// [id, phase, roles, en, zh, ref]
const ITEMS = [
  ['ab1', 'ab', 'fb', 'A written anti-bribery policy is signed off by management and communicated', '有经管理层签发并已宣贯的书面反贿赂政策', '3'],
  ['ab2', 'ab', 'ba', 'Agents and intermediaries are screened, contracted and paid only against evidence of services', '代理商和中间人经过筛查、签有合同，凭服务证据付款', '3'],
  ['ab3', 'ab', 'fa', 'Payments to officials or for permits are documented and lawful', '向公职人员或办理许可的付款有记录且合法', '3'],
  ['gh1', 'gh', 'fb', 'Gift and hospitality limits are set; a register is kept and reviewed', '设定礼品招待限额；有登记簿并定期复核', '4'],
  ['gh2', 'gh', 'fa', 'Rebates and discounts are in contracts and paid to company accounts only', '返利和折扣写入合同，只付到公司账户', '4'],
  ['co1', 'co', 'fb', 'Staff in buying and approval roles declare conflicts every year', '采购和审批岗位员工每年申报利益冲突', '5'],
  ['co2', 'co', 'ba', 'Supplier owners and directors are checked against employee and related-party lists', '供应商股东和董事已与员工及关联方名单比对', '5'],
  ['sa1', 'sa', 'fb', 'Customers, suppliers and banks are screened against sanctions lists before onboarding and on change', '客户、供应商和银行在准入前及变更时做制裁名单筛查', '6'],
  ['sa2', 'sa', 'fb', 'Controlled items are classified and export licences checked', '受管控物项已分类，出口许可已核查', '6'],
  ['fi1', 'fi', 'b', 'Key suppliers’ accounts are reviewed every year (liquidity, leverage, cash flow, Z-score)', '每年审阅关键供应商财务报表（流动性、负债、现金流、Z 值）', '7'],
  ['fi2', 'fi', 'ba', 'Public records are checked for lawsuits, enforcement, tax and wage arrears', '查询公开记录：诉讼、被执行、欠税、欠薪', '7'],
  ['fi3', 'fi', 'b', 'Warning signals trigger a defined escalation and contingency plan', '预警信号触发明确的升级流程和应急预案', '8'],
  ['wb1', 'wb', 'fb', 'A confidential speak-up channel is open to workers and suppliers, with no retaliation', '有面向员工和供应商的保密举报渠道，并禁止报复', '9'],
  ['wb2', 'wb', 'fa', 'Reports are logged, investigated by someone independent and closed with action', '举报有登记，由独立人员调查，并以措施结案', '9'],
  ['wb3', 'wb', 'fab', 'Last audit’s findings are closed with evidence of root-cause fixes', '上次审核的发现项已关闭，并有根本原因已消除的证据', '10.4'],
]

export function ethItems(lang) {
  const z = lang === 'zh'
  return ITEMS.map(([id, phase, roles, en, zh, ref]) => ({
    id, phase, roles: roles.split(''), text: z ? zh : en,
    ref: z ? `第 ${ref} ${ref.includes('.') ? '节' : '章'}` : `§${ref}`,
  }))
}
