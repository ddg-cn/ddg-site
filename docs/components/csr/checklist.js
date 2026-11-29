// Checklist for the CSR Audit Guide (ZH/EN), grouped by topic.
// Roles: f = factory, b = buyer, a = auditor / verifier

export const CSR_PHASES = {
  zh: [
    { k: 'cl', label: '童工与未成年工' }, { k: 'fl', label: '强迫劳动' }, { k: 'fa', label: '结社自由' },
    { k: 'di', label: '歧视、惩戒与尊严' }, { k: 'hs', label: '职业健康与安全' }, { k: 'wh', label: '工作时间' },
    { k: 'wg', label: '工资与福利' }, { k: 'ms', label: '管理体系' },
  ],
  en: [
    { k: 'cl', label: 'Child and young workers' }, { k: 'fl', label: 'Forced labour' }, { k: 'fa', label: 'Freedom of association' },
    { k: 'di', label: 'Discrimination, discipline and dignity' }, { k: 'hs', label: 'Health and safety' }, { k: 'wh', label: 'Working hours' },
    { k: 'wg', label: 'Wages and benefits' }, { k: 'ms', label: 'Management systems' },
  ],
}

export const CSR_ROLES = {
  zh: [{ k: 'f', label: '工厂' }, { k: 'b', label: '买方' }, { k: 'a', label: '审核员/核查员' }],
  en: [{ k: 'f', label: 'Factory' }, { k: 'b', label: 'Buyer' }, { k: 'a', label: 'Auditor / verifier' }],
}

// [id, phase, roles, en, zh, ref]
const ITEMS = [
  ['cl1', 'cl', 'fa', 'Age is verified against original ID at hiring, and a copy is kept', '入职时核验身份证原件并留存复印件', '3'],
  ['cl2', 'cl', 'f', 'Young workers (16–17) are registered, health-checked and kept out of prohibited work', '未成年工（16–17岁）已登记、体检，未从事禁忌作业', '3'],
  ['cl3', 'cl', 'fb', 'A child labour remediation procedure exists', '有童工补救程序', '3'],
  ['fl1', 'fl', 'fa', 'No ID cards or other documents are held by the employer', '企业不扣押身份证或其他证件', '4'],
  ['fl2', 'fl', 'fa', 'No deposits, recruitment fees or wage withholding to stop people leaving', '无押金、招聘费或以扣薪限制离职', '4'],
  ['fl3', 'fl', 'fa', 'Workers can refuse overtime and resign with legal notice', '工人可拒绝加班，可按法定通知期辞职', '4'],
  ['fa1', 'fa', 'fa', 'A trade union or workers’ congress exists and members are elected by workers', '有工会或职代会，成员由工人选举产生', '5'],
  ['di1', 'di', 'fa', 'Job ads and hiring have no gender, age, pregnancy or origin restrictions', '招聘广告和录用无性别、年龄、怀孕或籍贯限制', '6'],
  ['di2', 'di', 'fa', 'No fines; discipline follows a written, lawful procedure', '无罚款；惩戒按书面、合法程序执行', '7'],
  ['hs1', 'hs', 'fa', 'Exits and fire routes are clear and unlocked; drills held as required', '安全出口和消防通道畅通未上锁；按要求演练', '8'],
  ['hs2', 'hs', 'fa', 'Chemicals have SDS and labels, stored with secondary containment', '化学品有 SDS 和标签，存放有二次围堵', '8'],
  ['hs3', 'hs', 'fa', 'Workers exposed to occupational hazards have pre-, in- and post-employment health checks', '接触职业病危害的员工有岗前、在岗、离岗体检', '8'],
  ['hs4', 'hs', 'fa', 'Special equipment is registered and inspected; operators are certified', '特种设备已登记检验，作业人员持证', '8'],
  ['hs5', 'hs', 'b', 'Building structural safety is checked by a qualified engineer, not only by social audit', '建筑结构安全由合格工程人员评估，而不只靠社会审核', '12.10'],
  ['wh1', 'wh', 'fa', 'Overtime stays within legal limits, or a valid working-hour approval exists', '加班不超过法定上限，或有有效的特殊工时审批', '9'],
  ['wh2', 'wh', 'fa', 'At least one day off in seven', '每七天至少休息一天', '9'],
  ['wg1', 'wg', 'fa', 'Time records, payroll and bank transfers match for a sample month', '抽查月份的考勤、工资表与银行转账一致', '10'],
  ['wg2', 'wg', 'fa', 'Overtime is paid at 150 / 200 / 300 %', '加班费按 150% / 200% / 300% 支付', '10'],
  ['wg3', 'wg', 'fa', 'All workers, including probation, are covered by social insurance', '所有员工（含试用期）均缴纳社保', '10'],
  ['ms1', 'ms', 'f', 'A named manager is responsible for social compliance', '有明确的社会责任负责人', '11'],
  ['ms2', 'ms', 'fb', 'Subcontractors and labour agencies are listed and assessed', '分包商和劳务派遣机构有名单并经评估', '11'],
  ['ms3', 'ms', 'fa', 'A grievance channel exists and its records show real use', '有申诉渠道，记录显示确实在用', '11'],
  ['ms4', 'ms', 'fab', 'Last audit’s findings are closed with evidence of root-cause fixes', '上次审核的发现项已关闭，并有根本原因已消除的证据', '12.9'],
]

export function csrItems(lang) {
  const z = lang === 'zh'
  return ITEMS.map(([id, phase, roles, en, zh, ref]) => ({
    id, phase, roles: roles.split(''), text: z ? zh : en, ref: z ? `第 ${ref} ${ref.includes('.') ? '节' : '章'}` : `§${ref}`,
  }))
}
