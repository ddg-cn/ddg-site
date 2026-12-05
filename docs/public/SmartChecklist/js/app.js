import * as S from './store.js?v=6'
import { buildIndex, serializeIndex, restoreIndex, place, needsReview, suggestSeverity, missingQuantity, addExample } from './match.js?v=6'
import { extract, QUICK_LABELS } from './extract.js?v=6'
import { buildReport, toCSV } from './report.js?v=6'

const $ = s => document.querySelector(s)
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const SEVS = ['Priority', 'Major', 'Minor', 'Risk', 'OFI']

const I18N = {
  zh: { title: '智能审核清单', tRec: '记录', tList: '清单', tReview: '待确认', tReport: '报告', area: '当前区域', speechLang: '语音语言', model: '语音模型',
    tap: '点击说话', stop: '点击停止', micHint: '可以一次说一条或多条发现，说完再点一次。', noteLbl: '发现内容（可修改，也可直接输入）', photo: '拍照', place: '归入清单',
    onlyF: '只看有发现的条款', reviewHint: '工具不确定归属的发现。请选择正确条款，或搜索条款。', facility: '工厂', dates: '审核日期', address: '地址', auditors: '审核员',
    summary: '总体摘要（可选）', openRep: '打开报告', backup: '备份（JSON）', newAudit: '新建审核', restore: '恢复备份', delAudit: '删除本次审核',
    privacy: '音频、文字和照片全部保存在本设备的浏览器中。模型首次下载后即可离线运行。清除浏览器数据前请先备份。',
    topic: '本段内容的议题（可选）', source: '来源', srcAuto: '自动识别', srcObs: '现场观察', srcInt: '访谈', srcDoc: '文件审查', srcOnl: '网络评价',
    cancel: '取消', checkBelow: '请检查下面的发现，然后保存。', nothingFound: '这段文字里没有找到发现。', reading: '正在从文本中提取发现…', pvFound: '在文本中找到 {n} 条可能的发现', pvSave: '保存已勾选的 {n} 条',
    pvSkipped: '已跳过 {n} 句寒暄或网页文字。', pvHint: '请检查每一条：取消勾选不是发现的内容，必要时修改文字或条款。',
    rQuestion: '没有回答的问题', rPositive: '听起来是符合的，若属于发现请勾选', rVague: '与清单条款都不太相关',
    unsure: '不确定，请选择条款', join: '⤒ 与上一条合并', outside: '标签之外', lblUnknown: '标签未识别', insLabel: '插入标签：',
    asrHint: '识别不准？请选定语音语言（不要用自动），并试试 Small。Large 需要带显卡的电脑（约 600 MB，只下载一次）。',
    silent: '没有听到说话声。请检查麦克风，靠近一点再说。', quiet: '录音音量很低，文字可能不准：请把手机拿近一些。',
    srcTag: { interview: '访谈', document: '文件', online: '网络评价（未核实）', observation: '现场' } },
}
const SRC_EN = { interview: 'Interview', document: 'Document', online: 'Online review (unverified)', observation: 'Observation' }
const srcName = s => (uiLang === 'zh' ? I18N.zh.srcTag[s] : SRC_EN[s]) || s
let uiLang = 'en'
const L = (k, en) => (uiLang === 'zh' && I18N.zh[k]) || en
function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (!el.dataset.en) el.dataset.en = el.textContent
    el.textContent = uiLang === 'zh' ? (I18N.zh[el.dataset.i18n] || el.dataset.en) : el.dataset.en
  })
  document.documentElement.lang = uiLang === 'zh' ? 'zh-CN' : 'en'
}

// ---------- worker bridge ----------
const worker = new Worker(new URL('./worker.js?v=4', import.meta.url), { type: 'module' })
let seq = 0; const waiting = new Map()
worker.onmessage = ({ data }) => {
  if (data.type === 'progress') { showProgress(data.task, data.pct); return }
  const w = waiting.get(data.id); if (!w) return
  waiting.delete(data.id); data.ok ? w.res(data.result) : w.rej(new Error(data.error))
}
const call = (type, payload, transfer) => new Promise((res, rej) => {
  const id = ++seq; waiting.set(id, { res, rej }); worker.postMessage({ id, type, ...payload }, transfer || [])
})
const embed = (texts, kind) => call('embed', { texts, kind })

