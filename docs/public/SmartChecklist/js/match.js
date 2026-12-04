// Placement engine: puts a spoken/typed finding on the right checklist item.
// Pure logic; the embedding function is injected so the same code runs in the browser and in Node tests.
//   embed(texts: string[], kind: 'query'|'passage') -> Promise<Float32Array[]> (L2-normalised)

const SPLIT_RE = /[。；;！!？?\n]+|(?<=[a-z0-9)])\.\s+|(?:另外|此外|还有|同时发现|also,?|additionally,?|another (?:finding|issue))\s*/i

export function splitFindings(text) {
  const parts = text.split(SPLIT_RE).map(s => (s || '').trim()).filter(Boolean)
  const out = []
  for (const p of parts) {
    // very short fragments ("and", "第二") belong to the previous finding
    if (out.length && (p.length < 6 || /^(and|but|并且|而且|但是)\b/i.test(p))) out[out.length - 1] += '，' + p
    else out.push(p)
  }
  return out.length ? out : [text.trim()]
}

const norm = s => s.toLowerCase().replace(/\s+/g, ' ')

// Text variants that represent one item in the vector index.
function itemTexts(it) {
  const t = []
  t.push(`${it.title_en}. ${it.req_en}`)
  t.push(`${it.title_zh}。${it.req_zh}`)
  for (const e of it.examples_en || []) t.push(e)
  for (const e of it.examples_zh || []) t.push(e)
  return t.filter(Boolean)
}

export async function buildIndex(items, embed, onProgress) {
  const texts = [], owner = []
  items.forEach((it, i) => itemTexts(it).forEach(t => { texts.push(t); owner.push(i) }))
  const vecs = []
  const B = 32
  for (let i = 0; i < texts.length; i += B) {
    vecs.push(...await embed(texts.slice(i, i + B), 'passage'))
    onProgress && onProgress(Math.min(1, (i + B) / texts.length))
  }
  const kw = items.map(it => [...(it.keywords_en || []), ...(it.keywords_zh || []), it.title_en, it.title_zh]
    .filter(Boolean).map(norm).filter(k => k.length >= 2))
  return { items, vecs, owner, kw }
}

export function serializeIndex(ix) {
  return { owner: ix.owner, dim: ix.vecs[0].length, flat: Array.from(concat(ix.vecs)) }
}
export function restoreIndex(items, ser) {
  const flat = Float32Array.from(ser.flat), vecs = []
  for (let i = 0; i < ser.owner.length; i++) vecs.push(flat.subarray(i * ser.dim, (i + 1) * ser.dim))
  const kw = items.map(it => [...(it.keywords_en || []), ...(it.keywords_zh || []), it.title_en, it.title_zh]
    .filter(Boolean).map(norm).filter(k => k.length >= 2))
  return { items, vecs, owner: ser.owner, kw }
}
function concat(arrs) {
  const out = new Float32Array(arrs.reduce((n, a) => n + a.length, 0)); let o = 0
  for (const a of arrs) { out.set(a, o); o += a.length }
  return out
}

let CRIT_W = 0.3
export function setCritWeight(w) { CRIT_W = w }

const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s }

// Score every item for one finding. Returns top-k [{idx, item, score, conf, why}]
export async function place(ix, finding, embed, k = 3, scope = null) {
  const [q] = await embed([finding], 'query')
  return placeVec(ix, q, finding, k, scope)
}

// Same, with the query vector already computed.
// scope (optional): Set of criterion codes, section letters or item ids that the auditor's label allows.
// Candidates then come from inside the scope; the best item outside it is added last, flagged `outside`.
export function placeVec(ix, q, finding, k = 3, scope = null) {
  const n = ix.items.length
  const best = new Float32Array(n).fill(-1), second = new Float32Array(n).fill(-1)
  for (let j = 0; j < ix.vecs.length; j++) {
    const i = ix.owner[j], s = dot(q, ix.vecs[j])
    if (s > best[i]) { second[i] = best[i]; best[i] = s } else if (s > second[i]) second[i] = s
  }
  const f = norm(finding)
  const scored = []
  for (let i = 0; i < n; i++) {
    const hits = ix.kw[i].filter(k => f.includes(k))
    const kwBoost = Math.min(0.06, hits.length * 0.025)
    // max similarity, plus a little credit when a second text variant also agrees
    const sem = best[i] + 0.25 * Math.max(0, second[i] - 0.75) * (best[i] > 0 ? 1 : 0)
    scored.push({ idx: i, item: ix.items[i], score: sem + kwBoost, sem: best[i], hits })
  }
  // criterion agreement: if several items of the same criterion score well, the criterion is more likely right
  const critTop = new Map()
  for (const s of scored) {
    const c = s.item.criterion, arr = critTop.get(c) || []
    arr.push(s.sem); critTop.set(c, arr)
  }
  for (const arr of critTop.values()) arr.sort((a, b) => b - a)
  for (const s of scored) {
    const arr = critTop.get(s.item.criterion)
    const other = arr[0] === s.sem ? arr[1] : arr[0]
    if (other !== undefined) s.score += CRIT_W * Math.max(0, other - 0.78)
  }
  scored.sort((a, b) => b.score - a.score)
  const pool = scope && scope.size ? scored.filter(s => inScope(s.item, scope)) : scored
  const top = (pool.length ? pool : scored).slice(0, Math.max(k, 5))
  // confidence: softmax over top-5 with a sharp temperature (e5 cosine scores are compressed around 0.8)
  const T = 0.015, m = top[0].score
  const ex = top.map(t => Math.exp((t.score - m) / T)), Z = ex.reduce((a, b) => a + b, 0)
  top.forEach((t, j) => { t.conf = ex[j] / Z })
  const out = top.slice(0, k)
  // the label narrowed the choice; still show the overall best item when it is clearly better
  if (pool !== scored && pool.length && scored[0] !== pool[0] && scored[0].score - pool[0].score > 0.02)
    out.push({ ...scored[0], conf: 0, outside: true })
  return out
}

