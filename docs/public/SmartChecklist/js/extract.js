// Pulls findings out of longer text: interview dialogue, audit narratives, copied online reviews.
// Pure logic like match.js (the embedding function is injected), so the Node tests run the same code.
//
//   extract(ix, data, text, embed, { topic }) -> { findings: [...], dropped, dialogue, review }
//
// Steps
//   1. Lines. Leading labels are read off each line:
//        topic labels   工时：… / Wages: … / #wages … / 【消防】… / [Dormitory] … / A3: …
//        speaker labels 审核员：… / Worker: … / Q: … / A: …
//      A topic label covers its line and the lines after it, until the next topic label or a blank line.
//   2. Noise from web pages (dates, stars, "Helpful", "回复") and small talk ("好的，谢谢") is dropped.
//   3. A question and the answer after it become one unit, so "一个月大概休两天吧" keeps its meaning.
//   4. Each sentence is cut at commas and "and / 并且 / 但是", each piece is placed, and pieces are joined
//      back when they land on the same item or are too short to stand alone.
//   5. Each finding gets a proposed item; questions nobody answered, statements that sound compliant and
//      text that matches no item well are kept but left unticked for the auditor.

import { placeVec, needsReview } from './match.js?v=6'

// Quick labels offered as buttons above the text box: [label en, label zh]. Each resolves through resolveTopic.
// The eight topics flagged most often in SLCP verification reports (about 5,000 VRFs, Dec 2026): wages,
// working hours, four health & safety areas (fire, permits, machines and electrical, chemicals), PPE and
// occupational health, and worker representation. Every other topic still works when typed (TOPIC_WORDS).
export const QUICK_LABELS = [
  ['Wages', '工资'], ['Hours', '工时'], ['Fire', '消防'], ['Permits', '证照'],
  ['Machines', '机器'], ['Chemicals', '化学品'], ['PPE', '劳保'], ['Union', '工会'],
]