function status(t) { $('#status').textContent = t || '' }
let progTimer
function showProgress(task, pct) {
  $('#progWrap').classList.remove('hide'); $('#prog').style.width = (pct || 0) + '%'
  status(task === 'asr' ? L('dlAsr', 'Downloading speech model (first time only)…') : L('dlEmb', 'Downloading matching model (first time only)…'))
  clearTimeout(progTimer); progTimer = setTimeout(() => $('#progWrap').classList.add('hide'), 1500)
}

// ---------- state ----------
let data, index, audit, findings = [], pendingPhotos = []
const resolveId = id => (data.aliases && data.aliases[id]) || id
const itemById = id => data.items.find(i => i.id === resolveId(id))
const itemLabel = it => `${it.id} · ${uiLang === 'zh' ? it.title_zh : it.title_en}`

async function init() {
  try { uiLang = localStorage.getItem('sc-lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en') } catch {}
  $('#uiLang').value = uiLang; applyI18n()
  // Speech settings are remembered. "Auto" guesses the language from the first seconds and often guesses
  // wrong on short or mixed Chinese/English clips, so the first default follows the interface language.
  try {
    $('#asrLang').value = localStorage.getItem('sc-asr-lang') || (uiLang === 'zh' ? 'chinese' : 'auto')
    $('#asrSize').value = localStorage.getItem('sc-asr-size') || 'base'
  } catch {}
  $('#asrLang').onchange = e => { try { localStorage.setItem('sc-asr-lang', e.target.value) } catch {} }
  $('#asrSize').onchange = e => { try { localStorage.setItem('sc-asr-size', e.target.value) } catch {} }
  status('Loading checklist…')
  data = await (await fetch('data/checklist.json', { cache: 'no-cache' })).json()
  fillLists()
  await loadAudits()
  status(L('prep', 'Preparing the matching model…'))
  const key = 'index:' + data.version
  const cached = await S.cacheGet(key)
  const pre = await loadPrebuilt()
  if (pre) index = pre
  else if (cached) index = restoreIndex(data.items, cached)
  else {
    index = await buildIndex(data.items, embed, p => { $('#progWrap').classList.remove('hide'); $('#prog').style.width = Math.round(p * 100) + '%' })
    await S.cacheSet(key, serializeIndex(index))
    $('#progWrap').classList.add('hide')
  }
  await loadLearned()
  status(`${L('ready', 'Ready.')} ${data.items.length} ${L('items', 'checklist items')}.`)
}

// Item search list, Topic list and the quick label buttons (all follow the UI language)
function fillLists() {
  $('#itemList').innerHTML = data.items.map(i => `<option value="${esc(itemLabel(i))}">`).join('')
  const zh = uiLang === 'zh'
  $('#topicList').innerHTML = [
    ...data.sections.filter(s => s.code !== 'X').map(s => `${s.code} · ${(zh ? s.zh : s.en).replace(/^[A-Z]+\.\s*/, '')}`),
    ...Object.entries(data.criteria).map(([c, n]) => `${c} · ${zh ? n.zh : n.en}`),
  ].map(v => `<option value="${esc(v)}">`).join('')
  $('#quickLabels').innerHTML = `<span class="mute" style="font-size:12px;align-self:center">${L('insLabel', 'Insert label:')}</span>` +
    QUICK_LABELS.map(([en, zhL]) => `<button type="button" data-l="${esc(zh ? zhL : en)}">${esc(zh ? zhL : en)}</button>`).join('')
  $('#quickLabels').querySelectorAll('button').forEach(b => b.onclick = () => insertLabel(b.dataset.l))
}
// Put "Label: " at the start of the line the cursor is on (or of a new line), so the text after it gets that topic.
function insertLabel(l) {
  const box = $('#note'), v = box.value, pos = box.selectionStart ?? v.length
  const sep = uiLang === 'zh' ? '：' : ': '
  const lineStart = v.lastIndexOf('\n', pos - 1) + 1
  const lineEnd = v.indexOf('\n', pos) < 0 ? v.length : v.indexOf('\n', pos)
  const line = v.slice(lineStart, lineEnd)
  let at, ins
  if (!line.trim()) { at = pos; ins = l + sep }                       // empty line: label here, then type
  else if (pos === v.length) { at = pos; ins = '\n' + l + sep }       // at the end: new labelled line
  else { at = lineStart; ins = l + sep }                              // inside a line: label that line
  box.value = v.slice(0, at) + ins + v.slice(at)
  const cur = at + ins.length; box.focus(); box.setSelectionRange(cur, cur)
}

