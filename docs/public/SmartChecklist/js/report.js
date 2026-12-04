// Builds the audit report as a self-contained HTML page (print or save as PDF from the browser).
import { blobDataURL } from './store.js?v=4'

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const SEV = ['Priority', 'Major', 'Minor', 'Risk', 'OFI']
const SRC = { observation: ['Site observation', '现场观察'], interview: ['Interview', '访谈'], document: ['Document review', '文件审查'],
  online: ['Online review (not verified on site)', '网络评价（未经现场核实）'] }
const SEV_ZH = { Priority: '优先不符合', Major: '严重不符合', Minor: '轻微不符合', Risk: '不符合风险', OFI: '改进机会' }

export async function buildReport(audit, findings, data, lang = 'en') {
  const z = lang === 'zh'
  const T = (en, zh) => (z ? zh : en)
  const items = new Map(data.items.map(i => [i.id, i])); for (const [o, n] of Object.entries(data.aliases || {})) if (items.has(n)) items.set(o, items.get(n))
  const confirmed = findings.filter(f => f.itemId && f.status !== 'deleted')
  const pending = findings.filter(f => !f.itemId && f.status !== 'deleted')

  // group by section → criterion → item
  const bySection = new Map()
  for (const f of confirmed) {
    const it = items.get(f.itemId); if (!it) continue
    const sec = it.section
    if (!bySection.has(sec)) bySection.set(sec, new Map())
    const crit = bySection.get(sec)
    if (!crit.has(it.criterion)) crit.set(it.criterion, [])
    crit.get(it.criterion).push({ f, it })
  }

  // summary table
  const secOrder = data.sections.map(s => s.code)
  let summary = `<table class="sum"><thead><tr><th>${T('Section', '章节')}</th>${SEV.map(s => `<th>${z ? SEV_ZH[s] : s}</th>`).join('')}<th>${T('Total', '合计')}</th></tr></thead><tbody>`
  const tot = Object.fromEntries(SEV.map(s => [s, 0]))
  for (const code of secOrder) {
    const sec = data.sections.find(s => s.code === code)
    const fs = confirmed.filter(f => items.get(f.itemId)?.section === code)
    if (!fs.length) continue
    const c = Object.fromEntries(SEV.map(s => [s, fs.filter(f => f.severity === s).length]))
    SEV.forEach(s => (tot[s] += c[s]))
    summary += `<tr><td>${esc(z ? sec.zh : sec.en)}</td>${SEV.map(s => `<td>${c[s] || ''}</td>`).join('')}<td><b>${fs.length}</b></td></tr>`
  }
  summary += `<tr class="t"><td>${T('Total', '合计')}</td>${SEV.map(s => `<td>${tot[s] || ''}</td>`).join('')}<td><b>${confirmed.length}</b></td></tr></tbody></table>`

  // findings
  let body = ''
  let n = 0
  for (const code of secOrder) {
    const crit = bySection.get(code); if (!crit) continue
    const sec = data.sections.find(s => s.code === code)
    body += `<h2>${esc(z ? sec.zh : sec.en)}</h2>`
    const critCodes = [...crit.keys()].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    for (const cc of critCodes) {
      const cname = data.criteria[cc]
      body += `<h3>${esc(cc)} ${esc(cname ? (z ? cname.zh : cname.en) : '')}</h3>`
      for (const { f, it } of crit.get(cc)) {
        n++
        const photos = []
        for (const p of f.photos || []) { const u = await blobDataURL(p); if (u) photos.push(u) }
        body += `<div class="f sev-${esc(f.severity)}">
          <div class="fh"><span class="no">${T('Finding', '发现')} ${n}</span><span class="sev">${esc(z ? SEV_ZH[f.severity] || f.severity : f.severity)}</span><span class="ref">${esc(it.id)} · ${esc(z ? it.title_zh : it.title_en)}</span></div>
          <p class="txt">${esc(f.text)}</p>
          ${f.location ? `<p class="meta"><b>${T('Location', '位置')}:</b> ${esc(f.location)}</p>` : ''}
          ${f.source && SRC[f.source] && f.source !== 'observation' ? `<p class="meta"><b>${T('Source', '来源')}:</b> ${esc(z ? SRC[f.source][1] : SRC[f.source][0])}</p>` : ''}
          <p class="meta"><b>${T('Requirement', '要求')}:</b> ${esc(z ? it.req_zh : it.req_en)}</p>
          ${f.note ? `<p class="meta"><b>${T('Auditor note', '审核员备注')}:</b> ${esc(f.note)}</p>` : ''}
          ${f.transcript && f.transcript !== f.text ? `<p class="meta orig"><b>${T('As recorded', '原始记录')}:</b> ${esc(f.transcript)}</p>` : ''}
          ${photos.length ? `<div class="ph">${photos.map(u => `<img src="${u}">`).join('')}</div>` : ''}
          <p class="meta small">${T('Recorded', '记录时间')}: ${new Date(f.created).toLocaleString()}</p>
        </div>`
      }
    }
  }

  const pend = pending.length
    ? `<h2>${T('Notes not yet placed on the checklist', '尚未归入清单的记录')}</h2>` + pending.map(f => `<div class="f"><p class="txt">${esc(f.text)}</p></div>`).join('')
    : ''

  return `<!doctype html><html lang="${z ? 'zh-CN' : 'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(audit.facility || 'Audit')} – ${T('Audit report', '审核报告')}</title>
<style>
body{font:14px/1.55 system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;color:#1c2733;max-width:900px;margin:24px auto;padding:0 16px;background:#fff}
h1{font-size:24px;margin:0 0 4px}h2{font-size:18px;border-bottom:2px solid #1f5fa8;padding-bottom:4px;margin-top:32px;color:#1f5fa8}h3{font-size:15px;margin:20px 0 8px}
.cover{border:1px solid #d6e4f5;background:#eaf2fb;padding:16px 20px;border-radius:8px}.cover td{padding:2px 16px 2px 0}
table.sum{border-collapse:collapse;width:100%;margin-top:12px}table.sum th,table.sum td{border:1px solid #c9d6e6;padding:6px 8px;text-align:center}table.sum td:first-child,table.sum th:first-child{text-align:left}table.sum th{background:#d6e4f5}tr.t td{background:#f3f7fc}
.f{border:1px solid #dde5ee;border-left:5px solid #9aa9b8;border-radius:6px;padding:10px 14px;margin:10px 0;page-break-inside:avoid}
.sev-Priority{border-left-color:#b3261e}.sev-Major{border-left-color:#d9822b}.sev-Minor{border-left-color:#c9a227}.sev-Risk{border-left-color:#5b8def}.sev-OFI{border-left-color:#2e9e6b}
.fh{display:flex;gap:10px;flex-wrap:wrap;align-items:baseline}.no{font-weight:700}.sev{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.03em}.ref{color:#51606f}
.txt{font-size:15px;margin:6px 0}.meta{margin:3px 0;color:#34424f}.orig{color:#6b7885;font-style:italic}.small{font-size:12px;color:#7b8794}
.ph{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.ph img{max-width:260px;max-height:200px;border-radius:4px;border:1px solid #ccd}
.sign{margin-top:40px;display:grid;grid-template-columns:1fr 1fr;gap:40px}.sign div{border-top:1px solid #333;padding-top:6px}
.note{font-size:12px;color:#6b7885;margin-top:24px}
@media print{body{margin:0}.noprint{display:none}}
</style></head><body>
<p class="noprint" style="text-align:right"><button onclick="print()">${T('Print / save as PDF', '打印 / 另存为 PDF')}</button></p>
<h1>${T('Audit report', '审核报告')}</h1>
<div class="cover"><table>
<tr><td><b>${T('Facility', '工厂')}</b></td><td>${esc(audit.facility)}</td></tr>
<tr><td><b>${T('Address', '地址')}</b></td><td>${esc(audit.address)}</td></tr>
<tr><td><b>${T('Audit dates', '审核日期')}</b></td><td>${esc(audit.dates)}</td></tr>
<tr><td><b>${T('Audit type / standard', '审核类型 / 标准')}</b></td><td>${esc(audit.standard || 'RBA VAP 8.1 + scdd.pro guides')}</td></tr>
<tr><td><b>${T('Auditor(s)', '审核员')}</b></td><td>${esc(audit.auditors)}</td></tr>
</table></div>
<h2>${T('Summary', '摘要')}</h2>
${confirmed.length ? summary : `<p>${T('No findings recorded.', '未记录发现。')}</p>`}
${audit.summary ? `<p>${esc(audit.summary)}</p>` : ''}
${body}
${pend}
<div class="sign"><div>${T('Auditor', '审核员')}</div><div>${T('Facility representative', '工厂代表')}</div></div>
<p class="note">${T('Checklist items without a finding are not listed. Absence of a finding is not a statement of conformance unless the auditor has recorded it. Severity levels follow RBA VAP 8.1 definitions; items marked SCDD come from the scdd.pro guides.',
    '未列出的清单项表示未记录发现，并不等于已确认符合。严重程度按 RBA VAP 8.1 定义；标为 SCDD 的项目来自 scdd.pro 指南。')}</p>
</body></html>`
}

export function toCSV(findings, data) {
  const items = new Map(data.items.map(i => [i.id, i])); for (const [o, n] of Object.entries(data.aliases || {})) if (items.has(n)) items.set(o, items.get(n))
  const rows = [['finding_id', 'item_id', 'criterion', 'item_title', 'severity', 'finding', 'location', 'note', 'transcript', 'photos', 'created', 'source', 'label']]
  for (const f of findings.filter(f => f.status !== 'deleted')) {
    const it = items.get(f.itemId) || {}
    rows.push([f.id, f.itemId || '', it.criterion || '', it.title_en || '', f.severity || '', f.text, f.location || '', f.note || '', f.transcript || '', (f.photos || []).length, new Date(f.created).toISOString(), f.source || '', f.label || ''])
  }
  return '﻿' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n')
}