// ---------- labels ----------
// Topic words auditors use, mapped to criteria (or whole sections). Criterion and section names in
// checklist.json are matched as well, so this list only needs the everyday words.
const TOPIC_WORDS = [
  [['A1'], 'forced labour|forced labor|forced|recruitment|recruitment fees|fees|deposit|deposits|contract|contracts|documents|passport|id|freedom of movement|强迫劳动|强迫|押金|招聘费|中介费|合同|劳动合同|证件|身份证|护照|离职|辞职'],
  [['A2'], 'child labour|child labor|young workers|juvenile|students|interns|apprentices|童工|未成年工|未成年|学生工|实习生|青年工人'],
  [['A3'], 'hours|working hours|work hours|overtime hours|rest|rest days|leave|holidays|工时|工作时间|加班时间|休息|休假|假期|请假'],
  [['A3', 'A4'], 'overtime|ot|加班'],
  [['A4'], 'wages|wage|pay|salary|payroll|benefits|social insurance|deductions|bonus|housing fund|provident fund|severance|工资|薪资|薪酬|薪水|待遇|福利|社保|社会保险|扣款|奖金|最低工资|公积金|住房公积金|经济补偿'],
  [['A5'], 'harassment|discrimination|abuse|treatment|respect|disability|disabled|骚扰|歧视|虐待|打骂|骂人|人道待遇|管理方式|残疾人'],
  [['A6'], 'union|unions|association|collective bargaining|worker committee|workers committee|worker representative|worker representatives|bipartite|工会|结社|集体谈判|职工代表|员工代表'],
  [['A.M', 'B.M', 'C.M', 'D.M'], 'management system|management systems|管理体系'],
  [['A.M', 'B.M'], 'grievance|grievances|complaints|suggestion box|投诉|申诉|意见箱'],
  [['B'], 'health and safety|h&s|hse|ehs|safety|安全|健康安全|职业健康安全'],
  [['B2'], 'fire|fire safety|emergency|emergencies|exits|evacuation|drills|消防|应急|疏散|逃生|安全出口|演习'],
  [['B3'], 'injury|injuries|accident|accidents|occupational disease|work injury|工伤|事故|职业病'],
  [['B4'], 'hygiene|industrial hygiene|noise|dust|exposure|卫生|工业卫生|噪音|噪声|粉尘|职业危害'],
  [['B4', 'C2'], 'chemicals|chemical|化学品|化学'],
  // PPE use sits under B1 (B1-13/14); noise, dust and health checks under B4
  [['B1', 'B4'], 'ppe|personal protective equipment|protective equipment|劳保|劳保用品|防护用品|个人防护|职业健康'],
  [['B5'], 'ergonomics|lifting|manual handling|standing|体力|搬运|人体工学|久站'],
  // "machines" in reports also covers electrical panels, forklifts, boilers and special equipment (B1-02/10/12)
  [['B6', 'B1'], 'machines|machine|machinery|equipment|机器|机械|设备|机电'],
  [['B6'], 'guarding|guards|lockout|防护罩|机器防护'],
  [['B1'], 'electrical|electric|electricity|电气|用电|配电'],
  // building, fire and H&S permits and certificates (B1-01/02), environmental permits (C1), legal registers
  [['B1', 'C1', 'B.M', 'A.M'], 'permits|permit|licences|licenses|licence|license|certificates|证照|许可证|执照|资质'],
  [['B7'], 'dorm|dorms|dormitory|dormitories|hostel|housing|accommodation|canteen|food|toilets|toilet|drinking water|sanitation|宿舍|住宿|食堂|饭堂|伙食|厕所|卫生间|饮用水|洗手间'],
  [['C'], 'environment|environmental|环境|环保'],
  [['C1'], 'eia|environmental permit|environmental permits|环评|排污许可|环境许可'],
  [['C2', 'C3'], 'waste|hazardous waste|废物|废弃物|固废|危废|危险废物'],
  [['C2'], 'hazardous substances|有害物质|危险化学品'],
  [['C4'], 'air|air emissions|emissions|exhaust|废气|排放|废气排放'],
  [['C5'], 'water|wastewater|effluent|废水|污水|排水|用水'],
  [['C6'], 'energy|carbon|ghg|climate|能源|能耗|碳排放|温室气体|碳'],
  [['D'], 'ethics|business ethics|商业道德|道德'],
  [['D1'], 'bribery|corruption|gifts|kickbacks|贿赂|腐败|回扣|礼品'],
  [['D3', 'X-IP'], 'ip|intellectual property|counterfeit|知识产权|假冒|防伪'],
  [['D5'], 'whistleblowing|retaliation|speak up|举报|报复|打击报复'],
  [['D6'], 'privacy|personal data|cctv|search|searches|隐私|个人信息|监控|搜身|搜包'],
  [['E'], 'supply chain|suppliers|supplier|供应链|供应商'],
  [['E3'], 'minerals|conflict minerals|cobalt|矿产|冲突矿产|钴'],
  [['X-SEC'], 'security|cyber|cybersecurity|guards on site|安保|网络安全|信息安全|数据安全'],
]
const SPEAKERS = {
  ask: /^(auditor|interviewer|assessor|q|q\d+|question|me|我|审核员|审核|稽核员|访谈员|访谈人|调查员|问)$/i,
  answer: /^(worker|workers|employee|employees|staff|operator|interviewee|respondent|manager|supervisor|hr|a|a\d+|answer|工人|员工|职工|受访者|受访人|主管|经理|组长|人事|答|工友|女工|男工)$/i,
}
// Review page headings: "Pros:" lines describe what is fine, "Cons:" lines what is wrong.
const PROS = /^(pros|advantages|the good|优点|好的方面|好处)$/i
const CONS = /^(cons|disadvantages|the bad|downsides|缺点|不足|槽点|不好的方面)$/i