// Index vectors built ahead of time (tests/build_index.mjs) so the first start is instant.
async function loadPrebuilt() {
  try {
    const meta = await (await fetch('data/index.json', { cache: 'no-cache' })).json()
    if (meta.version !== data.version) return null
    const flat = new Float32Array(await (await fetch('data/index.bin', { cache: 'no-cache' })).arrayBuffer())
    return restoreIndex(data.items, { owner: meta.owner, dim: meta.dim, flat })
  } catch { return null }
}

async function loadAudits(selectId) {
  let audits = (await S.all('audits')).sort((a, b) => b.created - a.created)
  if (!audits.length) { const a = newAuditObj(); await S.put('audits', a); audits = [a] }
  let cur = selectId; try { cur = cur || localStorage.getItem('sc-audit') } catch {}
  audit = audits.find(a => a.id === cur) || audits[0]
  $('#auditSel').innerHTML = audits.map(a => `<option value="${a.id}" ${a.id === audit.id ? 'selected' : ''}>${esc(a.facility || L('untitled', 'Untitled audit'))} · ${new Date(a.created).toLocaleDateString()}</option>`).join('')
  try { localStorage.setItem('sc-audit', audit.id) } catch {}
  for (const [k, el] of [['facility', '#aFacility'], ['dates', '#aDates'], ['address', '#aAddress'], ['auditors', '#aAuditors'], ['summary', '#aSummary']]) $(el).value = audit[k] || ''
  findings = (await S.byAudit(audit.id)).filter(f => f.status !== 'deleted').sort((a, b) => b.created - a.created)
  renderAll()
}
const newAuditObj = () => ({ id: S.uid(), created: Date.now(), facility: '', dates: new Date().toISOString().slice(0, 10), standard: 'RBA VAP 8.1 + scdd.pro guides' })

// ---------- recording ----------
let rec = null, chunks = []
$('#mic').onclick = async () => {
  if (rec) { rec.stop(); return }
  try {
    // mono, with the browser's own noise suppression, echo cancellation and level control switched on
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, noiseSuppression: true, echoCancellation: true, autoGainControl: true } })
    chunks = []
    rec = new MediaRecorder(stream)
    rec.ondataavailable = e => chunks.push(e.data)
    rec.onstop = async () => {
      stream.getTracks().forEach(t => t.stop())
      $('#mic').classList.remove('on'); $('#mic').textContent = L('tap', 'Tap to talk')
      const blob = new Blob(chunks, { type: rec.mimeType }); rec = null
      await transcribe(blob)
    }
    rec.start(); $('#mic').classList.add('on'); $('#mic').textContent = L('stop', 'Tap to stop')
  } catch (e) { status('Microphone not available: ' + e.message) }
}

async function transcribe(blob) {
  status(L('transcribing', 'Transcribing on this device…'))
  const ctx = new AudioContext({ sampleRate: 16000 })
  const buf = await ctx.decodeAudioData(await blob.arrayBuffer()); ctx.close()
  const { audio, peak } = prepAudio(buf.getChannelData(0))
  if (!audio) { status(L('silent', 'No speech heard. Check the microphone and speak closer to it.')); return }
  const t0 = performance.now()
  try {
    let text = await call('asr', { audio, language: $('#asrLang').value, size: $('#asrSize').value }, [audio.buffer])
    text = dropHallucinations(text)
    if (!text) { status(L('silent', 'No speech heard. Check the microphone and speak closer to it.')); return }
    const box = $('#note'); box.value = (box.value ? box.value.trim() + '\n' : '') + text
    box.dataset.transcript = (box.dataset.transcript ? box.dataset.transcript + '\n' : '') + text
    status(`${L('transcribed', 'Transcribed')} (${((performance.now() - t0) / 1000).toFixed(1)} s). ${L('check', 'Check the text, then place it.')}` +
      (peak < 0.05 ? ' ' + L('quiet', 'The recording was very quiet, so the text may be wrong: hold the phone closer.') : ''))
  } catch (e) { status('Speech recognition failed: ' + e.message) }
}

