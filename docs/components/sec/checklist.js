// Checklist for the Supply Chain Security, Cyber and Data Compliance Guide (ZH/EN).
// Roles: f = factory, b = buyer, a = auditor / validator

export const SEC_PHASES = {
  zh: [
    { k: 'si', label: '厂区实体安全' }, { k: 'cg', label: '货物与物流' }, { k: 'pe', label: '人员安全' },
    { k: 'pp', label: '程序与合作伙伴' }, { k: 'cy', label: '信息与网络安全' }, { k: 'da', label: '数据合规' },
  ],
  en: [
    { k: 'si', label: 'Site physical security' }, { k: 'cg', label: 'Cargo and logistics' }, { k: 'pe', label: 'Personnel security' },
    { k: 'pp', label: 'Procedures and partners' }, { k: 'cy', label: 'Information and cyber security' }, { k: 'da', label: 'Data compliance' },
  ],
}

export const SEC_ROLES = {
  zh: [{ k: 'f', label: '工厂' }, { k: 'b', label: '买方' }, { k: 'a', label: '审核员/验证员' }],
  en: [{ k: 'f', label: 'Factory' }, { k: 'b', label: 'Buyer' }, { k: 'a', label: 'Auditor / validator' }],
}

// [id, phase, roles, en, zh, ref]
const ITEMS = [
  ['si1', 'si', 'fa', 'Perimeter is intact and inspected; gates are guarded or locked', '围界完好并定期检查；大门有人值守或上锁', '3'],
  ['si2', 'si', 'fa', 'CCTV covers gates, loading docks and storage, with recordings kept as required', '监控覆盖大门、装卸区和仓库，录像按要求保存', '3'],
  ['si3', 'si', 'fa', 'Visitors are registered, badged and escorted', '访客登记、佩戴证件并有人陪同', '3'],
  ['cg1', 'cg', 'fa', 'Every container or trailer is inspected at the required points before loading, with a record', '每个集装箱或挂车装货前按规定部位检查并记录', '4'],
  ['cg2', 'cg', 'fa', 'High-security seals (ISO 17712) are stored securely, issued by log and verified', '高安全封条（ISO 17712）妥善保管，按记录发放并核对', '4'],
  ['cg3', 'cg', 'fa', 'Loading is supervised; seal numbers match shipping documents', '装货全程监装；封条号与出货单据一致', '4'],
  ['pe1', 'pe', 'fa', 'Background checks for sensitive roles, within the law', '对敏感岗位在法律允许范围内做背景核查', '5'],
  ['pe2', 'pe', 'fa', 'Leavers’ access cards and system accounts are revoked on the last day', '离职人员的门禁卡和系统账号在离职当天注销', '5'],
  ['pe3', 'pe', 'f', 'Staff are trained to recognise and report security threats', '员工接受识别和报告安全威胁的培训', '5'],
  ['pp1', 'pp', 'fb', 'Carriers and other partners are risk-assessed and meet security requirements', '承运商等合作伙伴已做风险评估并满足安全要求', '6'],
  ['pp2', 'pp', 'fa', 'Shipping data is accurate and anomalies are reported', '出货数据准确，异常有报告', '6'],
  ['pp3', 'pp', 'fa', 'Agricultural contamination (pests, soil, wood packaging) is checked', '检查农业污染（虫害、泥土、木质包装）', '6'],
  ['cy1', 'cy', 'fa', 'Individual accounts with strong passwords or MFA; no shared logins', '每人独立账号，强密码或多因素登录；无共用账号', '7'],
  ['cy2', 'cy', 'fa', 'Backups run regularly, are kept offline or separate, and restores are tested', '定期备份，离线或隔离保存，并测试过恢复', '8'],
  ['cy3', 'cy', 'fa', 'Systems are patched; USB and remote access are controlled', '系统及时打补丁；U盘和远程访问受控', '8'],
  ['cy4', 'cy', 'fa', 'Production (OT) network is separated from office IT', '生产（工控）网络与办公网络隔离', '8'],
  ['cy5', 'cy', 'fb', 'Supplier and vendor remote access is approved, logged and time-limited', '供应商远程访问经批准、有记录、有时限', '9'],
  ['da1', 'da', 'fa', 'Personal information is collected with notice and consent, and only what is needed', '收集个人信息有告知和同意，且仅限必要范围', '10'],
  ['da2', 'da', 'fb', 'Data sent abroad has a lawful export route', '出境数据有合法的出境路径', '10'],
  ['da3', 'da', 'fab', 'Last audit’s findings are closed with evidence of root-cause fixes', '上次审核的发现项已关闭，并有根本原因已消除的证据', '12.8'],
]

export function secItems(lang) {
  const z = lang === 'zh'
  return ITEMS.map(([id, phase, roles, en, zh, ref]) => ({
    id, phase, roles: roles.split(''), text: z ? zh : en,
    ref: z ? `第 ${ref} ${ref.includes('.') ? '节' : '章'}` : `§${ref}`,
  }))
}