const normLabel = s => s.toLowerCase().replace(/[_\-–]+/g, ' ').replace(/\s+/g, ' ').trim()
const CODE_RE = /^([A-EX])(\d|\.?M)?(?:-(\d{2}))?$/i

function topicTable(data) {
  if (data._topics) return data._topics
  const m = new Map()
  const add = (k, codes) => { k = normLabel(k); if (k.length < 2 && !/[一-鿿]/.test(k)) return; m.set(k, [...new Set([...(m.get(k) || []), ...codes])]) }
  for (const [codes, words] of TOPIC_WORDS) for (const w of words.split('|')) add(w, codes)
  for (const [code, c] of Object.entries(data.criteria)) { add(c.en, [code]); add(c.zh, [code]); add(code, [code]) }
  for (const s of data.sections) { add(s.en.replace(/^[A-Z]+\.\s*/, ''), [s.code]); add(s.zh.replace(/^[A-Z]+\.\s*/, ''), [s.code]) }
  return (data._topics = m)
}

// Label text -> { codes: [...], name } or null
export function resolveTopic(data, raw) {
  raw = String(raw || '').split(' · ')[0]          // "A3 · Working hours" from the Topic list
  const s = normLabel(raw)
  if (!s) return null
  const code = raw.trim().toUpperCase().match(CODE_RE)
  if (code) {
    const [, sec, mid, num] = code
    if (!mid) return data.sections.some(x => x.code === sec) ? { codes: [sec], name: sec } : null
    const crit = /M/.test(mid) ? `${sec}.M` : `${sec}${mid}`
    if (num) {
      const id = `${crit.replace('.', '')}-${num}`
      if (data.items.some(i => i.id === id)) return { codes: [id], name: id }
    }
    return data.criteria[crit] ? { codes: [crit], name: crit } : null
  }
  const t = topicTable(data)
  if (t.has(s)) return { codes: t.get(s), name: raw.trim() }
  // close forms: "wages and benefits" contains "wages"; "宿舍管理" contains "宿舍"
  let best = null
  for (const [k, codes] of t) {
    if (k.length < 2) continue
    const hit = /[一-鿿]/.test(k) ? s.includes(k) : new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\&]/g, '\\$&')}\\b`).test(s)
    if (hit && (!best || k.length > best.k.length)) best = { k, codes }
  }
  return best ? { codes: best.codes, name: raw.trim() } : null
}

// ---------- text clean-up ----------
const CJK = /[一-鿿]/
const isZh = s => (s.match(/[一-鿿]/g) || []).length >= Math.max(2, (s.match(/[a-z]{2,}/gi) || []).length)
const content = s => (s.match(/[一-鿿]/g) || []).length + (s.match(/[a-z]+/gi) || []).filter(w => w.length > 1).length * 2

// Lines that are page furniture rather than words about the factory.
const UI_WORDS = 'was this review helpful|helpful|unhelpful|report|reply|replies|share|read more|show more|see more|show less|translate|useful|rating|overall rating|recommend|ceo approval|yes|no|like|likes|anonymous|verified|有用|没用|无用|回复|举报|分享|展开|收起|点赞|赞|查看更多|全文|翻译|评分|综合评分|推荐|不推荐|匿名|匿名用户|置顶|楼主|已认证'
const NOISE_LINE = [
  new RegExp(`^(?:(?:${UI_WORDS})\\b|(?:${UI_WORDS})|[\\s\\d()（）:：·|/.,，?？-])+$`, 'i'),
  /\b(former|current) (employee|contractor|intern)\b/i,
  // review-site tags such as "离职员工 · 普工"; short lines only, and not the 现员工 inside 发现员工 / 体现员工
  /^[^。！？!?]{0,24}(?:在职员工|离职员工|前员工|(?<![发出体实])现员工)[^。！？!?]{0,24}$/,
  /^[\s★☆✩✭⭐\d./\-年月日:：,，()（）]*$/,
]
const NOISE_INLINE = [/[★☆✩✭⭐]+/g, /\b\d{4}[-/.]\d{1,2}[-/.]\d{1,2}\b/g, /\d{4}年\d{1,2}月\d{1,2}日?/g, /\b(rating|评分)\s*[:：]?\s*\d(\.\d)?\b/gi]

const CHATTER = /^(?:(?:hi|hello|good (?:morning|afternoon|evening)|morning|afternoon|thanks?(?: you)?(?: (?:very much|for (?:your|the) time|for joining))?|thank you for your time|ok(?:ay)?|i see|got it|sure|right|alright|bye|goodbye|see you|that's all|that is all|nothing else|no more|anything else|let's (?:start|begin|continue)|please (?:sit|have a seat)|你好|您好|早上好|下午好|谢谢(?:你|您)?(?:的配合)?|感谢(?:配合)?|好的|好|嗯+|哦+|明白了?|知道了|行|可以|没有了|就这些|就这样|再见|辛苦了|我们开始吧|请坐|不客气|对|是的|yes|yeah|yep|no|nope|没有|不是|有|是)[\s,，.。!！?？~、]*)+$/i
const isChatter = s => CHATTER.test(s.trim())
// a bare yes/no only means something as an answer
const BARE_YESNO = /^(yes|yeah|yep|no|nope|没有|不是|有|是|有的|是的|对)[\s,，.。!！]*$/i

const QWORD_ZH = /(吗|呢|么|嘛)\s*$|有没有|是不是|是否|多少|几点|几个|几天|几次|几岁|怎么|怎样|什么|哪|为什么|能不能|会不会|可不可以/
const QWORD_EN = /^(do|does|did|is|are|was|were|have|has|had|can|could|will|would|should|how|what|when|where|why|who|which|any)\b/i
function isQuestion(s, role) {
  const t = s.trim()
  if (/[?？]\s*$/.test(t)) return true
  if (role === 'answer') return false
  if (CJK.test(t)) return QWORD_ZH.test(t) && t.length <= 40 && !/[。!！]$/.test(t)
  return role === 'ask' && QWORD_EN.test(t)
}

// Sounds compliant: left unticked (auditors seldom record good practice as a finding).
const POS_ZH = /(还可以|还行|不错|挺好|很好|蛮好|满意|正常|按时发|按时给|准时发|准时给|从不拖欠|从来不拖欠|没有拖欠|不拖欠|都有|都会给|有补贴|没问题|没有问题|规范|干净|自己保管|自愿的?)/
const POS_EN = /\b(good|great|fine|nice|friendly|clean|on time|always paid|paid on time|no problems?|not a problem|satisfied|happy|voluntary|i keep it myself|we keep (?:it|them) ourselves|fair)\b/i
const NEG = /(不|没|无|未|拖欠|扣|罚|骂|差|低|超|强制|被迫|只|锁|堵|坏|脏|热死|累|危险|but|not|no\b|never|only|late|unpaid|forced|can't|cannot|won't|without|crowded|dirty|poor|bad|low|long hours|unsafe|broken|missing|lack|below|deduct|fined?|yell|shout|threat)/i
function soundsCompliant(s) {
  const pos = POS_ZH.test(s) || POS_EN.test(s)
  if (!pos) return false
  const rest = s.replace(new RegExp(POS_ZH.source, 'g'), '').replace(new RegExp(POS_EN.source, 'gi'), '').replace(/没有问题|没问题|不错|不拖欠|从不|从来不|no problems?|not a problem/gi, '')
    .replace(/^(?:no|nope|没有|不是|没)[\s,，.。]+/i, '')   // "No, I keep it myself" answers a question about a bad practice
  return !NEG.test(rest)
}

// ---------- splitting ----------
// Sentences, keeping their end mark so questions can be recognised.
function sentences(line) {
  const out = []
  const re = /[^。！？!?；;]+?(?:[。！？!?；;]+|$)|[^。！？!?；;]+$/g
  for (const m of line.matchAll(re)) {
    // English full stops: split "… date. The chemical …" but not "1.5x" or "e.g. "
    for (const p of m[0].split(/(?<=[a-z)\]"'%])\.\s+(?=[A-Z"'(])/)) {
      const t = p.trim()
      if (t) out.push(t)
    }
  }
  return out
}

// Clauses: cut at commas and joining words; pieces are joined back later if they belong together.
function clauses(sent) {
  const body = sent.replace(/[。！？!?；;.\s]+$/, '')
  const parts = body
    .split(/[，,](?!\d{3}\b)\s*|\s*(?:、?(?=但是|不过|而且|并且|另外|此外|同时还?|还有))|;\s*|\s+(?=(?:and|but|while|plus|whereas)\s+(?:the|a|an|two|three|four|five|\d+|some|most|many|no|all|workers?|staff|there|they|we|it|its|management|supervisors?|overtime|wages?|payroll|records?)\b)/i)
    .map(s => (s || '').trim().replace(/^(?:and|but|while|plus|whereas|但是|不过|而且|并且|另外|此外|同时还?|还有)[\s,，]*/i, '').trim())
    .filter(Boolean)
  // Written reports open with how the evidence was gathered: "Based on document review, it was noted that …",
  // "经文件审核和管理层访谈，发现…". That opening is not a finding of its own, so it stays with the clause after it.
  // The same goes for verdict words ("The response is inaccurate because", "Filled in error") and for a clause
  // that ends in "that" / "because". An opener can itself be a list ("During document review, management,
  // workers interview"), so it keeps absorbing the next clause until it says something.
  for (let i = 0; i < parts.length - 1; ) {
    if (opener(parts[i])) parts.splice(i, 2, parts[i] + (isZh(parts[i]) ? '，' : ', ') + parts[i + 1])
    else i++
  }
  return parts.length ? parts : [body]
}
const opener = s => OPENER_EN.test(s) || OPENER_ZH.test(s) || VERDICT.test(s) || /\b(?:that|because|as follows)\s*:?$/i.test(s) ||
  (EVIDENCE_ONLY.test(s) && !FINDING_WORD.test(s))
const FINDING_WORD = /\b(?:not|no|without|never|failed|exceed\w*|expired|missing|lack\w*|insufficient|only)\b|没有|未|无|不/i
const OPENER_EN = /^(?:based on|base on|per|as per|through|during|according to|upon|from|via|by|as verified through)\b(?!.*\b(?:not|no|without|never|failed|exceed\w*|expired|missing|lack\w*|noted|found|observed|saw|showed|revealed|is|are|was|were|had|has)\b).{0,120}$/i
// a clause made only of evidence sources: "management", "workers interview", "floor visits"
const EVIDENCE_ONLY = /^(?:and\s+)?(?:the\s+)?(?:documents?|documentation|records?|site|onsite|on-site|facility|factory|floor|management|workers?'?|employees?'?|hr|personnel|time|payroll)?\s*(?:reviews?|interviews?|observations?|tours?|walk-?throughs?|visits?|confirmation|declaration|inspection)?(?:\s+(?:and|&)\s+[\w' ]{0,40})?$/i
const VERDICT = /^(?:(?:the\s+)?(?:facility|factory)(?:'s)?\s+(?:original\s+)?(?:response|answer)|(?:the\s+)?(?:response|answer)|filled in error|input error|updated during verification|misunderstanding|mistake|the (?:facility|factory) selected incorrectly)\b[^,]{0,40}$/i
const OPENER_ZH = /^(?:经|通过|根据|依据|在)?[^，。]{0,24}(?:审核|审查|查看|检查|访谈|巡查|观察|核查|面谈|走访)(?:中|时|后)?(?:发现|得知|确认)?$/

// ---------- step 1+2: lines -> units ----------
const LABEL_RE = /^\s*(?:#([^\s#:：，,。]{1,30})\s*[:：]?|[【\[]([^【】\[\]]{1,30})[】\]]\s*[:：]?|([A-Za-z][A-Za-z0-9 &/'.-]{0,30}?|[一-鿿][一-鿿0-9A-Za-z]{0,9}|[A-EX](?:\d|\.?M)?(?:-\d{2})?)\s*[:：])\s*/

// base: { scope: Set|null, label } from the Topic field; inline labels override it
function parseLines(data, text, base) {
  // #tags and 【labels】 in the middle of a line start a new line
  const prepped = text.replace(/\r/g, '').replace(/(\S)\s*(?=#[^\s#\d][^\s#]*\s)/g, '$1\n').replace(/([^\n])(?=【)/g, '$1\n')
  const lines = []
  let scope = base.scope, label = base.label, polarity = null, header = false
  let dialogue = false, review = false
  for (let raw of prepped.split('\n')) {
    let line = raw.trim()
    if (!line) { scope = base.scope; label = base.label; polarity = null; header = false; continue }
    for (const r of NOISE_INLINE) line = line.replace(r, () => { review = true; return ' ' })
    line = line.replace(/\s{2,}/g, ' ').trim()
    if (!line || NOISE_LINE.some(r => r.test(line))) { review = true; continue }
    let role = null, unknownLabel = null, ownTopic = false
    for (let pass = 0; pass < 3; pass++) {
      const m = line.match(LABEL_RE)
      if (!m) {
        // spoken labels arrive with a comma instead of a colon: "工时，周日也要上班"
        const c = line.match(/^([一-鿿]{2,6}|[A-Za-z]+(?: [A-Za-z]+)?)\s*[，,]\s*/)
        const t = c && topicTable(data).get(normLabel(c[1]))
        if (t && line.length > c[0].length + 3) { scope = new Set(t); label = c[1]; line = line.slice(c[0].length); ownTopic = true; header = false }
        break
      }
      const explicit = m[1] || m[2], word = (explicit || m[3]).trim()
      const rest = line.slice(m[0].length)
      if (!explicit && SPEAKERS.ask.test(word)) { role = 'ask'; dialogue = true; line = rest; continue }
      if (!explicit && SPEAKERS.answer.test(word)) { role = 'answer'; dialogue = true; line = rest; continue }
      if (PROS.test(word)) { polarity = 'pos'; review = true; line = rest; continue }
      if (CONS.test(word)) { polarity = 'neg'; review = true; line = rest; continue }
      const t = resolveTopic(data, word)
      if (t) { scope = new Set(t.codes); label = word; line = rest; ownTopic = true; header = !rest.trim(); continue }
      if (explicit) { unknownLabel = word; label = word; scope = base.scope; line = rest; ownTopic = true; header = !rest.trim(); continue }
      // "Ms Li: …", "张师傅：…": a short unknown prefix is most likely a speaker
      if (word.length <= 12 && word.split(' ').length <= 3 && !/\d{2}/.test(word)) { role = 'answer'; line = rest; continue }
      break
    }
    // A label written in front of a finding ("消防：二楼安全出口锁住了") covers the lines that continue it,
    // but not a new speaker's line. A label on a line of its own is a heading: it covers the whole block.
    if (role && !ownTopic && !header && scope !== base.scope) { scope = base.scope; label = base.label }
    if (!line) continue
    lines.push({ text: line, role, scope, label, unknownLabel, polarity })
  }
  return { lines, dialogue, review }
}

// ---------- step 3: question + answer pairing ----------
function units(lines) {
  const out = []     // { ctx, sents: [], role, scope, label, unknownLabel, polarity, line }
  let q = null, dropped = 0
  const flushQ = () => { if (q) out.push({ ...q, question: true, sents: [] }); q = null }
  lines.forEach((ln, li) => {
    const ss = sentences(ln.text)
    let cur = null
    for (const s of ss) {
      if (isChatter(s) && !(q && ln.role !== 'ask' && BARE_YESNO.test(s))) { dropped++; continue }
      if (isQuestion(s, ln.role)) {
        if (cur) { out.push(cur); cur = null }
        if (q && q.line === li) { q.ctx += ' ' + s; continue }   // two questions in one breath
        flushQ()
        q = { ctx: s, line: li, role: ln.role, scope: ln.scope, label: ln.label, unknownLabel: ln.unknownLabel, polarity: ln.polarity }
        continue
      }
      if (q && ln.role !== 'ask') {
        cur = { ctx: q.ctx, sents: [s], line: li, role: ln.role, scope: ln.scope || q.scope, label: ln.label || q.label, unknownLabel: ln.unknownLabel || q.unknownLabel, polarity: ln.polarity }
        q = null
        continue
      }
      if (cur) cur.sents.push(s)
      else cur = { ctx: '', sents: [s], line: li, role: ln.role, scope: ln.scope, label: ln.label, unknownLabel: ln.unknownLabel, polarity: ln.polarity }
    }
    if (cur) out.push(cur)
  })
  flushQ()
  return { units: out, dropped }
}

// ---------- step 4+5: place, split, join ----------
const WEAK_LEN = 6        // shorter pieces (CJK chars, or 2×English words) never stand alone
const SEM_MIN = 0.80      // best similarity below this: probably not about any checklist item
// e5 similarities are bunched together, so "does this match an item?" is judged against sentences that
// carry no finding: a piece closer to these than to its best item is left unticked.
const NEUTRAL = [
  'We spoke with five workers from the production line.', 'I interviewed the HR manager and two supervisors.',
  'We toured the warehouse and the canteen.', 'The factory has about 500 workers in three buildings.',
  'The audit started at nine in the morning.', 'The worker has been here for two years.', 'Good colleagues.',
  'Thank you for your time, that is all.', 'I work on the sewing line.', 'The manager showed us the records.',
  '我们和生产线上的五个工人谈了话。', '审核员访谈了人事经理和两个主管。', '我们参观了仓库和食堂。',
  '工厂大概有五百个工人，三栋楼。', '审核早上九点开始。', '这个工人在这里做了两年。', '同事都挺好的。',
  '谢谢你的配合，就这些。', '我在车缝线上班。', '经理给我们看了记录。',
]
async function neutralVecs(ix, embed) {
  if (!ix._neutral) ix._neutral = await embed(NEUTRAL, 'passage')
  return ix._neutral
}
const dotp = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s }

export async function extract(ix, data, text, embed, opts = {}) {
  const topic = opts.topic ? resolveTopic(data, opts.topic) : null
  const base = topic ? { scope: new Set(topic.codes), label: topic.name } : { scope: null, label: '' }
  const { lines, dialogue, review } = parseLines(data, text, base)
  const { units: us, dropped } = units(lines)

  // pieces: one per clause, remembering which sentence and unit they came from
  const pieces = []
  us.forEach((u, ui) => {
    if (u.question) { pieces.push({ ui, si: 0, text: '', u }); return }
    u.sents.forEach((s, si) => clauses(s).forEach(c => pieces.push({ ui, si, text: c, u })))
  })
  const qtext = p => (p.u.ctx && p.si === 0 ? p.u.ctx + ' ' : '') + p.text
  const neutral = await neutralVecs(ix, embed)
  const placeAll = async ps => {
    const todo = ps.filter(p => !p.top)
    const vecs = todo.length ? await embed(todo.map(p => qtext(p) || p.u.ctx), 'query') : []
    todo.forEach((p, j) => {
      p.vec = vecs[j]
      p.top = placeVec(ix, vecs[j], qtext(p) || p.u.ctx, 3, p.u.scope)
      p.neutral = Math.max(...neutral.map(n => dotp(vecs[j], n)))
      p.unsure = needsReview(p.top.filter(t => !t.outside))
    })
  }
  await placeAll(pieces)

  // Join pieces back.
  //  - short pieces always join a neighbour in the same sentence
  //  - neighbours in one sentence (or one answer) that land on the same item become one finding
  //  - an unsure piece joins a neighbour in its sentence when the joined text places more clearly
  const vague = p => p.top[0].sem < SEM_MIN || p.neutral >= p.top[0].sem
  const short = p => content(p.text) < WEAK_LEN
  const sameItem = (a, b) => a.top[0].item.id === b.top[0].item.id
  const join = (a, b) => ({ ui: a.ui, si: a.si, u: a.u,
    text: a.text + (a.si !== b.si ? (isZh(a.text) ? '。' : '. ') : (isZh(a.text) ? '，' : ', ')) + b.text })
  const tried = new Set()
  for (let changed = true, guard = 0; changed && guard < 40; guard++) {
    changed = false
    for (let i = 0; i < pieces.length && !changed; i++) {
      const p = pieces[i]
      if (p.u.question) continue
      const prev = pieces[i - 1], next = pieces[i + 1]
      const sameSent = o => o && !o.u.question && o.ui === p.ui && o.si === p.si
      const sameUnit = o => o && !o.u.question && o.ui === p.ui
      let pair = null
      if (short(p) && (sameSent(prev) || sameSent(next))) pair = sameSent(prev) ? [prev, p] : [p, next]
      else if (sameSent(prev) && sameItem(prev, p)) pair = [prev, p]
      else if (sameUnit(prev) && sameItem(prev, p) && !vague(prev) && !vague(p)) pair = [prev, p]
      if (pair) {
        const m = join(...pair); await placeAll([m])
        pieces.splice(pieces.indexOf(pair[0]), 2, m); changed = true; continue
      }
      if (!(p.unsure || vague(p))) continue
      for (const o of [prev, next]) {
        if (!sameSent(o)) continue
        const key = o === prev ? o.text + '|' + p.text : p.text + '|' + o.text
        if (tried.has(key)) continue
        tried.add(key)
        const m = o === prev ? join(o, p) : join(p, o); await placeAll([m])
        // a piece about nothing in particular joins its neighbour; an unsure piece joins only when the
        // joined text is clear AND confirms the piece's own first choice (an extra card is cheaper
        // for the auditor than a finding hidden inside another one)
        const clear = !m.unsure && !vague(m)
        if (clear && (vague(p) || m.top[0].item.id === p.top[0].item.id)) {
          pieces.splice(pieces.indexOf(o === prev ? o : p), 2, m); changed = true; break
        }
      }
    }
  }

  // findings
  const findings = pieces.map(p => {
    const zh = isZh(p.u.ctx + p.text)
    const answer = p.text
    const shown = p.u.question ? p.u.ctx
      : p.u.ctx && p.si === 0 ? (zh ? `问：${p.u.ctx} 答：${answer}` : `Q: ${p.u.ctx} A: ${answer}`)
      : answer
    const top = p.top, best = top[0]
    let reason = null
    if (p.u.question) reason = 'question'
    else if (p.u.polarity === 'pos' || (p.u.polarity !== 'neg' && soundsCompliant(answer))) reason = 'positive'
    else if (vague(p) && !p.u.scope) reason = 'vague'   // a label means the auditor already said what it is about
    return {
      text: shown, answer, context: p.u.question ? '' : p.u.ctx, vec: p.vec,
      label: p.u.label || '', labelUnknown: p.u.unknownLabel || '', scope: p.u.scope && p.u.scope.size ? p.u.scope : null,
      top, review: p.unsure, include: !reason, reason, neutral: p.neutral,
    }
  })
  return { findings, dropped, dialogue, review }
}