// Cut silence at both ends (Whisper invents text such as "Thank you." or "谢谢观看" on silence) and
// raise quiet recordings to a normal level. Returns { audio: null } when nothing louder than the noise floor was heard.
function prepAudio(raw) {
  const N = raw.length, win = 1600   // 0.1 s frames at 16 kHz
  let peak = 0
  for (let i = 0; i < N; i++) { const a = Math.abs(raw[i]); if (a > peak) peak = a }
  if (peak < 0.003) return { audio: null, peak }
  const rms = []
  for (let i = 0; i < N; i += win) { let s = 0; const e = Math.min(N, i + win); for (let j = i; j < e; j++) s += raw[j] * raw[j]; rms.push(Math.sqrt(s / (e - i))) }
  const sorted = [...rms].sort((a, b) => a - b), floor = sorted[Math.floor(sorted.length * 0.1)] || 0
  const loud = Math.max(floor * 3, peak * 0.05)
  let a = rms.findIndex(r => r > loud), b = rms.length - 1 - [...rms].reverse().findIndex(r => r > loud)
  if (a < 0) return { audio: null, peak }
  a = Math.max(0, a - 3); b = Math.min(rms.length - 1, b + 3)   // keep 0.3 s either side
  const out = raw.slice(a * win, Math.min(N, (b + 1) * win))
  const gain = Math.min(10, 0.9 / peak)
  if (gain > 1.05) for (let i = 0; i < out.length; i++) out[i] *= gain
  return { audio: out, peak }
}

// Phrases Whisper is known to produce from silence or noise; dropped when they are all there is.
const HALLU = /^(?:thank you\.?|thanks for watching!?|please subscribe\.?|you|bye\.?|谢谢观看[。！]?|谢谢[。！]?|请不吝点赞订阅转发打赏支持明镜与点点栏目|字幕由amara\.org社区提供|字幕志愿者.*|中文字幕.*|by .*字幕.*)$/i
function dropHallucinations(text) {
  return String(text || '').split(/\n+/).map(s => s.trim()).filter(s => s && !HALLU.test(s)).join('\n').trim()
}

$('#photo').onchange = async e => {
  for (const f of e.target.files) pendingPhotos.push(await S.putBlob(await shrink(f), 'photo'))
  e.target.value = ''; renderPendingPhotos()
}
async function renderPendingPhotos() {
  $('#photoCount').textContent = pendingPhotos.length ? `${pendingPhotos.length} 📷` : ''
  $('#pendingPh').innerHTML = (await Promise.all(pendingPhotos.map(S.blobURL))).map(u => `<img src="${u}">`).join('')
}
// keep photos at a report-friendly size
async function shrink(file, max = 1600) {
  try {
    const bmp = await createImageBitmap(file); const k = Math.min(1, max / Math.max(bmp.width, bmp.height))
    const c = new OffscreenCanvas(Math.round(bmp.width * k), Math.round(bmp.height * k)); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
    return await c.convertToBlob({ type: 'image/jpeg', quality: 0.82 })
  } catch { return file }
}

// ---------- placing ----------
// The text goes through the extractor. One clear finding is placed straight away (the quick spoken flow);
// anything more (a dialogue, notes, reviews) opens the preview so the auditor ticks what to keep.
let pv = null   // preview state: { rows, source, transcript, location }
const sevFor = (item, text, source) => source === 'online' && !/Priority/.test(suggestSeverity(item, text)) ? 'Risk' : suggestSeverity(item, text)
const detectSource = r => $('#source').value !== 'auto' ? $('#source').value : r.dialogue ? 'interview' : r.review ? 'online' : 'observation'

$('#placeBtn').onclick = async () => {
  const text = $('#note').value.trim(); if (!text) return
  if (!index) { status(L('notReady', 'The matching model is still loading…')); return }
  $('#placeBtn').disabled = true; status(L('reading', 'Reading the text…'))
  try {
    const r = await extract(index, data, text, embed, { topic: $('#topic').value.trim() })
    const source = detectSource(r)
    const transcript = $('#note').dataset.transcript || ''
    const rows = r.findings.map(f => ({ ...f, chosen: f.review ? null : f.top[0].item.id, severity: sevFor(f.review ? null : f.top[0].item, f.answer || f.text, source) }))
    pv = { rows, source, transcript, location: $('#area').value.trim(), dropped: r.dropped }
    if (rows.length === 1 && rows[0].include && !r.dialogue) await savePreview()
    else if (!rows.length) status(L('nothingFound', 'No finding found in this text.'))
    else { renderPreview(); status(L('checkBelow', 'Check the findings below, then save.')) }
  } catch (e) { status('Error: ' + e.message) }
  $('#placeBtn').disabled = false
}

