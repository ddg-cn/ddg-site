// Checklist for the Environmental Compliance Audit Guide (ZH/EN), grouped by topic.
// Roles: f = factory, b = buyer, a = auditor / verifier

export const ENV_PHASES = {
  zh: [
    { k: 'pm', label: '许可与管理体系' }, { k: 'gh', label: '温室气体与能源' }, { k: 'wa', label: '水与废水' },
    { k: 'ai', label: '废气' }, { k: 'ws', label: '固废与危废' }, { k: 'ch', label: '化学品' }, { k: 'pr', label: '产品与原料' },
  ],
  en: [
    { k: 'pm', label: 'Permits and management' }, { k: 'gh', label: 'GHG and energy' }, { k: 'wa', label: 'Water and wastewater' },
    { k: 'ai', label: 'Air emissions' }, { k: 'ws', label: 'Waste and hazardous waste' }, { k: 'ch', label: 'Chemicals' }, { k: 'pr', label: 'Products and materials' },
  ],
}

export const ENV_ROLES = {
  zh: [{ k: 'f', label: '工厂' }, { k: 'b', label: '买方' }, { k: 'a', label: '审核员/核查员' }],
  en: [{ k: 'f', label: 'Factory' }, { k: 'b', label: 'Buyer' }, { k: 'a', label: 'Auditor / verifier' }],
}

// [id, phase, roles, en, zh, ref]
const ITEMS = [
  ['pm1', 'pm', 'fa', 'EIA approval and acceptance cover all current production lines', '环评批复和验收覆盖现有全部产线', '11'],
  ['pm2', 'pm', 'fa', 'Discharge permit (or registration) is valid; annual and quarterly execution reports filed', '排污许可证（或登记）有效；年度和季度执行报告已提交', '11'],
  ['pm3', 'pm', 'fa', 'Self-monitoring is done at the frequency the permit requires', '按许可证要求的频次开展自行监测', '11'],
  ['pm4', 'pm', 'fb', 'Environmental penalties in the last three years are known and closed', '近三年的环保处罚已清楚并已整改', '2'],
  ['gh1', 'gh', 'fa', 'Electricity, fuel and steam use is recorded monthly from bills', '每月根据票据记录电、燃料和蒸汽用量', '4'],
  ['gh2', 'gh', 'fb', 'A Scope 1 and 2 GHG inventory exists with traceable source data', '有可追溯原始数据的范围一、二温室气体清单', '3'],
  ['wa1', 'wa', 'fa', 'Rainwater and wastewater are separated; outfalls are labelled', '雨污分流，排口有标识', '5'],
  ['wa2', 'wa', 'fa', 'Water bills, production and discharge volumes are consistent', '水费单、产量和排水量一致', '5'],
  ['wa3', 'wa', 'fa', 'Wastewater treatment runs with operating logs and chemical purchase records', '污水处理设施运行，有运行记录和药剂采购记录', '5'],
  ['ai1', 'ai', 'fa', 'Air treatment runs during production; consumables are replaced on schedule', '生产时废气治理设施运行，耗材按时更换', '6'],
  ['ws1', 'ws', 'fa', 'Hazardous waste store is closed, labelled, bunded and leak-proof', '危废贮存间封闭、有标识、有围堰、防渗漏', '7'],
  ['ws2', 'ws', 'fa', 'Hazardous waste ledger matches electronic transfer forms', '危废台账与电子转移联单一致', '7'],
  ['ws3', 'ws', 'fab', 'Waste contractors hold valid licences for the waste codes they take', '处置单位持有对应废物代码的有效资质', '7'],
  ['ch1', 'ch', 'fa', 'Every chemical has a current SDS in Chinese and a GHS label', '每种化学品有现行中文 SDS 和 GHS 标签', '8'],
  ['ch2', 'ch', 'fa', 'Chemical storage has secondary containment and spill kits', '化学品存放有二次围堵和泄漏应急物资', '8'],
  ['ch3', 'ch', 'fb', 'Chemical inventory is checked against the customer RSL/MRSL', '化学品清单已对照客户 RSL/MRSL 核查', '8'],
  ['pr1', 'pr', 'fb', 'High-risk raw materials (timber, leather, rubber, palm, soy, cotton) are traceable to origin', '高风险原料（木材、皮革、橡胶、棕榈、大豆、棉花）可追溯到产地', '9'],
  ['pr2', 'pr', 'fb', 'Recycled-content and other green claims have evidence', '回收含量等环保声明有证据支持', '10'],
  ['pr3', 'pr', 'fab', 'Last audit’s findings are closed with evidence of root-cause fixes', '上次审核的发现项已关闭，并有根本原因已消除的证据', '12.8'],
]

export function envItems(lang) {
  const z = lang === 'zh'
  return ITEMS.map(([id, phase, roles, en, zh, ref]) => ({
    id, phase, roles: roles.split(''), text: z ? zh : en,
    ref: z ? `第 ${ref} ${ref.includes('.') ? '节' : '章'}` : `§${ref}`,
  }))
}
