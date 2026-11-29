// Checklist for the IP Protection and Anti-Counterfeiting Guide (ZH/EN).
// Roles: f = factory / supplier, b = buyer / brand, a = auditor

export const IP_PHASES = {
  zh: [
    { k: 'tm', label: '商标与授权' }, { k: 'ts', label: '专利与商业秘密' }, { k: 'ct', label: '合同' },
    { k: 'ac', label: '防伪与海关' }, { k: 'on', label: '线上渠道' }, { k: 'sp', label: '供应商评估' },
  ],
  en: [
    { k: 'tm', label: 'Trademarks and licensing' }, { k: 'ts', label: 'Patents and trade secrets' }, { k: 'ct', label: 'Contracts' },
    { k: 'ac', label: 'Anti-counterfeit and customs' }, { k: 'on', label: 'Online channels' }, { k: 'sp', label: 'Supplier assessment' },
  ],
}

export const IP_ROLES = {
  zh: [{ k: 'f', label: '工厂/供应商' }, { k: 'b', label: '买方/品牌' }, { k: 'a', label: '审核员' }],
  en: [{ k: 'f', label: 'Factory / supplier' }, { k: 'b', label: 'Buyer / brand' }, { k: 'a', label: 'Auditor' }],
}

// [id, phase, roles, en, zh, ref]
const ITEMS = [
  ['tm1', 'tm', 'b', 'Trademarks are registered in China and in each production and sales country, including key classes', '商标已在中国及各生产、销售国注册，覆盖关键类别', '3'],
  ['tm2', 'tm', 'fa', 'Every use of the customer’s brand is covered by a written authorisation with quantities', '使用客户品牌均有书面授权，并注明数量', '3'],
  ['tm3', 'tm', 'fa', 'Branded labels, tags and packaging are issued by count; rejects and surplus are destroyed with records', '品牌标签、吊牌和包装按数量发放；次品和余料销毁并留记录', '3'],
  ['ts1', 'ts', 'fa', 'Drawings, moulds and formulas are listed, classified and access-controlled', '图纸、模具和配方有清单、分级和访问控制', '4'],
  ['ts2', 'ts', 'fa', 'Staff with access to confidential information have signed confidentiality agreements', '接触保密信息的员工已签保密协议', '4'],
  ['ts3', 'ts', 'fa', 'Customer moulds and tooling are marked, logged and not used for other orders', '客户模具和工装有标识、有登记，不用于其他订单', '4'],
  ['ct1', 'ct', 'b', 'Contracts state who owns designs, moulds and improvements, including in ODM work', '合同写明设计、模具和改进成果归谁，ODM 项目也不例外', '5'],
  ['ct2', 'ct', 'b', 'Contracts ban unauthorised subcontracting and require return or destruction of materials at the end', '合同禁止未经批准的分包，并要求结束时退还或销毁资料', '5'],
  ['ac1', 'ac', 'b', 'Anti-counterfeit features are chosen by risk and their supply is controlled', '防伪特征按风险选用，其供应受控', '6'],
  ['ac2', 'ac', 'b', 'Trademarks are recorded with China Customs and with customs in key markets', '商标已在中国海关及主要市场海关备案', '7'],
  ['ac3', 'ac', 'fa', 'Export documents state the brand correctly and the exporter holds authorisation', '出口单据正确申报品牌，出口方持有授权', '7'],
  ['on1', 'on', 'b', 'Main marketplaces are monitored and takedowns follow a written procedure', '主要电商平台有监控，下架投诉按书面流程处理', '8'],
  ['on2', 'on', 'b', 'Brand is enrolled in platform brand-protection programmes', '品牌已加入平台的品牌保护计划', '8'],
  ['sp1', 'sp', 'b', 'Suppliers are tiered by IP risk and high-risk ones are audited', '供应商按 IP 风险分级，高风险的已审核', '9'],
  ['sp2', 'sp', 'fa', 'Production volumes match material use and shipped quantities (no overruns)', '生产量与用料量、出货量一致（无超量生产）', '9'],
  ['sp3', 'sp', 'fab', 'Last audit’s findings are closed with evidence of root-cause fixes', '上次审核的发现项已关闭，并有根本原因已消除的证据', '10.4'],
]

export function ipItems(lang) {
  const z = lang === 'zh'
  return ITEMS.map(([id, phase, roles, en, zh, ref]) => ({
    id, phase, roles: roles.split(''), text: z ? zh : en,
    ref: z ? `第 ${ref} ${ref.includes('.') ? '节' : '章'}` : `§${ref}`,
  }))
}