function renderPreview() {
  const box = $('#preview'); box.classList.remove('hide')
  const on = pv.rows.filter(r => r.include).length
  $('#pvTitle').textContent = L('pvFound', 'Found {n} possible findings in the text').replace('{n}', pv.rows.length)
  $('#pvSub').textContent = (pv.dropped ? L('pvSkipped', 'Skipped {n} lines of small talk or page text.').replace('{n}', pv.dropped) + ' ' : '') + L('pvHint', 'Check each one: untick what is not a finding, fix the text or item where needed.')
  $('#pvSource').value = pv.source
  $('#pvSave').textContent = L('pvSave', 'Save {n} ticked').replace('{n}', on)
  $('#pvSave').disabled = !on
  const why = { question: L('rQuestion', 'Question with no answer'), positive: L('rPositive', 'Sounds compliant — tick it if it is a finding'), vague: L('rVague', 'Does not match any checklist item well') }
  $('#pvRows').innerHTML = pv.rows.map((r, i) => {
    const chips = r.top.map(t => `<span class="chip ${t.item.id === r.chosen ? 'sel' : ''} ${t.outside ? 'out' : ''}" data-i="${i}" data-item="${t.item.id}" title="${t.outside ? esc(L('outside', 'outside the label')) : ''}">${esc(itemLabel(t.item))}<span class="conf">${t.outside ? '↗' : Math.round(t.conf * 100) + '%'}</span></span>`).join('')
    return `<div class="pv ${r.include ? '' : 'off'}" data-i="${i}">
      <input type="checkbox" data-act="inc" ${r.include ? 'checked' : ''}>
      <div class="body">
        <div>${r.label ? `<span class="tag ${r.labelUnknown ? 'w' : ''}" title="${r.labelUnknown ? esc(L('lblUnknown', 'label not recognised')) : ''}"># ${esc(r.label)}</span>` : ''}${r.reason ? `<span class="tag w">${esc(why[r.reason])}</span>` : ''}${!r.chosen ? `<span class="tag w">⚠ ${esc(L('unsure', 'Not sure — pick an item'))}</span>` : ''}</div>
        <div class="row" style="align-items:flex-start;margin-top:4px">
          <textarea data-act="text">${esc(r.text)}</textarea>
          <select data-act="sev" style="flex:0 0 110px">${SEVS.map(s => `<option ${s === r.severity ? 'selected' : ''}>${s}</option>`).join('')}</select>
        </div>
        <div>${chips}</div>
        <div class="row" style="margin-top:4px">
          <input type="text" list="itemList" data-act="search" placeholder="${esc(L('other', 'Other item… (type to search)'))}">
          ${i ? `<button type="button" data-act="join" style="flex:0 0 auto">${esc(L('join', '⤒ Join with the one above'))}</button>` : ''}
        </div>
      </div></div>`
  }).join('')
  $('#pvRows').querySelectorAll('.pv').forEach(el => {
    const i = +el.dataset.i, r = pv.rows[i]
    el.querySelector('[data-act="inc"]').onchange = e => { r.include = e.target.checked; renderPreview() }
    el.querySelector('[data-act="text"]').onchange = e => { r.text = e.target.value; r.edited = true }
    el.querySelector('[data-act="sev"]').onchange = e => { r.severity = e.target.value; r.sevSet = true }
    el.querySelectorAll('.chip').forEach(c => c.onclick = () => pick(r, c.dataset.item))
    el.querySelector('[data-act="search"]').onchange = e => {
      const it = itemById(e.target.value.split(' · ')[0].trim()); if (!it) return
      if (!r.top.some(t => t.item.id === it.id)) r.top.push({ item: it, conf: 0 })
      pick(r, it.id)
    }
    const j = el.querySelector('[data-act="join"]'); if (j) j.onclick = () => joinUp(i)
  })
}
function pick(r, id) {
  r.chosen = id; r.include = true
  if (!r.sevSet) r.severity = sevFor(itemById(id), r.answer || r.text, pv.source)
  renderPreview()
}
// Two cards that are really one finding: join the text and place it again.
async function joinUp(i) {
  const a = pv.rows[i - 1], b = pv.rows[i]
  const zh = /[一-鿿]/.test(a.text)
  const text = a.text.replace(/[。.\s]+$/, '') + (zh ? '。' : '. ') + b.text
  const answer = (a.answer || a.text).replace(/[。.\s]+$/, '') + (zh ? '。' : '. ') + (b.answer || b.text)
  const top = await place(index, text, embed, 3, a.scope || b.scope)
  const review = needsReview(top.filter(t => !t.outside))
  pv.rows.splice(i - 1, 2, { ...a, text, answer, top, review, vec: null, include: true, reason: null, edited: true,
    chosen: review ? null : top[0].item.id, severity: sevFor(review ? null : top[0].item, answer, pv.source) })
  renderPreview()
}
$('#pvSource').onchange = e => {
  pv.source = e.target.value
  for (const r of pv.rows) if (!r.sevSet) r.severity = sevFor(r.chosen ? itemById(r.chosen) : null, r.answer || r.text, pv.source)
  renderPreview()
}
$('#pvCancel').onclick = () => { pv = null; $('#preview').classList.add('hide') }
$('#pvSave').onclick = () => savePreview()

async function savePreview() {
  const keep = pv.rows.filter(r => r.include)
  const now = Date.now()
  for (const [n, r] of keep.entries()) {
    const f = {
      id: S.uid(), auditId: audit.id, created: now + n, text: r.text,
      transcript: pv.rows.length === 1 ? pv.transcript : '',
      location: pv.location, candidates: r.top.filter(t => !t.outside || t.item.id === r.chosen).map(t => ({ id: t.item.id, conf: +(t.conf || 0).toFixed(3) })),
      itemId: r.chosen, severity: r.severity, photos: n === 0 ? pendingPhotos : [], status: 'open',
      source: pv.source, label: r.label || '', context: r.context || '',
    }
    await S.put('findings', f); findings.unshift(f)
    // the auditor chose a different item than the tool's first guess: remember the sentence for that item
    if (r.chosen && r.chosen !== r.top[0].item.id) learn(r.edited ? r.text : [r.context, r.answer || r.text].filter(Boolean).join(' '), r.chosen)
  }
  $('#note').value = ''; delete $('#note').dataset.transcript; pendingPhotos = []; renderPendingPhotos()
  pv = null; $('#preview').classList.add('hide')
  status(`${keep.length} ${L('placed', 'finding(s) placed.')}`)
  renderAll()
}

async function update(f, patch) { Object.assign(f, patch); await S.put('findings', f); renderAll() }

// When the auditor moves a finding to another item, remember it as an example for that item.
async function learn(text, itemId) {
  try {
    const [v] = await embed([text], 'passage')
    if (!addExample(index, itemId, v)) return
    const learned = (await S.cacheGet('learned')) || []
    learned.push({ itemId, text, v: Array.from(v) })
    await S.cacheSet('learned', learned)
  } catch {}
}
async function loadLearned() {
  for (const l of (await S.cacheGet('learned')) || []) addExample(index, resolveId(l.itemId), Float32Array.from(l.v))
}
async function choose(f, itemId) {
  const auto = f.candidates[0] && f.candidates[0].id
  await update(f, { itemId, severity: suggestSeverity(itemById(itemId), f.text) })
  if (itemId !== auto) learn(f.text, itemId)
}

// ---------- rendering ----------
async function findingCard(f, opts = {}) {
  const it = f.itemId && itemById(f.itemId)
  const chips = f.candidates.map(c => {
    const ci = itemById(c.id); if (!ci) return ''
    return `<span class="chip ${c.id === f.itemId ? 'sel' : ''}" data-act="pick" data-item="${c.id}">${esc(itemLabel(ci))}<span class="conf">${Math.round(c.conf * 100)}%</span></span>`
  }).join('')
  const photos = (await Promise.all((f.photos || []).map(S.blobURL))).filter(Boolean)
  const miss = it && missingQuantity(it, f.text)
  return `<div class="f ${f.severity} ${f.itemId ? '' : 'unplaced'}" data-id="${f.id}">
    <div class="row" style="align-items:flex-start">
      <textarea data-act="text" style="min-height:52px">${esc(f.text)}</textarea>
      <select data-act="sev" style="flex:0 0 120px">${SEVS.map(s => `<option ${s === f.severity ? 'selected' : ''}>${s}</option>`).join('')}</select>
    </div>
    ${f.source && f.source !== 'observation' ? `<div style="margin-top:4px"><span class="tag">${esc(srcName(f.source))}</span>${f.label ? `<span class="tag"># ${esc(f.label)}</span>` : ''}</div>` : f.label ? `<div style="margin-top:4px"><span class="tag"># ${esc(f.label)}</span></div>` : ''}
    ${it ? `<div class="mute" style="margin-top:4px">📌 <b>${esc(itemLabel(it))}</b> — ${esc(uiLang === 'zh' ? it.req_zh : it.req_en)}</div>` : `<div class="warn">⚠ ${L('notSure', 'Not sure where this belongs — pick one:')}</div>`}
    ${miss ? `<div class="warn">${L('needNum', 'This requirement has a numeric limit — add the number you observed (hours, days, amount, count).')}</div>` : ''}
    <div>${chips}</div>
    <div class="row" style="margin-top:6px">
      <input type="text" list="itemList" data-act="search" placeholder="${L('other', 'Other item… (type to search)')}">
      <input type="text" data-act="loc" value="${esc(f.location || '')}" placeholder="${L('area', 'Location')}">
    </div>
    ${photos.length ? `<div class="ph">${photos.map(u => `<img src="${u}">`).join('')}</div>` : ''}
    <div class="row" style="margin-top:6px;justify-content:flex-end">
      <label class="chip" style="flex:0 0 auto">📷<input type="file" accept="image/*" capture="environment" multiple hidden data-act="addph"></label>
      <button data-act="del" style="flex:0 0 auto;color:var(--rec)">✕</button>
    </div>
  </div>`
}

function bindCards(root) {
  root.querySelectorAll('.f').forEach(el => {
    const f = findings.find(x => x.id === el.dataset.id); if (!f) return
    el.querySelectorAll('[data-act="pick"]').forEach(c => c.onclick = () => choose(f, c.dataset.item))
    el.querySelector('[data-act="sev"]').onchange = e => update(f, { severity: e.target.value })
    el.querySelector('[data-act="text"]').onchange = e => update(f, { text: e.target.value })
    el.querySelector('[data-act="loc"]').onchange = e => update(f, { location: e.target.value })
    el.querySelector('[data-act="search"]').onchange = e => {
      const id = e.target.value.split(' · ')[0].trim(); const it = itemById(id)
      if (it) { if (!f.candidates.some(c => c.id === id)) f.candidates.push({ id, conf: 0 }); choose(f, id) }
    }
    el.querySelector('[data-act="addph"]').onchange = async e => {
      const ids = []; for (const file of e.target.files) ids.push(await S.putBlob(await shrink(file), 'photo'))
      update(f, { photos: [...(f.photos || []), ...ids] })
    }
    el.querySelector('[data-act="del"]').onclick = () => { if (confirm(L('confirmDel', 'Delete this finding?'))) { update(f, { status: 'deleted' }); findings = findings.filter(x => x !== f) } }
  })
}

async function renderAll() {
  // recent
  const recent = findings.slice(0, 8)
  $('#recent').innerHTML = (recent.length ? `<h3>${L('recent', 'Latest findings')} (${findings.length})</h3>` : '') + (await Promise.all(recent.map(f => findingCard(f)))).join('')
  bindCards($('#recent'))
  // review
  const rv = findings.filter(f => !f.itemId)
  $('#reviewList').innerHTML = rv.length ? (await Promise.all(rv.map(f => findingCard(f)))).join('') : `<p class="mute">${L('nothing', 'Nothing to review.')}</p>`
  bindCards($('#reviewList'))
  document.querySelector('[data-tab="review"]').textContent = `${L('tReview', 'To review')}${rv.length ? ` (${rv.length})` : ''}`
  renderTree()
}

function renderTree() {
  const q = $('#search').value.trim().toLowerCase(), only = $('#onlyF').checked
  const count = new Map(); findings.forEach(f => f.itemId && count.set(f.itemId, (count.get(f.itemId) || 0) + 1))
  let html = ''
  for (const sec of data.sections) {
    const its = data.items.filter(i => i.section === sec.code).filter(i => (!only || count.get(i.id)) &&
      (!q || [i.id, i.title_en, i.title_zh, i.req_en, i.req_zh, ...(i.keywords_en || []), ...(i.keywords_zh || [])].join(' ').toLowerCase().includes(q)))
    if (!its.length) continue
    const crits = [...new Set(its.map(i => i.criterion))]
    const nSec = its.reduce((n, i) => n + (count.get(i.id) || 0), 0)
    html += `<details class="sec" ${q || only ? 'open' : ''}><summary>${esc(uiLang === 'zh' ? sec.zh : sec.en)}${nSec ? `<span class="badge">${nSec}</span>` : ''}</summary>`
    for (const c of crits) {
      const ci = its.filter(i => i.criterion === c), nC = ci.reduce((n, i) => n + (count.get(i.id) || 0), 0)
      const cn = data.criteria[c]
      html += `<details class="crit" ${q || only ? 'open' : ''}><summary>${esc(c)} ${esc(cn ? (uiLang === 'zh' ? cn.zh : cn.en) : '')}${nC ? `<span class="badge">${nC}</span>` : ''}</summary>`
      for (const i of ci) {
        const fs = findings.filter(f => resolveId(f.itemId) === i.id)
        html += `<div class="item"><div class="t">${esc(itemLabel(i))}${fs.length ? `<span class="badge">${fs.length}</span>` : ''}</div>
          <div class="mute">${esc(uiLang === 'zh' ? i.req_zh : i.req_en)}</div>
          ${i.docs && i.docs.length ? `<div class="mute">📄 ${esc(i.docs.join('; '))}</div>` : ''}
          ${fs.map(f => `<div class="mute">• <b>${f.severity}</b> ${esc(f.text)}</div>`).join('')}</div>`
      }
      html += '</details>'
    }
    html += '</details>'
  }
  $('#tree').innerHTML = html || `<p class="mute">${L('noMatch', 'No matching items.')}</p>`
}
$('#search').oninput = renderTree; $('#onlyF').onchange = renderTree

// ---------- tabs, audit, report ----------
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => {
  document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('on', x === b))
  document.querySelectorAll('main>section').forEach(s => s.classList.toggle('hide', s.id !== 'tab-' + b.dataset.tab))
})
$('#uiLang').onchange = e => { uiLang = e.target.value; try { localStorage.setItem('sc-lang', uiLang) } catch {}; applyI18n(); fillLists(); if (pv) renderPreview(); renderAll() }
$('#auditSel').onchange = e => loadAudits(e.target.value)
for (const [k, el] of [['facility', '#aFacility'], ['dates', '#aDates'], ['address', '#aAddress'], ['auditors', '#aAuditors'], ['summary', '#aSummary']])
  $(el).onchange = async e => { audit[k] = e.target.value; await S.put('audits', audit); if (k === 'facility') loadAudits(audit.id) }
$('#newAudit').onclick = async () => { const a = newAuditObj(); await S.put('audits', a); loadAudits(a.id) }
$('#delAudit').onclick = async () => { if (confirm(L('confirmDelA', 'Delete this audit and all its findings and photos on this device?'))) { await S.deleteAudit(audit.id); try { localStorage.removeItem('sc-audit') } catch {}; loadAudits() } }

const download = (name, blob) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000) }
const fname = ext => `${(audit.facility || 'audit').replace(/[\\/:*?"<>|]/g, '_')}_${audit.dates || ''}.${ext}`

$('#repBtn').onclick = async () => {
  const html = await buildReport(audit, findings, data, $('#repLang').value)
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
  const w = window.open(url, '_blank'); if (!w) download(fname('html'), new Blob([html], { type: 'text/html' }))
}
$('#csvBtn').onclick = () => download(fname('csv'), new Blob([toCSV(findings, data)], { type: 'text/csv' }))
$('#bakBtn').onclick = async () => {
  const fs = []; for (const f of findings) fs.push({ ...f, photoData: await Promise.all((f.photos || []).map(S.blobDataURL)) })
  download(fname('json'), new Blob([JSON.stringify({ app: 'smart-checklist', v: 1, audit, findings: fs })], { type: 'application/json' }))
}
$('#restore').onchange = async e => {
  const file = e.target.files[0]; if (!file) return
  const b = JSON.parse(await file.text()); if (b.app !== 'smart-checklist') return alert('Not a Smart Checklist backup')
  const a = { ...b.audit, id: S.uid() }; await S.put('audits', a)
  for (const f of b.findings) {
    const photos = []; for (const d of f.photoData || []) if (d) photos.push(await S.putBlob(await (await fetch(d)).blob(), 'photo'))
    const { photoData, ...rest } = f; await S.put('findings', { ...rest, id: S.uid(), auditId: a.id, photos })
  }
  e.target.value = ''; loadAudits(a.id)
}

init().catch(e => status('Error: ' + e.message))