export const inScope = (item, scope) => scope.has(item.criterion) || scope.has(item.section) || scope.has(item.id)

// Needs a human look?
export function needsReview(top) {
  if (!top.length) return true
  const [a, b] = top
  // two near-identical items of the same criterion (e.g. an RBA item and its scdd.pro twin): the criterion is clear
  // (also when three items of one criterion share the vote, e.g. after the auditor taught it a neighbour item)
  const sameCrit = top.filter(t => !t.outside && t.item.criterion === a.item.criterion).reduce((s, t) => s + t.conf, 0)
  if (b && sameCrit >= 0.75 && a.conf >= 0.3) return false
  return a.conf < 0.55 || (b && a.score - b.score < 0.01)
}

// --- Extract facts the report needs ---
const NUM_RE = /(\d+(?:[.,]\d+)?)\s*(%|小时|个?小时|h\b|hours?|天|days?|元|yuan|rmb|人|名|workers?|个|次|times|岁|years? old|周|weeks?|月|months?)?/gi
const CN_NUM = { 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 }

export function extractFacts(text) {
  const nums = []
  for (const m of text.matchAll(NUM_RE)) nums.push({ value: m[1], unit: (m[2] || '').toLowerCase() })
  for (const m of text.matchAll(/([一二两三四五六七八九十]+)\s*(个|名|人|次|天|小时|周)/g)) {
    const v = [...m[1]].reduce((s, c) => (c === '十' ? (s || 1) * 10 : s + CN_NUM[c]), 0)
    nums.push({ value: String(v), unit: m[2] })
  }
  return { nums }
}

export function missingQuantity(item, text) {
  const reqHasNumber = /\d/.test(item.req_en || '')
  return reqHasNumber && extractFacts(text).nums.length === 0
}

// --- Severity suggestion (auditor decides) ---
const PRIORITY = [
  /lock(ed)?\b.*(exit|door|gate)|(exit|door|gate).*\block(ed)?\b|chained/i, /锁(住|闭|上)?.{0,6}(出口|门|通道)|(出口|安全门|通道).{0,6}(上锁|锁住|锁闭)/,
  /child(ren)? (labou?r|worker)|under ?(16|15|14)|童工|未满(16|十六)/i,
  /passport|identity (card|document).*(kept|held|confiscat)|扣(押|留).{0,4}(身份证|护照)/i,
  /forced|bonded|debt bondage|强迫劳动|债务劳役|不准离开|限制人身/i,
  /imminent|collapse|explosion|即将|坍塌|爆炸/i,
  /bribe.*(official|government)|行贿.{0,4}(官员|政府)/i,
]
const MAJOR = [
  /blocked|obstruct|堵(塞|住)|占用|no (permit|licen[cs]e)|without (permit|licen[cs]e)|无证|未取得|超(过|出)|exceed|below minimum|低于最低|未(缴|购买|参加)|not paid|unpaid|拖欠|伪造|fake|falsif|double (books|records)|两套/i,
]
export function suggestSeverity(item, text) {
  if (PRIORITY.some(r => r.test(text))) return 'Priority'
  if (item && item.severity_hint) return item.severity_hint
  if (MAJOR.some(r => r.test(text))) return 'Major'
  return 'Minor'
}

// Learn from the auditor: a corrected finding becomes an extra example for that item (kept on this device).
export function addExample(ix, itemId, vec) {
  const i = ix.items.findIndex(it => it.id === itemId)
  if (i < 0) return false
  ix.vecs.push(vec); ix.owner.push(i)
  return true
}
