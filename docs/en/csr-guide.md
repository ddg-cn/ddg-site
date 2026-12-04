---
title: Social Compliance Audit Guide
description: "A practical guide to labour and social compliance audits: requirements, Chinese law, audit methods, red flags and common corrective actions across nine topics, for factories, buyers and auditors"
outline: [2, 3]
---

<script setup>
import ExitChecklist from '../components/ExitChecklist.vue'
import { CSR_PHASES, CSR_ROLES, csrItems } from '../components/csr/checklist.js'
</script>

# Social Compliance Audit Guide

**How workers are treated: what audits check, what the law says, and how to fix problems.**

*November 2026 edition. For: factories (owners, HR, EHS, compliance), buyers (sourcing, compliance), and social compliance auditors and verifiers (SMETA, amfori BSCI, RBA, SA8000, SLCP, etc.). Focus on small and medium-sized manufacturers in China.*

::: tip How to use this guide
- **Short on time?** Read "Key points" and the topic map below, then go to the topics you care about.
- **Factory preparing for an audit?** Use Chapter 2 to see which type of audit your customer uses, then read the "Factory self-check" at the end of each topic chapter (Chapters 3–11), and prepare documents with Section 12.2.
- **Just received audit findings?** Go to "Common findings and corrective actions" for that topic, then see Chapters 6–7 of the [Due Diligence Practical Guide](/en/dd-guide) on how to track them.
- **Buyer who needs to read audit reports?** Chapter 2, Chapter 12 (especially 12.10, the limits of audits) and the Chapter 16 red flags table.
- **Auditor?** "How auditors check" in each chapter, plus Chapters 12 and 16.
:::

---

## Key points

1. **Working hours, wages and health and safety are the three topics with the most findings.** Most serious problems can be found by cross-checking attendance, payroll and bank records.
2. **Chinese law is the minimum; customer standards are usually stricter.** Where they differ, follow the stricter one.
3. **Documents that are "too perfect" are a signal in themselves.** Auditors compare documents, the site and worker interviews against each other.
4. **Corrective action must remove the root cause, not just fill in documents.** If the same finding keeps coming back, the management system has not changed.
5. **Audits have blind spots.** Building structure, coached workers and double books need methods beyond the audit.
6. **Zero-tolerance issues do not go through the normal corrective action process.** Child labour, forced labour and life-threatening safety hazards must be dealt with immediately.

### Topic map

| Topic | Chapter | Most common findings | Severity |
|-|-|-|-|
| Child labour and young workers | 3 | Young workers not registered, no health check, doing prohibited work | Child labour: zero tolerance |
| Forced labour | 4 | Holding ID documents, deposits, restrictions on resigning | Zero tolerance |
| Freedom of association and collective bargaining | 5 | Trade union or workers' congress exists only on paper | Medium |
| Discrimination and harassment | 6 | Gender or age limits in hiring, pregnancy tests | Medium–high |
| Discipline and dignity | 7 | Fines, verbal abuse | Medium–high |
| Occupational health and safety | 8 | Blocked fire exits, chemical management, missing occupational health checks | High; zero tolerance when life-threatening |
| Working hours | 9 | Excessive overtime, more than 6 days in a row | High |
| Wages and benefits | 10 | Underpaid overtime, social insurance not paid for all workers | High |
| Management systems | 11 | Policies exist but are not applied, no risk assessment | Medium |

## 1. What a social compliance audit is and why it is done

**Key points**
- A social compliance audit (also called a factory audit, social audit or social compliance assessment) is a commercial activity in which a buyer or industry body hires a third party to check a factory's labour, health and safety, environmental and business ethics conditions against a code of conduct. It is not government enforcement.
- Audit results directly affect orders: whether the factory gets onto the supplier list, whether orders continue, and how often it must be re-audited.
- An audit is only a "snapshot" of one day. It can find problems in records and on site, but it cannot prove that a factory is "good", and it cannot replace the buyer's own due diligence.
- For factories, the cheapest approach is to make compliance part of daily management, not to rush to prepare before each audit.

### 1.1 What a social compliance audit is

A social compliance audit uses a written standard (a customer code of conduct, or a programme such as SMETA, amfori BSCI, RBA or SA8000) and three methods — **document review, site tour, and management and worker interviews** — to check whether a factory:

- complies with local labour, safety and environmental laws;
- meets requirements in the standard that go beyond the law (such as limits on working hours, a grievance mechanism, zero recruitment fees);
- has a management system that keeps working, not just one that passes on audit day.

There are many names in use: factory audit, social compliance audit, human rights audit, code of conduct audit (COC audit), ethical audit, SLCP verification, and so on. Customer codes also have different names: supplier code of conduct, sourcing code, Code of Conduct, Supplier Standards. The content is broadly the same.

**How it differs from government inspections**

| | Social compliance audit | Government labour/safety inspection |
|---|---|---|
| Initiated by | Buyers, industry bodies, the factory itself | Human resources and social security, emergency management, fire, health and other authorities |
| Basis | Code of conduct + local law | Laws and regulations |
| Consequences | Corrective action, re-audit, fewer orders, end of business relationship | Order to correct, fines, suspension of production |
| Relationship | Neither replaces the other | |

For example, if a factory uses child labour, the labour authority can fine it 5,000 yuan per child per month under Art. 6 of the Provisions on the Prohibition of Using Child Labour (《禁止使用童工规定》); the buyer may end all orders. Passing an audit does not mean the factory cannot be penalised, and being penalised does not necessarily mean the audit will fail — but auditors treat penalty records as important evidence.

**What it is not**

- **Not a "good factory" certificate.** Most audit programmes (SMETA, amfori BSCI, SLCP) do not issue certificates, only reports or ratings. Even certifications such as SA8000 and WRAP only show that the system met the requirements at the time of the audit. When Rana Plaza collapsed, some factories in the building had previously passed social audits; see the [Rana Plaza case (Chinese)](/zh/cases/csr/rana-plaza).
- **Not due diligence itself.** Due diligence is the whole process by which a buyer identifies, prevents, mitigates and accounts for human rights and environmental risks in its supply chain (policy, risk assessment, action, tracking, communication, remedy). An audit is only one tool for collecting information within that process. A buyer that only "collects audit reports" does not meet the requirements of due diligence laws. See the [Supply Chain Due Diligence Guide](/en/dd-guide).
- **Not a one-time exam.** Problems found in an audit need corrective action and must be closed through a follow-up audit or by submitting evidence; many programmes also require regular re-audits.

### 1.2 Who requires audits, and why

**Who requires them**

| Who | Typical practice |
|---|---|
| Brands and retailers | Write audits into supplier onboarding and contract terms; specify which audit programmes and audit firms they accept |
| Traders and agents | Organise factory audits according to their customers' requirements, often help factories prepare and carry out corrective actions |
| Industry bodies and multi-stakeholder initiatives | Set common standards (SMETA, amfori BSCI, RBA, SLCP, etc.) so that one report can be used by several buyers |
| Factories themselves | Voluntarily do SA8000, SLCP self-assessments or internal audits to win orders and manage tier-2 suppliers |

**Why they require them**

1. **The law has put responsibility on buyers.** European due diligence laws (such as Germany's Supply Chain Due Diligence Act, LkSG, and the EU Corporate Sustainability Due Diligence Directive, CSDDD) and import restrictions such as the US Uyghur Forced Labor Prevention Act (UFLPA) require or push buyers to know what happens in their supply chains. Buyers then pass these requirements on to Chinese factories through contracts, questionnaires, audits and traceability documents. The factory itself may not be directly subject to these foreign laws, but it feels them through customer contracts.
2. **Reputation and investor pressure.** Supply chain problems exposed by media, trade unions and NGOs directly affect brand sales and share prices, and investors also require companies to disclose supply chain risks.
3. **Business risk management.** Unpaid wages, strikes, fires, supply disruption and goods held at customs all affect delivery. Audits are one way for buyers to understand supplier stability.

What buyers focus on changes over time: in the past it was mainly working hours and wages; now there is more and more attention on recruitment fees and forced labour risk, grievance mechanisms, subcontracting transparency, raw material sources and environmental data.

### 1.3 What it means for factories

**Orders**

Audit results are usually used as:
- **An entry requirement**: without an acceptable audit report, the factory cannot get onto the supplier list;
- **A basis for orders**: factories with high ratings have longer re-audit cycles and stable orders; factories with low ratings must correct problems within a deadline, and new orders may be paused in the meantime;
- **A reason to exit**: zero-tolerance issues (child labour, forced labour, falsification or obstruction of the audit, undeclared subcontracting, serious physical harm, major safety hazards) often lead to the immediate end of the business relationship.

**Cost**

Repeated audits are one of factories' biggest complaints: the same factory goes through several largely overlapping audits a year for different customers, each time paying audit fees, preparing documents and stopping work for interviews. Ways to reduce cost:
- Ask each customer which programmes it accepts, and use one shared report (SMETA, amfori BSCI, SLCP, RBA) to satisfy as many customers as possible; see Section 2.3;
- Keep documents and records in order as a matter of routine, instead of preparing them specially for each audit;
- Carry out real corrective actions to reduce the number of follow-up audits.

**What happens if you do nothing**

- New customers will not come in, and existing customers will gradually cut orders as their compliance requirements tighten;
- You will keep facing audit after audit, rushing to prepare each time, at higher cost;
- Reports on shared platforms can be seen by several customers, so problems and inconsistencies are exposed to all customers at once;
- If falsified records are found, the consequences are usually more serious than the original problem.

::: tip "Trade barrier or driver of improvement?"
Some people see social compliance audits as a trade barrier set by developed countries. Some facts worth considering:
- The same audits are carried out in factories in India, Vietnam, Bangladesh, Türkiye and even Europe itself; the core content of the standards does not change with a country's level of development;
- Audit reports are mostly seen only by the commissioning party and authorised customers; they are not public and do not decide trade rulings such as anti-dumping cases;
- Most requirements are already part of Chinese law (minimum wage, overtime pay, social insurance, overtime limits, fire safety).

On the other hand, audits do not automatically bring improvement. Factories' motivation to improve comes mainly from orders: if audit results do not affect orders, few factories carry out corrective actions on their own; if they do affect orders, corrective action — or "the appearance of corrective action" — comes quickly. Better labour conditions do not necessarily mean higher costs: better pay and attendance systems, lower turnover, and fewer injuries and less rework often offset the investment. Lasting improvement needs the factory to treat compliance as part of management, and also needs buyers to give workable room on price and lead times.
:::

### 1.4 What audits can and cannot do

| Can do | Cannot do |
|---|---|
| Find problems with working hours, wages, social insurance and contracts by cross-checking documents | Guarantee compliance on every day before and after the audit |
| Find visible fire, electrical, machinery and chemical hazards | Assess building structural safety (this needs a professional structural assessment) |
| Learn about workers' real situation through confidential interviews | Get the truth when workers have been coached, threatened or do not trust the auditor |
| Judge whether a management system exists and works | Find undeclared subcontractors or outsourced processing sites (unless there are leads) |
| Set corrective action requirements and follow them up to closure | Solve root causes created by buyers' purchasing practices, such as price and lead-time pressure |
| Let several buyers share the same data | Replace the buyer's own risk assessment and due diligence |

Main limits:
- **Snapshot**: an audit of one to a few days reflects only the situation at that time; announced audits are especially easy to "prepare for". Unannounced and semi-announced audits are increasing.
- **Falsification**: double books, signatures by others and coaching workers to give the same answers still happen. Auditors find these by cross-checking (attendance, payroll, production records, shipping records, access control, electricity bills); see the later topic chapters for specific methods.
- **Scope**: an audit usually covers only the factory at one address and rarely extends to tier-2 suppliers, outsourced processing and raw materials.
- **Independence**: the fee is usually paid by the factory, audit firms compete with each other, and audit quality varies. Choosing APSCA member firms and qualified auditors reduces this risk.

Conclusion: treat an audit as a mirror, not a pass. Factories use it to find problems, buyers use it as one source of information for due diligence, and auditors use it to record the facts truthfully.

## 2. Applicable rules and audit programmes

**Key points**
- Three layers of rules apply in every audit at the same time: Chinese law, international labour standards, and the customer's or audit programme's code.
- The core content of the audit programmes is very similar; the differences are mainly in working-hour limits, wages (living wage), grievance mechanisms, recruitment fees, rating methods and how reports are shared.
- Where the law and a standard differ, apply whichever gives workers more protection; where a standard requires something the law does not allow, follow the law and meet the standard's purpose in a way the law allows.

### 2.1 Chinese labour law

When auditing in China, auditors judge first against Chinese law. Only the main laws and regulations are listed below; specific articles and calculation methods are explained in each topic chapter. Local rules (minimum wage, high-temperature allowance, social insurance contribution base and rates, approval of comprehensive or flexible working-hour systems, etc.) vary by location; follow what the local human resources and social security bureau and other authorities publish.

| Area | Main laws and regulations |
|---|---|
| Employment relations in general | Labour Law (《劳动法》), Labour Contract Law (《劳动合同法》), Regulations for the Implementation of the Labour Contract Law (《劳动合同法实施条例》), Employment Promotion Law (《就业促进法》), Law on Mediation and Arbitration of Labour Disputes (《劳动争议调解仲裁法》) |
| Wages, working hours, leave | Interim Provisions on Wage Payment (《工资支付暂行规定》), Provisions on Minimum Wages (《最低工资规定》), Provisions of the State Council on Working Hours of Employees (《国务院关于职工工作时间的规定》), Regulations on Paid Annual Leave for Employees (《职工带薪年休假条例》), Measures on National Holidays and Commemoration Days (《全国年节及纪念日放假办法》) (13 days of public holidays from 2025) |
| Social insurance | Social Insurance Law (《社会保险法》), Regulations on Work-Related Injury Insurance (《工伤保险条例》) |
| Child labour and young workers | Provisions on the Prohibition of Using Child Labour (《禁止使用童工规定》), Law on the Protection of Minors (《未成年人保护法》), Provisions on Special Protection of Juvenile Workers (《未成年工特殊保护规定》) |
| Women workers and anti-discrimination | Law on the Protection of Women's Rights and Interests (《妇女权益保障法》), Special Provisions on Labour Protection of Female Employees (《女职工劳动保护特别规定》) (98 days of maternity leave, extended locally) |
| Forms of employment | Interim Provisions on Labour Dispatch (《劳务派遣暂行规定》) (dispatched workers may not exceed 10% of total workforce, limited to temporary, auxiliary and substitute positions) |
| Trade unions and collective consultation | Trade Union Law (《工会法》), Provisions on Collective Contracts (《集体合同规定》), rules on democratic management of enterprises (workers' congress) |
| Safety and health | Work Safety Law (《安全生产法》) (2021 amendment), Law on the Prevention and Control of Occupational Diseases (《职业病防治法》), Fire Protection Law (《消防法》), Special Equipment Safety Law (《特种设备安全法》), Regulations on the Safe Management of Hazardous Chemicals (《危险化学品安全管理条例》) |
| Environment | Environmental Protection Law (《环境保护法》), Law on the Prevention and Control of Environmental Pollution by Solid Waste (《固体废物污染环境防治法》), etc.; see the [Environment Guide](/en/env-guide) |

### 2.2 International conventions and guidelines

The codes of the audit programmes are almost all based on the core conventions of the International Labour Organization (ILO).

**ILO Fundamental Principles and Rights at Work (five areas, ten fundamental conventions)**

| Area | Fundamental conventions | Ratification by China |
|---|---|---|
| Freedom of association and collective bargaining | C87, C98 | Not ratified |
| Elimination of forced labour | C29 (and 2014 Protocol), C105 | C29 and C105 ratified in 2022 |
| Abolition of child labour | C138 (minimum age), C182 (worst forms of child labour) | Ratified |
| Elimination of discrimination in employment | C100 (equal remuneration), C111 (discrimination in employment and occupation) | Ratified |
| A safe and healthy working environment | C155 (occupational safety and health), C187 (promotional framework) | C155 ratified (2007); C187 not ratified (to verify) |

In 2022 the International Labour Conference added "a safe and healthy working environment" as the fifth fundamental principle, and C155 and C187 became fundamental conventions. Even if a country has not ratified them, ILO member states are obliged to respect these principles; audit programme codes usually refer to them directly. Conventions on working hours (C1), wages (C131 on minimum wages), domestic workers, private employment agencies (C181) and others are also often referred to in codes.

**International guidelines for companies**

- **UN Guiding Principles on Business and Human Rights (UNGPs, 2011)**: states have a duty to protect, companies have a responsibility to respect human rights, and victims should have access to remedy. Companies should carry out human rights due diligence and set up effective grievance mechanisms.
- **OECD Guidelines for Multinational Enterprises on Responsible Business Conduct (updated 2023)** and the OECD due diligence guidance: divide due diligence into six steps (embed in policy and management systems; identify and assess impacts; cease, prevent and mitigate; track; communicate; remedy). Most European due diligence laws use this as their framework.
- **UN Global Compact** ten principles and the **ISO 26000** guidance on social responsibility: voluntary company commitments or guidance, not used for audit certification.
- **ISO 45001** (occupational health and safety management systems, which replaced OHSAS 18001): a certifiable management system standard that some customers refer to.

### 2.3 Comparison of the main audit programmes

The table lists only programmes that are still running and that Chinese factories often meet. For audit volumes and the size of each programme, see the [peer programme comparison tool](/en/peer-programs). Programme versions, rules and platforms change; follow what each programme publishes on its official website.

| Programme | Owner | Main sectors | Audit method | Form of result | Report-sharing platform |
|---|---|---|---|---|---|
| SMETA | Sedex (membership non-profit) | All sectors, mainly retail, food, consumer goods | Third-party audit against the ETI Base Code and local law; 2-pillar (labour, health and safety) or 4-pillar (adds environment, business ethics) | Audit report and list of non-compliances; no pass/fail | Sedex platform; factory authorises customers to view |
| amfori BSCI | amfori (mainly European trade association) | All sectors, European retailers and brands | Initiated by members, third-party audit; announced audits are being replaced by semi-announced and unannounced ones | Rating by area (A–E) and overall rating | amfori platform, shared among members |
| RBA (VAP) | Responsible Business Alliance, RBA (formerly EICC) | Electronics, ICT, extending to automotive, retail, etc. | Third-party audit under the Validated Audit Process (VAP) against the RBA Code of Conduct | Score; Platinum, Gold or Silver recognition possible | RBA platform, shared among members |
| SA8000 | Social Accountability International, SAI | All sectors | Audit by certification body; management system certification with regular surveillance audits | Certificate (usually valid for three years) | SAI/SAAS publish the list of certified facilities; reports not shared publicly |
| SLCP | Social & Labor Convergence Program (multi-stakeholder initiative) | Mainly apparel, footwear, home textiles, gradually expanding | Factory self-assesses using the Converged Assessment Framework (CAF); accredited verifier body verifies on site | Verified data report; no score, no pass/fail; each buyer interprets it | Accredited data platforms (such as Worldly); factory authorises sharing |
| WRAP | WRAP (US non-profit) | Apparel, footwear, textiles, mainly North American buyers | Certification audit based on 12 principles | Certificate: Platinum, Gold, Silver | Certification status searchable in WRAP database |
| Fair Wear | Fair Wear Foundation (multi-stakeholder organisation) | Apparel, textiles | Member brands take responsibility; Fair Wear audit teams audit, with emphasis on worker interviews and complaints helpline | Audit report and corrective action plan; also assesses member brands' purchasing practices | Between member brands and factories; not public |
| FLA | Fair Labor Association (brands, universities, civil society) | Apparel, footwear, agriculture | Member companies monitor themselves; FLA carries out independent assessments on a sample basis | Assessment reports, some public; assesses member companies' compliance systems | FLA website publishes some assessment reports |
| ICTI Ethical Toy Program | Started by the International Council of Toy Industries (ICTI), now restructured and renamed (to verify) | Toys | Accredited audit firms audit toy factories | Certification (graded certificates) | Programme database, viewed by participating buyers |
| ICS | Social compliance initiative led mainly by French retailers | All sectors, French and European retail | Members commission third-party audits; ICS methodology | Audit report and rating | ICS platform, shared among members |

Notes:
- **Not in the table but often met**: some brands still insist on their own audits (such as some toy, home goods, fast fashion and electronics brands) and do not accept, or only partly accept, the shared reports above. Factories need to arrange these separately.
- **SSCI** (the Consumer Goods Forum's Sustainable Supply Chain Initiative) is not an audit programme but a framework for benchmarking and recognising audit programmes. Programmes recognised by SSCI (such as SMETA and amfori BSCI) can be accepted by CGF member buyers. Check the SSCI website for the current list of recognised programmes.
- **SA8000 version**: follow what SAI publishes on the current version and revision progress (to verify).
- Environmental, chemical and raw material programmes (Higg FEM, ZDHC, OEKO-TEX STeP, GRS, etc.) are required alongside social audits; they cannot replace each other.

### 2.4 What customer codes have in common and how they differ

The current trend is a layered model of "shared data + brand assessment":

| Layer | Content | Who is responsible |
|---|---|---|
| Layer 1: shared data | Reports such as SMETA, amfori BSCI, SLCP and RBA provide verified facts | Factory + audit/verification firm |
| Layer 2: brand assessment | The brand's own interpretation rules, scoring thresholds and corrective action deadlines | Brand |
| Layer 3: brand-specific requirements | Zero-tolerance clauses, sector add-ons (such as reimbursement of recruitment fees, whole-factory principle, living wage gap analysis, chemical restrictions) | Brand |

So "having a SMETA report" does not automatically satisfy every customer. Factories should ask each customer about its specific Layer 2 and Layer 3 requirements.

**What they have in common**

Almost all customer codes and audit programmes cover: child labour, forced labour, health and safety, freedom of association and collective bargaining, discrimination, discipline and harassment, working hours, wages and benefits, and management systems; most also include environment, business ethics, subcontracting management and grievance mechanisms.

Zero-tolerance issues that the main buyers broadly agree on:

| Zero-tolerance issue | Explanation |
|---|---|
| Current child labour | Regardless of number |
| Forced labour | Holding ID documents, deposits, debt bondage, forced overtime, restrictions on resigning |
| Audit falsification or obstruction | False documents, hidden records, refusing auditor entry, threatening or coaching workers |
| Undeclared subcontracting | Subcontracting or outsourcing without the buyer's written approval |
| Serious physical harm or abuse | Corporal punishment, violence, sexual harassment |
| Major safety hazards | Locked escape routes, failed fire systems, obvious building structural risks |

**Main differences**

| Aspect | Common differences |
|---|---|
| Working hours | Most codes: regular hours no more than 48 per week, overtime voluntary, total hours generally no more than 60, at least 1 day off in every 7 days; Chinese law has a stricter overtime limit (36 hours per month), and audits judge against the law |
| Wages | The legal minimum wage is the floor; more and more codes require working towards a "living wage", or require factories to do a wage gap analysis |
| Recruitment fees | RBA and some electronics and retail brands require zero recruitment fees for workers, with full reimbursement of fees already paid |
| Audit scope | Some brands require a "whole-factory" audit and do not allow factories to show only the workshops producing for them |
| Announcement | Announced, semi-announced, unannounced; more and more are moving to the last two |
| Form of result | Certificate, rating, score, data report (no score) |
| Supply chain extension | Some buyers require factories to manage tier-2 suppliers and outsourced processing sites and to provide proof of raw material origin |
| Corrective action | Some close by deadline (such as 30/60/90 days); some require root cause analysis and evidence of continuous improvement |

Practical advice for factories:
- List all customers and the programmes they accept, and choose the one with the widest coverage as the main audit;
- Arrange audits separately for customers that insist on their own audits;
- Combine all customers' additional requirements into one internal list and apply the strictest one;
- On shared platforms, several customers see the same data, so inconsistent data costs more than before.

### 2.5 When standards and the law conflict

The basic principle (written into almost every code): **where the law and the code differ, apply whichever gives workers more protection.**

| Situation | What to do |
|---|---|
| Code is stricter than the law (such as requiring a grievance mechanism, zero recruitment fees, living wage) | Follow the code; the law does not forbid it |
| Law is stricter than the code (such as China's 36-hour monthly overtime limit, stricter than most codes' 60-hour weekly total) | Follow the law; auditors judge against the law |
| Local rules differ (minimum wage, high-temperature allowance, working-hour approvals) | Follow the current rules where the factory is located, as published by the local authorities |
| The code requires a practice that the law does not allow or that cannot be done | Follow the law, and meet the code's purpose in a way the law allows |

**"Parallel means" for freedom of association**

ILO C87 and C98 and most codes require that workers can freely form and join trade unions of their choice. In China, trade unions are set up under the Trade Union Law within the All-China Federation of Trade Unions system, and workers cannot form independent unions. For such situations, most codes (such as SA8000, ETI/SMETA, amfori BSCI, RBA) require that the employer does not obstruct workers from **independently and freely electing representatives** by other means, to talk and consult with management. Auditors usually look at:

- Whether trade union or worker representatives are **democratically elected** by workers rather than appointed by management (election notices, ballots, records of results);
- Whether management staff (especially HR and production supervisors) serve as trade union chair or representatives;
- Whether there are regular labour-management meetings and a workers' congress, with minutes and responses to issues raised;
- Whether collective consultation is carried out and collective contracts or special wage collective contracts are signed under the Provisions on Collective Contracts;
- Whether workers know who their representatives are and can raise concerns without retaliation;
- Whether grievance channels work effectively; see the [Grievance Mechanism Guide](/en/grievance-guide).

**Other common conflicts**

- **ID copies and personal information**: the law requires age verification; codes forbid holding ID documents. The practice is to check the original, keep a copy, not hold the original, and follow the Personal Information Protection Law (《个人信息保护法》) on collection and storage.
- **Working hours**: codes often allow more overtime than Chinese law, but the law is stricter and prevails; where there is approval for a comprehensive or flexible working-hour system, judge against the scope of the approval; if the approval has expired, calculate on the standard working-hour basis.
- **Minimum age**: the law forbids hiring minors under 16; young workers aged 16–18 receive special protection. If a code has a higher requirement, follow the higher one.

::: warning
You cannot use "the law allows it" to cover a practice the code clearly forbids, and you cannot use "the customer requires it" to do something illegal (for example, deducting wages or forcing workers to sign voluntary overtime forms with the code as the reason). If you truly cannot meet both, explain this to the customer in writing and keep the legal basis.
:::

---

## 3. Child labour and young workers

**Key points**
- All customer standards have "zero tolerance" for child labour. In China, a child labourer is an employed person under 16; those aged 16–18 are young workers, who may be employed but need special protection.
- Auditors will always check: the ID documents of the youngest workers, start dates compared with dates of birth, and health checks and registration for young workers.
- The most common finding is not current child labour, but: young workers without health checks or registration, or assigned to night shifts, overtime or hazardous positions; original ID documents not checked at hiring.
- If child labour is found, how it is handled affects the outcome more than the finding itself. Stop the work immediately, protect the child's interests, do not alter records.

### 3.1 What the requirements are

Common ground across standards:
- The minimum working age is the **highest** of: 15 (ILO C138), the local legal minimum working age, and the age of completing compulsory education. In China it is 16.
- People under 18 must not do hazardous work, night work, or work likely to harm their health, safety or morals (ILO C182, worst forms of child labour).
- If child labour is found, there must be a remediation procedure that puts the child's best interests first; simply dismissing the child is not enough.
- Companies must have a written policy prohibiting child labour and an age verification procedure, and must bind agents and suppliers to them.

| Standard | Where it differs |
|---|---|
| SA8000 | Requires a written child labour remediation procedure; remediation must provide enough support for the child to attend school until no longer a child; for young workers, school + travel + work must not exceed 10 hours a day in total, work must not exceed 8 hours, and no night work |
| RBA | Under-18s must not do night shifts, overtime or hazardous work; student workers and interns must have written agreements and lawful management, with pay equal to entry-level workers in the same position |
| SMETA / ETI Base Code | Child labour remediation must "enable the child to attend and remain in quality education until no longer a child" |
| amfori BSCI | Has specific protection requirements for young workers; child labour is a zero-tolerance issue (must be reported immediately) |

### 3.2 What Chinese law says

| Regulation | Key content |
|---|---|
| Labour Law Art. 15 | Employers must not hire minors under 16 (except arts, sports and special crafts units with approval) |
| Law on the Protection of Minors (2020 revision) | No organisation or individual may hire minors under 16, unless otherwise provided by the state |
| Provisions on the Prohibition of Using Child Labour (State Council Decree No. 364) | Art. 4: employers must check ID cards when hiring; anyone under 16 must not be hired; hiring registrations and verification materials must be kept properly. Art. 6: a fine of 5,000 yuan per child per month for using child labour; heavier penalties for using child labour in workplaces using toxic substances; the employer is ordered to return the child to the place of residence and to the guardian within a deadline, and pays travel, food and accommodation costs. If not returned on time, a fine of 10,000 yuan per child per month, and the business licence may be revoked. Art. 10: if a child labourer falls ill or is injured, the employer is responsible for treatment and pays all medical and living costs |
| Regulations on Labour Protection in Workplaces Where Toxic Substances Are Used (《使用有毒物品作业场所劳动保护条例》) | Separate heavy penalties for using child labour in toxic workplaces; criminal liability in serious cases |
| Labour Law Art. 58, 64, 65 | Special protection for young workers (aged 16–18); must not be assigned to underground mining, toxic or harmful work, Grade IV physical labour intensity or other prohibited work; regular health checks |
| Provisions on Special Protection of Juvenile Workers | List of prohibited work (Art. 3, 4, 5); health checks (Art. 6); assigning work according to health check results (Art. 8); registration with the labour authority at county level or above (Art. 9); health check and registration costs paid by the employer (Art. 10) |
| Law on the Prevention and Control of Occupational Diseases (2018 amendment) | Young workers must not be assigned to work with exposure to occupational disease hazards |
| Provisions on the Management of Internships for Vocational School Students (《职业学校学生实习管理规定》) (2021) | Students under 16 must not be placed in on-the-job internships; see Section 4.3 |

**When young workers need health checks** (Provisions on Special Protection of Juvenile Workers, Art. 6): before being assigned to a position; after one year of work; on turning 18 if more than six months have passed since the last check. The checks must cover at least the items listed in Art. 5. Most localities have standard health check and registration forms; ask the local human resources and social security department for them.

**The two prohibited types of work met most often:**
- High temperature: young workers must not be assigned to Grade III or higher high-temperature work under the national standard Classification of Work in Hot Environments (《高温作业分级》, GB/T 4200); those with certain illnesses or physical conditions (such as height and weight below the standard for their age) must not do Grade II or higher either. The grade is determined by table lookup using the WBGT index and exposure time; ironing, injection moulding, boiler and drying positions in summer are most likely to exceed limits (whether the cited version of the standard is still current: to verify).
- Work at height: young workers must not be assigned to Grade II or higher work at height under Classification of Work at Height (《高处作业分级》, GB/T 3608).

**Overtime and night shifts:** national regulations do not set a single rule on whether young workers may work overtime; some provinces and cities explicitly forbid it or require the consent of the worker and the trade union; follow local rules. Customer standards (RBA, SA8000, etc.) never allow young workers to do night shifts or hazardous work, and most also do not allow overtime. Practical advice: no overtime and no night shifts for young workers.

### 3.3 How auditors check

#### Document review

1. **Get the full employee roster**, sort by date of birth, find the youngest group of workers (including temporary workers, summer workers, student workers, outsourced and dispatched workers), and check all of them.
2. **Check age**: whether the date of birth on the ID copy, the date-of-birth code in the ID number, the hiring registration form, the labour contract and the age on the health check report all match.
3. **Compare with start date**: compare the start date with the date of birth to see whether the person was already 16 on the first day. Then look at the earliest attendance records, payroll and piece-rate slips to confirm that the actual first day of work was not earlier than the registered start date.
4. **Young workers**: check each one's pre-employment health check report, registration certificate and job assignment, and confirm the job is not in the prohibited range and there are no records of night shifts or overtime.
5. **Former workers**: sample the list of leavers for the past 12 months to see whether anyone was under 16 when hired and left before the audit.
6. **Recruitment channels**: lists of people recruited through agents, "gang leaders" or schools, and contracts with agents — do they include age requirements?

Small clues in personnel files are often more reliable than ID cards:
- Education and work history: for example, "started primary school year 1 in 2015" — working from the normal school starting age, the person may have been under 16 when hired.
- Place of origin does not fit the history: the ID card is from one province, but all schools and jobs are in another.
- Family members: the ages of parents and older siblings can be used to estimate age indirectly.
- Earlier records: worked at the factory for a few months last year, left at the end of the year, rejoined this year — last year's attendance and payroll records can prove historical child labour.

#### Site observation

- Workers who look childlike, are small, or are not wearing the factory uniform (new, summer and temporary workers are often not given uniforms) should all be included in interviews.
- Go to the canteen queue at meal times to see most of the workforce; dormitories are also places where factories hide people.
- Simple manual processes such as packing, threading, hand sewing, gluing and thread trimming, and outsourced processing sites and home workshops, are where child labour is most common.
- Are there children brought in by workers on the production floor?

#### Worker interviews

- Review documents first, then interview: put workers whose photo does not look much like them, or whose files raise doubts, on the interview list.
- Ask age-related questions that are hard to memorise in advance: which school they attended, which year they graduated, who their class teacher was; which subjects they studied (physics and chemistry only start in junior secondary school); how many siblings they have and how old they are; which school year they were in when a major event happened; their Chinese zodiac sign.
- Ask people from the same hometown and relatives: people from the same hometown as a suspected child labourer often say things like "he only started junior secondary school last year".
- If a worker personally admits being under 16 and signs to confirm it, the factory must provide evidence to the contrary; if the factory cannot provide valid evidence, it is treated as child labour.

### 3.4 How to check ID documents

#### Three kinds of false ID

| Type | Description | Main ways to detect |
|---|---|---|
| Fake card, fake information | The card is forged and the information is made up | Online verification, card reader, check digit |
| Fake card, real information | The card is forged but the information is the person's own | Card reader, security features |
| Real card, wrong person (borrowed or impersonated) | The card is real but the person is not the card holder | Photo comparison, interviews |

Borrowing or using another person's resident ID card is itself a violation of the Resident Identity Card Law (《居民身份证法》).

#### Verification methods (from most to least reliable)

1. **Online verification**: use channels authorised by the public security authorities for checking citizen identity information (such as the National Citizen Identity Information Center, NCIIS, and its authorised service providers) to check that name and number match and that the photo matches. This is the most reliable method.
2. **ID card reader**: second-generation ID cards have a chip; use a reader certified by the Ministry of Public Security to read the chip and compare it with the printed information. Forged cards usually cannot be read, or give information that does not match. The reader also saves the card information automatically for the file.
3. **Confirmation by others**: the social insurance authority and banks verify identity when workers are registered for social insurance or open a salary card. Workers whose insurance registration or card opening failed should be re-checked.
4. **Visual check of security features**: on the front of the second-generation card, the upper left has a "Great Wall" pattern in optically variable ink that changes colour when tilted; under the photo is the optically variable "中国CHINA" text; under a magnifier the micro-text "JMSFZ" is visible; under UV light a fluorescent "Great Wall" pattern is visible.
5. **Number rule check**: see below. When only a copy is available, this is the only quick method.

All methods except No. 5 need the original. Originals must be checked at hiring; copies are only for the file.

::: warning 15-digit numbers are no longer valid
First-generation ID cards (15-digit numbers) stopped being valid from 1 January 2013. All valid resident ID cards now are second-generation cards with 18-digit numbers. If a 15-digit number or a copy of a first-generation card appears in a personnel file, ask for a valid document.
:::

#### Structure of the 18-digit ID number

| Position | Meaning | What to check |
|---|---|---|
| Digits 1–6 | Address code (code of the county-level administrative area of household registration) | Administrative areas are often changed and household registration can move, so an address code that does not match the address on the card **cannot** on its own prove that the card is fake |
| Digits 7–14 | Date-of-birth code (YYYYMMDD) | Must match the date of birth on the card; a mismatch is highly suspicious |
| Digits 15–17 | Sequence code | Digit 17 is odd for men and even for women; compare with the sex on the card |
| Digit 18 | Check digit | Calculate with the algorithm below; if it does not match, the number is wrong |

#### Check digit algorithm (ISO 7064 MOD 11-2)

1. Multiply each of the first 17 digits by its weight: 7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2.
2. Add up the 17 products.
3. Divide the sum by 11 and take the remainder.
4. Remainders 0–10 correspond to check digits: 1, 0, X, 9, 8, 7, 6, 5, 4, 3, 2.

Example 1: the first 17 digits are 11010519491231002; the sum of products is 167; 167 ÷ 11 leaves a remainder of 2; the check digit is X; the full number is 11010519491231002X. If it is written as 110105194912310021, the number is wrong.

Example 2: the first 17 digits are 44052418800101001; the sum of products is 195; the remainder is 8; the check digit is 4; the full number is 440524188001010014.

You can use a formula in a spreadsheet to check every number on the roster in one go, and find copying errors and made-up numbers at once.

::: tip Limits of the algorithm
The check digit only rules out numbers made up on the spot. Numbers on professionally forged cards usually pass the check, and the numbers on borrowed cards are completely real. Passing the check does not mean the identity is real; you still need online verification, a card reader and interviews.
:::

#### Interview techniques to detect borrowed IDs

- Compare the photo first: compare the shape of the eyes, nose, mouth and ears with the person, one by one.
- Then ask about information not on the card: place of birth, schools attended, family members, Chinese zodiac sign; things specific to the years they grew up in (textbooks, TV programmes, popular songs, which school year they were in during major events). An ID card can be borrowed; life experience cannot.
- Do not ask only about information visible on the card (name, address, date of birth); workers have usually memorised it in advance.

### 3.5 What to do when child labour is found

The principle of remediation (consistent with ILO, SA8000 and ETI requirements): **the child's best interests come first**. Simply dismissing the child and sending them away is not acceptable; the child is likely to move to another factory with worse conditions.

| Step | What to do |
|---|---|
| 1. Stop work immediately | Remove the child from the production position the same day, place them somewhere safe (such as an office or training room) and assign someone to look after them. Do not deal with it in public, and do not frighten or blame the child |
| 2. Preserve records | Keep all original records (hiring form, attendance, payroll, piece-rate slips) and do not change them. Open a separate incident file |
| 3. Pay wages and compensation in full | Pay all wages for the actual time worked (no less than minimum wage, including overtime pay); no deductions on the grounds of "illegal employment" |
| 4. Health check | Arrange a free health check; if the child worked in a position with occupational disease hazards, add an occupational health check. If the child is ill or injured, pay all medical and living costs (Provisions on the Prohibition of Using Child Labour, Art. 10) |
| 5. Contact the family | Contact the parents or guardian, explain the situation, and agree a plan together with the child and the parents. Return the child to the guardian as the regulations require and pay travel, food and accommodation costs; someone can be sent to accompany the child |
| 6. Education and living support | As customer standards require, fund the child's return to school to complete compulsory education or to receive vocational education, until age 16 (or completion of compulsory education). Common practice: pay school fees and book costs, and pay a monthly living allowance no lower than the child's previous income (or the local minimum wage), so the family does not send the child out to work again because of lost income |
| 7. Follow-up and monitoring | Ask a third party (NGO, school, local body) or a designated person to confirm regularly that the child is in school and payments have arrived; keep proof (school enrolment certificate, payment records) |
| 8. After age 16 | If the person wishes, they can be given priority to be hired as a young worker, with young worker protection |
| 9. Find the root cause | Find the gap in recruitment: who recruited the child, through which channel, which verification step failed; re-check everyone hired in the same batch; deal with the agents involved |
| 10. Revise procedures | Revise the child labour policy and age verification procedure, train recruiters, and report to customers where needed |

Customers usually require a report within a set time after discovery (often within 24–72 hours). Costs may continue for several years; the source of funds should be set out in advance in the remediation procedure.

#### Historical child labour

Historical child labour refers to workers who were under 16 when hired but are 16 or older at the time of the audit. Legally this is still use of child labour; customers usually see it as less serious than current child labour, but it is still a major finding.

The right approach:
- Keep all original records and never change start dates or other records. Changing one record but forgetting another (attendance, piece-rate slips) is often exactly how auditors find the problem, and altering records turns the issue into an integrity problem.
- Arrange a health check to confirm the worker is fit to continue working; if work has harmed their health, pay for treatment.
- If the worker wishes to stay and is healthy, they can be kept on, managed as a young worker (or adult worker), and paid any wage differences owed.
- Write down what happened, how it was handled and the corrective actions, and keep it on file.

#### Workers bringing children onto the production floor

The children are not employed, so legally this is not child labour, but customers treat it as a high-risk issue: children can be hurt by machines and chemicals, and it is hard to prove that the children were not "helping out".

What to do: forbid all minors from entering production areas such as workshops and warehouses (including after working hours); if childcare is really needed, set up a place separated from production areas, with a designated person responsible.

### 3.6 Red flags

- A clear rise in new hires around the summer holidays; new workers without uniforms or complete files.
- Groups of workers recruited through agents, "gang leaders" or schoolteachers, without the factory checking each person's original ID.
- Files contain only ID copies, with no record of checking originals; copies are blurred or photos do not match the person.
- The ID addresses of a group of workers are concentrated in one remote county and do not match their accents or histories.
- Start dates on files, contracts and attendance records do not match, or have been altered.
- The youngest workers are all "just 16".
- Workers cannot give their birthday, zodiac sign or the school they graduated from.
- Managers say "only under-16s are young workers" or "everyone under 18 is child labour" — this shows they do not understand the regulations, and young worker protection is probably not in place.
- Outsourced processing sites or home workshops cannot be visited or do not cooperate with checks.

### 3.7 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Current or historical child labour found | Only copies checked, not originals; standards relaxed in peak season; no control over agents | Remediate as in Section 3.5; switch to card readers and online verification; sign child labour prohibition clauses with agents | Remediation file (health check, wage settlement, return home, school support payment records); records of the new recruitment process; card reader verification records |
| Young workers without pre-employment health check or registration | Not aware of the rule; batch processing monthly or half-yearly to save effort | Complete health checks and registration before starting work; mark young workers in the roster | Each young worker's health check report and registration certificate, dated before the start of work |
| Young workers on night shifts, overtime or in prohibited positions | Scheduling does not consider age | Keep a list of young workers and a table of position restrictions; exclude them automatically when scheduling | Young workers' attendance records (no night shifts, no overtime); job assignment table |
| Young workers' follow-up health checks not done on time | Due dates not tracked | Set up health check due-date reminders (after one year, on turning 18) | Health check log |
| ID numbers in files fail the check digit or have 15 digits | Not verified at hiring | Batch-check all workers' numbers; check originals one by one for any exceptions | Check results table and re-check records |
| No written child labour policy or remediation procedure | Thought "not hiring children" was enough | Write a policy covering definitions, hiring checks, internal screening and remediation steps | Policy document, training sign-in sheets, internal audit records |

### 3.8 Factory self-check

- [ ] There is a written policy prohibiting child labour and protecting young workers, including a remediation procedure; see the [policy templates (Chinese)](/zh/templates/policies)
- [ ] Original ID cards are checked at hiring with a card reader or online verification, and verification records are kept
- [ ] All numbers on the roster are checked monthly with the check-digit formula
- [ ] Start dates match on hiring forms, contracts, attendance and payroll
- [ ] All workers under 18 are marked in the roster, and health checks and registration are done before they start work
- [ ] Young workers have no night shifts, no overtime and are not in prohibited positions
- [ ] Contracts with agents, schools and outsourced processors contain clauses prohibiting child labour
- [ ] During hiring peaks such as summer holidays, a designated person re-checks new hires
- [ ] Minors with no reason to be there are not allowed into the workshop entrance

## 4. Forced labour

**Key points**
- Forced labour is not only prison labour and human trafficking. In Chinese factories, more common forms are: holding ID documents, charging deposits or fees, withholding wages to prevent resignation, forced overtime, restricting freedom of movement, and student internships used as cheap labour.
- Auditors will always check: whether workers can leave freely (resignation procedures and the final wage payment), whether there are fees or deposits of any kind, and who holds the ID documents.
- Most common findings: resignation needs "approval", no final pay on leaving; deposits for ID badges, uniforms and tools; agents charging workers fees; overtime cannot be refused.
- The "Employer Pays Principle" is widely used internationally: any cost a worker pays to get a job should be paid or reimbursed by the employer.

### 4.1 What the requirements are

Common ground across standards:
- All work must be voluntary, and workers can leave freely after reasonable notice.
- ID cards, passports and other documents must not be held; deposits or guarantees must not be required.
- Workers must not pay any recruitment fees or related costs to get a job (Employer Pays Principle).
- Prison labour, bonded labour, indentured labour or trafficked labour must not be used.
- Workers' freedom of movement inside and outside the factory and dormitory must not be restricted (except for reasonable security management).
- Overtime must be voluntary, and workers must not be threatened with punishment to make them work overtime.

ILO foundation documents: Convention No. 29, the Forced Labour Convention, and its 2014 Protocol (P029); Convention No. 105, the Abolition of Forced Labour Convention. China ratified C29 and C105 in 2022.

**The ILO's 11 indicators of forced labour** (the most commonly used framework in audits and risk assessments):

| Indicator | Possible signs in a factory |
|---|---|
| 1. Abuse of vulnerability | Deliberately hiring people who do not speak the language, do not know the law, have no ID documents or are in debt |
| 2. Deception | Pay, hours or job different from what was promised at recruitment |
| 3. Restriction of movement | Not allowed to leave the factory after work, dormitories locked, permission needed to go out, guarded by security |
| 4. Isolation | Workers live in remote places, cannot contact the outside world, phones taken away |
| 5. Physical and sexual violence | Beatings, corporal punishment, sexual assault |
| 6. Intimidation and threats | Threats of dismissal, fines, calling the police, telling the family, blacklisting |
| 7. Retention of identity documents | ID cards, passports, diplomas, qualification certificates kept by the factory |
| 8. Withholding of wages | Wages held back, paid late, final pay not settled on leaving |
| 9. Debt bondage | Advances, recruitment fees or loans that must be repaid through work and are hard to pay off |
| 10. Abusive working and living conditions | Very poor conditions that workers must accept because they cannot leave |
| 11. Excessive overtime | Overtime beyond legal limits that cannot be refused |

One indicator alone does not necessarily mean forced labour, but when several appear together, forced labour is very likely.

| Standard | Where it differs |
|---|---|
| RBA | Strictest: workers must not pay any recruitment fees, and fees already paid must be fully reimbursed; contracts must be provided before workers leave their home country, in a language they understand; workers must not be required to give more notice of resignation than the law requires; specific requirements for student workers and interns |
| SA8000 | No deposits, no withholding of wages or documents; workers have the right to leave after reasonable notice; workers must not be required to pay recruitment fees |
| SMETA / ETI Base Code | "Employment is freely chosen"; workers can leave freely after reasonable notice; SMETA audits focus on recruitment fees and agents |
| amfori BSCI | Forbids forced labour, bonded labour and human trafficking, which are zero-tolerance issues; requires due diligence on labour agents |

### 4.2 What Chinese law says

| Regulation | Key content |
|---|---|
| Labour Law Art. 32 | If the employer forces labour by violence, threats or illegal restriction of personal freedom, the worker may terminate the contract at any time |
| Labour Contract Law Art. 9 | Employers must not hold workers' resident ID cards or other documents, and must not require workers to provide guarantees or collect money or property from them under any other name |
| Labour Contract Law Art. 31 | Employers must strictly apply work quota standards and must not force or indirectly force workers to work overtime |
| Labour Contract Law Art. 37 | A worker may terminate the contract by giving 30 days' written notice (3 days during probation); the employer's approval is not needed |
| Labour Contract Law Art. 38 | If the employer forces labour by violence, threats or illegal restriction of personal freedom, or orders work in breach of rules or forces risky operations, the worker may terminate the contract immediately without notice |
| Labour Contract Law Art. 84 | Holding documents: ordered to return them within a deadline and penalised according to law; collecting money or property as a guarantee or under other names: ordered to return it within a deadline, with a fine of 500 to 2,000 yuan per worker; liable for compensation for any harm caused to workers |
| Labour Contract Law Art. 88 | Forcing labour by violence, threats or illegal restriction of personal freedom: administrative penalties according to law; criminal liability where it constitutes a crime |
| Criminal Law (《刑法》) Art. 244 | Crime of forced labour: forcing others to work by violence, threats or restriction of personal freedom is punishable by up to three years' imprisonment or criminal detention; knowingly recruiting, transporting or otherwise helping someone carry out forced labour is punished in the same way |
| Resident Identity Card Law | No organisation or individual may hold a resident ID card |
| Interim Provisions on Wage Payment Art. 9 | When a labour contract is lawfully terminated or ends, the employer must pay the worker's wages in full at one time (some localities set a number of days within which to pay; follow the local wage payment regulations) |
| Labour Contract Law Art. 19 | Probation limits: contracts of 3 months to under 1 year: no more than 1 month; 1 year to under 3 years: no more than 2 months; 3 years or more, or open-ended: no more than 6 months; the same employer may set probation only once with the same worker |
| Interim Provisions on Labour Dispatch (MOHRSS Decree No. 22) | Dispatched workers may only be used in temporary, auxiliary or substitute positions ("temporary" means no more than 6 months); dispatched workers must not exceed 10% of total workforce; the dispatch agency must hold a labour dispatch business licence |
| Provisions on the Management of Internships for Vocational School Students (2021) | See Section 4.3 |

Also:
- Contract terms that breach the law are invalid (Labour Contract Law Art. 26). Common invalid terms: repeated probation periods, excessively long probation, waivers such as "the worker bears their own work injury liability". Production and business units must not sign any agreement with workers that exempts or reduces their liability for safety accidents (Work Safety Law, 2021 amendment, Art. 52).
- Products made in prisons and re-education facilities must not be exported, and exporting companies must not outsource orders to prisons.

### 4.3 Student workers and interns

Student internships are currently one of the highest-risk areas for forced labour, and all major customer audits pay close attention to them. Under the Provisions on the Management of Internships for Vocational School Students (Ministry of Education and seven other departments, 2021):

| Requirement | Content |
|---|---|
| Age | Students under 16 must not be placed in on-the-job internships |
| Tripartite agreement | The school, the host company and the student (and guardian, if a minor) sign a tripartite agreement setting out internship content, duration, pay, insurance, etc. |
| Position | Internship positions should relate to the student's field of study; students must not do hazardous work such as work at height, underground, radioactive, toxic, flammable or explosive work |
| Hours | Generally no more than 8 hours a day and 40 hours a week; no overtime or night shifts (internships on public holidays are also restricted) |
| Proportion | On-the-job interns must not exceed 10% of the host company's total workforce, and no more than 20% of workers in the same type of position (to verify) |
| Pay | Pay for on-the-job internships should in principle be no less than 80% of the probation wage for the same position at the company, paid in money directly and in full to the student, not collected by the school or an agent |
| Fees | Schools and host companies must not charge students internship deposits, management fees or other fees, and must not hold students' documents |
| Agents | Internships must not be organised or arranged through agents or paid intermediaries |
| Insurance | Internship liability insurance must be purchased |

What to check:
- Check student lists, tripartite agreements, school approval documents and students' ages.
- Compare with attendance: do students work overtime and night shifts like ordinary workers?
- Check pay: is it paid directly into the student's own account, and is any amount withheld by the school or the "accompanying teacher"?
- Interview students: is the internship voluntary; would not coming affect graduation; can they end the internship early; does the "accompanying teacher" charge a management fee?
- Is the internship related to their field of study (for example, accounting students packing on an assembly line)?

Internships that the school forces on students, that use the diploma as a threat, or that students cannot leave on their own are usually treated by customers as forced labour.

### 4.4 How auditors check

#### Document review

| What to check | Period | What to look for |
|---|---|---|
| Employee handbook, factory rules | Current version | Whether resignation needs "approval"; whether the notice period is longer than the law allows; clauses such as "no pay if you leave before X months" or "no resigning in peak season" |
| Records of leavers | Past 12 months | Date of resignation request, leaving date, date and amount of final wage payment; whether many workers are recorded as "left without notice" with wages forfeited |
| Payroll deductions | Sample 3–12 months | Items such as ID badge fees, uniform fees, tool fees, health check fees, training fees, deposits, "risk money" |
| Hiring procedures and recruitment channels | Most recent hiring batches | Agent contracts, fee arrangements (who pays the agent fee); agent licences |
| Labour contracts | Sample | Whether probation is lawful; whether there are penalty or compensation clauses (worker penalty clauses are not allowed except for training service periods and non-compete agreements) |
| Dispatched and outsourced workers | Current | Dispatch proportion, nature of positions, dispatch agency licence; whether the dispatch agency charges workers management fees |
| Student internships | Current and past 12 months | See Section 4.3 |
| Document custody | Current | Whether the HR office holds original ID cards, diplomas or qualification certificates |
| Outsourcing records | Past 12 months | List and addresses of outsourced processors; whether any are prisons, detention centres or suspicious addresses |
| Gate and dormitory rules | Current | Curfews, permission to go out, dormitory locking times |
| "Voluntary overtime application forms" | Sample | Whether they are standard forms, pre-printed and signed in batches; whether signature dates match actual overtime |

#### Site observation

- Are there original worker ID documents in HR office drawers or safes?
- Does the guardhouse hold visitors' or workers' ID cards?
- Opening hours of factory and dormitory gates; do security guards stop workers going out; are dormitory doors locked from the outside?
- Can workers leave the workshop freely at the end of the shift; is overtime done by the whole line together so that no one can leave alone?
- Where are canteen staff health certificates and forklift and special operation certificates kept? These certificates are often paid for by the factory, and the factory wrongly thinks it can keep the originals. If the worker confirms they can take them back at any time, it is not retention.

#### Worker interviews

Workers often do not see ID badge or uniform fees as "deposits", so asking directly "were you charged a deposit?" usually gets "no". Ask item by item, following the hiring process and the payslip:

- How did you find this job? Did someone introduce you? Did the introducer or agent charge you money? How much?
- What money did you pay when you joined? Did you pay for your ID badge, uniform, tools or health check?
- Where is your ID card now? What about your diploma?
- If you want to resign, what do you have to do? How long does it take? Who has to approve it? Has a colleague resigned recently — did they get their last month's pay?
- If you do not want to work overtime, can you refuse? What happens if you do not (fines, bonus cut, transfer, no more overtime offered later)?
- Can you leave the factory after work? What time does the dormitory close?
- Do you owe money to the factory or anyone else? Have you had wage advances?

Interview students, dispatched workers, new workers from other provinces and foreign workers separately; they are the easiest to exploit.

### 4.5 How to judge

#### Deposits and fees

The rule: **anything the factory requires workers to use, and which the factory should provide, must be provided free of charge; charging workers for it is a disguised deposit or fee.** Common items: ID badge production fees, IC card fees, uniform fees, bed fees, tool deposits, hiring health check fees, pre-job training fees, "risk deposits".

Introduction fees and management fees charged to workers by agents, "gang leaders" or labour dispatch agencies are not charged directly by the factory, but customer standards still treat them as violations: the factory is responsible for controlling its agents and must pay or reimburse recruitment fees workers have already paid.

Compensation for damage to or loss of factory property by workers must be based on the actual loss and on a written rule, and is subject to the limits on wage deductions (see Section 7.2); deposits must not be collected in advance.

#### Conditional resignation

The most common form is "not being allowed to resign": after a worker gives lawful notice, the factory refuses to let them go on the grounds of "not approved", "peak season" or "minimum period not completed", or withholds the final wage payment. This is not physical restriction, but workers dare not leave in order to get their wages, so it is a forced labour risk.

Legally, a worker may terminate the contract by giving 30 days' written notice (3 days during probation), without needing the factory's approval; wages must be paid in full at one time on termination. Reasons such as the time needed to calculate piece rates or the finance payment cycle are understandable, but cannot justify long-term non-payment. Some localities allow payment within a set period or on an agreed date; follow the local wage payment regulations.

To keep workers, use positive measures: long-service bonuses, travel subsidies for returning to the factory, start-of-year red envelopes, better working conditions. Keeping workers by holding their ID documents or wages carries far more risk than benefit.

#### "Voluntary overtime"

Factories often ask workers to sign "voluntary overtime application forms". These documents carry little weight as evidence: if the factory decides the overtime hours, workers cannot choose whether or how much overtime to work, and not working overtime is punished, then the signature does not mean the overtime is voluntary. Auditors look at what really happens: can workers refuse, and what are the consequences of refusing? Overtime beyond the legal limit is illegal whether or not workers have signed.

#### Prison labour

Outsourcing orders to prisons or detention centres is very well hidden, and factories will not mention it. It can be found by: checking all outsourcing records and outsourced processors' addresses; interviewing purchasing staff, merchandisers, drivers and inspectors sent out to other sites; comparing capacity with output (if output clearly exceeds the factory's own capacity and the factory cannot explain where work was outsourced, ask further).

### 4.6 Red flags

- The HR office holds original worker ID cards or diplomas.
- Payroll has deductions for ID badges, uniforms, deposits or "risk money".
- Factory rules say "resignation requires approval", "no pay if you leave within 3 months" or "no resigning in peak season".
- Many workers "left without notice" and their final wages were forfeited.
- Workers join in groups through agents or "gang leaders", and the agents charge fees.
- Large numbers of students on "internships", concentrated in ordinary assembly line positions, with accompanying teachers collecting "management fees" at the factory.
- A very high proportion of dispatched workers, or long-term use of dispatched workers in core business positions.
- Dormitory doors locked from the outside at night; workers cannot leave the factory after work.
- Workers say about overtime "you have to", "if you don't you get shouted at / lose money".
- Workers owe the factory money (wage advances, loans), repaid through wage deductions.
- Output clearly exceeds capacity, and it is unclear where work was outsourced.
- Foreign workers' passports are "kept centrally" by the factory.

### 4.7 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Fees or deposits charged for ID badges, uniforms, tools, etc. | Not aware it is a violation; wanted to control turnover | Stop charging; fully refund current workers and former workers who can be contacted | Refund receipts, bank transfer records; revised hiring procedure; no such deductions in payroll |
| Agents charging workers introduction fees | Factory only cared that agents delivered workers, not how they charged | Write into agent contracts that charging workers is forbidden and will end the relationship; factory pays agent fees; reimburse fees workers have paid | Revised agent contracts; reimbursement records; confirmation through worker interviews |
| Factory holds original worker documents | Fear of workers leaving; "customers want to see originals" | Return them immediately; keep only copies; workers keep original qualification certificates and show them when needed | Document return sign-off sheet; no originals in the HR office |
| Resignation needs approval, or final wages not paid on leaving | Unlawful factory rules; wanting to keep staff in peak season | Change factory rules so that lawful notice is enough; settle wages on the leaving date or within the legal period; pay back wages previously withheld | Revised employee handbook; wage settlement records for leavers (leaving date compared with payment date) |
| Overtime cannot be refused | Production plan depends on overtime; "voluntary overtime forms" used in place of real consent | Ask workers in advance about overtime; workers can refuse without punishment; control total overtime | Overtime consultation records (including refusals); interview confirmation; working-hour data |
| Student internship violations (overtime, night shifts, arranged by agents, pay withheld) | Students treated as cheap, stable labour | Stop the violations; sign tripartite agreements; pay students directly; refund fees taken by schools or agents; reduce numbers where over the limit | Tripartite agreements; student attendance (no overtime or night shifts); pay records; calculation of student proportion |
| Dispatched workers over the limit or in core positions | Dispatch used to avoid employer responsibilities | Make an adjustment plan and convert to direct employment; equal pay for equal work | Dispatch proportion calculation; conversion records |
| Unlawful probation (too long, repeated) | Probation included every time the contract is renewed each year | Change the contract template; pay the difference for unlawful probation periods | New contract template; compensation records |
| Restrictions on leaving the dormitory or factory | Done in the name of "security management" | Dormitory access control used only for security registration, not to restrict workers' movement; remove permission to go out | Revised dormitory rules; interview confirmation |

### 4.8 Factory self-check

- [ ] No deposits, hiring fees or wage deductions of any kind (ID badges, uniforms, tools, health checks, training)
- [ ] The HR office does not hold any original worker documents
- [ ] Resignation rules in the employee handbook match Labour Contract Law Art. 37 and do not require "approval"
- [ ] Leavers' wages are settled on leaving (or within the local legal period), with records available
- [ ] Agent contracts clearly forbid charging workers, and new workers are interviewed regularly to confirm
- [ ] Student internships comply with the Provisions on the Management of Internships for Vocational School Students, with tripartite agreements and no overtime or night shifts
- [ ] Dispatched workers do not exceed 10% and are only in temporary, auxiliary or substitute positions
- [ ] Workers can refuse overtime without punishment
- [ ] Dormitory and factory access control does not restrict workers' free movement
- [ ] The list of outsourced processors is complete, with no prisons or suspicious units
## 5. Freedom of association and collective bargaining

**Key points**
- International standards require respect for workers' right to freely form and join trade unions and to bargain collectively. Under Chinese law, trade unions are set up within the single All-China Federation of Trade Unions (ACFTU) system, and independent unions are not legally recognised. Buyer standards usually ask for "parallel means": within the legal framework, workers can freely elect representatives and take real part in consultation.
- Auditors will always check: whether there is a trade union or worker representatives; whether representatives were elected by workers or appointed by management; whether meetings are held and what was discussed; whether workplace rules went through a democratic procedure.
- Most common findings: the trade union chair is a relative of the owner or the HR manager; the union only organises leisure and sports activities and has no role in wages, working hours and similar issues; workers do not know who their representatives are; trade union funds are not paid.
- Workers must not be discriminated against, transferred or dismissed because they take part in union activities or act as representatives.

### 5.1 What is required

What the standards agree on:
- Workers have the right to freely form and join trade unions of their choice and to bargain collectively (ILO C87, C98).
- Worker representatives must be freely elected by workers; management must not interfere, manipulate or appoint them.
- Workers must not face discrimination or retaliation for joining a union or acting as a representative.
- Worker representatives should have access to workers at the workplace.
- In countries where the law restricts freedom of association, the company must not block workers from freely electing representatives and talking with management by other means ("parallel means").

China has not ratified ILO Conventions No. 87 and No. 98.

| Standard | Where it differs |
|---|---|
| SA8000 | Where the law restricts freedom of association, the company shall allow workers to freely elect representatives; SA8000 worker representatives must be elected by workers |
| RBA | Respect workers' right to form and join trade unions and bargain collectively in line with local law; workers should be able to communicate openly with management without fear of retaliation |
| SMETA / ETI Base Code | Where the law restricts freedom of association, the employer should facilitate (not hinder) parallel means for independent and free association and bargaining |
| amfori BSCI | Also requires parallel means; looks at whether worker representatives work effectively |

### 5.2 What Chinese law says

| Law / regulation | Key content |
|---|---|
| Labour Law (《劳动法》) Art. 7 | Workers have the right to join and organise trade unions in accordance with the law |
| Trade Union Law (《工会法》) (2021 amendment) | Workers' right to join and organise trade unions; no organisation or individual may obstruct or restrict it; higher-level unions may send staff to help and guide workers in setting up a union, and no unit or individual may obstruct this; the union must take part in investigating and handling work-related deaths and injuries and other serious threats to workers' health; meetings on wages, benefits, occupational safety and health, social insurance and other matters of direct interest to workers must include union representatives; companies with a union pay 2% of the monthly total payroll of all workers to the union as union funds |
| Labour Contract Law (《劳动合同法》) Art. 4 | Workplace rules and major matters directly affecting workers' vital interests must be discussed by the workers' congress or all workers, decided through equal consultation with the trade union or worker representatives, and announced or made known to workers |
| Labour Contract Law Art. 51–56 | Collective contracts: signed by the union on behalf of workers with the company; where there is no union, signed by representatives chosen by workers under the guidance of the higher-level union; collective contracts are filed with the labour administration department; standards for wages, working conditions etc. must not be lower than local requirements |
| Provisions on Collective Contracts (《集体合同规定》) (Ministry of Labour and Social Security Order No. 22) | Procedure for collective consultation, selection of representatives, content |
| Regulations on Enterprise Trade Union Work (《企业工会工作条例》) | General meeting of members or members' congress held once or twice a year; basic tasks of the enterprise union include signing collective contracts, taking part in democratic management, mediating labour disputes and monitoring occupational safety and health |

**Must a company set up a trade union?** The Trade Union Law gives workers the right to organise and join unions; it does not directly say a company must set one up. But the Trade Union Law lists many matters where "the union must take part", and local federations of trade unions widely push companies to set up unions. Where a higher-level union helps workers set one up, the company must not obstruct it. In practice, most companies above a certain size have already been asked to set up a union; follow the local federation's requirements.

**Trade union funds:** 2% of the total payroll of all workers (total payroll includes time wages, piece-rate wages, bonuses, allowances and subsidies, overtime pay and wages paid in special situations). The company pays this; it must not be deducted from workers' wages. Members' dues are paid separately, at 0.5% of the member's own wage income (follow the current ACFTU rules).

### 5.3 How auditors check

#### Document review

- Approval document for setting up the union, list of union committee members and their jobs in the company.
- Election records for union committee members and chair: how candidates were chosen, number of voters, vote count, date.
- Member register, minutes of general meetings or members' congress (at least the past 12 months): whether topics include wages, working hours, safety and benefits.
- Workers' congress records; records of discussion and announcement of workplace rules (employee handbook, reward and discipline rules, working-hour rules).
- Collective contract or special collective wage contract, whether filed, whether the content is carried out.
- Proof of payment of union funds; whether a "union fee" is deducted from workers in the payroll.
- Where there is no union: election records and meeting minutes of worker representatives or a worker committee.

#### Site observation

- Whether the notice board shows the list of union committee members, contact details and meeting minutes.
- Whether there is a union office or a way for workers to reach their representatives.

#### Worker interviews

- Is there a trade union in the factory? Who is the chair? Do you know the representative for your department?
- How were the representatives chosen? Did you vote?
- What has the union done? Has it helped workers raise issues about wages, overtime or safety?
- Before the factory changed its rules (e.g. working hours, piece rates, factory rules), were workers asked for their views?
- Worker representatives themselves: how they were elected; whether they have time to do the role; what issues they raised with management and with what result; whether they were treated badly for raising concerns.

A union chair appointed by management (HR manager, owner's relative, factory manager) may be legally compliant, but buyer audits usually record it as a finding that "worker representatives are not independent".

### 5.4 Red flags

- The union chair or worker representative is the HR manager, factory manager or a relative of the owner.
- No election records, or election records that were clearly made afterwards (same handwriting, same date).
- Workers do not know there is a union, or do not know who their representative is.
- Meeting minutes only cover leisure activities and holiday gifts, never wages, working hours or safety.
- The payroll shows "union fee" deductions, but union funds have not been paid at 2%.
- Workers who organised a group complaint were transferred, dismissed or blacklisted.
- Workplace rules were changed without asking workers; workers do not know the new rules.
- Management told workers not to talk to auditors about the union or worker representatives.
- There has been a work stoppage or strike, but there are no records of consultation or handling.

### 5.5 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the action works |
|---|---|---|---|
| Union chair or representatives appointed by management | To meet the requirement to set up a union | Organise a democratic election in line with the law: candidates nominated by workers, secret ballot, results announced | Election notice, candidate list, voting records, vote count, photos of the announcement |
| Union only organises leisure and sports activities | Neither management nor representatives understand the union's role | Train union committee members; hold at least one or two general meetings a year; agendas include wages, working hours and safety | Meeting minutes, issues raised and management replies |
| Workplace rules did not go through a democratic procedure | Management issued them directly | Rules affecting workers' vital interests are discussed by the workers' congress or all workers, consulted with the union or representatives, then announced | Discussion records, consultation records, announcement records, worker sign-off |
| Workers do not know the union or representatives | No announcement or awareness-raising | Post committee list and contact details on the notice board; introduce them in new-worker training | Photos of postings; training records; confirmed in interviews |
| Union funds not paid, or deducted from workers' wages | Misunderstanding of the rules | Company pays 2%; stop deducting from wages (except members' dues, with the worker's consent) | Payment receipts; payroll |
| No collective contract | Belief that it is not mandatory | Union or worker representatives hold collective consultation with the company, sign a collective contract or special collective wage contract and file it | Collective contract text, consultation records, filing receipt |

### 5.6 Factory self-check

- [ ] The union or worker representatives are elected by workers by secret ballot, with full election records
- [ ] Management (HR manager, factory manager etc.) does not act as union chair or worker representative
- [ ] At least one or two general meetings or worker representative meetings a year, with agendas covering wages, working hours and safety
- [ ] Changes to workplace rules go through a democratic procedure and are announced
- [ ] The notice board shows the list of representatives and contact details
- [ ] Union funds are paid at 2% and not deducted from workers' wages
- [ ] Worker representatives are not treated badly for doing their role
- [ ] There is a collective contract or special collective wage contract (where applicable)

## 6. Discrimination and harassment

**Key points**
- In hiring, pay, training, promotion, discipline, dismissal, retirement and all other areas, workers must not be treated differently because of ethnicity, race, sex, religion, age, disability, marital or maternity status, household registration (hukou), health status (e.g. hepatitis B carrier), union membership, political views and similar grounds.
- Auditors will always check: job adverts and hiring requirements, pre-employment medical check items, pay of men and women in the same job, how pregnant workers are treated.
- Most common findings: job adverts limit age, sex or home region; pre-employment medical checks include hepatitis B or pregnancy tests; pregnant workers are transferred, given lower pay or pushed to resign; workers from other provinces or ethnic minorities get different treatment.
- Preventing sexual harassment is a legal duty of the employer; it needs a policy, channels and a handling procedure.

### 6.1 What is required

What the standards agree on:
- All decisions on hiring, pay, training, promotion, dismissal and retirement must be based only on ability to do the job and job requirements.
- Pregnancy tests must not be a condition of employment; workers must not be dismissed or given worse treatment because of pregnancy.
- No medical checks unrelated to the job, and no refusal to hire based on health status.
- Equal pay for equal work.
- A working environment free of harassment (including sexual harassment).

ILO fundamental conventions: No. 100 Equal Remuneration Convention and No. 111 Discrimination (Employment and Occupation) Convention (both ratified by China); No. 190 Violence and Harassment Convention.

| Standard | Where it differs |
|---|---|
| SA8000 | Explicitly bans pregnancy or virginity tests; a long list of grounds for discrimination, including caste, social origin, sexual orientation, family responsibilities, marital status, union membership, political opinion, age, etc. |
| RBA | Bans pregnancy tests and medical tests unrelated to the job as conditions of employment; requires reasonable accommodation for religious practices |
| SMETA / ETI Base Code | No discrimination based on race, caste, national origin, religion, age, disability, gender, marital status, sexual orientation, union membership or political affiliation |
| amfori BSCI | Focuses on protection of vulnerable groups (women, migrant workers, young workers, people with disabilities) |

### 6.2 What Chinese law says

| Law / regulation | Key content |
|---|---|
| Labour Law Art. 12, 13 | Workers shall not be discriminated against in employment because of ethnicity, race, sex or religious belief; women have equal employment rights with men |
| Employment Promotion Law (《就业促进法》) Chapter 3 "Fair Employment" | No employment discrimination; must not refuse to hire women or raise hiring standards for women because of sex; labour contracts must not restrict female workers from marrying or having children; workers of all ethnic groups have equal labour rights; no discrimination against people with disabilities; must not refuse to hire someone because they carry an infectious disease pathogen (except for jobs banned by law or regulation); rural workers working in cities have equal labour rights with urban workers |
| Law on the Protection of Women's Rights and Interests (《妇女权益保障法》) (2022 revision, in force 1 January 2023) | In hiring, must not limit jobs to men or give men priority; must not ask about or investigate a female applicant's marital or childbearing status; must not include pregnancy tests in pre-employment medical checks; must not make restrictions on marriage or childbirth a hiring condition; must not lower wages and benefits, limit promotion or dismiss because of marriage, pregnancy, maternity leave, breastfeeding, etc.; employers shall take measures to prevent and stop sexual harassment (relevant articles are Art. 23 and Art. 25 (to verify)) |
| Special Provisions on Labour Protection of Female Employees (《女职工劳动保护特别规定》) (2012) Art. 5 | Must not lower wages, dismiss, or terminate the labour or employment contract of a female worker because of pregnancy, childbirth or breastfeeding |
| Law on the Protection of Persons with Disabilities (《残疾人保障法》), Regulations on the Employment of Persons with Disabilities (《残疾人就业条例》) | No discrimination against people with disabilities in recruitment, confirmation of employment, promotion, pay, benefits, social insurance, etc.; employ people with disabilities at a set ratio of no less than 1.5% of total staff, with the exact ratio set by each province; companies below the ratio pay the disability employment security fund |
| 2010 notice of the Ministry of Human Resources and Social Security (MOHRSS), Ministry of Education and Ministry of Health | No hepatitis B tests (HBV five-item panel, HBV-DNA) in pre-employment or school entry medical checks; must not refuse to hire because a person carries the hepatitis B surface antigen (except special occupations set by national law and regulations) |
| Labour Contract Law Art. 63 | Dispatched workers have the right to equal pay for equal work with workers of the host employer |
| Civil Code (《民法典》) Art. 1010 | Where a person sexually harasses another against their will by words, text, images, physical acts or other means, the victim has the right to hold that person civilly liable; employers shall take reasonable measures to prevent harassment, accept complaints, investigate and deal with it |

**Exceptions:** Where laws and regulations ban certain jobs for certain people, different treatment is allowed, e.g. work prohibited for female workers, work prohibited for young workers, health certificates for food handlers, physical requirements for special operations. Such differences must have a clear legal basis and be directly related to the job; they must not be extended.

**Foreign workers:** Hiring a foreigner requires a Foreigner's Work Permit and a work-type residence permit, and the person must be at least 18. People who entered illegally must not be hired. Foreign workers who are legally hired are also covered by the rules on minimum wage, working hours, social insurance, etc.; their passports must not be held and they must not be underpaid.

### 6.3 How auditors check

#### Document review

- **Job adverts and recruitment notices** (online, at the factory gate, through agencies): whether there are limits unrelated to the job, such as age, sex, home region, ethnicity, marital or childbearing status, height or looks.
- **Job application / onboarding forms**: whether they ask about marital or childbearing status, pregnancy plans, ethnicity, religion or political affiliation.
- **Pre-employment medical check items**: whether they include pregnancy tests or hepatitis B tests. Occupational health check items should be based on the occupational disease hazards of the job.
- **Payroll**: whether pay and benefits are the same for men and women, local and non-local workers, dispatched and directly hired workers in the same job with the same length of service.
- **Promotion and training records**: sex ratio in management positions; whether promotion criteria are public.
- **Resignation and termination records**: reasons and dates of leaving for workers who were pregnant, on maternity leave or breastfeeding; whether many left soon after becoming pregnant.
- **Disciplinary records**: whether they are concentrated on one group.
- **Workers with disabilities**: number, jobs, contracts, social insurance; whether they are only "on paper" and do not actually work.

#### Site observation

- Canteen, dormitory and shuttle bus arrangements: a "managers' canteen" or "managers' dormitory" is not necessarily discrimination in itself, but if workers are banned from entering under heavy penalty, or basic conditions are very different, it may be seen as unfair treatment.
- Whether notices and slogans contain wording aimed at a certain region or ethnic group.
- Whether pregnant workers have been moved away from prohibited work and have a place to rest.

#### Worker interviews

- Female workers: When you joined, were you asked if you are married or plan to have children? Did the medical check include a pregnancy test? Did your work change after you became pregnant?
- Workers from other provinces and ethnic minority workers: Are your pay, job, dormitory and overtime opportunities different from others? Are your food and religious customs respected?
- Older workers: When your contract was renewed, were you refused because of your age?
- All workers: Have you been shouted at, humiliated or harassed? Do you know who to complain to?

Most discrimination problems can only be found through interviews. Interviewees should cover different sexes, ages, home regions and ethnic groups.

### 6.4 Preventing sexual harassment

Employers should have a system to prevent and deal with sexual harassment. Minimum requirements:
- Written policy: definition (words, text, images, physical acts), prohibited behaviour, scope (including managers, visitors, suppliers).
- Complaint channels: at least one channel that bypasses the direct supervisor, with a female person to receive complaints.
- Investigation and handling procedure: confidential, timely, no retaliation.
- Training: for all staff, with extra training for managers and team leaders.

In audits, harassment by text, messages and chat records can be documented; verbal and physical harassment is mainly found through individual interviews. When an interview touches on harassment, it should be done by an auditor of the same sex, and the interviewee must be protected.

For more on building a grievance mechanism, see the [Grievance Channels guide](/en/grievance-guide).

### 6.5 Red flags

- Job adverts say "women only", "18–35 years old", "people from XX province need not apply", "unmarried preferred".
- Pre-employment medical checks include pregnancy or hepatitis B tests.
- Onboarding forms have fields such as "married?" or "plans to have children?".
- Pregnant workers "resign voluntarily" soon after becoming pregnant.
- Women in the same job are paid clearly less than men, or dispatched workers less than directly hired workers.
- Management positions are almost all held by men, while most frontline workers are women.
- Workers from one region or ethnic group are concentrated in the worst jobs or dormitories.
- Factory rules contain bans aimed at specific groups.
- Workers with disabilities exist only "on paper".
- Workers say they do not know who to go to after being harassed.

### 6.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the action works |
|---|---|---|---|
| Job adverts limit age, sex or home region | Recruiters' habit; agencies post adverts on their own | Set up a review process for job adverts; state only the requirements the job needs; require agencies to use text approved by the factory | Revised adverts; advert review records |
| Pre-employment medical check includes pregnancy or hepatitis B tests | Using the hospital's standard package; worry about maternity leave costs | Confirm with the medical provider that these items are removed; set occupational health check items by hazard | New list of medical check items; medical reports of recent new hires |
| Pregnant workers transferred, given lower pay or pushed to resign | Management does not know the law; worry about cost | Stop this practice; restore affected workers' jobs or compensate them; transfer during pregnancy only because of prohibited work, with no pay cut | Register of pregnant workers (job, pay, leave); confirmed in interviews |
| Unequal pay for equal work (men/women, dispatched/direct, local/non-local) | Pay scales not transparent; pay set by "status" | Set pay scales by job; make up the differences | Pay scale table; adjusted payroll |
| Onboarding form asks about marital/childbearing status, ethnicity, religion | Old form still in use | Revise the form and remove questions unrelated to work (collect information truly needed for social insurance and income tax registration separately) | New onboarding form |
| No anti-discrimination or sexual harassment prevention policy | Belief that there has never been a problem | Write policies, set up complaint channels, train all staff | Policy documents, training records, complaint records |
| Workers with disabilities only "on paper" | To reduce the disability employment security fund | Give them real jobs with reasonable accommodation; or pay the fund as required by law | Attendance, payroll and job records of workers with disabilities |

### 6.7 Factory self-check

- [ ] Job adverts state only requirements the job needs, with no limits on age, sex, home region, marital or childbearing status
- [ ] Onboarding forms do not ask about marital or childbearing status, ethnicity or religion
- [ ] Pre-employment medical checks do not include pregnancy or hepatitis B tests
- [ ] Pay scales are the same for the same job, regardless of sex, hukou or type of employment
- [ ] There is a register showing pay, job and departures of workers who are pregnant, on maternity leave or breastfeeding
- [ ] There is a written anti-discrimination policy and sexual harassment prevention policy, with a complaint channel that bypasses the direct supervisor
- [ ] Managers receive anti-discrimination and anti-harassment training every year
- [ ] Foreign workers have legal work permits and the same treatment as local workers

## 7. Discipline and dignity

**Key points**
- Workers must not be subjected to corporal punishment, verbal abuse, threats or humiliation; body searches are not allowed; fines must not be used as a disciplinary measure.
- Disciplinary rules must be made through a democratic procedure and announced; each case must be recorded and have a way to appeal.
- Auditors will always check: reward and discipline clauses in the employee handbook, deductions in the payroll, warning and disciplinary records, and whether interviews reveal verbal abuse or corporal punishment.
- Most common findings: fines in the employee handbook and payroll (fines for lateness, rule breaking, quality); team leaders shouting abuse; public posting of penalty notices naming workers; banning overtime as a punishment.

### 7.1 What is required

What the standards agree on:
- Treat all workers with dignity; ban corporal punishment, mental or physical coercion, and verbal abuse.
- Ban fines or wage deductions as disciplinary measures (SA8000, RBA, ETI and amfori BSCI all require this).
- Disciplinary procedures are written, public and progressive; workers have the right to explain and appeal.
- Disciplinary records are kept, with the worker's signature or proof that they were informed.

| Standard | Where it differs |
|---|---|
| SA8000 | Explicitly bans corporal punishment, mental or physical coercion and verbal abuse; wage deductions must not be used as discipline |
| RBA | No harsh and inhumane treatment, including violence, gender-based violence, sexual harassment, corporal punishment, mental coercion, verbal abuse; disciplinary policies must be clear and communicated to workers |
| SMETA / ETI Base Code | Bans corporal punishment, threats, sexual harassment and other intimidation; bans wage deductions as a disciplinary measure (where not in line with local law) |
| amfori BSCI | Corporal punishment, mental coercion and humiliation are serious violations |

### 7.2 What Chinese law says

| Law / regulation | Key content |
|---|---|
| Labour Contract Law Art. 4 | Workplace rules directly affecting workers' vital interests, such as labour discipline and rewards and penalties, must be discussed by the workers' congress or all workers, decided through equal consultation with the union or worker representatives, and announced or made known. Rules that did not go through a democratic procedure and were not announced generally cannot be used as a basis for decisions in a dispute |
| Labour Contract Law Art. 39 | The employer may terminate the contract if a worker seriously breaks workplace rules (provided the rules are lawful, went through a democratic procedure and were announced) |
| Labour Contract Law Art. 38, Art. 88 | If the employer insults, physically punishes, beats, illegally searches or detains a worker, the worker may terminate the contract immediately; the employer bears administrative liability and compensation in line with the law, and criminal liability if it is a crime |
| Labour Law Art. 96 | Forcing labour by violence, threats or illegal restriction of personal freedom, or insulting, physically punishing, beating, illegally searching or detaining workers, is punished by the public security authority with detention, a fine or a warning; criminal liability if it is a crime |
| Interim Provisions on Wage Payment (《工资支付暂行规定》) Art. 16 | Where a worker causes economic loss to the employer through their own fault, the employer may claim compensation under the labour contract and deduct it from wages; the monthly deduction must not exceed 20% of that month's wage, and the remaining wage must not be lower than the local minimum wage |
| Constitution (《宪法》) Art. 37, 38 | Citizens' personal freedom and personal dignity are inviolable; unlawful search of a citizen's body is prohibited |

**About fines:** The former Regulations on Rewards and Penalties for Enterprise Workers (《企业职工奖惩条例》) (1982) allowed companies to fine workers; these regulations were repealed in 2008. No current law authorises companies to fine workers. A few local regulations provide for or tolerate fines, but in court practice company fines are often treated as unlawful wage deductions. Buyer standards generally ban fines.

Disciplinary measures that can be used lawfully: verbal warning, written warning, demerit, transfer (must be reasonable and not lower working conditions), withholding a performance-linked bonus (requires clear rules set in advance), termination for serious misconduct.

Separate "compensation for loss" from "fines": compensation must match a real economic loss, the worker must be at fault, it must be agreed in the contract, and it is subject to the 20% and minimum wage limits above. A fixed deduction per incident (e.g. 50 yuan for each time late) is a fine, not compensation.

### 7.3 How auditors check

#### Document review

- **Employee handbook and reward and discipline rules**: whether there are fine clauses; whether the types of penalty and the matching behaviour are clear; whether there are records of a democratic procedure (discussion and consultation with the workers' congress or union) and of announcement (notices, worker sign-off).
- **Payroll**: names of deduction items. Ask about each of "fines", "disciplinary deductions", "quality deductions", "hygiene deductions", "lateness deductions" and "absence deductions". Not paying for time actually not worked during absence or lateness is acceptable; anything beyond that is a fine.
- **Disciplinary records**: warning slips, disciplinary notices, termination notices; whether they have the worker's signature or statement; whether there is a way to appeal.
- **Termination records**: for terminations for serious misconduct, whether the rule relied on went through a democratic procedure and was announced, and whether the evidence is sufficient.
- **Notice board**: whether penalty notices name workers or contain humiliating content.

#### Site observation

- Whether there is shouting or pushing in the workshop; the tone team leaders use with workers.
- Whether there are practices such as "standing as punishment", "public shaming", "wearing a sign" or "copying out lines as punishment".
- Whether there are body searches, bag checks or orders to roll up trouser legs in the workshop or at the gate.
- Whether toilet use is restricted (token needed, time limits, deductions).
- Whether CCTV cameras are installed in private areas such as dormitories, changing rooms and toilets.

#### Worker interviews

- What happens if you make a mistake? Have you ever been fined? How much?
- Does your supervisor shout at people? Is the language nasty? Have they ever hit anyone?
- Do you need permission to use the toilet or drink water?
- Are your bag or body checked when you leave the factory after work?
- Have you ever been banned from overtime, isolated or moved to a worse job because of something?
- If you think you were treated unfairly, who can you go to? Have you done so? What happened?

### 7.4 Points for judgement

**Openness and fairness.** Penalty standards must be specific and applied consistently, not differently for different people or changed often. Before a penalty, management should talk with the worker and hear their explanation. When penalty results are posted, buyers generally require that workers' names are not shown, to avoid humiliation.

**Searches and checks.** A company has no power to search workers' bodies, with or without physical contact. Making workers roll up trouser legs or take off jackets for checks also violates personal dignity. Alternatives for industries with valuable goods (jewellery, electronic components): non-contact equipment such as metal detector gates; a locker system (personal belongings kept outside the workshop); check rules notified in writing in advance and set through a democratic procedure, carried out by staff of the same sex, with no body contact and with privacy protected. In audits, ask whether any body searches have taken place.

**Hidden punishment.** Restricting overtime for poor performers (lowering their income), deliberately ignoring or isolating them, moving them to the worst jobs, or withholding bonuses they have earned is less visible than fines and more likely to cause conflict. Buyer standards treat these as mental coercion or disguised punishment.

**Balance of rewards and penalties.** In factories that only punish and never reward, or that "punish fast and reward slowly", workers complain more in interviews. Factories that rely mainly on education and positive incentives, with discipline as a backup, have a more stable workforce.

**Appeals.** Workers must have a chance to appeal against disciplinary action. An effective grievance mechanism includes: a written procedure; anonymous channels (a suggestion box in a discreet but convenient place, a hotline, an email address); a reply and handling deadline for every grievance; a suitable person in charge; tracking by category to find recurring problems. For how to build a grievance mechanism, see the [Grievance Channels guide](/en/grievance-guide).

### 7.5 Red flags

- The employee handbook has a long list of fine clauses.
- The payroll has a "fines" or "deductions" column, and most workers have deductions.
- The notice board shows penalty notices naming workers, or a "shame board".
- In interviews workers say "being shouted at is normal" or "the supervisor has a bad temper".
- Workers need a token or have a time limit to use the toilet.
- Bags are checked or trouser legs rolled up when leaving the factory after work.
- CCTV cameras point at dormitories, changing rooms or toilets.
- The employee handbook has no records of a democratic procedure or announcement; workers do not know the factory rules.
- Most terminations are for "serious misconduct", but there is no matching evidence.
- There is no grievance channel, or the suggestion box has not been opened for a long time.

### 7.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the action works |
|---|---|---|---|
| Fine clauses in the employee handbook, fines in wages | Management thinks fines work best; does not know they no longer have a legal basis | Delete fine clauses and use non-financial measures such as warnings and demerits; refund recent fines | Revised employee handbook (with democratic procedure and announcement records); payroll with no fines; refund records |
| Fixed-amount deductions labelled "compensation" | Confusing compensation with fines | Deduct only where there is a real loss and the worker is at fault, within the 20% and minimum wage limits, with proof of loss kept | Deduction records with matching proof of loss |
| Managers verbally abuse workers | High-pressure management culture; team leaders lack management skills | Communication and management training for team leaders; clearly ban abuse in the disciplinary rules and deal with managers who break them | Training records; records of action against managers; confirmed in interviews |
| Penalties announced publicly with names | Habit | Penalty notices do not show names, or only the worker concerned is informed | Photos of the notice board |
| Body searches or orders to roll up trouser legs | Theft prevention | Stop body searches; switch to non-contact checks and a locker system, with check rules set through a democratic procedure and announced | Revised security rules; confirmed in interviews |
| Disciplinary rules not made through a democratic procedure or not announced | Management issued them directly | Discussion and consultation with the workers' congress or union; announce to all workers and get sign-off | Discussion and consultation records; announcement records; worker sign-off |
| Restrictions on toilet use or drinking water | Push for efficiency | Remove the restrictions | Revised workshop rules; confirmed in interviews |
| No grievance channel, or channel does not work | Low priority | Set up a written procedure, anonymous channels, handling deadlines and tracking | Grievance log (with outcome and dates) |

### 7.7 Factory self-check

- [ ] No fine clauses in the employee handbook or reward and discipline rules
- [ ] No fines or fixed-amount disciplinary deductions in the payroll
- [ ] Reward and discipline rules were discussed and consulted with the workers' congress or union, announced and signed by workers
- [ ] Every disciplinary action has a written record, the worker's statement and a way to appeal
- [ ] Penalty notices do not show workers' names
- [ ] No body searches; theft checks involve no body contact and the rules are announced
- [ ] Team leaders receive management and communication training every year; the rules clearly ban verbal abuse and corporal punishment
- [ ] No restrictions on toilet use or drinking water; CCTV does not cover private areas
- [ ] Grievance channels work; every grievance is recorded and answered

---

## 8. Occupational health and safety

**Key points**
- Health and safety is the topic most "visible" on site: locked emergency exits, blocked aisles, removed machine guards, unlabelled decanted chemical bottles—an auditor finds these in one walk-through. Most buyers treat locked or blocked fire exits as zero tolerance or a major issue.
- Three types of certificates auditors will always check: building fire acceptance (or filing) documents, special equipment registration and periodic inspection reports, and certificates for special operations / special equipment operators. Certificates must match the building's use, the number of equipment items and the actual operators on site, one by one.
- Occupational disease prevention is the weakest area for small and medium companies: no testing report on occupational disease hazards, no pre-employment, in-service and exit occupational health checks, or the medical provider is not qualified.
- Dormitories, canteens and drinking water are checked as well as workshops. "Three-in-one" buildings (production, storage and living in the same building) are a serious threat to life.
- Most common findings: fire equipment not working or blocked, incomplete drill records, PPE not provided or not worn, chemicals without SDS or Chinese labels, first aid kits missing items or expired, missing machine guards.

### 8.1 What is required

What the main standards agree on:

- Companies must identify and control workplace hazards and reduce risk in this order: "elimination → substitution → engineering controls → administrative controls → personal protection". PPE is the last line of defence and is provided free of charge.
- A senior manager is responsible for health and safety, and there is a mechanism with worker participation (a health and safety committee or worker representatives).
- All workers (including new, transferred, temporary and dispatched workers) receive training suited to their job, with records.
- There is a written emergency plan, with regular drills covering all shifts and areas (including dormitories).
- All work injuries and accidents are recorded and investigated, root causes are found and corrective actions are taken.
- Workers have the right to leave a job that poses imminent and serious danger, without being disciplined for it.
- Clean toilets and drinking water are provided; dormitories and canteens, if provided, must also be safe and hygienic.
- Extra protection for special groups such as pregnant women, breastfeeding workers and young workers.

In 2022 the International Labour Conference added "a safe and healthy working environment" to the fundamental principles and rights at work. The related fundamental conventions are ILO Convention No. 155 (Occupational Safety and Health) and No. 187 (Promotional Framework for Occupational Safety and Health). For management systems, ISO 45001:2018 has fully replaced OHSAS 18001; it stresses leadership, worker participation, risks and opportunities, and requires attention to psychosocial risks (work stress, excessive overtime and fatigue, bullying and harassment).

Main differences between standards:

| Standard | Features / extra requirements |
|---|---|
| SA8000 | Requires a senior management representative and a health and safety committee of management and worker representatives; requires regular written risk assessments, with special attention to risks for new and expectant mothers |
| RBA | Most detailed breakdown: occupational safety, emergency preparedness, occupational injury and illness, industrial hygiene, physically demanding work, machine safeguarding, sanitation/food/housing, health and safety communication; fairly specific requirements on dormitory space, exits and storage |
| SMETA / ETI Base Code | Clause 3 "Working conditions are safe and hygienic"; audits apply local law plus the ETI Base Code, whichever is higher; reports often list fire and dormitory issues separately |
| amfori BSCI | Health and safety is one of the performance areas; stresses worker participation and risk assessment; has specific questions on housing and vulnerable groups (pregnant women, young workers) |
| SLCP | The health and safety module has the most questions; it checks "certificates, training, facilities, records" item by item, asks for factual statements without scoring; certificate numbers and expiry dates are often required |

### 8.2 What Chinese law says

The article numbers below follow the current versions: Work Safety Law (《安全生产法》) (2021 amendment, in force 1 September 2021), Fire Protection Law (《消防法》) (2021 amendment), Law on the Prevention and Control of Occupational Diseases (《职业病防治法》) (2018 amendment), Special Equipment Safety Law (《特种设备安全法》) (in force 1 January 2014), Regulations on the Safety Management of Hazardous Chemicals (《危险化学品安全管理条例》) (State Council Order No. 591, revised by State Council Order No. 645 in 2013). Local regulations often have more detailed requirements; companies should collect the local fire protection and work safety regulations.

**Commonly used articles of the Work Safety Law (2021)**

| Article | Content |
|---|---|
| Art. 21 | Duties of the principal person in charge: set up a work safety responsibility system for all staff, organise rules and operating procedures, organise training, ensure investment, organise hazard checks, organise emergency plans and drills, report accidents promptly |
| Art. 24 | Mines, metal smelting, building construction, transport, and units that produce, trade, store or handle dangerous goods shall set up a work safety management body or have full-time staff; other units with more than 100 workers set up a body or have full-time staff; those with 100 or fewer have full-time or part-time staff |
| Art. 28 | Give work safety education and training to workers (including dispatched workers and student interns); no one may start work without passing training; keep training files |
| Art. 29 | Special safety training is required when new processes, technologies, materials or equipment are used |
| Art. 30 | Special operations personnel must receive special training and obtain the relevant qualification before starting work |
| Art. 31 | "Three simultaneities" for safety facilities in construction projects: designed, built and put into use at the same time as the main project |
| Art. 35 | Put clear safety warning signs at places, facilities and equipment with major hazards |
| Art. 36 | Maintain, service and regularly test safety equipment, with records and signatures |
| Art. 37 | Special equipment and containers and transport for dangerous goods must pass testing and inspection before use |
| Art. 41 | Set up a dual prevention mechanism of tiered risk control and hazard identification and correction; record hazard checks and corrections truthfully and inform workers |
| Art. 42 | Workshops and warehouses that produce, trade, store or use dangerous goods must not be in the same building as worker dormitories; workplaces and dormitories shall have evacuation exits that meet requirements, are clearly marked and kept clear; occupying, locking or blocking them is prohibited |
| Art. 45 | Provide personal protective equipment that meets national or industry standards, and supervise and teach workers to wear and use it |
| Art. 47 | Ensure funding for safety training |
| Art. 52 | Labour contracts shall state matters on ensuring safety and preventing occupational hazards; no agreement in any form may exempt or reduce the employer's legal liability for workers' death or injury in work safety accidents |
| Art. 55 | Workers who find an emergency directly threatening personal safety have the right to stop work or leave after taking emergency measures; the employer must not lower their wages or benefits or terminate their contract for this |
| Art. 57 | Workers shall follow rules and operating procedures and wear and use PPE correctly |
| Art. 81, Art. 82 | Draw up emergency rescue plans for work safety accidents and drill them regularly; small units that need not set up an emergency rescue organisation shall designate part-time emergency rescue staff |
| Art. 83 | After an accident, people on site report to the person in charge at once; the person in charge immediately organises rescue and reports truthfully as required, without hiding, false or late reporting, and without destroying the scene |

**Other key laws, regulations and standards**

| Area | Current basis | Key points |
|---|---|---|
| Buildings and fire | Fire Protection Law Art. 13 (fire acceptance/filing, handled by housing and urban-rural development authorities since 2019), Art. 16 (unit fire safety duties), Art. 17 (key units), Art. 19 (places with flammable and explosive goods must not be in the same building as living quarters), Art. 21 (no smoking or open flames; electric and gas welders must hold certificates), Art. 28 (no blocking passages or covering fire hydrants); Provisions on Fire Safety Management of Government Agencies, Organisations, Enterprises and Institutions (《机关、团体、企业、事业单位消防安全管理规定》) (Ministry of Public Security Order No. 61); GB 55037-2022 General Code for Fire Protection of Buildings (《建筑防火通用规范》) (mandatory), GB 50016-2014 (2018 edition) Code for Fire Protection Design of Buildings (《建筑设计防火规范》); GB 50140-2005 Code for Design of Extinguisher Distribution in Buildings (《建筑灭火器配置设计规范》); GB 50444 Code for Acceptance and Inspection of Extinguisher Distribution in Buildings (《建筑灭火器配置验收及检查规范》) | Full test of building fire systems at least once a year; fire inspections at least once a month; drills at least every six months for key units and at least once a year for other units |
| Special equipment | Special Equipment Safety Law; Regulations on Safety Supervision of Special Equipment (《特种设备安全监察条例》) (2009 revision, supporting administrative regulation); Special Equipment Catalogue (《特种设备目录》); regulator is the State Administration for Market Regulation (SAMR) and local market regulation departments (functions of the former AQSIQ were merged in 2018) | Registration for use, periodic inspection, self-inspection, operators hold certificates |
| Special operations | Provisions on Safety Technical Training and Assessment of Special Operations Personnel (《特种作业人员安全技术培训考核管理规定》) (former State Administration of Work Safety Order No. 30, 2015 amendment), now under emergency management departments | At least 18 years old, at least junior middle school education; certificate valid for 6 years, reviewed every 3 years |
| Occupational disease | Law on the Prevention and Control of Occupational Diseases; Provisions on Occupational Health Management in the Workplace (《工作场所职业卫生管理规定》) (National Health Commission Order No. 5, 2021); Measures for the Management of Occupational Health Examinations (《职业健康检查管理办法》); GBZ 188-2014 Technical Specifications for Occupational Health Surveillance (《职业健康监护技术规范》); GBZ 2.1-2019 (chemical hazards) and GBZ 2.2-2019 (physical agents) occupational exposure limits; GBZ 158-2003 warning signs; GBZ 1 Hygienic Standards for the Design of Industrial Enterprises (《工业企业设计卫生标准》) (check current version, to verify); Classification and Catalogue of Occupational Diseases (《职业病分类和目录》) | Declaration of hazard items, regular testing and evaluation, three types of occupational health checks, surveillance files, informing workers |
| Hazardous chemicals | Regulations on the Safety Management of Hazardous Chemicals (Order 591, revised by Order 645); Catalogue of Hazardous Chemicals (《危险化学品目录》); GB 30000 series (GHS classification); GB 15258-2009 General Rules for Preparation of Precautionary Labels for Chemicals (《化学品安全标签编写规定》); GB/T 16483-2008 Safety Data Sheet for Chemical Products – Content and Order of Sections (《化学品安全技术说明书 内容和项目顺序》) and GB/T 17519-2013 Guidance on the Compilation of Safety Data Sheets for Chemical Products (《化学品安全技术说明书编写指南》); GB 15603-2022 General Rules for Storage of Hazardous Chemicals in Warehouses (《危险化学品仓库储存通则》); Provisions on the Safe Use of Chemicals in the Workplace (《工作场所安全使用化学品的规定》) (Ministry of Labour Document Lao Bu Fa [1996] No. 423); Regulations on Labour Protection in Workplaces Using Toxic Substances (《使用有毒物品作业场所劳动保护条例》) | Dedicated warehouse, dedicated staff, SDS and safety labels, emergency plan and drills |
| PPE | Specifications for the Management of Personal Protective Equipment in Employers (《用人单位劳动防护用品管理规范》); GB 39800.1-2020 Specification for Personal Protective Equipment Configuration – Part 1: General (《个体防护装备配备规范 第1部分：总则》) (replaces GB/T 11651-2008) | Provided free; must not be replaced by cash; train correct use |
| Emergencies and accidents | Regulations on Emergency Response to Work Safety Accidents (《生产安全事故应急条例》) (State Council Order No. 708); Measures for the Administration of Emergency Plans for Work Safety Accidents (《生产安全事故应急预案管理办法》) (Ministry of Emergency Management Order No. 2, 2019 amendment); Regulations on the Reporting, Investigation and Handling of Work Safety Accidents (《生产安全事故报告和调查处理条例》) (State Council Order No. 493) | Comprehensive or special plans drilled at least once a year; on-site response plans drilled at least every six months |
| Work injury | Regulations on Work-Related Injury Insurance (《工伤保险条例》) (2010 revision); GB/T 16180-2014 Standard for Identifying Work Ability – Gradation of Disability Caused by Work-Related Injuries and Occupational Diseases (《劳动能力鉴定 职工工伤与职业病致残等级》) | All workers insured; the employer applies for work injury recognition within 30 days |
| Dormitories, canteens, drinking water | JGJ 36-2016 Code for Design of Dormitory Buildings (《宿舍建筑设计规范》); Food Safety Law (《食品安全法》) (2021 amendment); GB 5749-2022 Standards for Drinking Water Quality (《生活饮用水卫生标准》); GB 17051 Hygienic Specification for Facilities of Secondary Water Supply (《二次供水设施卫生规范》) | Food business licence, annual health certificates for food handlers, water quality testing |
| High temperature | Measures for the Administration of Heatstroke Prevention and Cooling (《防暑降温措施管理办法》) (2012) | High-temperature allowance paid when the daily maximum temperature is 35°C or above; rates are set by each province, follow the local human resources and social security department |
| Special protection | Special Provisions on Labour Protection of Female Employees (2012) and annex; Provisions on Special Protection of Juvenile Workers (《未成年工特殊保护规定》) | See the section "Occupational disease hazards and health checks" and the child labour chapter |

### 8.3 How auditors check

**General approach**: Look at certificates and records first, walk the factory with questions in mind, then verify in interviews. Certificates must match the site item by item (if the certificate says a Class C factory building with four floors, the site cannot have five floors with a dormitory). Records must match the site (the monthly fire check sheet says "normal", but the extinguisher pressure gauge is in the red zone).

**Document list (usually the past 12 months)**

| Document | What to look at | Cross-check |
|---|---|---|
| Building fire acceptance opinion / filing certificate, completion acceptance documents, lease contract | Building use, number of floors, fire hazard class, fire resistance rating | Whether floors were added, buildings joined, or space converted to dormitories; rented buildings also need copies |
| Work safety responsibility system, appointment of safety management body/staff | Whether staffing meets Art. 24; whether duties are assigned to named people | Whether the person in charge knows their duties in interview |
| Risk assessments, hazard check records | Whether all processes are covered; whether hazards are closed out | Whether hazards seen on site appear in the records |
| Training plan, attendance sheets, test papers/assessment records | Three-level safety training for new workers, training on transfer, annual refresher training, training hours | Use the worker roster to check that recent new hires all have training records and that hire dates and training dates match |
| Special equipment list, registration certificates, periodic inspection reports, monthly self-inspection records, maintenance contracts | Whether the next inspection date has passed | Count forklifts, lifts, overhead cranes and air receivers on site and compare with the list |
| Certificates for special operations / special equipment operators | Category, expiry date, review | Check the certificates of the people actually driving forklifts, welding or doing electrical work on site; verify authenticity online |
| Occupational disease hazard declaration receipt, testing reports, status evaluation report | Whether tested factors cover the actual processes; whether limits are exceeded | Whether jobs in the report match jobs on site |
| Occupational health check reports, surveillance files, medical provider's qualification | Whether all three types (pre-employment, in-service, exit) are complete; whether re-checks and transfers were handled | Take names from the list of workers exposed to hazards and compare with the medical check list |
| Chemical inventory, SDS | In Chinese, 16 sections, a recent version | Pick 3–5 chemicals at random on site and compare with the SDS and inventory |
| Fire system test reports, fire inspection records, patrol records, drill records (with photos) | Frequency, content, signatures, all shifts | Whether the number of people in the drill matches the number on shift; whether the night shift was drilled |
| PPE purchase and issue records | Types, quantities, replacement intervals | Compare with job hazards and what is worn on site |
| Work injury records, accident investigation reports, work injury insurance enrolment and recognition documents | Whether every case was investigated with corrective actions | Compare with first aid kit use records, clinic records and social insurance work injury recognitions to check for unreported cases |
| Food business licence, health certificates for kitchen staff, drinking water test reports, secondary water supply cleaning records | Expiry dates | Number of kitchen staff on site versus number of health certificates |

**Suggested walk-through route**: Factory perimeter and fire engine access → warehouses (chemical store, finished goods) → each workshop (in process order) → power distribution room, air compressor room, boiler room → hazardous waste storage → canteen → dormitories (including roof) → clinic / first aid point. For factories that run night shifts or weekends, find out the situation with exits and staff during those shifts.

**Interview points** (see the [interview question bank (Chinese)](/zh/templates/interview-questions) for details)

- Did you receive safety training when you joined? How long was it? What did it cover? Was there a test?
- What are the dangers in your job? What protective equipment should you wear? Where do you get a replacement when it breaks? Do you have to pay?
- If there is a fire, how do you get out? Where is the assembly point? When was the last drill? Was there a drill for the night shift?
- Where is the first aid kit? Who is the first aider?
- Did you have a medical check? Were you given the results? Who paid?
- Have you been injured? How was it handled? Were you still paid? Was it reported as a work injury?
- Can you stop work if there is danger? Will money be deducted?
- Can you charge e-bike batteries in the dormitory? Are the doors locked at night?
- Is it bright enough to see your work? Are lights switched off to save electricity, for example on the night shift?

### 8.4 Safety management system and training

**Organisation**. The law only requires a safety management body or staff in line with Art. 24, but a health and safety team (or committee) with real authority makes improvements stick much better: led by the factory manager or deputy general manager, with production, equipment, administration and HR, plus worker representatives. The team needs clear roles and an inspection schedule, covering buildings, fire, machinery, electrical, chemicals, PPE, first aid, occupational health, dormitories, canteens, environment, and protection of female and young workers. Workplace management methods such as 5S/6S (6S adds "safety" to 5S) help keep aisles clear and materials tidy.

**Risk assessment and hazard checks**. The 2021 Work Safety Law requires a "dual prevention mechanism": first identify risks and control them by level, then check for hazards regularly and close them out. Auditors look at whether the assessment covers all processes and areas (including dormitories, canteens, maintenance work, contracted work), whether it considers pregnant women, young workers and others, and whether the hazard log states the person responsible, deadline and verification result for each correction.

**Training**. Most work injuries happen to new workers who lack training. In practice, "hire when short of staff and put them to work on day one" is common, and experienced workers are seen as "not needing training". Both are frequent audit problems.

- Three-level pre-job training:
  - Factory level: safety laws, factory rules, the factory's production features and lessons from past accidents, escape, how to report accidents.
  - Workshop level: workshop environment, equipment, hazardous factors, prevention of fire, dust and poisoning, emergency evacuation, location of first aid facilities.
  - Team level: operating procedures for the job, use of guards and PPE, likely accidents and how to prevent them.
- Hours: the Provisions on Safety Training for Production and Business Units (《生产经营单位安全培训规定》) require pre-job safety training for new workers of generally no less than 24 hours, and no less than 72 hours in high-risk industries; refresher training every year (follow the current rules for exact hours, to verify).
- Retrain on transfer, on returning after a period away, and when new processes, equipment or materials are introduced (Art. 29).
- Dispatched workers, interns and contractor staff are included too (Art. 28).
- A complete set of training records: annual plan, trainer qualifications, materials, attendance sheets, test scores, filed per person.

**Checking tips**: Pick 5–10 workers who joined in the last three months and look at hire date, training date and start-of-work date. A training date later than the start-of-work date, or "24 hours of training" in one day, shows a problem with the records. When asking workers about training, ask them to describe the most dangerous action in their job and the matching protection, rather than reciting rules.

### 8.5 Fire safety and emergencies

Fire is a life safety issue: once it happens, the building, equipment and people are all harmed. Factories that do well here usually have good workshop management too: goods stored by type with spacing, no obstacles between workstations, clear aisles, waste sorted and kept in fire-resistant containers. Empty chemical drums piled in a corner with rags and paper scraps, catching fire on their own after sun exposure, is a real cause of past fires.

#### Building compliance

- **First the certificate, then the structure, then the use**. A completed building may only be used after it has passed fire acceptance or been filed (Fire Protection Law Art. 13). Acceptance documents usually state the fire resistance rating, number of floors, fire hazard class and use. Older factory buildings may have no acceptance documents, or the landlord holds them; in that case ask the factory to get a copy or other proof from the local authority. Where the actual situation does not match the acceptance and there is no government document, treat it as a violation.
- **Common illegal alterations**: two factory buildings joined with a bridge; an extra floor added on top of an accepted factory, dormitory or canteen; heavy water tanks or solar equipment added on the roof without assessment; heavy equipment on floors that cannot bear the load; settlement cracks in buildings on filled-in pond land.
- **"Three-in-one"**: production, storage and living in the same building, or part of a factory converted to dormitories, the ground floor of a dormitory used as a warehouse, or even shipping containers used as dormitories. Fire Protection Law Art. 19 says places that produce, store or trade flammable and explosive dangerous goods must not be in the same building as living quarters; Work Safety Law Art. 42 says workshops and warehouses for dangerous goods must not be in the same building as worker dormitories. Many localities have stricter rules on cleaning up "three-in-one" buildings.
- **Use beyond scope**: offices and rest rooms are strictly banned inside Class A and B warehouses. Putting a desk in a hazardous chemical warehouse and having someone "guard" it breaks fire rules and also exposes the worker to a harmful environment for long periods. Storing hazardous chemicals in ordinary factory buildings or warehouses without proper storage conditions is also illegal use of the building.
- Specific fire protection figures for buildings (number of exits, evacuation width, fire separation distance, fire engine access width, which buildings need automatic alarms and sprinklers) follow GB 55037-2022 and GB 50016-2014 (2018 edition). Older buildings are assessed against the acceptance standards at the time they were built; do not simply apply new codes to judge them non-compliant. But "in-use" requirements such as exits, aisles, alarms and extinguishers must meet current rules.

#### Emergency exits and evacuation routes

- **Number**: each fire compartment and each floor of a factory building generally needs at least 2 emergency exits. Only 1 is allowed when the area is very small and few people are present (e.g. Class C factory buildings with no more than 250 m² per floor and no more than 20 people at the same time; Class D and E no more than 400 m² and no more than 30 people). Practical rule: a workshop over 400 m² or with more than 30 people working at the same time must have at least 2 exits. Dormitories and canteens are judged by civil building rules and the Code for Design of Dormitory Buildings; where the two differ, use the stricter one.
- **Distance**: the horizontal distance between the nearest edges of two adjacent emergency exits should not be less than 5 m, and exits should be spread out.
- **Width** (factory buildings): minimum clear width is generally no less than 1.1 m for evacuation stairs, 1.4 m for corridors, 0.9 m for doors and 1.2 m for ground-floor external doors; total width is calculated by number of people.
- **Doors**: side-hinged doors opening in the direction of evacuation; sliding doors, roller shutters and revolving doors must not be used as evacuation doors (exceptions such as the outer side of a warehouse ground floor follow the code); doors with access control must open from the inside without a key during a fire, and be marked.
- **Prohibited**: occupying evacuation routes; installing bars at exits or in passages; locking or blocking exits during production, or covering evacuation signs (Order No. 61 Art. 21; Fire Protection Law Art. 28).

Common problems on site:

- More than 60 people working in a workshop with only one exit.
- Other exits locked before some workers have finished work, leaving only one; workshop and warehouse on the same floor, with the door to the warehouse locked to stop "theft from the warehouse".
- Materials or clutter stored at exits or in stairwells.
- Dormitory with only one staircase, with an iron ladder welded to the outside wall or a rope hanging from the roof as a "second exit"—unless approved by the fire authority, this does not count as an emergency exit.
- Evacuation signs pointing in confusing directions or to dead ends.

::: warning
Locked or blocked exits are a serious issue. Even if they are opened on the spot during the audit, record it, and confirm through interviews and re-checks at different times whether it is normal practice.
:::

#### Evacuation signs, emergency lighting and evacuation maps

- Illuminated evacuation signs are installed in evacuation corridors and directly above emergency exits; signs along corridors are generally on walls below 1 m from the floor, no more than 20 m apart (no more than 10 m in dead-end corridors). Workers' shared dormitories and labour-intensive workshops are crowded places and should follow this. Photoluminescent signs can be used in kitchens with heavy cooking fumes and poorly lit stair landings.
- Emergency lighting: required in stairwells, corridors, power distribution rooms, fire pump rooms, etc. Test on site by pressing the "test" button; if it lights up it is working; if not, unplug it to confirm. Common problems: dead batteries; the factory switches emergency lights "off" to save electricity.
- Evacuation maps: posted in visible places, in Chinese, clear, with "You are here" and the assembly point marked accurately. They are often missing or torn down in dormitories and canteens; framed maps last longer.

#### Firefighting equipment

| Equipment | What to look at on site |
|---|---|
| Fire extinguishers | Type matches the fire class (A solids, B liquids, C gases, D metals, E electrical, F cooking oils and fats); number calculated under GB 50140, no fewer than 2 per calculation unit and preferably no more than 5 per location; pressure gauge needle in the green zone; within the validity and maintenance period; for portable units, top no more than 1.5 m above the floor and bottom preferably no less than 0.08 m; nameplate facing out, extinguisher cabinets not locked; outdoor units protected from sun and rain; extinguishers suitable for electrical fires next to power distribution rooms |
| Fire hydrants | Not blocked, fenced off or locked; hose and nozzle complete and folded so they can be rolled out easily; water pressure when opened for testing (ask the factory to demonstrate) |
| Automatic fire alarm | Control panel shows no faults and nothing disabled; smoke detectors not wrapped (factories often cover them with plastic bags to avoid false alarms); manual call points intact; fire control room staffed by certified personnel |
| Automatic sprinklers | Sprinkler heads not painted over or blocked by goods (keep distance between the top of goods and the heads); normal pressure at the end-of-line test valve |
| Fire doors, fire shutters | Normally closed fire doors are closed, door closers work, not wedged open; nothing stored under shutters |
| Fire engine access | Not occupied by temporary sheds, parked vehicles or goods; clear width and height meet the code (generally no less than 4 m) |

There is a ready-made standard for checking extinguishers: GB 50444 requires routine patrols and periodic checks, with each extinguisher recorded individually. Many factories have a fire equipment service company test and maintain the equipment and put inspection labels on it, which makes it easy to see when it is due. Watch for "extinguishers borrowed for the inspection": extinguishers that are very new but have no check records, or labels from a different company from the other equipment.

Banned halon extinguishers should not be placed except where essential. Companies that produce or store fireworks or initiating explosive devices need separate special safety permits, which should also be checked.

#### Fire inspections and patrols

- A full test of building fire systems by a qualified organisation at least once a year, with a report (Fire Protection Law Art. 16).
- Fire inspections at least once a month, covering correction of hazards, evacuation routes, signs, emergency lighting, fire engine access, firefighting equipment, use of fire and electricity, workers' fire knowledge, key areas, flammable and explosive goods, fire control room duty, etc., signed by the inspector and the head of the inspected department (Order No. 61 Art. 26).
- Key fire safety units carry out daily fire patrols and keep records (Order No. 61 Art. 25). Labour-intensive companies such as garment and footwear factories fall within the scope of key units (Order No. 61 Art. 13); even if not formally designated, they are advised to follow key unit standards.
- When checking records: if security guards sign "normal" every day but there are extinguishers with low pressure on site, the patrols are only a formality. Inspectors must be trained and know what to look for.

#### Fire training and drills

- Drill frequency: key fire safety units at least every six months, other units at least once a year (Order No. 61 Art. 40). Buyers generally require at least every six months.
- Training: key units give every worker fire safety training at least once a year; new and transferred workers are trained before starting work (Order No. 61 Art. 36). Content includes fire laws and rules, fire hazards of the job, use of facilities and equipment, raising the alarm, putting out small fires and escape ("one understanding, three abilities" or "one clear route, two abilities").
- Records: training records state the time, participants and content; drill records state the time, place, content, participating departments and people (Order No. 61 Art. 43), with photos.
- Audit points:
  - Every shift must be drilled; the night shift must not be missed.
  - Cover all areas, including dormitories and canteens.
  - The number of people in the drill roughly matches the number on shift; photos show different drills, not the same photo.
  - Some buyers require one drill simulating night-time or power-cut conditions.
  - If a drill takes up workers' rest time, it counts as working time and must be paid.
- Hot work (electric welding, gas cutting, etc.) needs prior approval, and workers must hold certificates (Fire Protection Law Art. 21).
- E-bikes: parking and charging in dormitories, stairwells and evacuation routes is prohibited; set up central charging points. Illegal wiring in dormitories to charge batteries has become a common major fire hazard in recent years.

#### Emergency plans

- Companies should draw up emergency plans for work safety accidents (comprehensive plan, special plans, on-site response plans), covering fire, chemical spills, electric shock, machine injuries, poisoning, heatstroke, typhoons and rainstorms and other situations relevant to the factory.
- Plans must state clearly: hazard features, emergency organisation and duties, alarm and communication, evacuation routes and assembly points, outside help and phone numbers, review after the event.
- Drill frequency: comprehensive or special plans at least once a year, on-site response plans at least every six months (Measures for the Administration of Emergency Plans for Work Safety Accidents). Review and revise the plan after each drill.

### 8.6 Machine and electrical safety

Most serious work injuries involve machines; cut-off fingers, crush injuries and entanglement are the most common. Safety should be the first condition when buying equipment.

#### Equipment maintenance and operating procedures

- Maintain, service and regularly test safety equipment, with records and signatures (Work Safety Law Art. 36). Ordinary equipment (punch presses, injection moulding machines, sewing machines, production lines, ovens, spraying and dyeing equipment, air compressors) also needs a maintenance plan and records.
- Equipment with major hazards has safety warning signs near the operating position ("Beware of machine injury", "Beware of burns", "Do not start", etc.) and signs for required PPE (Work Safety Law Art. 35).
- Each machine has a short operating procedure in Chinese, posted or hung next to it: function, key safe operation points, what to do if something goes wrong, emergency contact.
- Use lockout/tagout (LOTO) during repair and maintenance: cut power, lock out, hang a "Do not switch on" tag, confirm there is no energy before starting work, and keep other people away.

#### Machine guards

Design requirements for guards can follow GB/T 8196 Safety of Machinery – Guards – General Requirements for the Design and Construction of Fixed and Movable Guards (《机械安全 防护装置 固定式和活动式防护装置的设计与制造一般要求》) and GB 5083 General Principles for Safety and Hygiene Design of Production Equipment (《生产设备安全卫生设计总则》) (check current version, to verify). Types and common examples:

| Type | Description | Common factory examples |
|---|---|---|
| Fixed | Welded or bolted, cannot be removed without tools | Guards on exposed belt pulleys of sewing machines, punch presses and air compressors; fan grilles (gaps too small for fingers) |
| Movable | Connected by hinges or slides, can be opened without tools | Saw guard that opens and closes with the cutting depth |
| Adjustable | All or part can be adjusted, stays fixed during work | Guards on drilling and cutting machines adjusted to the workpiece |
| Interlocked | Machine cannot run when the guard is open | Injection moulding machine safety gate: the mould closes only when the gate is shut |
| Interlocked with guard locking | Guard cannot be opened while the machine is running | Safety gate locked while the injection moulding machine runs |
| Other | Two-hand controls, photoelectric protection (light curtains), emergency stops | Punch presses, manual die-cutting machines |

What to focus on site:

- **Two-hand controls modified**: to work faster, one button is bridged or removed, or one is fixed down. In one case two workers shared a two-hand die-cutting machine, each pressing one button with one hand and each cutting their own pieces—an extremely dangerous practice. Test: ask the operator to press only one button and see whether the machine moves.
- **Light curtains bypassed or raised**, emergency stop buttons not working or blocked.
- **Foot- or knee-operated machines** where hands feed material during operation must have protection (guards, limits, or switching to fixtures).
- **Sewing machines**: belt pulley guards, eye shields, finger guards; some buyers require a clear shield at the needle to stop broken needles flying out.
- **Injection moulding machines**: whether the safety gate interlock works (can the mould close with the gate open?).
- Long hair, loose clothing and jewellery must be kept away from rotating parts; workshops should have a dress code.
- Equipment layout: enough space between machines and between machines and aisles; yellow floor lines separating work areas and aisles.

#### Electrical safety

Among electrical accidents, fires caused by sparks and overloads are more common than electric shock. Auditors do not need to be electrical experts; the following problems can be found by observation:

- Cracked or aged wire insulation; exposed joints; temporary joints wrapped in tape.
- Extension boards plugged into each other, several high-power machines sharing one socket, cables on the floor run over by vehicles or crossing aisles, cables close to water pipes or wet areas.
- Distribution boxes with missing, open or unlocked doors, or clutter inside; goods stored within about 1 m in front of a distribution box (to verify exact distance; follow local rules); no labels showing which equipment each switch controls.
- Clothes hung to dry on electric cables.
- Power distribution room: "Beware of electric shock" / "Danger: electricity" signs, insulating mats, rodent barriers, extinguishers suitable for electrical fires; no unrelated items stored; door locked and managed by a named person.
- Metal casings of equipment are earthed; residual current protection in wet areas and dormitories; safety sockets in dormitories for young workers and similar places.
- Electricians hold a valid Special Operation Certificate; power is cut and tagged during repairs.
- Flammable and explosive areas (spray booths, paint mixing rooms, solvent stores) use explosion-proof electrical equipment and lights.
- Lightning protection is tested regularly (most areas require once a year, and every six months for flammable and explosive areas; follow local rules, to verify).

### 8.7 Special equipment and special operations

Factories often mix up "special equipment" and "special operations". They are regulated by different departments and need different certificates:

| | Special equipment | Special operations |
|---|---|---|
| What it covers | The equipment itself and the people who operate it | Types of work where accidents happen easily |
| Legal basis | Special Equipment Safety Law, Special Equipment Catalogue | Work Safety Law Art. 30, State Administration of Work Safety Order No. 30 |
| Regulator | Market regulation departments | Emergency management departments |
| Personnel certificate | Special Equipment Safety Management and Operator Certificate (《特种设备安全管理和作业人员证》) (forklift drivers, lift safety management, crane drivers, boiler operators, pressure vessel operators, quick-opening pressure vessel operators, etc.), valid for 4 years (to verify) | Special Operation Certificate (《特种作业操作证》) (electricians, welding and thermal cutting, work at height, refrigeration and air conditioning, hazardous chemical safety operations, etc.), valid for 6 years, reviewed every 3 years |
| Common in factories | Boilers, pressure vessels (air receivers, steam ovens, quick-opening vessels such as vulcanising tanks and autoclaves), pressure piping, lifts (including goods lifts), lifting equipment (overhead cranes, electric hoists that meet the catalogue specifications), in-plant motor vehicles (forklifts) and safety accessories (safety valves, pressure gauges) | Electricians, electric welders / gas cutters, work at height, air conditioning and refrigeration repair, hazardous chemical process operations |

**Special equipment: certificates and frequencies to check**

- **Registration for use**: register with the market regulation department before use or within 30 days after starting use, and put the registration mark in a visible place on the equipment (Special Equipment Safety Law Art. 33). On site, look for the registration mark and inspection pass mark on forklifts, lift cars and air receivers.
- **Safety technical file**: design documents, certificate of conformity, installation, alteration and repair records, periodic inspection and self-inspection records, maintenance records, accident records (Art. 35).
- **Self-inspection and maintenance**: the user maintains equipment in use regularly and carries out regular self-inspections, with records (Art. 39). Buyers generally require daily checks and a full monthly check for forklifts and overhead cranes.
- **Periodic inspection**: request periodic inspection from the inspection body 1 month before the inspection validity expires; equipment that has not had periodic inspection or failed inspection must not continue to be used (Art. 40). Usual intervals: lifts, lifting equipment and forklifts once a year; boiler external inspection once a year; pressure vessels by the next inspection date stated in the inspection report (often 3–6 years); safety valves generally calibrated once a year; pressure gauges verified by their verification cycle (often six months). Follow the inspection report and local requirements.
- **Lift maintenance**: carried out by a licensed maintenance company, with cleaning, lubrication, adjustment and checks at least every 15 days (Art. 45 and related safety technical specifications); a valid inspection pass mark and emergency phone in the lift car.
- **Operators hold certificates**: special equipment operators must obtain the relevant qualification before doing the work (Art. 14).

**What counts as special equipment**: follow the Special Equipment Catalogue. Common rules of thumb:

- Air receivers and other pressure vessels: maximum working pressure of at least 0.1 MPa, volume of at least 30 L, and pressure × volume of at least 2.5 MPa·L (to verify; follow the catalogue text). Most air receivers supplied with air compressors fall within scope.
- Lifting equipment: cranes with rated lifting capacity of at least 3 t and lifting height of at least 2 m, and hoists/lifts with rated capacity of at least 0.5 t (to verify). Electric hoists under 3 t are not in the catalogue, but still need maintenance and checks as ordinary equipment.
- Forklifts of any size are in-plant motor vehicles (sightseeing vehicles etc. have separate rules); manual pallet trucks are not.

**Special operations personnel**

- At least 18 years old (and not above the national statutory retirement age), junior middle school education or above; hazardous chemical special operations personnel need senior high school or equivalent; must pass training and assessment at a qualified training organisation.
- Certificate valid for 6 years, valid nationwide, reviewed every 3 years; for holders who have worked continuously in the trade for more than 10 years within the certificate's validity without violations, the review interval may be extended to every 6 years with approval of the issuing authority. A certificate not reviewed on time becomes invalid.
- Most certificates are now electronic or can be checked online on the emergency management department's website; auditors should spot-check certificate numbers to verify authenticity.

**Common problems on site**: simple goods lifts in old buildings, unregistered overhead cranes and electric hoists, air receivers without inspection reports, broken or expired lead seals on safety valves, pressure gauges without verification labels; forklift drivers without certificates or "one certificate used by several people"; expired electrician certificates; temporary welders without certificates. Method: first count equipment on site and note the operators' names, then go back to the office and compare with the list and certificates.

### 8.8 Hazardous chemicals

#### Identification and inventory

- First find out what the factory uses. The electronics, footwear, furniture, printing, plastics and handicraft industries use many solvents and cleaning agents (e.g. n-hexane, toluene, xylene, acetone, ethyl acetate, thinner); metal processing uses plating solutions, acids and alkalis; dyeing uses dyes and auxiliaries; welding shops have cylinders of acetylene, oxygen, carbon dioxide, etc.
- Whether something is a hazardous chemical is decided by the current Catalogue of Hazardous Chemicals and the GB 30000 series (GHS classification); do not judge by trade name—look at sections 2 and 3 of the SDS.
- There have been many cases of occupational poisoning from n-hexane, benzene and similar chemicals in the electronics and footwear industries. When auditors see cleaning, wiping or gluing processes, they should pay special attention to ventilation and protection.
- The chemical inventory should include: name (chemical name and trade name), hazard class, user department, storage location, maximum quantity, current stock, whether the SDS is complete, person responsible. The inventory is the starting point for checking SDS, labels, storage, training and occupational hazard testing.

#### SDS and labels

- China uses the GHS system. What used to be called MSDS or CSDS is now called SDS (Safety Data Sheet). Under GB/T 16483-2008, an SDS has 16 sections:
  1. Identification of the chemical and company
  2. Hazards identification
  3. Composition / information on ingredients
  4. First aid measures
  5. Firefighting measures
  6. Accidental release measures
  7. Handling and storage
  8. Exposure controls and personal protection
  9. Physical and chemical properties
  10. Stability and reactivity
  11. Toxicological information
  12. Ecological information
  13. Disposal considerations
  14. Transport information
  15. Regulatory information
  16. Other information
- Auditors check: whether it is in Chinese; whether all 16 sections are there (an SDS of only a few pages, or missing section 2 GHS classification, is often an old format or written by the supplier itself); whether the supplier name matches the label on the product; whether it is kept at the point of use and in the warehouse where workers can read it at any time.
- Safety labels follow GB 15258-2009: product identifier, pictograms, signal word, hazard statements, precautionary statements, supplier information, emergency phone number, reference to the SDS. Small packages of no more than 100 mL may use simplified labels.
- Duties of the user (Provisions on the Safe Use of Chemicals in the Workplace):
  - All chemicals must be identified, and hazardous chemicals must have safety labels.
  - Check labels on delivery and replace any that have fallen off or are damaged; "the supplier did not provide one" is not an excuse.
  - When chemicals are decanted into small bottles, spray bottles or wash bottles, these containers must also be labelled. This is the most common problem on site: a row of plastic bottles at a workstation with no identification at all.
  - Equipment and pipes that hold, carry or store hazardous chemicals are marked with their hazards.
  - Workers have the right to know the hazards of the chemicals they use; the company should train workers to understand labels and SDS.

#### Storage

- Hazardous chemicals are stored in a dedicated warehouse, dedicated area or dedicated storage room, managed by a named person, with checks and records for goods in and out; highly toxic chemicals and those that form a major hazard source are stored separately, with two-person receipt and issue and two-person custody (Regulations on the Safety Management of Hazardous Chemicals Art. 24). Storage requirements follow GB 15603-2022.
- On site, look at:
  - Fire separation distance between the warehouse and workshops or dormitories; hazard signs and "No smoking or open flames" at the warehouse door.
  - Explosion-proof lights and switches, ventilation, sun protection, temperature control; gas detectors where flammable gases are present.
  - Storage separated by type: oxidisers away from flammables, acids away from alkalis, oxygen and acetylene cylinders apart.
  - Spill trays or bunds under each chemical. In practice the secondary container's capacity often follows the rule "no less than 110% of the largest single container"; with several containers, some buyers require the greater of 110% of the largest container and 10% of the total volume. Chinese regulations have no single figure; follow buyer requirements.
  - Gas cylinders upright, secured (chains or racks), with caps on, empty and full cylinders kept apart, and acetylene and oxygen at the required distance.
  - Only the amount needed for the shift is kept in the workshop, stored in a fireproof cabinet.
- No offices or rest rooms in the warehouse, and no one may live there.

#### Places of use

- Processes such as gluing, spray painting, cleaning and mixing have local exhaust ventilation or extraction benches, with the extraction point close to the source and fans working properly.
- Emergency showers and eyewash stations are near points of use and storage, with a continuous water supply, clear signs, and weekly flushing with records. Common problems: equipment with no water, too little water, broken, locked (to stop workers using it to wash hands), blocked by materials. Where fixed eyewash stations cannot be installed, portable eyewash can be used as a supplement.
- Workers wear gloves, goggles and respirators suited to the chemicals (filter cartridges must match organic vapours or acid gases and be replaced on time).
- Spill kits (absorbent pads, sand, shovel, bags, PPE) near points of use, warehouses and hazardous waste storage.

#### Chemical emergencies

- Units handling hazardous chemicals shall draw up accident emergency plans, provide emergency rescue staff and equipment, and hold regular drills (Regulations on the Safety Management of Hazardous Chemicals Art. 70).
- Some factories have never done a chemical spill drill and cannot say how to respond, which shows that chemical management is basically missing. A drill can be simple: simulate a drum of solvent tipping over; people on site report, evacuate, put on PPE, use absorbent materials, handle the waste as hazardous waste, and review afterwards.

#### Hazardous waste

- Waste solvents, waste oil, rags and gloves contaminated with chemicals, empty drums, waste fluorescent tubes, waste batteries and similar items are hazardous waste; follow the current National Catalogue of Hazardous Wastes (《国家危险废物名录》).
- Requirements: a dedicated temporary storage room (protected from rain, seepage and run-off, with bunds and hazardous waste signs), separate storage by type, not mixed with general waste; hand over to a unit holding a hazardous waste business licence for disposal; transfer using electronic transfer manifests under the Measures for the Administration of Hazardous Waste Transfer (《危险废物转移管理办法》); keep a hazardous waste management log and management plan.
- For more environmental requirements see the [Environmental Compliance Audit Guide](/en/env-guide).

### 8.9 Occupational disease hazards and health checks

#### Managing occupational disease hazards

- Workers have the right to occupational health protection under the law (Law on the Prevention and Control of Occupational Diseases Art. 4). The workplace must ensure: hazard intensity or concentration meets national occupational health standards; suitable protective facilities; hazardous and non-hazardous work separated; sanitary facilities such as changing rooms, showers and rest rooms for pregnant women (Art. 15).
- Declaration of occupational disease hazard items: where hazards listed in the occupational disease catalogue exist, declare them promptly to the health department (now mostly online); check the declaration receipt.
- Routine monitoring and periodic testing and evaluation: a named person is responsible for routine monitoring; a qualified technical service organisation is hired for periodic testing and evaluation, with results filed, reported and made public to workers (Art. 26). Under the Provisions on Occupational Health Management in the Workplace, employers with serious occupational disease hazards test at least once a year and carry out a status evaluation at least every three years; others test at least every three years.
- Informing and warning: the labour contract states possible hazards, consequences and protective measures (Art. 33); notice boards and warning signs in visible places in the workplace (GBZ 158), with warning notes at jobs with serious hazards.
- Places with toxic or harmful substances where acute occupational injury may occur have alarm devices, on-site first aid supplies, flushing equipment, emergency escape routes and spill containment areas.
- Where highly toxic substances are used, rotate jobs and have a full-time or part-time occupational health doctor and nurse, or a contract with an occupational health technical service organisation (Regulations on Labour Protection in Workplaces Using Toxic Substances).

**How auditors use testing reports**:

- First see whether the jobs and factors covered by the report match the site: a new spray painting line was added but benzene compounds were not tested; the report only measured noise, not dust.
- Then look at results: where limits are exceeded, there must be corrective actions and re-testing.
- Finally use the report to set the "list of jobs exposed to occupational disease hazards", and check the medical check list against it.

**Common hazards and limits**

- Noise: under GBZ 2.2-2019, for 5 working days a week and 8 hours a day, the equivalent sound level limit is 85 dB(A) for both steady and non-steady noise; where working time is not 8 hours a day or not 5 days a week, calculate the 8-hour or 40-hour equivalent sound level, and the limit is still 85 dB(A). Pressing, grinding, crushing, air compressor rooms and weaving shops often exceed it.
- Dust: woodworking, grinding, polishing, cotton spinning, stone processing. Enclose dust-producing equipment, use local exhaust and dust removal, and use wet methods where possible.
- Chemical toxins: benzene, toluene, xylene, n-hexane, dichloroethane, lead, cadmium, mercury, acid mist, etc.; limits are in GBZ 2.1-2019.
- Heat: casting, injection moulding, ironing, boiler rooms and workshops without air conditioning in summer.
- Other: lasers, ultraviolet, welding arc light, radiation (X-ray inspection equipment needs a radiation safety licence).

The order of priority for reducing hazards is changing the process, changing equipment, adding ventilation and isolation; PPE is only a supplement. Noise can be reduced by routine maintenance, lubricating moving parts, fitting silencers and sound enclosures, and shortening exposure time.

#### Workplace lighting

Lighting is often missed because no law requires a lighting test, but poor light causes eye strain, headaches, quality defects and accidents (trips, hands caught in machines). Check it on every walk-through.

- **Reference values**: GB 50034 Standard for Lighting Design of Buildings (《建筑照明设计标准》) sets illuminance for industrial work by task, measured on the work surface: roughly 200-300 lx for rough and general work, and 500 lx or more for fine work such as precision assembly, sewing and quality inspection (check the value for each process in the standard's tables; to verify). Customer codes ask for adequate lighting as part of a safe and healthy workplace.
- **Where to look**: fine-work stations (sewing, inspection and QC tables, assembly, cutting, printing), machine operating points, warehouse aisles and racking, stairs, corridors, toilets and dormitories; night shifts and corners far from windows.
- **How to check**: measure on the work surface where the worker looks, with a lux meter (a phone app only gives a rough idea). Look for broken or flickering tubes, glare, shadows cast by machines or stacked goods, windows blocked by materials, and lights switched off to save electricity. Ask workers whether they can see their work clearly.
- **Records**: a lighting test report is not a legal requirement. The factory can measure with its own lux meter, keep a simple record by area, and measure again after changing the layout or the lights.
- **Fixes**: task lights at fine-work stations, replacing broken tubes and cleaning fittings, and moving stacked goods away from windows and lights.

#### Occupational health checks

| Type | When | Key points |
|---|---|---|
| Pre-employment | Before being assigned to work exposed to occupational disease hazards | No one may be assigned to hazardous work without a pre-employment check; anyone with an occupational contraindication must not be assigned to the matching job. Also helps identify health damage already caused at a previous employer |
| In-service | At intervals set by GBZ 188-2014 | Once a year for most factors, every 2–3 years for some, depending on the factor |
| Exit | Before leaving the company or transferring out of a hazardous job | The labour contract must not be terminated or ended without an exit check (Law on the Prevention and Control of Occupational Diseases Art. 35; Labour Contract Law Art. 42, the contract is extended until the situation ends) |
| Emergency | After an acute occupational disease hazard accident | For people who were or may have been acutely exposed |

- The employer pays the cost; results are given to the worker truthfully in writing (Art. 35).
- The examining organisation must be a legally filed occupational health examination organisation, and its examination categories must cover the relevant hazards. Auditors check the organisation and its qualification on the medical report.
- Workers found to have job-related health damage are moved from their job and properly placed; suspected occupational disease patients are sent for diagnosis promptly. Occupational disease patients receive benefits under the law, with treatment, rehabilitation and regular checks.
- Occupational health surveillance files: include occupational history, exposure history, check results and medical records, kept for the required period; workers leaving have the right to a copy of their own file, which the employer must provide truthfully and free of charge (Art. 36).
- Workers temporarily moved to hazardous jobs, cover workers and dispatched workers are also included.

Common in practice: only in-service checks done, with no pre-employment or exit checks; checks only for workers in fixed jobs; checks done by ordinary medical providers without occupational health examination qualification; check items not matching the hazards (workers exposed to noise only had a routine blood test); no follow-up on re-check results.

**General medical checks and privacy**

- The law does not require general pre-employment medical checks; some factories provide them as a benefit or to judge fitness for the job.
- Must not refuse to hire because a person carries an infectious disease pathogen (Employment Promotion Law Art. 30). Pre-employment and in-service checks must not include hepatitis B tests (except in specific industries such as food), and must not be used to refuse hiring. Pregnancy tests must not be a condition of hiring.
- Medical results are personal information. Buyers generally require that results are given to the worker, with the factory keeping only the conclusion "fit for the job or not"; occupational health surveillance files are kept by the factory as required by law.

**Hot weather**

- Under the Measures for the Administration of Heatstroke Prevention and Cooling: a high-temperature allowance is paid when the daily maximum temperature is 35°C or above (rates set by each province, follow the local human resources and social security department); health checks for workers in hot jobs before the hot season; adjust work schedules, provide cooling drinks and reduce working hours; where the workplace temperature cannot be brought below 33°C, take cooling measures or shorten continuous working time.
- Factories with hot work should have heat prevention measures and a heatstroke emergency plan.

#### Special protection for female and young workers

- The annex to the Special Provisions on Labour Protection of Female Employees lists work prohibited for female workers, and work prohibited during menstruation, pregnancy and breastfeeding (e.g. work with lead, mercury, benzene, cadmium etc. above the limits, work at physical labour intensity level III or above).
- Female workers who are 7 months or more pregnant must not work extended hours or night shifts, and must be given some rest time during working hours; antenatal checks during pregnancy count as working time; female workers breastfeeding a baby under 1 year old get 1 hour of breastfeeding time a day (1 extra hour for each additional baby in a multiple birth), and must not work extended hours or night shifts.
- Employers must not assign pregnant or breastfeeding female workers to work harmful to themselves, the foetus or the baby; must not assign young workers to work exposed to occupational disease hazards (Law on the Prevention and Control of Occupational Diseases Art. 38).
- Young workers must have regular medical checks and be registered; see the child labour and young workers chapter.
- Auditors check: list of pregnant and breastfeeding workers → their jobs → whether they are exposed to hazards, work overtime or night shifts.
- Units with many female workers are advised to set up rest rooms for pregnant women and breastfeeding rooms.

### 8.10 Personal protective equipment

**Legal points**

- Provide PPE that meets national or industry standards free of charge, and supervise and teach workers to wear it correctly (Work Safety Law Art. 45).
- PPE that should be provided must not be replaced by cash or other items; workers must not be charged for it or have it deducted from wages.
- PPE must not be used beyond its service life; the company must train workers to use it correctly.
- Workers have a duty to wear it correctly (Work Safety Law Art. 57); those who do not wear it as required must not work. Workers have the right to ask for PPE and to criticise, report and file complaints about violations.
- If the factory has provided suitable PPE, given training, and has supervision and disciplinary measures, a few individual workers not wearing it is generally not treated as a factory management system issue on its own; but the auditor should still record what was observed and see whether the factory took corrective action. Widespread non-use usually means the PPE is unsuitable (too hot, wrong size, gets in the way of work) or management is missing.

**Basis for selection**: first identify job hazards, then select PPE under GB 39800.1-2020 and other standards. Common factory set-ups:

| Hazard | PPE | Common jobs | Notes on site |
|---|---|---|---|
| Noise | Earplugs, earmuffs | Punch presses, grinding, crushing, air compressor rooms, weaving | "Hearing protection must be worn" signs at the entrance to areas above 85 dB(A) |
| Dust | Dust masks (KN90/KN95) | Grinding, polishing, woodworking, cotton spinning, material cutting | Ordinary gauze masks and medical surgical masks do not protect against industrial dust |
| Organic vapours, acid mist | Respirators / half masks with matching cartridges | Spray painting, gluing, paint mixing, cleaning, electroplating | Cartridge type must match; replacement records kept |
| Chemical contact | Chemical-resistant gloves (nitrile etc.), goggles/face shields, chemical aprons | Gluing, cleaning, electroplating, mixing chemicals | Ordinary cotton gloves do not stop penetration; in summer workers prefer finger cots, assess whether they are enough |
| Splashes, debris, strong light | Goggles, face shields, welding helmets | Cutting, grinding, welding, lasers | Lenses for UV/IR/laser must match the wavelength |
| Cuts | Cut-resistant gloves, steel mesh gloves | Cutting tables, die cutting, glass, wood cutting | No gloves on rotating machines (drills, lathes) |
| Falling objects, impact | Safety helmets | High-rack warehouses, overhead crane areas | |
| Crushing, puncture | Safety shoes | Mould handling, warehouses, hardware shops | |
| Falls from height | Safety harness | Work at height, upper levels of racks | Anchor points provided |
| Electricity | Insulating gloves, insulating shoes, insulating mats | Electricians | Regular voltage withstand tests |
| Heat | Heat-resistant gloves, heat-resistant clothing | Injection moulding, smelting, ironing | |

**Management requirements**: a PPE standard table by job, purchase records (with proof of conformity), issue and sign-off records, replacement intervals, training on use, stock. On site, auditors check whether PPE is worn, damaged or suitable, then compare with issue records (e.g. a job with 50 workers, but only 20 pairs of earplugs issued in a month).

Caps, hair nets, food masks, anti-static clothing and other items used to protect product quality cannot replace PPE.

### 8.11 Dormitories, canteens and drinking water

Where the factory provides dormitories and meals, buyers see them as part of working conditions, and auditors must visit them just like workshops.

#### Dormitories

- **Building and fire**: dormitories must not be in the same building as production or storage (see "three-in-one"); rooms should not be next to lifts or equipment rooms (generator room, air compressor room, boiler room), and certainly not above them; the number of emergency exits is judged under the building fire code and JGJ 36-2016, using the stricter one where they differ; each floor has extinguishers, emergency lighting, evacuation signs and an evacuation map; nothing stored in stairs and corridors; dormitory doors and windows must not have iron bars that block escape, or must have escape windows that open from inside; building exits are not locked at night.
- **Living conditions**: living space per person, number of people per room, and number of toilets and showers follow JGJ 36-2016 and buyer standards (RBA and some other buyers have specific figures); upper bunks have guard rails, no triple bunks; good ventilation and natural light; men and women housed separately; personal lockers with locks; toilets and showers have partitions or curtains, and windows have screening; dormitories in regions with hot summers and warm winters should have showers; hot drinking water provided.
- **Safety**: no illegal wiring or high-power appliances; e-bikes and batteries must not be brought into dormitories for charging; safety sockets in dormitories used by minors; motor vehicles must not drive through the dormitory area.
- **Freedom and privacy**: workers can come and go freely and must not be forced to live in the dormitory; dormitory charges must not be excessive or forcibly deducted from wages (see the wages and forced labour chapters); room inspections by managers must follow rules and respect privacy.
- **Off-site dormitories**: off-site dormitories rented or arranged by the factory are also within audit scope. In small rental buildings with small floor areas and few people, a single staircase may meet the code, but still check extinguishers, evacuation and electricity.

Some problems on site are hard for the factory to solve, such as the men's toilet door being kicked in again and again. A reasonable approach is to use durable materials, repair promptly with repair records, or use low-cost means such as curtains to protect privacy, rather than removing the door and not replacing it.

#### Canteens

- Licences: the canteen has a valid food business licence (the former catering service licence and hygiene licence have been replaced); where catering is contracted to an outside company, check the contractor's licence and the contract.
- Staff: people who handle ready-to-eat food have a health check every year and may only start work after getting a health certificate; people with diseases that affect food safety must not handle ready-to-eat food (Food Safety Law Art. 45). On site, count kitchen staff and compare with the number and validity of health certificates.
- Premises: raw and cooked food separated, fly, rodent and insect control, tableware disinfection facilities and records, raw and cooked food separated in fridges, food samples kept (as required locally, generally a sample of each item at each meal kept for at least 48 hours, to verify), covered bins, good drainage.
- Safety: LPG cylinders stored in a separate ventilated cylinder room with gas detectors; kitchen exhaust ducts cleaned regularly; extinguishers or fire blankets suitable for oil fires; kitchen staff wear non-slip shoes.
- Canteens are crowded, so they also need enough exits, evacuation signs and emergency lighting, and must be included in fire drills.
- For whether meal charges are reasonable or forcibly deducted, see the wages chapter.

#### Drinking water and sanitation

- Free, clean and sufficient drinking water is provided in workshops and dormitories; drinking points should not be near toilets or chemical areas.
- Drinking water is tested regularly and meets GB 5749-2022; where water towers or tanks are used (secondary water supply), clean and disinfect them regularly (generally at least once a year, to verify; follow local rules) and keep records and test reports; replace water dispenser filters on schedule.
- Enough toilets, separate for men and women, clean, with handwashing facilities and paper; no limits on how often or how long workers use the toilet.

### 8.12 First aid and work injuries

#### First aid facilities

- The law does not list first aid kit items for ordinary companies, but the Law on the Prevention and Control of Occupational Diseases requires on-site first aid supplies and flushing equipment where acute occupational injury may occur; GBZ 1 requires workplaces with risks of chemical burns or acute poisoning to have emergency showers and eyewash, first aid kits and medicines, stretchers and emergency communication nearby, with a named person checking and restocking the first aid kit regularly.
- In practice: a first aid kit in every workshop, warehouse, dormitory and canteen; buyers commonly require at least 1 per 100 people; the kit location is marked, the kit is not locked or the key is next to it with someone on duty; the names, jobs, phone numbers and photos of first aiders, the emergency number and the nearest hospital are posted next to it.
- Contents: based on job risks, at least disinfectant, items to stop bleeding, bandages, medical gloves, masks and first aid instructions; more gauze and bandages in workshops with a lot of cutting; eyewash solution in chemical areas.
- Common violations: few types of items and not enough quantity (not even plasters in workshops with frequent cuts); oral and topical medicines mixed; expired or damp items; unclear or conflicting labels; kit locked or hard to reach; large amounts of prescription drugs or injections.
- Solution: a first aid kit list (item, quantity, expiry date), a named person checks and restocks monthly with records; oral and topical items kept apart; a use log. Many buyers advise against keeping oral medicines in first aid kits; if needed, they should be given out by medical staff in the clinic.

#### First aiders

- GBZ 1 recommends having first aiders in proportion to the number of workers and training them; where possible, at least 1 first aider on each shift. Buyers commonly require at least 2 certified first aiders per 100 people, on duty on every shift and in every area.
- First aid certificates are usually issued by the Red Cross or a recognised training organisation; training covers at least stopping bleeding, bandaging, splinting, moving casualties and cardiopulmonary resuscitation (CPR); watch the certificate expiry date and retrain when due.
- AEDs are generally not legally required, but factories with many workers or far from hospitals can consider providing them and training staff.
- With or without first aiders, there must be a written first aid procedure: who is responsible, which hospital, how to get there, who informs the family and makes reports. Ordinary workers should also know where the first aid kit is and how to report.

#### Accident reporting, investigation and work injuries

- **Reporting**: after an accident, people on site report at once to the person in charge; the person in charge reports within 1 hour to the emergency management department and other relevant departments at county level or above where the accident happened (Work Safety Law Art. 83; Regulations on the Reporting, Investigation and Handling of Work Safety Accidents Art. 9). Occupational disease hazard accidents are reported under health department rules.
- **Internal records**: record every work injury and near miss: person, time, place, what happened, injury, direct and root causes, handler, corrective and preventive actions, verification result. For machine injuries, also record the machine number, maintenance status and guard status. Signed by the recorder.
- **Investigation and follow-up**: find the root cause (why was the guard removed? why was a new worker put on a punch press?), take action, follow up on results, and train other jobs too where needed. Track the injury rate regularly and look at trends.
- **Work injury insurance**: all workers (including those on probation) should have work injury insurance. After a work injury, the employer shall apply to the social insurance administration for work injury recognition within 30 days; if the employer does not apply, the worker or close relatives may apply within 1 year (Regulations on Work-Related Injury Insurance Art. 17). During the paid suspension period, original wages and benefits stay the same (Art. 33). Medical costs and disability benefits for work injuries follow the regulations.
- **"Private settlement" and under-reporting**: factories often do not want to show work injury records because "family shame should not go outside", or replace work injury recognition with private compensation. Auditors can cross-check: first aid kit use logs, clinic records, security logs of hospital trips, "sick leave" in the payroll, worker interviews ("Has anyone here been injured by a machine?"), and workers on site with finger injuries.
- Any "liability waiver" or "workers bear their own work injuries" agreement is invalid (Work Safety Law Art. 52).

### 8.13 Red flags

- Emergency exits locked or blocked, or stairwells and aisles occupied by materials for long periods; a dormitory with only one staircase although it is clearly large.
- Production, storage and living in the same building; people working or living in the chemical warehouse.
- Fire acceptance documents do not match the site (added floors, changed use), or no building legality documents can be provided.
- Two-hand controls on punch presses or cutting machines bridged, light curtains bypassed, or no guards on any equipment.
- Forklifts, overhead cranes and air receivers without registration and inspection marks; forklift drivers cannot say where their certificates are.
- Many unlabelled decanted bottles in the workshop; workers do not know what chemicals they use; a strong solvent smell in gluing and cleaning areas but no extraction.
- Jobs with noise, dust or solvents but no occupational disease hazard testing report and no occupational health checks.
- Fire drill photos look like the same drill; all monthly check sheets have the same handwriting and ink, as if signed at one time.
- All extinguishers are new but have no check records, or labels are from many different companies (may be borrowed).
- Zero work injury records, but workers have injured hands, or clinic records show treatment for injuries.
- Workers are asked to buy their own PPE or pay a PPE deposit, or have wages deducted or are pushed to resign because of injury.
- The factory signs "workers bear their own work injuries" agreements or similar with workers.
- Workers cannot say where to run in a fire; night shift workers say "we have never had a drill".
- Rows of e-bike batteries charging in dormitories, with extension boards plugged into each other.
- Workers at sewing, inspection or assembly stations lean close to their work or bring their own lamps; broken tubes are not replaced; lights are switched off to save electricity.

### 8.14 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the action works |
|---|---|---|---|
| Emergency exits locked or blocked by materials | Theft prevention, stopping "theft from the warehouse"; too many materials and too little storage in peak season; no one responsible | Switch to push-bar locks, magnetic locks or other locks that open from inside; mark aisles with yellow lines and no-storage zones; set limits on work in progress; name area owners to patrol daily | Photos of new door locks; daily patrol sheets; no recurrence in several re-checks at different times |
| Extinguishers depressurised, expired or blocked, while monthly check sheets all say "normal" | Patrol staff not trained, sign without checking | Replace and repair extinguishers; train patrol staff to check pressure, expiry and location; record each extinguisher on the check sheet; management spot checks | Repair/replacement receipts; training attendance; new check sheets match the site |
| Not enough fire drills, or night shift and dormitories not covered | Belief that drills disrupt production; no annual plan | Make an annual drill plan covering all shifts and areas; count drills as working time; review and improve after each drill | Drill plan; drill records, photos and head counts for each shift; review reports |
| New workers have no pre-job safety training, or training dated after starting work | Urgent hiring; training done verbally in the workshop with no records | Make safety training a required step before starting work in the onboarding process; write three-level training materials and tests; HR assigns work only on proof of passing training | Training records of new hires match hire dates; workers asked can describe their job risks |
| Machine guards missing or removed, two-hand controls modified | Push for output; piece-rate incentives; not restored after repair | Restore and add guards; rules and penalties banning unauthorised changes; add guard checks to equipment check sheets; assess whether piece-rate quotas are reasonable | Photos; equipment check records; lower injury rate |
| Special equipment not registered or inspection overdue | Not knowing which equipment is special equipment; no register | Set up a special equipment register with due-date reminders; complete registration and periodic inspection; stop use before inspection | Registration certificates, inspection reports; register |
| Forklift drivers, electricians, welders without certificates or with expired certificates | Temporary cover; review dates not tracked | Arrange training and certification; stop uncertified workers from doing the work; post the list of certified staff next to equipment; set up review reminders | Copies of certificates and screenshots of online checks; shift schedules match the certified list |
| No Chinese SDS for chemicals, decanted containers unlabelled | Purchasing does not ask suppliers for them; not knowing decanted containers need labels | Set up a chemical inventory; get 16-section Chinese SDS from suppliers; print standard labels for decanted containers; train workers on chemical hazards | Inventory matches SDS one to one; all decanted bottles labelled in spot checks; training records |
| Chemicals without secondary containment, mixed with other materials | No dedicated storage area; cost concerns | Set up a dedicated chemical storage area and fireproof cabinets with spill trays; separate by type; keep only shift quantities in the workshop | Site photos; goods-in/out records |
| No occupational disease hazard testing report, or incomplete occupational health checks | Not knowing the duty; worry about cost; high worker turnover | Hire a qualified organisation for testing; set the list of exposed jobs from the results; contract a filed occupational health examination organisation and build all three checks into hiring, transfer and leaving procedures | Testing report; list of exposed jobs; medical reports match the list; exit check records for leavers |
| Workers not wearing PPE | PPE unsuitable or uncomfortable; no training; no supervision | Involve workers in choosing PPE and switch to more comfortable models; train; team leaders check daily; also reduce hazards through engineering controls | Issue records; rate of wearing on site; worker feedback in interviews |
| First aid kits missing items, expired or locked; not enough first aiders | No one in charge; first aiders left and were not replaced | Make a first aid kit list, with a named person checking and restocking monthly; have enough certified first aiders for every shift and area; post first aider details | Check log; first aider certificates and shift schedule |
| Work injuries not reported, handled privately | Fear of higher premiums and buyer ratings; workers do not know their rights | Set up a work injury handling procedure; insure all workers; train managers and workers; set up accident investigation and statistics | Work injury recognition documents; accident investigation reports; social insurance enrolment list |
| Illegal wiring in dormitories, e-bikes charged indoors | No central charging facility; loose management | Build central charging points; rewire dormitories with residual current protection; dormitory inspection rules and awareness-raising | Photos of charging points; dormitory inspection records |
| Canteen staff health certificates expired, drinking water not tested | No follow-up after outsourcing; no expiry reminders | Write licence and health certificate requirements into the catering contract; check every quarter; have water quality tested and tanks cleaned | Valid health certificates; water quality reports; cleaning records |
| Poor lighting at workstations, broken tubes not replaced | No one checks lighting; saving electricity; layout changed without moving the lights | Measure illuminance by area; add task lights at fine-work stations; replace and clean lights; add lighting to the monthly safety inspection | Lux readings by area before and after; inspection sheets; worker feedback in interviews |

For follow-up of corrective actions and evidence requirements, see also [pre-audit document checklist (Chinese)](/zh/templates/audit-checklist) and [Report QC](/en/report-qc).

### 8.15 Factory self-check

1. Building fire acceptance or filing documents are complete; no added floors, changed use or "three-in-one" on site; copies for rented buildings.
2. Walk through all emergency exits and evacuation routes: all can be opened from inside during working hours, with nothing stored in them; evacuation signs, emergency lighting and evacuation maps work.
3. Extinguishers, hydrants, alarms and sprinklers checked one by one; monthly fire inspection and annual fire system test records are true and complete; fire drills held as planned, covering all shifts and dormitories.
4. Special equipment register, registration, periodic inspection and self-inspection records are within validity; forklift drivers, electricians, welders and others all hold valid certificates that can be checked online.
5. All dangerous equipment has working guards (especially two-hand controls on punch presses and safety gate interlocks on injection moulding machines); operating procedures and warning signs are posted next to machines.
6. Chemical inventory, Chinese SDS (16 sections) and safety labels (including on decanted containers) match one to one; dedicated warehouse, secondary containment, eyewash and ventilation work; hazardous waste is handed to qualified units for disposal.
7. There is a valid occupational disease hazard testing report; workers in exposed jobs have had pre-employment, in-service and exit occupational health checks, and have been told their results.
8. PPE is issued free according to job hazards, with issue records, and workers use it correctly; pregnant and breastfeeding workers and young workers are not in prohibited jobs.
9. New workers complete safety training with records before starting work; the health and safety team inspects monthly and closes out hazards; emergency plans are drilled as required.
10. First aid kits and first aiders are in place for every area and shift; all work injuries are recorded, investigated and submitted for work injury recognition; licences and tests for dormitories, canteens and drinking water are valid.
11. Lighting at workstations has been measured with a lux meter and is enough for the task (more for fine work such as sewing, assembly and inspection); broken lights are replaced, and lights are not switched off to save electricity.

Use together with the check forms in [operating forms (Chinese)](/zh/templates/forms) and the health and safety policy templates in [policy templates (Chinese)](/zh/templates/policies).

---

## 9. Working hours

**Key points**
- China's legal standard working hours are 8 hours a day and 40 hours a week, with at least 1 rest day a week. Overtime is normally no more than 1 hour a day, no more than 3 hours a day for special reasons, and no more than 36 hours a month.
- From 1 January 2025, public holidays for all citizens total 13 days, and the statutory number of working days in a year is 248.
- The comprehensive working-hour system and the flexible working-hour system must be approved by the human resources and social security (HRSS) authority. The approval must cover the relevant positions and be within its validity period. Even with approval, the limit of "an average of 36 overtime hours a month" still applies.
- Excessive overtime is still illegal even if workers have signed a "voluntary overtime application". Client standards also require overtime to be voluntary.
- Auditors will always compare attendance records with payroll, production records, access control records and bank statements. The most common finding is monthly overtime above 36 hours. The next most common is working-hour records that cannot be verified (for example, double books).

### 9.1 What the requirements are

What the standards agree on: normal working hours are capped at the stricter of the law and 48 hours; overtime must be voluntary, must not be regular, and must be paid at a premium; total working hours are generally no more than 60 hours a week; and there must be at least 1 day off after every 6 consecutive working days.

| Standard | Normal hours | Overtime and total hours | Rest days | Notes |
|---|---|---|---|---|
| ILO (C1, C14, C30, etc.) | 8 hours a day, 48 hours a week | Overtime should be limited and paid at a premium | At least 24 consecutive hours in every 7 days | The basis of all client standards |
| SA8000 | The stricter of the law and 48 hours | Overtime voluntary, no more than 12 hours a week (exceptions where a collective agreement provides otherwise) | At least 1 day off in every 7 days | Overtime must be paid at a premium |
| RBA | As set by law | No more than 60 hours a week including overtime (except in emergencies) | At least 1 day off in every 7 days | Overtime must be voluntary |
| ETI / SMETA | As set by contract, no more than 48 hours | Overtime voluntary; total hours generally no more than 60 in every 7 days | 1 day off in every 7 days, or 2 days off in every 14 days | More than 60 hours allowed only in exceptional circumstances |
| amfori BSCI | The stricter of the law and 48 hours | Overtime voluntary and exceptional, no more than 12 hours a week | At least 1 day off in every 7 days | Focus on overtime being "exceptional" |
| SLCP | Collects and verifies data only; no rating | Records actual hours and overtime by week and month | Records consecutive working days | Each brand judges the data against its own standard |

In practice, clients usually draw the line at: 60 hours a week, more than 6 consecutive working days, and more than 72 hours a week (most clients treat this as a major issue). Under Chinese law, 36 overtime hours a month is about 8 hours a week, or about 48 hours a week in total. This is stricter than every client standard.

### 9.2 What Chinese law says

**Main legal basis**

| Topic | Rule |
|---|---|
| Standard working hours | Provisions of the State Council on Working Hours of Employees (《国务院关于职工工作时间的规定》) Art. 3: 8 hours a day, 40 hours a week |
| Rest days | Labour Law (《劳动法》) Art. 38: at least one day off a week; State Council Provisions Art. 7: enterprises may arrange weekly rest days flexibly |
| Special working-hour systems | Labour Law Art. 39; former Ministry of Labour Measures for Approval of the Flexible Working-Hour System and the Comprehensive Working-Hour System in Enterprises (《关于企业实行不定时工作制和综合计算工时工作制的审批办法》) (Lao Bu Fa [1994] No. 503) |
| Overtime limits | Labour Law Art. 41: may be extended after consultation; normally no more than 1 hour a day, no more than 3 hours a day for special reasons, and no more than 36 hours a month |
| Cases where limits do not apply | Labour Law Art. 42: emergencies such as disaster relief and urgent repairs |
| No forced overtime | Labour Contract Law (《劳动合同法》) Art. 31: overtime must not be forced, directly or indirectly, and must be paid |
| Overtime pay | Labour Law Art. 44; Interim Provisions on Payment of Wages (《工资支付暂行规定》) Art. 13 (see Chapter 10) |
| Female workers | Special Provisions on Labour Protection of Female Employees (《女职工劳动保护特别规定》): female workers who are 7 or more months pregnant, or breastfeeding a baby under 1 year old, must not work extended hours or night shifts; time for prenatal check-ups counts as working time |
| Young workers | No overtime and no night shifts (see the chapter on child labour and young workers) |

**Public holidays (from 1 January 2025, 13 days in total)**

In November 2024 the State Council revised the Measures on National Holidays and Commemoration Days (《全国年节及纪念日放假办法》). The holidays for all citizens are:

| Holiday | Days | Dates |
|---|---|---|
| New Year's Day | 1 | 1 January |
| Spring Festival | 4 | Lunar New Year's Eve and the 1st to 3rd days of the first lunar month |
| Qingming Festival | 1 | The day of Qingming |
| Labour Day | 2 | 1 and 2 May |
| Dragon Boat Festival | 1 | The day of the Dragon Boat Festival |
| Mid-Autumn Festival | 1 | The day of the Mid-Autumn Festival |
| National Day | 3 | 1 to 3 October |

- Holidays for some citizens: women get half a day off on Women's Day (8 March), and young people aged 14 and over get half a day off on Youth Day (4 May). If people work on these days, overtime pay is generally not required (for example, Beijing Municipal Provisions on Wage Payment (《北京市工资支付规定》) Art. 20), but normal wages must still be paid.
- Areas where ethnic minorities live in compact communities may set extra holidays for ethnic festivals. Check locally.
- If a holiday for all citizens falls on a Saturday or Sunday, a substitute day off must be given on a working day. At the end of each year the General Office of the State Council publishes the holiday arrangements for the next year (including swapped working days). Auditors should check against that year's notice whether the factory "missed" any substitute days off.
- If a public holiday or rest day falls during marriage leave, bereavement leave, maternity leave, etc., extra days are generally not added (follow local rules). Annual leave does not include public holidays or rest days (Regulations on Paid Annual Leave for Employees (《职工带薪年休假条例》) Art. 3).

**Basic figures for working days and hours in a year**

| Item | Calculation | Result |
|---|---|---|
| Rest days in a year | 52 weeks × 2 | 104 days |
| Statutory working days in a year | 365 − 104 − 13 | 248 days |
| Statutory working hours in a year | 248 × 8 | 1,984 hours |
| Average statutory working days a month | 248 ÷ 12 | about 20.67 days |
| Average statutory working hours a month | 1,984 ÷ 12 | about 165.33 hours |
| Paid days a month (for wage conversion) | (365 − 104) ÷ 12 | 21.75 days (public holidays are paid, so they are not deducted) |
| Paid hours a month | 21.75 × 8 | 174 hours |

Note the difference between "statutory working days" (used to calculate working hours and the period limits under the comprehensive working-hour system) and "paid days" (used to convert to daily and hourly wages). Whether the HRSS authorities issue a new notice on average monthly working hours based on 13 holidays: follow the latest document (to verify).

### 9.3 Comprehensive working-hour system and flexible working-hour system

**Who they apply to** (Approval Measures Art. 4 and 5)

| System | Who it applies to | How overtime is calculated |
|---|---|---|
| Flexible working-hour system | Senior managers, field and sales staff, long-distance transport, some on-duty staff, and other positions where work cannot be measured by standard hours | Overtime pay rules generally do not apply; some areas still require 300% for work on public holidays (follow local rules, to verify) |
| Comprehensive working-hour system | Workers in transport, railways, post and telecoms, water transport, aviation, fishing and other work that needs continuous operation; some workers in industries limited by seasons and natural conditions; other suitable workers (manufacturers usually apply on this basis for positions with peak and low seasons) | Hours above the statutory hours in the period are paid at 150%; work on public holidays at 300%; rest-day work within the period is not separately paid at 200% |

**Approval and validity**

- For local enterprises, the provincial HRSS authority sets the detailed approval rules. The enterprise applies to the local HRSS authority. The approval states the positions covered, the number of people, the calculation period and the validity period.
- Validity periods differ by area, commonly 1 to 3 years. In some places the first approval is for 1 year and renewals can be longer. Check the local rules during the audit.
- If the approval has expired and has not been renewed, or a worker's position is not covered by it, the standard working-hour system applies: work beyond 8 hours a day, on rest days and on holidays is treated and paid as overtime, and anything above 36 hours a month is a violation. The factory cannot calculate under the comprehensive system on the grounds that "renewal is in progress" (actual handling depends on local arbitration practice).
- Even with approval, workers' rights to rest and leave must be protected, average monthly overtime still must not exceed 36 hours, and the Approval Measures require methods such as "concentrated work and concentrated rest, rotating rest and swapped days off".
- Some clients do not accept a comprehensive working-hour approval as an exemption for excessive overtime. Confirm the client's position before the audit.

**Period hour limits based on 13 public holidays**

| Period | Statutory hours | Limit after adding 36 overtime hours a month |
|---|---|---|
| Year | 248 days × 8 = 1,984 hours | 1,984 + 36 × 12 = 2,416 hours |
| Quarter (average) | 1,984 ÷ 4 = 496 hours | 496 + 108 = 604 hours |
| Month (average) | about 165.33 hours | about 201.33 hours |
| Week | 40 hours | about 48 hours (converted as 36 × 12 ÷ 52) |

For quarters, half-years, or periods that do not start with the calendar year, calculate from the actual calendar of that period: days in the period − rest days in the period − public holidays in the period = working days, then multiply by 8. Quarters with the Spring Festival or National Day have clearly fewer working days, so using the average gives the wrong result.

### 9.4 How auditors check

#### First understand the shift pattern

Before the audit, ask about each department's shifts, start and finish times, meal times, whether there are two or three shifts, and whether rest days are staggered during the week (for example, rest on Wednesday and Sunday because of power rationing). This helps plan the timing of the workshop walk-through and helps you read the attendance records.

- With two 12-hour shifts, each day includes 4 hours of overtime, and a month can easily go above 80 hours.
- For workers on long-term fixed night shifts, pay attention to rotation and health checks.
- Meal breaks that are too short (for example, finishing at 5:00 and starting overtime at 5:30), and dormitories mixing workers from different shifts so they disturb each other's sleep, are points that can be improved at low cost.
- If many workers are still working during the morning and afternoon group breaks, you can usually conclude that they are on piece rates, and production targets may be too high.

#### Document sampling

- **Period**: sample at least the last 12 months, including peak-season months, months with holidays (around the Spring Festival and National Day) and the most recent month.
- **People**: follow each standard's sampling rules. Cover every department, every shift, piece-rate and time-rate workers, new and resigned workers, dispatched workers, young workers, and pregnant and breastfeeding women.
- **Documents**: original attendance records (raw clock-in data exported from the electronic system, not only reports), shift schedules, leave and day-off swap forms, comprehensive working-hour approvals, overtime requests or scheduling records, and holiday notices.

#### Attendance methods and what to check

| Method | Common problems | What to check |
|---|---|---|
| No attendance (only dates on piece-rate slips) | Neither hours nor wages can be verified | Record directly as hours not verifiable; require an attendance system |
| Handwritten roll call sheets | "✓" marks attendance; overtime hours unclear | Sheet should show the work schedule; overtime must show start and end times; workers sign to confirm weekly or monthly |
| Time clock paper cards | Hard to read; cards must be changed every month | Whether cards are continuous; signs of batch punching in the same handwriting or at the same time |
| Electronic attendance (IC card, fingerprint, face, mobile location) | System can "filter" overtime by settings and export different reports | Ask for raw clock-in records to be exported from the system on site; check system settings, change logs and account permissions |

Keeping attendance records: the Interim Provisions on Payment of Wages require wage payment records to be kept for at least 2 years. Many local wage payment regulations set 2 or 3 years for attendance and wage ledgers. The Regulations on Ensuring Payment of Wages to Migrant Workers (《保障农民工工资支付条例》) require wage payment ledgers to be kept for at least 3 years. Some brands require longer. Electronic attendance does not have to be printed and signed every month, but local rules on monthly confirmation by workers differ (for example, the Jiangsu Provincial Regulations on Wage Payment (《江苏省工资支付条例》) require monthly checking with workers and their signature). Follow local rules.

#### Cross-checking: working-hour records vs other records

Working hours are the basis for wage calculation. Any mismatch can lead to the whole set of hours and wage records being judged "not verifiable". Common points to check:

| Source to compare | What it can show |
|---|---|
| Piece-rate slips, daily production reports, process tracking cards | Output on days when attendance shows rest or no overtime |
| QC, needle inspection and broken-needle records, test reports | Inspection times after clock-out, or on rest days |
| Warehouse receiving, material issue, finished-goods receipt and shipping records | Goods received or shipped at night or on Sundays, but no matching attendance for warehouse staff |
| Machine running records, electricity use, maintenance records | Equipment still running after attendance shows "off work" |
| Access control, dormitory entry, canteen card and factory bus records | Workers' dinner or late-night meal card swipes later than clock-out time |
| Leave and day-off swap forms | Leave and attendance on the same day |
| Work injury and clinic medicine records | Injuries on days attendance shows as rest days |
| Training records (fire, safety, anti-terrorism, etc.) | Training time not in attendance, or not counted as working time and overtime |
| Hiring and leaving dates | Attendance before hiring, or after leaving |
| Payroll | Days worked and overtime hours in payroll do not match attendance |
| CCTV footage (viewed with the factory's consent) | People working in workshops at night or at weekends |

The report should state how many people the inconsistencies affect, what share of the sample this is, and whether it is an individual error or a systemic problem. Do not reject a whole system based on one or two records, and do not let systemic falsification pass.

#### On-site observation

- Workshop lights, car park, factory buses and canteen late-night meals on evenings and weekends around the audit days.
- Whether workshop boards, production plans and target output match capacity within normal hours.
- Overtime notices, holiday notices and shift tables on notice boards.
- Whether the employee handbook or factory rules contain clauses such as "must obey overtime arrangements" or "refusing overtime is treated as absence without leave".

#### Worker interviews

For interview questions see the [interview question bank (Chinese)](/zh/templates/interview-questions). For working hours, focus on:

- What time they normally start and finish, how late they work overtime in the evening, how many days off they get a month, and how many days in a row they worked most recently.
- Whether they can refuse overtime, and what happens if they do (wage deductions, bonus deductions, no piece-rate work given, being scolded).
- Whether they have signed a "voluntary overtime" document, and whether anyone has coached them on "what to say during the audit".
- Whether they clock in themselves or someone clocks in for them, and whether they "clock out and then go back to work".
- Whether holidays and the Spring Festival are given as required.

### 9.5 Voluntary overtime and "voluntary overtime applications"

- Legally, overtime requires consultation with the trade union and workers (Labour Law Art. 41) and must not be forced, directly or indirectly (Labour Contract Law Art. 31).
- Working-hour limits are mandatory. Even if workers sign voluntary overtime forms or statements giving up rest days, overtime beyond 3 hours a day or 36 hours a month is still illegal. In the typical cases on excessive overtime labour disputes jointly published in 2021 by the Ministry of Human Resources and Social Security and the Supreme People's Court, company rules forcing "996" were held invalid and the worker's claim for overtime pay was upheld. Such statements cannot be used as evidence of compliance in arbitration or in audits.
- Client standards care about whether overtime is truly voluntary. Mass-produced, standard "voluntary overtime applications", everyone signing on the same day, identical handwriting, and workers who cannot explain the content all show it is just paperwork and does not prove overtime is voluntary.
- Practices that can prove overtime is voluntary: asking each person before overtime and recording it; records of workers refusing overtime without being treated unfairly; limits and rotation in overtime scheduling; and consistent worker interviews.

### 9.6 Common "double books" methods (working hours)

| Method | What it looks like | How to detect it |
|---|---|---|
| "Parameter-based" export from electronic attendance | System automatically cuts evening overtime and hides Sunday clock-ins to meet client standards | Export raw clock-in data from the system on site; check settings and change logs |
| Two cards, two systems | One set for audits, another for actual wage calculation | Number of clock-ins workers describe does not match audit attendance; work back from actual bank payments to estimate hours |
| Sunday relabelled as "training" or "voluntary study" | Sunday attendance not counted | Production, shipping and canteen records |
| "Keep working after clocking out" | Attendance is neat, but output exceeds capacity in normal hours | Work back from daily production reports and piece counts to the hours needed |
| Artificially "perfect" attendance | Clock-in times on the hour, the same every day, the same for everyone | Analyse the distribution of clock-in times; real clock-ins always vary randomly by minutes |
| Subcontracting or diverting to "sister factories" | Hours at this factory are compliant; peak-season orders go to unaudited factories | Compare capacity with shipment volumes; check subcontracting records (see the [Due Diligence Practical Guide](/en/dd-guide)) |
| Workers coached to give the same answers | Interview answers are identical | Select people at random on site, interview them alone, interview off site, or use anonymous channels |

### 9.7 Red flags

- No raw clock-in data, only printed reports; or the system "just broke down" or "the data was lost".
- Attendance shows everyone leaving at exactly 5:00 or 6:00 every day, but the workshop has late-night meals and factory buses leave at 9:00 pm.
- Piece-rate workers' output in normal hours is clearly above the standard capacity set by the engineering department.
- "Voluntary overtime applications" signed by all workers, or factory rules with penalties for refusing overtime.
- The comprehensive working-hour approval has expired or does not match the positions, or the factory uses the approval to schedule overtime far above 36 hours.
- More than 14 consecutive working days around the Spring Festival or National Day.
- On the audit day, clearly fewer people in the workshop than the number on duty in the roster.

### 9.8 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Monthly overtime above 36 hours | Orders accepted without capacity assessment; not enough staff; peak-season concentration | Set up capacity assessment before accepting orders; recruit or train multi-skilled workers; balance production scheduling; apply for the comprehensive working-hour system if needed | Attendance for 3–6 consecutive months showing lower overtime; capacity assessment records |
| More than 6 consecutive working days | Rush orders; staggered weekends | Set a 7th-day rest alert in the scheduling system; rotating rest | Shift schedules and attendance |
| Working-hour records not verifiable; double books | Fear that real hours will affect orders | Stop using the second set of records; calculate on real hours and pay back overtime owed; communicate the improvement plan openly with clients | Raw attendance data consistent with payroll, production records and bank statements |
| Comprehensive working-hour approval expired or not covering positions | Nobody tracks the validity period | Renew; until the approval covers them, calculate on standard hours and pay back the difference | New approval; back-pay records |
| Overtime not voluntary | Factory rules with compulsory clauses; overtime scheduled for whole production lines | Revise factory rules; keep records of asking each person about overtime; no penalties for refusing overtime | Revised policy; consultation records; interviews |
| Training and morning meeting time not counted as working hours | Seen as non-production time | Include training and morning meetings in working hours and overtime | Training sign-in sheets match attendance |
| Pregnant or breastfeeding women working overtime or night shifts | No special protection list | Set up a list and lock it in the scheduling system | The list and matching attendance |

### 9.9 Factory self-check

- Raw clock-in data for all workers for the last 12 months can be exported from the attendance system and matches payroll.
- Each worker's overtime is no more than 36 hours a month, there is at least 1 day off in every 7 days, and holidays and substitute days off follow that year's notice.
- Comprehensive or flexible working-hour approvals are valid, and the positions and number of people covered match reality.
- There are records of asking or confirming overtime with each worker, and factory rules have no clauses on compulsory overtime or penalties for refusing overtime.
- Training, morning meetings and shift handover time are counted as working hours.
- Women 7 or more months pregnant, breastfeeding women and young workers do not work overtime or night shifts.
- Daily production reports, shipping, access control and canteen records match attendance times.
- There is a capacity assessment before accepting orders, and production and staffing plans for the peak season.

## 10. Wages and benefits

**Key points**
- Wages must be paid on time (at least once a month), in full, and in money. Payroll must match attendance, production records and bank statements item by item.
- Before comparing with the minimum wage, take out overtime pay, special allowances and statutory benefits. Piece-rate pay must reach the minimum wage under reasonable production targets, and piece rates for overtime must be raised to 150%/200%/300%.
- Overtime pay calculation: monthly wage ÷ 21.75 ÷ 8 = hourly wage; 150% for extended hours on working days, 200% on rest days (with no substitute time off), 300% on public holidays.
- Social insurance is a mandatory obligation under the Social Insurance Law. Statements by workers voluntarily giving it up are invalid.
- Most common findings: overtime pay base too low or overtime underpaid, social insurance not paid for all workers or not in full, two sets of payroll, and illegal deductions.

### 10.1 What the requirements are

What the standards agree on: wages must at least reach the legal minimum wage or the industry benchmark (whichever is higher); overtime must be paid at the legal premium; wage deductions must not be used as a disciplinary measure; wage components and deductions must be given to workers in writing in a form they can understand; and benefits must be provided as required by law. Most standards also call for progress towards a "living wage".

| Standard | Wage level | Deductions | Other |
|---|---|---|---|
| SA8000 | Requires a basic needs wage, with a wage gap assessment | Wage deductions must not be used for discipline | No use of repeated short-term contracts or apprenticeships to avoid obligations |
| RBA | At least the legal minimum wage | Wage deductions not allowed as discipline | A clear payslip every pay period |
| ETI / SMETA | Living wage (ETI clause 5) | Wage deductions not allowed as discipline; no deductions without the worker's consent | The report records the gap between wages and a living wage benchmark |
| amfori BSCI | Legal minimum wage or industry standard; progress towards a living wage encouraged | Deductions must be legal and in writing | Wage analysis |
| SLCP | Collects wage, deduction and social insurance data, and records whether a living wage estimate exists | Records types of deductions | No judgement |

**Living wage**: the legal minimum wage is the floor set by government. A living wage is the income that lets workers and their families have a decent standard of living, and is usually higher than the minimum wage. Common benchmarks include the Anker methodology (Global Living Wage Coalition) and the Asia Floor Wage. Audits generally do not treat wages below a living wage as a violation, but more and more brands ask factories to do a "wage gap analysis": how far wages for normal hours (excluding overtime pay) are from the local living wage benchmark. Factories can start by calculating the median wage for normal hours by position, then compare it with the benchmark.

### 10.2 What Chinese law says

| Topic | Main legal basis |
|---|---|
| Wage payment | Labour Law Art. 50; Labour Contract Law Art. 30; Interim Provisions on Payment of Wages; provincial and municipal wage payment regulations |
| Minimum wage | Labour Law Art. 48 and 49; Provisions on Minimum Wages (《最低工资规定》) |
| Overtime pay | Labour Law Art. 44; Interim Provisions on Payment of Wages Art. 13 |
| Paid leave | Labour Law Art. 51; Interim Provisions on Payment of Wages Art. 11; Regulations on Paid Annual Leave for Employees; Special Provisions on Labour Protection of Female Employees |
| Probation wages | Labour Contract Law Art. 20; Regulations for the Implementation of the Labour Contract Law (《劳动合同法实施条例》) Art. 15 |
| Labour dispatch | Labour Contract Law Art. 63 (equal pay for equal work), Art. 61 (dispatch across regions follows the standards of the place where the host employer is located) |
| Wage arrears and unlawful deductions | Labour Contract Law Art. 85 (if not paid by the deadline, the employer can be ordered to pay additional compensation of 50% to 100% of the amount due); Regulations on Ensuring Payment of Wages to Migrant Workers |
| Social insurance | Social Insurance Law (《社会保险法》); Regulations on Work-Related Injury Insurance (《工伤保险条例》); Labour Law Art. 72 |
| Housing provident fund | Regulations on the Administration of Housing Provident Fund (《住房公积金管理条例》) |

#### Wage payment policy and payslips

- The factory must have a written wage payment policy and inform all workers (Interim Provisions on Payment of Wages Art. 17, with more detail in local regulations). The labour contract must state the pay (Labour Contract Law Art. 17).
- Wage payments must be recorded in writing with the amount, date, name and signature of the recipient (or bank payment vouchers), kept for at least 2 years, and each worker must be given an individual payslip (Interim Provisions on Payment of Wages Art. 6). Some localities and the Regulations on Ensuring Payment of Wages to Migrant Workers require 3 years.
- The payslip should list gross pay items and amounts, deduction items and amounts, net pay, the pay period, and hours worked and overtime hours.

#### Pay period

- Pay at least once a month on the agreed date. If the date falls on a holiday or rest day, pay on the nearest working day before it (Interim Provisions on Payment of Wages Art. 7).
- Local rules on the agreed pay date are more detailed. For example, Shenzhen requires monthly wages to be paid no later than the 7th day after the end of the period, and also limits how long payment can be delayed due to difficulties. Follow local regulations.
- The pay period can be a calendar month or a custom period (for example, the 21st of last month to the 20th of this month), but it must be fixed and written into the policy.

#### Forms of pay

| Form | Calculation | Audit points |
|---|---|---|
| Time rate (monthly salary) | Monthly wage × attendance | Whether the method for deducting absence is reasonable (see 10.3) |
| Time rate (hourly/daily) | Hourly wage × 8 × paid days in the month | Varies each month with the number of paid days; the annual total equals the monthly-salary total |
| Piece rate (individual) | ∑(pieces × rate) | Whether rates are published and stable; whether the minimum wage is reached within normal hours |
| Piece rate (group) | Group output value × individual coefficient | Whether coefficients are in writing, published and negotiated |
| Mixed time and piece rate | Mainly piece rate, with waiting for materials, cleaning, counting etc. paid by time | Whether non-piece time is paid by time; it must not be zero |

Group piece-rate example: A, B and C each make 100 pen refills, caps and barrels respectively, and together assemble 100 pens. With individual piece rates, each is paid at the rate for their own process. With group piece rates, first calculate the group total, then divide it using difficulty coefficients published in advance (such as 0.33, 0.43, 0.24). Coefficients are hard to set fairly, so this only suits processes that individuals cannot complete alone.

### 10.3 Wage calculation methods

#### Converting to daily and hourly wages

Based on the Notice on Employees' Average Monthly Working Hours and Wage Conversion (《关于职工全年月平均工作时间和工资折算问题的通知》) (Lao She Bu Fa [2008] No. 3):

- Paid days a month = (365 − 104) ÷ 12 = **21.75 days** (public holidays are paid, so they are not deducted)
- **Daily wage = monthly wage ÷ 21.75**
- **Hourly wage = monthly wage ÷ (21.75 × 8) = monthly wage ÷ 174**

Example: monthly wage 2,610 yuan (an example figure, not the minimum wage of any area); daily wage = 120 yuan; hourly wage = 15 yuan.

Hourly pay and monthly salary give the same annual total (15 × 8 × 261 = 2,610 × 12 = 31,320 yuan), but monthly amounts differ. In a month with 23 paid days, hourly pay for that month = 15 × 8 × 23 = 2,760 yuan, higher than the monthly salary of 2,610 yuan. In February, with only about 20 paid days, it is lower than the monthly salary. During the audit, calculate using the method the factory actually uses. Do not mix them.

#### Three methods for deducting absence

Using a monthly wage of 2,610 yuan, D paid days in the month, and n days of personal leave as an example:

| Method | Formula | Features |
|---|---|---|
| Hourly method | 15 × 8 × (D − n) | Every hour is protected; the safest |
| Attendance-rate method | 2,610 × (D − n) ÷ D | In months with fewer than 21.75 paid days (such as February), too much is deducted per day |
| Subtraction method | 2,610 − 120 × n | When leave days approach or exceed 21.75, a worker who attended some days gets no wages or even "negative wages"; clients do not accept this |

Some factories combine the last two: the attendance-rate method in months with more than 21.75 paid days, and the subtraction method in months with fewer than 21.75, to avoid over-deducting. Whatever the method, it must be written into the wage policy, and you must check that every hour actually worked is paid at no less than the hourly wage. The month of joining and the month of leaving are especially prone to problems.

#### Overtime pay

Labour Law Art. 44, Interim Provisions on Payment of Wages Art. 13:

| Type of overtime | Standard working-hour system | Comprehensive working-hour system | Flexible working-hour system |
|---|---|---|---|
| Extended hours on working days | Hourly wage × 150% | Hours above statutory hours in the period × 150% | Generally not applicable |
| Rest-day work with no substitute time off | Daily or hourly wage × 200% | Not calculated separately; counted in total hours for the period | Generally not applicable |
| Public holiday work | Daily or hourly wage × 300% (paid in addition; the normal wage for the holiday itself is still paid) | 300% | Some areas require 300% (to verify) |
| Piece-rate pay | Piece rate for time beyond the target × 150%/200%/300% | Same as left | Same as left |

- **The 300% for holidays is paid in addition**: for monthly-paid workers, the normal wage for the holiday is already in the monthly salary, and working on the holiday is paid an extra 300% (Supplementary Provisions on Issues Related to the Interim Provisions on Payment of Wages (《对〈工资支付暂行规定〉有关问题的补充规定》)).
- **Substitute time off for rest days**: if equal time off is given, the 200% does not have to be paid. The time off must be recorded, and some localities set a time limit (for example, within 6 months in Jiangsu).
- **Overtime pay base**: the wage agreed in the labour contract. Where the agreement is unclear, local rules differ (some use the wage for normal working hours, some use a set percentage of actual pay), but it must not be lower than the local minimum wage. A common violation is using only the "basic wage" or the minimum wage as the base and leaving out fixed items such as position allowances and full-attendance bonuses. Check against local rules.
- **Night shifts across a holiday**: for a night shift from 20:00 on 30 September to 04:00 on 1 October, under rules in Jiangsu, Jiangxi and other areas, the first 4 hours are paid at the normal wage and the last 4 hours fall on the public holiday and are paid at 300%. With an hourly wage of 15 yuan, at least 15 × 4 + 15 × 4 × 300% = 240 yuan must be paid.

#### Auditing piece-rate pay

1. **Rates**: whether they are published in writing and workers know them; whether the rate for the same process goes up and down.
2. **Whether targets are reasonable**: local rules differ. For example, the Jiangsu Provincial Regulations on Wage Payment require production targets that more than 90% of workers in the same position can complete within legal working hours; the Guangdong Provincial Regulations on Wage Payment (《广东省工资支付条例》) set more than 70%. Clients are usually more direct: a worker who does normal work in normal hours must earn no less than the minimum wage.
3. **Convert piece-rate pay to an hourly rate**: the worker's piece-rate earnings within normal hours that month ÷ normal hours, compared with the minimum hourly wage. Do not mix pieces made in normal hours with pieces made in overtime.
4. **Piece rates for overtime**: piece rates in overtime should be raised to 150%, 200% or 300%. A common practice is to use one rate regardless of time, which means no overtime pay is paid. During the audit, compare "overtime hours × normal hourly wage × premium" with "piece-rate earnings in overtime", or check whether the factory has calculated the overtime premium using "total piece-rate pay ÷ total hours" (practice differs by area; most clients accept it as long as it is no lower than the legal premium; check local rules, to verify).
5. **Data sources**: totals from piece-rate slips, daily production reports, electronic counting or barcode scanning records should match finished-goods receipts and shipment volumes.

#### Probation wages

Probation wages must not be lower than 80% of the lowest wage for the same position in the factory or 80% of the wage agreed in the labour contract, and not lower than the local minimum wage (Labour Contract Law Art. 20; Implementing Regulations Art. 15). Example: wage after probation 3,000 yuan, lowest wage for the same position 2,900 yuan; probation wage is at least max(3,000 × 80%, 2,900 × 80%, local minimum wage) = max(2,400, 2,320, local minimum wage).

#### How to check the minimum wage

- Minimum wage standards are set and adjusted by each provincial government. Check the latest standard published by the local HRSS bureau, and note the effective date. The audit period may span two standards, so compare month by month.
- The monthly minimum wage applies to full-time workers; the hourly minimum wage applies to part-time workers (Provisions on Minimum Wages Art. 5).
- Before comparing, take out: overtime pay; allowances for middle shifts, night shifts, high temperature, low temperature, underground work, toxic and hazardous conditions and other special conditions; and statutory benefits (Provisions on Minimum Wages Art. 12).
- If a worker did not provide full normal work for personal reasons (such as personal leave), pay for that month may be below the minimum wage, but pay for the time worked must not be below the minimum wage on a pro rata basis.
- Whether the worker's own social insurance and housing provident fund contributions are included in the minimum wage differs by area: some areas clearly exclude them (they must be deducted on top of the minimum wage), others include them. Check the local minimum wage document and state the basis in the report.
- Meals and accommodation: most areas say the minimum wage does not include meals and accommodation provided by the employer. The factory can pay in full first and then deduct reasonable meal and accommodation charges, but there must be a written agreement.
- A "guaranteed wage" is not the same as the minimum wage: for example, if the guaranteed wage already includes overtime pay, it may be below the minimum wage once overtime pay is taken out.
- This also applies to dispatched workers. For dispatch across regions, the standard of the host employer's location applies.

### 10.4 Paid leave

Labour Law Art. 51, Interim Provisions on Payment of Wages Art. 11: public holidays, annual leave, marriage leave, bereavement leave, maternity leave, etc. are treated as normal work and paid at the contract rate. Wages for statutory leave must be paid even if the worker took a long personal leave that month.

| Leave | Days and legal basis | Pay |
|---|---|---|
| Public holidays | 13 days (see 9.2) | Normal wage |
| Paid annual leave | 5 days after 1 to less than 10 years of total work, 10 days after 10 to less than 20 years, 15 days after 20 years (Regulations on Paid Annual Leave for Employees Art. 3); total years of work include time with other employers | Normal wage; for leave due but not taken, pay 300% of the daily wage, which includes the wage for normal working time (Implementing Measures for Paid Annual Leave of Enterprise Employees (《企业职工带薪年休假实施办法》) Art. 10); if the worker states in writing that they will not take leave, only the normal wage need be paid |
| Marriage leave | 3 days under national rules; many provinces have extended this; follow local regulations | Normal wage |
| Bereavement leave | 1 to 3 days for the death of a close relative (parent, spouse, child) (follow local rules); travel days may be added | Normal wage |
| Maternity leave | 98 days, of which 15 days may be taken before birth; 15 extra days for a difficult birth; 15 extra days for each additional baby in a multiple birth; 15 days for miscarriage before 4 months of pregnancy, 42 days for miscarriage at 4 months or more (Special Provisions on Labour Protection of Female Employees Art. 7); provinces add extra maternity leave, mostly 60 days or more; follow local regulations | If covered by maternity insurance, the maternity insurance fund pays a maternity allowance based on the employer's average monthly wage for the previous year; if not covered, the employer pays at the pre-leave wage rate (Art. 8) |
| Paternity leave (nursing leave), childcare leave | Set by each province's Population and Family Planning Regulations (《人口与计划生育条例》); days differ by area | Treated as attendance; normal wage |
| Prenatal check-ups, breastfeeding time | Prenatal check-ups during pregnancy count as working time; for a baby under 1 year old, 1 hour of breastfeeding time a day, plus 1 hour for each additional baby in a multiple birth (Art. 6 and 9) | Treated as attendance |
| Sick leave | Medical treatment period of 3 to 24 months, based on years of work (see table below) | Not lower than 80% of the local minimum wage (local rules; some areas have other requirements) |
| Paid suspension for work injury | Generally no more than 12 months; may be extended after confirmation by up to another 12 months (Regulations on Work-Related Injury Insurance Art. 33) | Original wages and benefits unchanged, paid monthly by the employer |
| Home leave | The Provisions of the State Council on Home Leave for Employees (《国务院关于职工探亲待遇的规定》) apply only to state bodies, public institutions and state-owned enterprises | Other enterprises may negotiate |

Points to check on maternity leave: whether female workers get the total days after local extension; whether any part of the maternity allowance above the original wage is passed to the worker, and whether the factory tops up any shortfall below the original wage (most areas require a top-up; check local rules, to verify); and whether contracts are terminated or wages cut during maternity leave (prohibited by Special Provisions on Labour Protection of Female Employees Art. 5).

**Medical treatment period** (Provisions on the Medical Treatment Period for Enterprise Employees Suffering from Illness or Non-Work-Related Injury (《企业职工患病或非因工负伤医疗期规定》) Art. 3)

| Total years of work | Years with this employer | Medical treatment period | Period over which it is counted |
|---|---|---|---|
| Less than 10 years | Less than 5 years | 3 months | 6 months |
| Less than 10 years | 5 years or more | 6 months | 12 months |
| 10 years or more | Less than 5 years | 6 months | 12 months |
| 10 years or more | 5 to less than 10 years | 9 months | 15 months |
| 10 years or more | 10 to less than 15 years | 12 months | 18 months |
| 10 years or more | 15 to less than 20 years | 18 months | 24 months |
| 10 years or more | 20 years or more | 24 months | 30 months |

### 10.5 Stoppage pay, allowances and high-temperature allowance

- **Stoppage**: if work or production stops for reasons not caused by the worker, wages are paid at the contract rate within one pay period. Beyond one pay period, workers who provided normal work get no less than the minimum wage, and those not given work get a living allowance as set by local rules (Interim Provisions on Payment of Wages Art. 12; for example, Beijing requires no less than 70% of the minimum wage, Jiangsu 80%). This also applies when waiting for materials, during power rationing and machine stoppages.
- **Position allowances**: workers exposed to occupational disease hazards should receive suitable position allowances (Law on the Prevention and Control of Occupational Diseases (《职业病防治法》) Art. 56). Rates for night shift allowances, toxic and hazardous allowances, etc. follow local rules and factory policy. These allowances are not counted towards the minimum wage.
- **High-temperature allowance**: under the Administrative Measures on Heatstroke Prevention and Cooling (《防暑降温措施管理办法》), a high-temperature allowance must be paid for outdoor work when the daily maximum temperature is 35°C or above, or where the workplace temperature cannot be brought below 33°C. It is included in total wages. The months and amounts are set by each province and change often; check the latest local HRSS bureau notice. Cool drinks must also be provided free of charge, and drinks cannot replace the allowance.

### 10.6 Social insurance and housing provident fund

**Legal requirements**

- The Social Insurance Law (in force from 1 July 2011, amended 2018) is the core legal basis: workers must be covered by basic pension, basic medical, work injury, unemployment and maternity insurance (maternity insurance is now combined with basic medical insurance for employees). Work injury insurance is paid entirely by the employer; workers pay nothing (Regulations on Work-Related Injury Insurance Art. 10).
- The employer must register workers for social insurance within 30 days of the start of employment (Social Insurance Law Art. 58), pay on time and in full, and withhold the worker's share (Art. 60).
- If contributions are owed, the collecting agency orders payment within a time limit and adds a late fee of 0.05% a day from the date the payment was due. If still not paid, a fine of one to three times the amount owed is imposed (Art. 86).
- Social insurance contributions are now collected by the tax authorities. The contribution base is usually the worker's average monthly wage for the previous year, within local upper and lower limits. Employer and worker rates differ by area; check the standards published by the local social insurance or tax authority. The employer's share is much higher than the worker's (for example, workers pay 8% for pension insurance). There is no fixed split such as "factory pays 80%, worker pays 20%".
- A statement by a worker "voluntarily giving up social insurance", or an agreement with the factory not to pay social insurance, is invalid (Interpretation (II) of the Supreme People's Court on Issues Concerning the Application of Law in the Trial of Labour Dispute Cases (《最高人民法院关于审理劳动争议案件适用法律问题的解释（二）》) Art. 19, in force from 1 September 2025). The factory must still pay the arrears, and if the worker terminates the contract on this ground, the factory must also pay economic compensation. Paying social insurance to workers "in cash" instead is also non-compliant.
- If a work injury happens while the worker is not covered by work injury insurance, the employer must pay all costs itself at work injury insurance benefit rates (Regulations on Work-Related Injury Insurance Art. 62). This is also why many clients make work injury insurance a minimum requirement. Commercial group accident insurance can be a supplement, but cannot replace work injury insurance.
- Social insurance can be transferred and continued across regions. "Contributions for workers from other provinces are wasted" is not a reason for not paying.
- Housing provident fund: the Regulations on the Administration of Housing Provident Fund require employers to register workers and pay contributions on time and in full, at rates set locally. Many factories do not pay for front-line workers. Audits record this according to client requirements and local enforcement.

**How auditors check social insurance**

1. Get the social insurance contribution details for the most recent month and the sample months (list of insured persons and contribution bases printed from the social insurance or tax system), and check one by one against the number of workers on payroll: number insured, number not insured, and number for each type of insurance.
2. From which month new workers are insured, and whether there is a delay of more than 30 days.
3. Compare contribution bases with workers' actual wages; check whether most are paid at the minimum base.
4. Whether the worker's social insurance deduction on payroll matches the worker's contribution in the contribution details; whether money was deducted from workers but not paid in, or deducted from uninsured workers.
5. Reasons why workers are not insured: re-employed retirees, already covered by the new rural cooperative medical scheme / urban and rural residents' insurance in their home town, interns, etc. Check the basis for each. "Voluntarily giving up" is not a valid basis.
6. Social insurance "compliance certificates" are for reference only. Rely on the contribution details.

### 10.7 Deductions

- Permitted deductions: individual income tax withheld; the worker's social insurance and housing provident fund contributions; child or elderly support ordered by a court judgment or ruling; other deductions set by laws and regulations (Interim Provisions on Payment of Wages Art. 15).
- Compensation for financial loss caused by the worker: may be deducted from wages, but no more than 20% of that month's wage, and the remaining pay must not be below the local minimum wage (Interim Provisions on Payment of Wages Art. 16). Some localities also require prior written notice of the reason and amount (for example, Guangdong).
- Fines: no law authorises companies to fine workers. Wage deductions as a disciplinary measure are not accepted by any client standard, and in China are often treated as unlawful withholding of wages. Handle discipline through the disciplinary policy (see the chapter on discipline).
- How to judge common deduction items:

| Item | Judgement |
|---|---|
| Uniforms, ID badges, tools, PPE | Must be provided free; if not returned when the worker leaves, depreciated value may be deducted; extra items requested may be charged at cost |
| Drinking water | Safe drinking water must be provided free; no compulsory charges |
| Dormitory, meals | May be deducted if the worker chooses to live or eat there, there is a written agreement and the charge is reasonable; compulsory accommodation charges are non-compliant |
| Dormitory cleaning | Cleaning shared areas is the factory's responsibility; a room cleaning fee needs the worker's consent and must be reasonable |
| Rework | Clients generally do not accept deducting pay for reworked pieces; where loss is truly the worker's fault, follow the compensation rules |
| Mutual aid funds | Need the consent of workers or the trade union; accounts must be open; workers can opt out |
| Advances, train tickets bought on workers' behalf | Loan or authorisation vouchers signed by the worker |
| Various government fees (public security, tree planting, migrant population management, etc.) | Must be paid by the factory, not passed on to workers; check whether there is a valid local document |
| Deposits, withholding wages as a "guarantee" | Not allowed (Labour Contract Law Art. 9) |

### 10.8 How auditors check

#### Sampling and documents

- Use the same sample and period as for working hours (at least 12 months, including peak-season and holiday months), so that hours and wages can be matched person by person.
- Documents: wage policy, wage clauses in labour contracts, payroll (gross pay, deductions, net pay), payslips, bank payment details and bank receipts, individual income tax filings, social insurance contribution details, piece-rate tables, piece-rate statistics, leave and day-off swap records, final settlements for leavers, minimum wage documents, and maternity allowance payment records.

#### Four-way cross-check

| Check | Method | Problems it can find |
|---|---|---|
| Attendance ↔ payroll | Check days worked and overtime hours (working days / rest days / holidays) person by person | Overtime underpaid; holidays paid at 200%; no records of substitute time off |
| Production records ↔ attendance, payroll | Piece count ÷ standard capacity = hours needed, compared with attendance; total piece-rate pay compared with piece-rate pay on payroll | Hidden hours; overtime piece rates not raised |
| Payroll ↔ bank statements | Number of people, each person's amount and the total in bank payment details match net pay on payroll; compare payment dates with the agreed pay date | Two sets of payroll; late payment; extra payments in cash or from personal accounts |
| Payroll ↔ income tax filings, social insurance base | Compare income in tax filings with gross pay on payroll; compare social insurance bases with wages | Filed income much higher than the payroll shown to the auditor means there is a second payroll |

Bank statements must come from bank receipts or online banking exports, not tables printed by the factory. Check whether payments come from a company account, and whether there are other batch transfers from the owner's personal account, WeChat or Alipay. Wage text messages on workers' phones, banking app records and income records in the individual income tax app, if workers choose to show them, are strong supporting evidence.

#### Interviews

- How much did you get last month, how was it calculated, and can you understand your payslip?
- Do you know the piece rates, and are rates higher for pieces made in the evening and at weekends?
- Has money ever been deducted from your pay, and what for?
- Are wages paid by bank or in cash, and is any part paid another way?
- Are you covered by social insurance, and have you signed any document giving it up?
- How are wages calculated when you take annual leave, maternity leave or sick leave?

#### Overtime pay check example

Worker A, time-rate worker, monthly wage agreed in the labour contract 2,610 yuan (an example figure, assumed higher than the local minimum wage; local rules use the contract wage as the overtime pay base), on the standard working-hour system. The raw attendance records, payroll and amounts due for one month are as follows (hourly wage = 2,610 ÷ 174 = 15 yuan):

| Item | Raw attendance records | Payroll records | Overtime pay due | Actually paid on payroll | Difference |
|---|---|---|---|---|---|
| Extended hours on working days | 46 hours | 30 hours | 46 × 15 × 150% = 1,035 yuan | 30 × 15 × 150% = 675 yuan | −360 yuan |
| Rest-day overtime (no substitute time off) | 3 days, 30 hours in total | 2 days, 16 hours in total | 30 × 15 × 200% = 900 yuan | 16 × 15 × 200% = 480 yuan | −420 yuan |
| Public holiday overtime | 1 day (1 October), 8 hours | Recorded as 8 hours of rest-day overtime | 8 × 15 × 300% = 360 yuan | 8 × 15 × 200% = 240 yuan | −120 yuan |
| Total | 84 hours | 54 hours | 2,295 yuan | 1,395 yuan | −900 yuan |

Conclusions and follow-up:

1. Overtime pay was underpaid by 900 yuan, because payroll recorded fewer hours and treated the holiday as a rest day.
2. Even the 54 hours on payroll exceed the 36-hour monthly limit; the raw attendance records show 84 hours, which is serious excessive overtime.
3. Check piece-rate workers the same way: compare piece-rate earnings in overtime with "overtime hours × normal hourly wage × premium". If lower, they were underpaid.
4. Then check bank statements: if the amount actually paid by bank is higher than net pay on payroll, the payroll is not a true record, and the difference may be overtime pay paid separately. Record this as records not being genuine, and reassess based on the real records.
5. If the factory uses the "basic wage" (for example, the local minimum wage) instead of the contract wage as the base, recalculate the difference using the contract wage.

### 10.9 Common "double books" methods (wages)

| Method | What it looks like | How to detect it |
|---|---|---|
| Two sets of payroll | Payroll shown to auditors has less overtime and a lower basic wage; the real payroll is kept separately | Check against bank statements, income tax filings and workers' wage text messages |
| Overtime pay renamed | Excess overtime pay recorded as "performance bonus", "full-attendance bonus", "living allowance" or "over-production bonus" | Bonus amounts closely track that month's overtime hours; interview workers |
| Split payment | The "compliant part" is paid by bank; the rest in cash, by WeChat or from the owner's personal account | Workers' income does not match payroll; check payments from personal accounts and cash withdrawal records |
| Working back to the basic wage | Hourly rate artificially lowered so that "basic wage + overtime pay" equals actual income | Contract wage does not match the basic wage on payroll; hourly rate changes every month |
| Piece rate turned into time rate | Actual piece-rate income "converted" into time-rate pay and overtime pay with perfect figures | Compare piece-rate slips with payroll; payroll figures exact to the cent and following the same pattern for all workers |
| Signatures signed by others | Same handwriting in the workers' signature column | Compare with signatures on contracts and hiring forms |
| Leavers "disappear" | Leavers are not on the payroll and their wages are not settled | Compare roster and leaver register with the last month's payroll and bank statements |

### 10.10 Red flags

- Hours on payroll match attendance exactly but do not match production records or bank statements.
- Overtime pay or bonus amounts are round numbers and the same for everyone, or monthly overtime hours are always just within 36 hours.
- The bank payment total differs from the net pay total on payroll, or there are large cash payments.
- Income in tax filings is clearly higher than gross pay on payroll.
- Piece-rate workers get no overtime premium at all, or piece rates are the same in overtime and normal hours.
- The number of workers with social insurance is far below the number of workers employed, or there are statements "voluntarily giving up social insurance".
- Wages are paid later than the agreed date several times, or wages are "held back one month".
- There are fine slips or fine notices, or payroll shows "disciplinary deductions" or "quality deductions".
- Workers cannot explain how their wages are calculated or cannot understand their payslips.

### 10.11 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Overtime pay base too low or premium not enough | Basic wage or minimum wage used as the base; holidays paid at 200% | Revise the wage policy to calculate on the contract wage; pay back recent differences | New policy; back-pay list and bank receipts; spot checks in later months |
| Piece rates not raised for overtime | Piece-rate system does not distinguish time periods | Set higher piece rates by time period in the system, or pay the premium based on time | System setting screenshots; overtime piece-rate details on payroll |
| Below the minimum wage | Targets too high; no pay while waiting for materials; probation wage too low | Adjust targets and rates; set a guaranteed hourly wage; pay waiting time by time | Review results after converting payroll to hourly rates |
| Social insurance not paid for all workers or not in full | Cost concerns; high worker turnover | Plan to expand coverage month by month; insure new workers within 30 days of joining; give priority to work injury insurance | Trend in the number insured in the contribution details |
| Late wage payment | Tight cash flow; unreasonable pay period | Adjust the agreed pay date; set up a wage reserve | Dates on bank receipts |
| Illegal deductions and fines | Using fines as a management tool | Remove fine clauses; refund amounts deducted; use lawful disciplinary measures instead | Revised policy; refund records |
| Two sets of payroll | Fear that real data will affect orders | Stop using the second set of records; calculate on real hours | Payroll, bank statements and income tax filings consistent |
| Unused annual leave not compensated | Not aware of the 300% rule | Set up an annual leave ledger and settle at year end | Annual leave ledger and compensation records |
| Maternity leave too short, or maternity allowance not given to the worker in full | Only 98 days given, unaware of local extension; allowance kept by the factory | Arrange leave according to local regulations; pass on the full allowance or top up the difference | Maternity leave records; records of allowance received and passed on |

### 10.12 Factory self-check

- A written wage policy has been published, and labour contracts state the wage rate, calculation method and pay date.
- Wages are paid on time every month; bank payment details match payroll and income tax filings; there is no second set of wage records or off-the-books payment.
- Hourly wage is calculated as contract wage ÷ 174; overtime pay is calculated at 150%, 200% and 300% respectively; the holiday 300% is paid in addition.
- Piece rates are published; earnings within normal hours converted to an hourly rate are not below the minimum wage; piece rates in overtime have been raised.
- The minimum wage is checked against the latest standard from the local HRSS bureau, with overtime pay and special allowances taken out before comparing.
- Probation wages meet the "three not-lower-than" rules.
- Annual leave, marriage and bereavement leave, maternity leave (98 days plus local extension), paternity leave and sick leave are given and paid as required.
- All workers are covered by social insurance within 30 days of joining; there are no statements "voluntarily giving up social insurance"; worker deductions match actual contributions.
- No fines; compensation deductions are no more than 20% of wages a month and the remaining pay is not below the minimum wage.
- High-temperature allowances, night shift allowances, etc. are paid at local rates.

---

## 11. Management systems

**Key points**
- A management system means writing down "who is responsible, what procedure to follow, what records to keep, and how to fix problems", and actually doing it. People change; procedures should let new staff achieve the same results.
- Auditors do not only check whether policy documents exist. They check whether policy and practice match: the factory rules say something, but do workers know it? The grievance box is on the wall, but does anyone use it, and does anyone reply?
- Most common findings: factory rules with fine clauses; factory rules not adopted through a democratic process or not published; labour contracts missing required clauses; subcontracting not disclosed; grievance channels that exist only on paper; risk assessments that are only forms with no action.
- Clients increasingly care about "whether the system can find and correct problems itself", rather than the result of a single audit day. This is also the core idea of due diligence (see the [Due Diligence Practical Guide](/en/dd-guide)).

### 11.1 What the requirements are

What the main standards agree on for management systems:

- A written social compliance policy, signed by top management and communicated to workers and suppliers.
- A senior manager responsible and staff for day-to-day implementation, with clearly written responsibilities.
- Identify applicable laws and client requirements, assess risks regularly, and make improvement plans.
- Manage suppliers, subcontractors, labour dispatch agencies and recruitment agencies.
- Grievance channels that workers trust, with no retaliation.
- Complete, genuine and traceable documents and records.
- Training for managers and workers.
- Internal audits, management reviews and continuous improvement.

| Standard | Features on management systems |
|---|---|
| SA8000 | Management system is a separate clause. Requires a Social Performance Team (SPT, made up of management and worker representatives), risk assessment, internal monitoring, grievances, external communication and stakeholder engagement. It is the most systematic of the standards (check the SAI website for the current version) |
| RBA | Separate "Management System" section, plus an "Ethics" section (anti-corruption, disclosure of information, whistleblower protection, etc.) |
| amfori BSCI | Management system is scored as one performance area; emphasis on due diligence upstream in the supply chain and passing requirements on to subcontractors |
| SMETA / ETI | Management systems and "awareness of rights" run through all clauses; the 4-pillar version adds environment and business ethics |
| SLCP | No scoring; collects factual data on the management system question by question, verified by the verifier |

### 11.2 What Chinese law says

Chinese law itself requires "set up systems and keep records" on many topics. For example:

- **Occupational disease prevention**: the Law on the Prevention and Control of Occupational Diseases requires employers to set up or appoint an occupational health management body or staff; make an occupational disease prevention plan and implementation programme; set up occupational health management rules and operating procedures, occupational health files and workers' health surveillance files, a system for monitoring and evaluating hazards, and emergency rescue plans (Art. 20 in the current version, to verify). So providing occupational health check-ups alone is not enough.
- **Company rules**: Labour Contract Law Art. 4 requires employers to set up and improve company rules according to law. Rules on pay, working hours, rest and leave, work safety and health, insurance and benefits, training, labour discipline, production target management and other matters directly affecting workers' interests must be discussed by the workers' congress or all workers, who put forward proposals and opinions; they must be decided through equal consultation with the trade union or worker representatives, and published or communicated to workers.
- **Employee roster**: Labour Contract Law Art. 7 requires an employee roster. Implementing Regulations Art. 8 states that the roster must include name, sex, ID number, registered and current address, contact details, form of employment, start date of employment and labour contract term. Local employment registration has extra items; the roster should cover both.
- **Labour contracts**: required clauses are in Labour Contract Law Art. 17; retention period in Art. 50 (texts of terminated or ended contracts must be kept for at least two years).
- **Work safety**: Work Safety Law (《安全生产法》) (revised 2021) Art. 52 requires labour contracts to state matters on ensuring work safety, preventing occupational hazards and providing work injury insurance according to law, and forbids any agreement in any form that removes or reduces liability for work safety accidents.
- **Social insurance**: the Social Insurance Law requires employers to insure workers; agreements by workers "voluntarily giving up social insurance" are invalid.
- **Labour dispatch**: the Interim Provisions on Labour Dispatch (《劳务派遣暂行规定》) (MOHRSS Order No. 22) require dispatched workers to be no more than 10% of the total workforce, used only in temporary, auxiliary or substitute positions, with equal pay for equal work.
- **Retention period for attendance and wage records**: set by local wage payment regulations, mostly at least two years. Clients usually require at least 12 months for traceability. Follow local regulations.

### 11.3 Parts of a management system

#### Policy and commitment

- A short social compliance policy (covering child labour, forced labour, health and safety, freedom of association, discrimination, discipline, working hours, wages, environment and business ethics), signed by the general manager.
- Posted on notice boards in language workers can understand, and explained in induction training.
- For related specific policies (anti-harassment, recruitment, young workers, grievance, subcontracting management, etc.), see the [policy templates (Chinese)](/zh/templates/policies), and self-check with [Policy Consistency Check](/en/policy-qc).

#### Responsibilities

- Appoint a senior manager (not an administrative clerk) with overall responsibility for social compliance.
- Write the responsibilities of HR, administration, EHS, production and purchasing into job descriptions.
- The Social Performance Team required by SA8000 should include worker representatives elected by workers, not appointed by management.

#### Identifying legal and client requirements

Factory rules and procedures must be based on the law. When collecting laws and regulations, note the hierarchy of legal force: laws rank above administrative regulations, administrative regulations rank above local regulations and rules, and local regulations rank above local government rules. Factories should collect national, provincial and municipal rules by level, and especially the regulations that apply to their industry (hardware and paper-making follow different rules). Where client standards are stricter than the law, follow the stricter one.

When reading national standards and design codes, note how strongly the wording requires something:

| Wording | Meaning |
|---|---|
| 必须 / 严禁 (must / strictly prohibited) | Very strict; must be done this way |
| 应 / 不应、不得 (shall / shall not) | Strict; should be done this way in normal circumstances |
| 宜 / 不宜 (should / should not) | Some choice allowed; do it this way first when conditions allow |
| 可 (may) | Optional; may be done this way under certain conditions |

Many standards also list which clauses are "mandatory clauses". Understanding these words lets you tell hard requirements from recommended practice.

As for mindset, do not use "whatever the law does not forbid is allowed" to look for loopholes. Clients require practices that are both legal and reasonable; in the end, it is the factory that loses from exploiting loopholes.

#### Risk assessment

- At least once a year, and again when there are new processes, new buildings, peak seasons, large-scale hiring, or a change of agency.
- Identify risks by topic (child labour, forced labour, working hours, wages, health and safety, discrimination, association, environment) and by group (young workers, women, pregnant and breastfeeding women, dispatched workers, migrant workers, student workers, workers with disabilities).
- For each risk, write down: likelihood, severity, existing controls, actions needed, person responsible and completion date.
- The conclusions of the risk assessment must match the actual actions. Auditors will ask: "What did you do this year about the high risks identified in last year's assessment?"

#### Managing suppliers, subcontractors and agencies

- Keep a list of suppliers and subcontractors, including the subcontracted processes, addresses and contacts.
- Communicate the code of conduct to suppliers (see the [Supplier Code of Conduct template (Chinese)](/zh/templates/supplier-code)), have them sign it, and collect information with a self-assessment questionnaire ([supplier self-assessment questionnaire (SAQ) (Chinese)](/zh/templates/saq)).
- Assess before subcontracting, and arrange site checks based on risk. Clients usually prohibit unauthorised subcontracting of finished products. Most clients require disclosure of subcontracted components, and some extend audits to them (for example, carton and printing suppliers). Many clients treat any component printed with the client's trademark as subcontracting.
- Labour dispatch companies and recruitment agencies: check licences and contracts, and confirm that they do not charge workers fees.
- EU and German supply chain due diligence laws require brands to manage supply chain risks, and the pressure passes on to how factories manage their own upstream suppliers. See the [Due Diligence Practical Guide](/en/dd-guide) for details.

#### Grievance mechanism

A grievance channel is a separate requirement in modern standards, and is also required of non-judicial grievance mechanisms by the UN Guiding Principles on Business and Human Rights (《工商企业与人权指导原则》). An effective channel should be:

- **Multi-channel**: suggestion box, hotline, WeChat/QR code, trade union or worker representatives, going directly to HR. Workers can choose a route that does not go through their direct supervisor.
- **Anonymous where wanted**: the suggestion box is not under CCTV, and the key is not held by the department being complained about.
- **Free of retaliation**: a written commitment, honoured in practice.
- **Answered**: registered, investigated, answered within a set time, with public responses to anonymous complaints on the notice board.
- **Recorded**: grievance register, outcomes, trend analysis.

Auditors will ask workers whether they know these channels and dare to use them, check the register, and may even test the hotline on site. Zero complaints for a whole year is usually not good news; it often means nobody trusts the channel. For detailed practice see the [Grievance Channels guide](/en/grievance-guide).

#### Documents and records

Social compliance audits rely on records. Key records include: employee roster, personnel files, labour contracts, attendance, wages, social insurance, training, young worker registration and health checks, occupational health check-ups, fire and equipment inspections, accident records, grievance records and meeting minutes.

Personnel files usually include: name, sex, date of birth, place of origin, ID number, emergency contact and phone number, position, work history, education, photo and copy of ID card (only for verifying age and identity; the original must be returned on the spot).

Records must be genuine and must match each other. Mismatches between attendance, wages, production reports and shipping records are more serious than one missing document. For common forms see the [operating forms (Chinese)](/zh/templates/forms).

#### Training

- Induction training for new workers: factory rules, wage calculation, working hours and leave, grievance channels, health and safety, safe operation for the job.
- Managers and team leaders: anti-harassment, anti-discrimination, lawful discipline, overtime management.
- Specific training: chemicals, special operations, first aid, fire safety.
- Keep sign-in sheets, content and photos for every training session, and spot-check effectiveness (ask a few workers whether they remember).

#### Internal audit and continuous improvement

- Regular internal audits (at least once a year is recommended, covering all topics), using a checklist similar to external audits ([pre-audit document checklist (Chinese)](/zh/templates/audit-checklist)).
- Management review: top management reviews risk assessments, internal audit results, external audit findings, grievance trends, progress on corrective actions and key indicators (overtime hours, turnover rate, work injury rate), and decides on next resources.
- Find the root cause of each problem rather than only fixing the surface. For example, for excessive overtime the root cause may be production scheduling, accepting orders beyond capacity, or piece rates that are too low.

### 11.4 Two key procedures: factory rules and labour contracts

#### Factory rules

Factory rules usually cover: recruitment (no child labour, no discrimination, no harassment), labour contracts, working schedule, leave, wages and benefits, training, promotion, rewards and discipline, dismissal, health and safety, dormitory and canteen, environment and grievances.

**Common problem**: one or two clerks piece them together from the internet, so the content is neither legal nor suited to the factory. A typical example:

> Lateness, leaving early, leaving one's post, wandering into other posts... any one of these is fined 30 yuan; one day of absence without leave is fined 100 yuan. Smoking in the workshop is fined 100 yuan each time, and the person responsible bears any accident or loss caused.

Problems with rules like these: first, financial penalties violate the law and client standards; second, they are too general. How "lateness" is defined and how to apply for leave are not made clear, so in practice it depends on supervisors' own interpretation.

**Steps to draft them**:

1. Appoint people who know how the factory actually runs to draft them, with HR, production and EHS taking part.
2. Collect laws, regulations and client standards, build a law library and a client standard library, and set how often they are updated.
3. After drafting, submit to the workers' congress or all workers for discussion, and consult on an equal basis with the trade union or worker representatives (Labour Contract Law Art. 4). Keep meeting notices, sign-in sheets, discussion records and voting results.
4. Publish: rules affecting most workers are posted on notice boards at the factory gate, workshops and dormitory entrances; rules affecting only a few workers, or workers who cannot read, are communicated at meetings or in person. Keep evidence with meeting minutes, photos or acknowledgement forms. For sensitive matters and matters that often lead to labour disputes (such as wage calculation, what counts as absence without leave, and grounds for terminating contracts), it is best to have workers sign for receipt.
5. Set the process for keeping, revising and withdrawing the rules.

#### Labour contracts

**Required clauses** (Labour Contract Law Art. 17): the employer's name, address and legal representative; the worker's name, address and ID number; contract term; job content and place of work; working hours and rest and leave; pay; social insurance; labour protection, working conditions and protection against occupational hazards; other matters required by laws and regulations. Probation, training, confidentiality, supplementary insurance and benefits are optional terms, not required ones.

**Clauses most often missing**: job content and place of work, and protection against occupational hazards. The Law on the Prevention and Control of Occupational Diseases requires that when a contract is signed, the worker is truthfully told about possible occupational disease hazards and their consequences, protective measures and benefits, and that this is written into the contract. When a worker moves to a hazardous position not disclosed in the contract, the worker must be informed again and the contract changed (Art. 33 in the current version, to verify). Even after hazards are disclosed, agreements such as "the worker bears the consequences of breaking the rules" must not be signed (Work Safety Law Art. 52).

**Clauses most often in violation**:

- **Term and probation**: probation length is limited by Art. 19. After 10 years of continuous work, or when renewing after two consecutive fixed-term contracts, an open-ended contract must be signed unless the worker asks for a fixed-term one (Art. 14). An open-ended contract does not mean it cannot be terminated: it can still be lawfully terminated if the worker is at fault. For no-fault termination, economic compensation must be paid whatever the contract type (Art. 47: one month's wage for each full year of service; six months or more but less than a year counts as one year; less than six months is paid half a month).
- **Hours and wages do not match reality**: the contract states standard hours but the comprehensive system is used in practice; the contract states time rates but piece rates are used in practice; the agreed wage is below the local minimum wage.

**Signing and keeping**: the contract takes effect when signed or stamped by both parties, and each party keeps one copy (Art. 16). Auditors will ask workers to show their own copy. Contracts do not need to be certified by the labour authority. A collective contract is submitted to the labour administration after signing and takes effect if no objection is raised within 15 days (Art. 54). Working conditions and pay in individual contracts must not be lower than the collective contract.

**Changes**:

- A job transfer or a minimum wage increase does not in itself make the original contract invalid (Art. 26 and 27). Many contracts already state "job transfers need agreement of both parties" and "wages will not be lower than the local minimum wage", so they do not need to be re-signed. But a transfer to a new position with occupational hazards must be changed in writing.
- A change of the employer's name, legal representative, principal person in charge or investor does not affect performance of the contract (Art. 33); keep proof of the change.
- In a merger or split, the original contract continues to be performed by the successor employer (Art. 34). For a transfer to another factory in the same group, it is best to treat it as a change or a new contract, and keep the transfer notice and records of the worker's consent (exact practice to verify).

**Records of leavers**: texts of terminated or ended contracts are kept for at least two years (Art. 50); attendance and wage records are kept as required by local wage payment regulations (mostly two years or more).

### 11.5 How auditors check

- **Documents**: policies, appointment of responsible persons, list of laws and regulations (whether current versions), risk assessment, internal audit and management review records, list of suppliers and subcontractors, grievance register, training records, evidence of consultation on and publication of factory rules, and a sample of labour contracts.
- **On site**: whether the policy and grievance channels are posted on notice boards; whether the suggestion box is under CCTV, whether it is locked and who has the key; movement of subcontracted goods and materials in and out.
- **Interviews**: whether management can explain the risks and improvement plans; whether workers know the factory rules, how wages are calculated, how to raise a grievance and whether they got a reply; whether worker representatives were elected by workers.
- **Level of cooperation**: refusing access to some areas, refusing copies or photos, preventing private interviews, and threatening auditors will all be recorded as non-cooperation or audit refusal (see 12.3).

### 11.6 Red flags

- All policies and procedures signed on the same day, from the same template, with content that does not match the factory.
- The list of laws and regulations still cites repealed or old versions.
- Every item in the risk assessment is "low risk".
- Zero grievances in a year, or a suggestion box that has not been opened for a long time.
- The subcontractor list is empty, but capacity is clearly not enough to complete the orders.
- Factory rules contain fine clauses, or there is no evidence of democratic consultation and publication.
- Workers do not have their own labour contracts.

### 11.7 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Factory rules include financial penalties | Copied from old templates without legal review | Remove fine clauses and use lawful measures such as warnings and demerits; consult and publish again | New factory rules, consultation records, photos of publication, no fines on payroll for the last 3 months |
| Factory rules not adopted through a democratic process | Not aware of Art. 4 requirements | Hold a workers' congress or all-worker meeting for discussion | Meeting notice, sign-in sheet, minutes, voting results |
| Labour contracts lack occupational hazard disclosure | Generic template used | Revise the template; sign disclosure forms or amendment agreements for hazardous positions | Sample contracts, signed disclosure forms |
| Workers do not have their contracts | Collected back for safekeeping after signing | Return to workers, with signed receipts | Receipt records; confirmed in worker interviews |
| Subcontracting not disclosed | Fear of affecting orders or adding audits | Set up a subcontracting approval and disclosure process | Subcontractor list, client confirmation emails, subcontractor assessment records |
| Grievance channels not used | Workers do not trust them, fear retaliation | Add anonymous channels, train workers, respond publicly | Grievance register and reply records; worker awareness rate in interviews |
| Risk assessment is a formality | Forms filled in only for audits | Redo by topic and group, and link to an action plan | Assessment forms, records of completed actions, management review minutes |

### 11.8 Factory self-check

- [ ] The social compliance policy is signed by the general manager, posted and covered in training.
- [ ] There is an appointed senior manager responsible, with written responsibilities.
- [ ] The list of laws and regulations is current and updated at least once a year.
- [ ] Risk assessment is done once a year, with matching actions.
- [ ] Factory rules went through a democratic process, are published, and have no fine clauses.
- [ ] Labour contracts have all required clauses, and each worker keeps a copy.
- [ ] Subcontractors and dispatch agencies have a list, assessments and contracts.
- [ ] Grievance channels are varied and allow anonymity, with registration and replies.
- [ ] Training is recorded, with spot checks on effectiveness.
- [ ] At least one internal audit and one management review a year.

## 12. How an audit works

This chapter follows the audit in order. It explains what the auditor does and what the factory needs to prepare.

### 12.1 Audit types

**By notice**

| Type | How it works | Strengths | Limits |
|---|---|---|---|
| Announced audit | Date agreed in advance | Records are complete and the right people are present, so it is efficient | The factory has time to "prepare" the site and records and to coach workers |
| Semi-announced audit | Only a time window is given (for example, a few weeks); the exact date is not | Balances preparation and authenticity | The factory may stay in "audit mode" for the whole window |
| Unannounced audit (surprise audit) | No advance notice | Best view of normal daily conditions | Records may be incomplete, managers may be absent, and entry may be refused |

Many schemes use semi-announced audits by default (for example, amfori BSCI). For SMETA, the client can choose. Always follow each scheme's current rules.

**By sequence**

- **Initial audit**: covers all topics in full and sets a baseline.
- **Follow-up audit**: checks corrective action on issues found last time. The scope is usually narrower, but the auditor will still record any new issues found.
- **Annual or periodic re-audit**: frequency depends on the rating. The worse the rating, the more often the re-audit.

**By commissioning party**

- **First party**: the factory's own internal audit.
- **Second party**: audit by the client's own auditors or people it appoints.
- **Third party**: an independent audit firm audits against a standard or scheme (SMETA, amfori BSCI, RBA VAP, SA8000 certification, WRAP, etc.). The report can be shared with several clients.
- **SLCP**: the factory first does a self-assessment, then a third-party verifier verifies it. The data is shared with several clients through the platform. There is no score or rating. For a self-check of verification quality, see the [SLCP Tool Online QC](/en/slcp-qc).

### 12.2 Before the audit

#### What the auditor (or audit firm) does

1. **Confirm the audit scope and the auditee** (see below).
2. **Learn about the factory**: size, products, processes, shifts, whether there are dormitories and a canteen, the last audit report and corrective action status, and any special client concerns.
3. **Research the applicable rules**: local minimum wage, approval requirements for the comprehensive working-hour system, the main hazards in this industry, key clauses in the client's standard and "zero tolerance" items.
4. **Plan the time**: set auditor-days and split the work based on the client's standard, factory size and process complexity. If serious issues come up during the audit, adjust and spend the time where the problems are.
5. **Prepare checklists**: document list, site tour checklist, interview questions ([pre-audit document checklist (Chinese)](/zh/templates/audit-checklist), [interview question bank (Chinese)](/zh/templates/interview-questions)).
6. **Prepare for interviews**: interpreters for the dialects or languages needed, and a private room for interviews.

#### Confirming the auditee

The auditee must be clearly defined first. Without that, no later conclusion holds.

**The factory**: for audit purposes, the auditee is the business that holds a business licence and produces at the address registered on that licence. Note: one factory may have several licences and use several names, and one licence may cover several sites, for example across a road. The licence registration number is unique. A site without a business licence is not eligible for audit and should be reported to the client. SA8000 allows multi-site group certification; in that case the auditee may be several factories.

**Showcase factory**: to deal with client audits, a large company separates one production line or assembly department, registers it on its own and makes it fully compliant, while most orders are actually produced in the large factory behind it. A small factory with a complete production line and a valid licence can itself be audited, but the auditor should watch for these signs:

- Registered capital clearly does not match the size (for example, very high registered capital but only a hundred or so workers, and not a high-tech company).
- Order volume clearly exceeds the factory's capacity.
- Equipment and headcount do not match shipment records.

The auditor has no right to investigate the large factory behind it, but should report the facts honestly when there is evidence.

**Factory within a factory**: the factory subcontracts a workshop to another entity or person.

- With its own business licence: look at the relationship between the two. If it is a branch or subordinate unit, check registration details, business scope, warehouses, employees and production agreements. If the two are almost impossible to tell apart on paper, they are probably not really separate; report to the client to decide whether to extend the scope. If there is no subordinate relationship, confirm that business scope, products and premises can be clearly told apart. If they are legally and physically separate, they are usually not included in the audit.
- Without its own licence: include it in the audit, whether or not the products are related. If the production is outside the business scope, record the finding and the factory's explanation.
- People outside the scope of a social compliance audit (for example, staff from a scrap collection point who come to collect waste) are not included.

**Confidential areas**: some factories have confidentiality agreements with a client, so certain processes or buildings are closed to other clients. Whether the auditor can accept this depends on the commissioning client's rules. The factory should give notice in advance and ask the two clients to settle it, rather than refusing entry on the audit day.

**Branches and branch factories**: a branch without legal-person status (under the Company Law (《公司法》), the company bears its civil liability) is within the audit scope as long as it produces for the client under the main factory's name. For example, if the main entity is in Shenzhen and a branch factory is in Xiamen, both must be audited for the audit to be complete. Sister factories under the same owner that make other products are usually not in scope.

**Off-site warehouses**: most clients do not audit them, but some require them to be included and only allow inspection and shipment there after they pass. Note: some factories rent a warehouse near a subcontractor as a "shipping point" to hide subcontracting.

**Subcontractors**: subcontracting of finished goods and of components (see 11.3). Factories rarely disclose subcontracting on their own, so checking subcontracting records alone is not enough. The auditor should know the products and client brands, and look for clues in capacity, materials, flow of semi-finished goods and packaging.

**Homeworkers**: the factory hands out small tasks with materials to nearby households, collects the work, labels it and ships it. This is common in handicrafts, embroidery and accessories. Where the client has no clear rule, the audit scope usually covers only people on the factory site. Where possible, the auditor should visit one or two households to see whether children under 16 are involved and whether piece rates, converted to an hourly rate, fall below the local minimum wage, and report this to the client.

#### What the factory does

- Confirm the audit standard, scope, date or time window, and ask the audit firm for the document list.
- Organise records by month according to the list and keep the originals in one place. Explain any missing records in advance; do not make them up at the last minute.
- Arrange for management, HR, finance, EHS and production heads to be present.
- Prepare a room for private interviews.
- Tell the gate guards to let the auditor in at once on arrival and to notify the contact person. In unannounced audits, guards delaying or refusing entry is the most common form of "audit refusal".
- If there are confidential areas, discuss them with the client in advance.
- Do not coach workers to memorise "standard answers". Auditors can spot this, and once found, it damages the credibility of the whole report.

::: warning The cost of refusing an audit
All of the following count as refusing the audit or not cooperating: not letting the auditor in; not allowing access to a warehouse or workshop; not allowing records to be reviewed, copied or photographed; blocking or listening in on private worker interviews; threatening the auditor ("you're not leaving until you change the report"), shouting at the auditor, or even stopping the auditor from leaving.

Consequences usually include: the client orders a re-audit and the factory still pays; delivery delays lead to deductions or a switch to air freight; the client suspends orders or blocks shipments; if orders came through a trading company, the trading company's other orders are affected. Many schemes give an audit refusal the worst rating directly. Refusing an audit is never the easy way out.
:::

Common reasons factories refuse audits: too many missing records; heavy use of temporary workers and worry about minors; senior managers not informed of an unannounced audit; feeling that the client's orders are small and its standards strict; sensitive areas involving technology or confidentiality agreements. An arrogant auditor can also make things worse. Auditors should always stay polite and professional.

### 12.3 Opening meeting

On arrival at the factory, first call an opening meeting with the heads of administration, HR, finance, production and other departments. It usually takes 15–30 minutes.

The auditor explains:

- The audit purpose, standard, scope and commissioning party.
- The day's agenda: approximate times for the site tour, interviews, document review and closing meeting.
- The records needed (hand over or confirm the document list, and ask the factory to confirm on the spot what it can and cannot provide).
- Interview rules: the auditor chooses the workers; interviews are private, with no managers present; content is confidential; the factory must not retaliate against workers.
- Rules on taking photos and copies, and the confidentiality commitment.

The auditor finds out:

- Processes, shifts, headcount (by department, by gender, dispatched workers, student workers, young workers).
- Production planning, capacity, current orders and peak season.
- Subcontracting, and the layout of buildings on site.
- Previous audit records and corrective action status.

In an unannounced audit, the opening meeting can be very short, or the site tour can come before the meeting, so the factory cannot change the site while the meeting is going on.

### 12.4 Site tour

On the site tour, the auditor visits all areas with factory staff: workshops, warehouses, clinic, power distribution room, boiler room, chemical store, dormitories, canteen and so on.

**Method**

- Bring a site plan and cross off each building once you have been through it, so nothing is missed. Get a sense of the building layout before you start.
- In large factories, follow the process flow. For example, in a furniture factory: timber store → cutting → drilling, sanding → spraying (primer, sanding, top coat, touch-up) → assembly → finished goods store. Following the flow means no workshop is missed, and you see how production really works.
- Leave supporting buildings such as the chemical store, generator room, air compressor room, dormitories and canteen until last, in any order.
- In small factories or unannounced audits, first look at the workshops with the most people, and at the processes most likely to use temporary or young workers (for example, packing, finishing, handwork).
- Start sampling records during the tour: ask the workshop for daily production reports and job tickets, and ask workers to show their own piece-rate books or payslips. If you collect no records during the tour, in the end you can only look at the records the factory has prepared.
- You can also do some on-the-spot interviews during the tour, for example beside the production line or at a warehouse desk.

**What to look at**

- Health and safety: aisles, exits, fire equipment, electrics, machine guarding, chemical storage and labels, SDS, personal protective equipment, noise and dust, lighting at workstations (see [Workplace lighting](#workplace-lighting)), ventilation, drinking water, toilets.
- People: any workers who look very young; whether people in a given job match the roster; any workers hiding or suddenly leaving.
- Signs of working hours: production schedules on the wall, overtime lists, late-night meals, people sleeping in dormitories during the day.
- Freedom: dormitory access control, factory gate control, leave-post passes, CCTV coverage, custody of ID documents.
- Signs of subcontracting: semi-finished goods not made in this factory, packaging or labels from other factories, many trucks coming and going.

**Connecting the observations**

An example: an empty container truck is parked on site with nobody around it. The auditor guesses: the truck arrived on time, but the goods are not packed yet, so the factory may have been rushing orders recently. In the packing workshop, some workstations are empty. The auditor goes to the dormitory and finds packing staff asleep during working hours. Asking around, it turns out they packed all night. This is an effective tour: notice something unusual, form a hypothesis, follow the trail and find the evidence.

### 12.5 Worker interviews

Interviews are the most important way to learn what is really happening in a factory. Payslips and time records can be made to look very neat, but only interviews tell you whether workers accept the management and whether they are treated unfairly. A factory that looks good on the surface may have many problems; a factory with old, run-down buildings may have very satisfied workers. An audit is not a product inspection. Pay attention to every aspect of workers' work and life.

#### Sampling and time

- Set the number of interviewees using the client's or scheme's sampling table. Cover different departments, shifts, genders, ages, home regions and lengths of service, including dispatched workers, new hires, recent leavers or workers who have been disciplined, and worker representatives.
- The auditor chooses the interviewees, not the factory.
- Interviews should usually take a large share of the audit time (SA8000 generally suggests about one third). Follow the client's rules.
- Format: combine individual and group interviews. Use individual interviews for sensitive topics (harassment, discipline, ID documents, deposits).
- Where possible, add off-site interviews (for example, near the dormitory after work, or by phone), or supplement with worker voice survey tools.

#### Before the interview

First review the worker's personnel file, contract, wage and attendance records, and reward and discipline records. Learn their home region, length of service, previous job and reason for leaving it. This makes your questions more targeted:

- If you come from the same home region as the worker, or can speak a few words of their dialect, it is easier for them to relax.
- Workers who are often penalised, according to the discipline records, may be more willing to talk about problems.

#### Creating a trusted setting

- Use a private room. No managers or supervisors present or outside the window, and no one able to listen in.
- Introduce yourself and the commissioning client. Explain that the interview is confidential and that names will not be given to the factory.
- Tell workers they can refuse to answer any question.
- For workers who do not speak Mandarin, find an interpreter with no link to the factory. A shy worker can bring a co-worker. If a worker really does not want to talk, do not push.
- Keep the atmosphere relaxed. Never threaten a worker who does not want to answer (for example, "Not cooperating, eh? I'll call your supervisor in a minute").
- Before ending, tell workers whom they can contact if they face retaliation afterwards. After the audit, follow up to check whether interviewed workers faced retaliation.

The Foxconn and Apple supply chain cases show that interviews held within sight of managers rarely get the truth, and that workers "volunteer" for overtime often because their basic wage is not enough to live on. See the [Foxconn / Apple case (Chinese)](/zh/cases/csr/foxconn-apple).

#### Common questions

The questions are listed by topic. Ask them politely and follow up flexibly based on the answers; do not read the whole list from top to bottom. For the full template, see the [interview question bank (Chinese)](/zh/templates/interview-questions).

**Recruitment and child labour**
- When did you join the factory? How long have you worked here?
- What year and month were you born? (Compare with the file; do not ask directly "Are you over 16?")
- How did you find this job? (Advertisement, friend or relative, agent)
- Did you pay any money to get this job? Do you owe an agent money?
- What do you need to get hired here? Can you get in without ID?
- Is there a medical check when you join? Who paid for it?
- What paperwork did you complete when you joined?
- Have you seen summer workers? When did they leave?
- Have you seen temporary workers? In which departments?
- Have you seen children playing in the factory or helping their parents work?

**Forced labour**
- Do you have to wear a uniform? How much does one set cost?
- Does the factory keep your ID card or other documents?
- Are you charged for tools, or are meals, water, electricity or other costs deducted?
- What agreements did you sign with the factory? Did you sign a contract? How many copies? What does it say? Do you have a copy?
- Are there rules on going to the toilet? Do you need a leave-post pass?
- What are the rules for taking leave? When is it easier to get leave?
- How do you ask not to work overtime in the evening? What reasons get approved?
- Is there a penalty for not working overtime? What penalty?
- How many days' notice do you have to give to resign? How long is probation? What do you have to do to resign during probation?
- Has anyone been unable to resign? Which jobs make resigning especially hard?

**Health and safety**
- Have you taken part in a fire drill? How often? When was the last one?
- Do you know how to escape if there is a fire? Can you use a fire extinguisher? Do you understand the evacuation signs?
- Which are the emergency exits? Are they locked during working hours?
- Did you already know how to operate this machine? Who taught you? How?
- How is the machine usually maintained? What do you need to watch for when switching it on and off?
- Have you been injured? How did the factory handle it? Has anyone in the factory been injured recently? What kind of injury? Was there training afterwards?
- Who is the first aider? Is there a first aid kit? Whom do you ask for medicine?
- If you use chemicals, were you trained on how to use them?
- Were you given earplugs, masks, gloves or other protective equipment? How often are they replaced? When do you have to wear them?
- Is there clean drinking water? Do you have to share the cost? How is the workshop ventilation? What is supplied in the toilets?
- Is the dormitory locked at night? At what time? After what time can you no longer come back if you go out?
- How many people share a dormitory room? Can you cook? When is there hot water?

**Freedom of association and collective bargaining**
- Is there a trade union or workers' congress in the factory? Do you know about the trade union? What do you think a trade union should be like?
- Are you a member? Who pays the dues?
- Do you know of co-workers who have joined the trade union? If you joined, do you think the factory would keep employing you?
- Has the trade union won anything for you? How often does it meet? What was discussed at the last meeting?
- How were the worker representatives chosen?

**Discrimination and harassment**
- Have you had a pregnancy test? Before or after joining? Do all women workers have to take one? What result do you need to be hired?
- Have you been asked to take a particular test on your own? What was tested?
- Has the factory asked you to take any medicine?
- Have you seen or experienced sexual harassment, verbal abuse or hitting by managers?
- Has anyone been treated differently in pay, promotion, discipline or dismissal because of ethnicity, religion, age, home region, gender, marital or maternity status, disability or health condition (such as hepatitis B)?
- Which places in the factory are you not allowed to enter? Why?

**Discipline**
- What do you think counts as a punishment? Have you seen it in the factory?
- Have you seen anyone physically punished? Why? What happened?
- Have you felt under mental pressure? Have you been physically assaulted or verbally insulted?
- Have you been fined? How are fines deducted from wages?

**Working hours**
- How many days off do you usually have each month? Or how many Saturdays and Sundays do you work each month?
- What time do you start and finish each day? Is there a break? How long?
- Until what time do you usually work overtime each evening? Which months are peak season? Until what time in peak season?
- Which department works the most overtime? Which department is the hardest?
- How do you clock in? Paper card, IC card, fingerprint, face recognition, or no clocking? Do you clock yourself, or does a supervisor or guard do it for you?
- If a supervisor clocks for you, do you get a chance to check the times?
- Do you have to clock on two sets of cards? Does anyone work without clocking in?
- Do you sign each month to confirm your attendance?

**Wages**
- How is pay set during training and probation?
- Are you paid by piece, by the hour or monthly? Is it the same for your co-workers?
- What is your base pay? Is there a guaranteed minimum wage?
- How is weekday overtime paid? Weekends? Work on public holidays?
- How often are you paid? When was the last payday, for which month, and how much?
- Cash or bank transfer? Do you get paid in full? Can you check the amount when you are paid? Do you get a payslip?
- Have deductions been explained to you? Do you understand them? Are they reasonable?
- How are meal and accommodation charges calculated?
- Have you been sent to work in another department or another factory? How were you paid?
- Which public holidays do you get? Do you know about paid annual leave? What other paid leave is there? How is it paid?
- How much is deducted for absence?
- What do you do when work stops while waiting for materials? Are you paid?

**Management systems and grievances**
- What do you think of this factory? What do you think of the way it is managed?
- Which department is managed best? Which department do you like?
- What complaints do you have about the factory? What needs to improve? If you were the supervisor, what would you change?
- Do your supervisors usually talk with you? About what?
- Whom can you go to with a complaint? Have you used the suggestion box or hotline? Did anyone reply? Do you worry about retaliation?

#### Asking indirectly

Many factories "coach" workers before an audit to memorise standard answers. Workers also fear penalties and may, without thinking, hide what they see as "bad" for the factory. So if you only ask "Is there...?", "Is it...?", "Would you...?", you usually will not get the truth.

Ask from a different angle. For example, instead of asking "Does the factory have temporary workers?", ask:

- "What does the factory do when production can't keep up? When does it usually hire temporary workers to help?"
- "How much less are temporary workers paid than you?"
- "Which jobs do temporary workers usually do?"
- "Do temporary workers cause you any trouble?"

When interviewing two or three people together, you can ask A about B: "How is your schedule different from hers?" "Do you think her work is easier?" "Which department gets the longest breaks?"

#### Checking with several sources

Non-production staff often reveal more. Managers and escorts are guarded with auditors. For example, if you ask "How many days off do you have each week?", the answer is often "Two, at least one", when in fact it may be one day a month. In that case, ask someone else, or ask a different question:

- **Electricians / maintenance**: "How often do you run the generator?" If the factory generates its own power during power cuts, when it could have given workers the day off, it often means it also produces at weekends.
- **Raw material store**: ask how fast materials come in and go out. If it varies (rushed sometimes, untouched for six weeks at other times), planning is unstable; check the production schedule to see whether it changes often.
- **Canteen**: ask when late-night meals are served and how many people eat.
- **Finished goods store**: ask how long finished goods stay in store. If goods often go in one day and ship the next, or container trucks queue waiting, or goods are loaded straight onto trucks without entering the store, the factory is probably rushing orders every day.

You can also draw inferences from the business situation:

- In factories with clear low and peak seasons, daily overtime in peak season is common.
- If sales staff say orders are booked three months ahead, there will be a lot of overtime in that period.
- If orders are always plentiful but staff turnover is high, wages are usually low or hours long, or there may be subcontracting.

Give some praise, or deliberately "argue the other side", and watch how managers react. For example: "Your sales team is so strong, can production keep up?" If they say it can't, overtime or subcontracting is unavoidable. Or complain about clients from the factory's side: "Clients are so strict about samples these days, always changing things." If management agrees strongly, production planning is probably not going smoothly.

These inferences only point the way; they are not evidence. Keep asking how the factory handles the situation, and verify with documents.

#### Interview don'ts

- Do not lead or invent: do not say "I heard you often work through the night", "Everyone outside says your factory deducts a lot of pay" or "Actually I know your ID card is borrowed" if no one has said so and you have no evidence.
- Do not threaten or pressure.
- Do not draw conclusions from one person's account. Some workers use the chance to vent or pass on rumours, and a shared home region can make the auditor lose neutrality. Ask several people the same question, and verify with documents or observation.
- Remember two principles: every worker has the right to refuse to answer; all verbal information must be verified.
- Do not reveal to management who said what.

### 12.6 Document review and cross-checking

Many violations can only be proved or disproved with documents. Document review is a sampling exercise: the auditor picks samples to check in depth. Sampling is a right the client gives the auditor.

#### Prepared and unprepared records

Records to review fall into two groups: those the factory has prepared and wants the auditor to see; and those it has not prepared, which are not on the list but are highly relevant to the audit. The second group often breaks down the picture the factory has built, for example:

- Daily workshop roll-call sheets and attendance counts
- Cleaning duty rosters (a roster that runs to Sunday shows people work on Sundays)
- Cost-sharing or purchase records for late-night or overtime meals
- Gate logs, visitor and vehicle entry and exit records
- Payslips, piece-rate books, warning letters and fine notices kept by workers themselves

The factory may refuse to provide documents that are trade secrets (cost analyses, product unit prices, core technology).

#### Document list

The document list is usually sent to the factory with the audit notice. In an unannounced audit, it is handed over at the opening meeting, and the factory is asked to confirm on the spot what it can provide. For the full list, see the [pre-audit document checklist (Chinese)](/zh/templates/audit-checklist). The main items are:

| Category | Documents | What to check |
|---|---|---|
| Legal status | Business licence | Name and address match reality; business scope covers actual products; valid (if being renewed, a receipt is needed); proof for any name change or move in the past year; registered capital matches size |
| People | Roster, personnel files, ID card copies, young worker registration and medical checks, resignation and leave forms | Headcount matches the site and payroll; age verification; young workers registered and medically checked |
| Contracts | Labour contracts, collective contract, labour dispatch agreements | Mandatory clauses, signing date, whether employees hold a copy, dispatch ratio and jobs |
| Working hours | Time records (manual, IC card, fingerprint, face recognition), approval for comprehensive working-hour system / flexible working-hour system | Period covered, overtime hours, rest days; jobs covered by the approval and its validity |
| Wages | Payroll (including leavers), piece rates and output records, bank statements, reward and discipline records | Minimum wage, overtime pay calculation, deductions, payment dates, employee signatures |
| Social insurance | Enrolment list, payment receipts, certificate from the social insurance office | Number of people enrolled and types of insurance, contribution base |
| Production | Daily production reports, job tickets, schedules, material in/out records, semi-finished and finished goods reports, shipment records, quality records (IQC/IPQC/FQC/OQC), product test records, equipment and tool records (needle changes, kiln temperature, maintenance) | Cross-check with time records |
| Subcontracting | Subcontracting records, subcontractor contact details | Subcontracted processes, quantities, whether authorised by the client |
| Health and safety | Fire acceptance, building structural safety certificate, fire inspection and drill records, special equipment inspection, special operation certificates, occupational hazard monitoring (air, noise), occupational health checks, drinking water tests, SDS, first aider certificates, work injury records, canteen food business licence and food handler health certificates | Validity, coverage, accreditation of the testing body |
| Environment | EIA approval, pollutant discharge permit or registration, hazardous waste transfer manifests | See the [Environmental Compliance Audit Guide](/en/env-guide) |
| Policies | Employee handbook / factory rules, policies, training records, trade union or worker representative meeting minutes, grievance records | Lawful content, evidence of consultation and posting |

Note: a lighting test report is not a legal requirement; the factory can buy a lux meter and test itself (see [Workplace lighting](#workplace-lighting)). Retention periods follow the client's requirements. Usually the last 12 months are reviewed, or a few months within that period are sampled, including leavers.

#### Cross-checking

Cross-checking is the core of document review. One document can be made to look perfect; problems show up when several documents do not match.

| Check | Method | Possible issue |
|---|---|---|
| Time records vs daily production reports | Take the same date and department; see whether output was recorded after clock-out time; output on a Sunday with no time records | Double time records, hidden overtime |
| Time records vs payroll | Do overtime hours on payroll equal overtime hours in time records? | Overtime underpaid |
| Piece output vs hours | Output ÷ standard time: could it be done within recorded hours? | Actual hours are longer |
| Materials and shipments vs capacity | Do shipments exceed what the factory's people and equipment can produce in recorded hours? | Hidden overtime or subcontracting |
| Roster vs payroll vs social insurance list vs headcount on site | Do the numbers match? | People off the books, temporary workers, not enrolled in social insurance |
| Energy records vs time records | Electricity use, generator records, air compressor run records | Night or weekend production |
| Gate logs, duty rosters, late-night meal records vs time records | People or vehicles coming and going on rest days | Work on rest days |
| Payslips kept by workers vs factory payroll | Are amounts and items the same? | Two sets of payroll |
| Interviews vs documents | Compare the start/finish times and wages workers describe with the records | Falsified records or coached workers |

For ID number checks and wage and overtime pay calculations, see the relevant topic chapters.

### 12.7 Writing the report and rating

#### Report content

The report usually has two parts:

1. **Audit findings for the factory**: audit date, auditors, names and positions of factory representatives, factory name, address and contact details, the wage and hours period reviewed, and each finding with the law or standard it is based on and a recommendation.
2. **Background information for the commissioning party**: factory size, capacity, production planning, workforce profile, subcontracting, and anything the client has asked to know.

Most schemes now use a standard report template and platform (such as Sedex or the amfori platform). Reports are mostly bilingual Chinese-English or English.

#### How to write a finding

A good finding includes: **facts (what was seen, which period was reviewed, how many samples) + basis (law or standard clause) + scope of impact**. For example:

| Topic | Finding | Basis | Recommendation |
|---|---|---|---|
| Wages | Payroll for January–June of a given year was sampled. Payroll did not itemise hours worked, overtime hours, regular wages and overtime wages | Local wage payment regulations (for example, the provisions on wage payment ledgers in the Jiangsu Provincial Regulations on Wage Payment (《江苏省工资支付条例》), article number to verify) | Add hours worked, overtime hours and the matching amounts to the payroll |
| Working hours | Time records and payroll for January–June of a given year were sampled. Group A in the spraying department worked 100–120 overtime hours per month | Labour Law (《劳动法》) Art. 41 (overtime not to exceed 36 hours per month) | Analyse the causes of excess hours (scheduling, staffing, equipment) and set a plan to reduce overtime month by month |

Key points:

- Write only facts backed by evidence, and state the sampling scope and size.
- Do not turn guesses into conclusions. Where there are doubts that cannot be proved, write them as "observations" or explain them in the background section.
- Recommendations should fit the factory's current situation and be practical, not just a list of laws.
- After writing the report, use [Report QC](/en/report-qc) for a quality check.

#### Rating

Schemes rate in different ways:

- Some score each topic and give an overall rating (for example, amfori BSCI's A–E).
- Some give no rating and only list non-compliances by severity (for example, SMETA's non-compliance grading).
- SA8000 is a certification; major and minor non-conformities decide whether a certificate is issued.
- SLCP gives no score or rating. It only provides verified data, which each client interprets itself.

"Zero tolerance" issues (child labour, forced labour, serious life-threatening safety hazards, bribery, serious falsification, etc.) usually must be reported to the commissioning party immediately and may lead directly to suspension of business.

### 12.8 Closing meeting

Before the audit ends, hold a closing meeting with factory management. The aims are to:

- help the factory understand the gaps against the standard or laws;
- explain each finding and its evidence, and give the factory a chance to clarify or provide more records;
- give direction for improvement;
- get the factory's commitment to corrective action and an initial timeline.

How to do it:

- Give both praise and criticism. Say what the factory does well; do not reject everything.
- Explain the basis and severity of each finding clearly; do not just read out laws.
- For findings the factory disagrees with, record its view, but do not change or delete facts under pressure from the factory.
- Ask the factory representative to sign the findings list to confirm receipt (signing does not mean agreement).
- Do not reveal the identity of any interviewed worker in the meeting.
- Record truthfully and report to the commissioning party any threats against the auditor, holding the auditor back, or demands to change the report.

### 12.9 Corrective action and follow-up audits

#### Corrective action plan (CAP)

Client requirements vary a lot: some only audit and do not follow up; some require a corrective action plan; stricter ones require evidence of corrective action (documents, photos) on a timeline until they are satisfied, and may suspend orders if deadlines are missed. Factories should not write a plan and then do nothing; the next audit will check.

An effective corrective action plan includes:

| Column | Explanation |
|---|---|
| Finding | Copied word for word from the report |
| Root cause | Why it happened (missing system? scheduling? lack of training? cost?) |
| Corrective action | Fix the current problem at once, for example by paying overtime owed |
| Preventive action | Stop it happening again, for example by changing the scheduling process or adding staff |
| Person responsible | A named person |
| Completion date | Realistic |
| Evidence | Material that proves the action is done and effective |

Corrective action is judged by results, not just by new documents. For excessive overtime, for example, the evidence should be several consecutive months of time and payroll records after the change, not a new overtime policy.

#### Follow-up audit

- It can be on site or a document-based follow-up (desktop audit), depending on the severity of the issues and the scheme's rules.
- The follow-up auditor focuses on whether each corrective action has been carried out, and will also record any new issues.
- For corrective actions that involve workers (such as back pay, refunded deposits, returned ID documents), interview workers to confirm.

### 12.10 Limits of audits

An audit looks at a cross-section of a factory over a day or two. Some things cannot be seen, or cannot be seen accurately. Auditors, factories and clients should all understand these limits.

- **Building structural safety**: social compliance auditors are not structural engineers. They cannot spot overloaded floors, illegal extra storeys or foundation problems. Before the Rana Plaza building in Bangladesh collapsed in 2013, factories inside it had passed social compliance audits. An audit can check whether there is a building structural safety certificate and fire acceptance, and whether the use has been changed or extensions built without approval. A real structural assessment needs a specialist firm. See the [Rana Plaza case (Chinese)](/zh/cases/csr/rana-plaza).
- **Coached workers**: workers memorise standard answers, and everyone's answers are almost the same. Auditors can only detect this by asking from different angles, off-site interviews and cross-checking, and will not always catch it.
- **Two sets of books**: the factory keeps one set of time and payroll records for auditors and another, real set. Cross-checking catches a lot, but carefully made false records may not be found in a one-day audit.
- **"Performance" during the audit**: during an announced or semi-announced audit, overtime stops, dormitories are emptied, young workers are sent home, and social insurance is paid up temporarily.
- **Places you cannot see**: subcontractors, homeworkers, off-site warehouses, second-tier suppliers.
- **Workers afraid to speak**: they fear retaliation or do not trust the auditor, especially about harassment, forced labour and freedom of association.
- **Limited samples**: interviews with a few dozen people and a few months of records cannot represent the whole year and the whole workforce.
- **A good audit result does not mean a good factory**: a factory that "passes smoothly" every time is not necessarily good, and a factory that insists on keeping honest records may get a worse rating. What an audit can do is report truthfully what was seen and heard.

So audit results should be used together with other information: worker grievance and hotline data, worker voice surveys, long-term business relationships, and purchasing practices themselves (whether lead times and prices push the factory into overtime).

### 12.11 Beyond the audit

**Share audit reports to reduce duplicate audits**

- Many clients accept another client's or a third-party scheme's report in place of their own audit. The usual conditions: the report is still valid (for example, within 12 months), there are no serious issues, and the audit firm and scheme are recognised.
- Watch report ownership and sharing rights: client A being willing to accept client B's report does not mean B agrees to share it. The factory or client A should get B's permission. When sharing through Sedex or the amfori platform, the factory gives authorisation.
- SLCP is a shared industry assessment framework: the factory does one self-assessment and verification and shares the data with several clients, with the aim of replacing duplicate audits. For how schemes map to and recognise each other, see the [Social Compliance Programs at a Glance](/en/peer-programs).

**Standards are public, so factories can self-check in advance**

Most major schemes publish their standards, checklists and guidance. Factories should ask clients for the document list and key clauses, and self-check in advance using the self-assessment questionnaire ([supplier self-assessment questionnaire (SAQ) (Chinese)](/zh/templates/saq)) and audit checklist, rather than waiting for the auditor to tell them.

**Capacity building**

If the same issues are found year after year, audits alone are not solving them. Many clients and industry bodies have moved to capacity building:

- Training factories in root cause analysis (causes of excessive overtime, causes of staff turnover).
- Placing staff or third-party organisations in factories to help raise productivity, reduce overtime and improve management-worker communication.
- Helping factories set up grievance channels and worker communication mechanisms.
- Organising peer learning between factories, and industry associations promoting good practice.

Taking part in such programmes often does more to cut overtime and turnover than simply getting through audits.

**Due diligence and responsible purchasing**

EU and German supply chain due diligence laws shift the focus from "auditing factories" to "brands being responsible for risks across the whole supply chain", including looking at whether their own purchasing prices and lead times cause violations. For factories, this means clients will ask for more upstream information (second-tier suppliers, raw material origin) and more continuous data, not just an annual audit report. See the [Due Diligence Practical Guide](/en/dd-guide).

**Cost**

For how to estimate the costs of audits, corrective action and certification, and who pays, see the [Due Diligence Cost Guide](/en/cost-guide).

---

## 13. Emerging topics

**Key points**
- These topics were not part of traditional factory audits, but are now written into amfori BSCI, SMETA, RBA, SLCP and brand supplier codes of conduct, and auditors ask about them separately.
- Workplace harassment and worker privacy apply to all factories. Community and land, animal welfare and biodiversity mainly apply to certain industries (agriculture, forestry, mining, leather/down/wool, food, cosmetics).
- The thing auditors ask most: does the factory have a written policy, and do workers and nearby residents really know the complaint channels and dare to use them?
- The most common finding: only a general "code of conduct", with no specific policy, training records or complaint log.

### 13.1 Workplace violence and harassment (ILO C190)

**Why it is audited now**: ILO Convention No. 190 (adopted in 2019) is the first international labour standard specifically on violence and harassment at work. amfori BSCI, SMETA (dignity and respect) and SLCP (harassment and violence prevention) have all included it. Under Chinese law, the Law on the Protection of Women's Rights and Interests (《妇女权益保障法》), as revised in 2022, prohibits sexual harassment in Art. 23, and Art. 25 requires employers to take prevention and response measures (set up rules, name a responsible body, provide training, set up complaint channels, investigate and deal with cases promptly, protect the privacy of those involved). Art. 1010 of the Civil Code (《民法典》) sets civil liability for sexual harassment and requires organisations to take reasonable measures to prevent, receive, investigate and deal with complaints.

**What is required**

| Area | Details |
|-|-|
| Who is protected | All workers, including interns, apprentices, dispatched workers and job applicants |
| Coverage | The workplace and work-related places: commuting, dormitories, client sites, online work communication (WeChat groups, WeCom, DingTalk) |
| Gender dimension | Specifically identify and address gender-based violence and harassment, including sexual harassment |
| Policy | A specific written policy, posted in a language workers understand |
| Complaints | Channels that protect complainants, including an anonymous option; retaliation prohibited |
| Risk management | Include violence and harassment risks in the occupational health and safety risk assessment |

**How auditors check**
- Documents: a specific anti-harassment policy (not one line in the employee handbook); whether it covers dispatched workers and interns; training records and coverage; complaint log (reference numbers, outcomes, handling deadlines, confidentiality measures); records of action taken against perpetrators.
- Site: whether complaint channels are posted where workers can see them; privacy protection in dormitories, toilets and changing rooms; women workers' rest rooms and lactation rooms (where applicable).
- Interviews: first ask "If a supervisor said nasty things to you or touched you, whom would you go to?", then "In the past 12 months, have you experienced or heard of this?", and finally "Do you believe you would not face retaliation after complaining?" Women workers are best interviewed alone by a female auditor. For interview techniques, see the [interview question bank (Chinese)](/zh/templates/interview-questions).

**Red flags**
- The complaint log shows zero for years, but workers say in interviews that they were shouted at, made to stand as punishment, or touched.
- Complaints can only go to the direct supervisor.
- A supervisor controls hiring, shift scheduling and piece-work allocation, so workers depend heavily on them.
- Dormitory door locks are broken, men's and women's dormitories are not separated, or managers hold keys to women workers' dormitories.

### 13.2 Worker privacy and digital monitoring

**Why it is audited now**: smart wristbands, electronic badges, face recognition and real-time output tracking are increasingly common in factories. Some brand supplier codes of conduct already list excessive monitoring as a risk signal for forced labour and harassment. Under Chinese law, the Personal Information Protection Law (《个人信息保护法》) (in force since 2021) lists biometric data such as faces, and location tracks, as sensitive personal information; processing requires separate consent and notice of purpose and method. Image capture devices in public places must be necessary for public security and must have notice signs (check the original text on flk.npc.gov.cn for the exact articles). Arts. 1034 to 1039 of the Civil Code also cover personal information protection.

**What is required**

The factory should not require workers to wear real-time location devices (GPS wristbands, badges or ID cards with location tracking) unless all of the following are met:
1. The device is used only for occupational health and safety (for example, locating people in mines or confined spaces for emergency rescue);
2. Workers have received written notice of the purpose, how data is stored, who can see it and how long it is kept;
3. Workers have given written consent for that use, and consent is not a condition of hiring or continued employment.

::: warning Separate security monitoring from labour monitoring
Monitoring for goods security (theft, swapping) and site security (perimeter, visitors) is a normal security control. This section is about tracking workers' individual behaviour and location. The factory's policies should clearly separate the two.
:::

**How auditors check**

| Check | Document source | Red flag |
|-|-|-|
| Are wearable or smart devices with location tracking used? | Equipment list; IT purchase records | Devices in use but no notice or consent forms |
| Do CCTV cameras cover toilets, changing rooms or dormitory sleeping areas? | Site observation; camera layout plan | Cameras in private areas |
| Are workers' personal phones controlled? | Employee handbook; site observation | Phones must be handed to management and are not returned even after work |
| What is AI behaviour recognition (facial expression analysis, fatigue detection) used for? | IT system description; purchase contracts | Used for discipline or performance deductions, not purely for safety |
| How is face recognition attendance data stored, and who can see it? | Notice; data management policy | No notice, no consent, no retention period |

Interview questions: Do you have to wear a wristband or badge with tracking at work? Do you have to hand in your phone? Do you know where the cameras are?

**Red flags**
- Phones are taken and workers are also restricted from leaving the site or dormitory. This is close to a forced labour indicator.
- CCTV footage is used to deduct pay for the number or length of toilet breaks.
- Workers do not know where their face or fingerprint data is stored or what it is used for.

### 13.3 Responsible recruitment and migrant workers

**Why it is audited now**: under the ILO Protocol to the Forced Labour Convention (P029, in force in 2016), brands widely apply the "Employer Pays Principle": workers should not pay any recruitment fees to get a job. RBA and brands such as Apple require factories to do due diligence on all recruitment channels, and if workers are found to have paid fees, the fees must be repaid in full (see the RBA practical guidance on recruitment fees). Foreign workers and workers recruited from other provinces face the highest risk.

**What is required**
- Recruitment fees, medical check fees, training fees, document fees and travel costs are paid by the employer and must not be recovered from wages.
- Screen labour agents before using them and sign written contracts stating that they must not charge workers.
- Do not hold ID cards, passports or other documents; do not take deposits.
- Workers recruited across borders receive a contract in their own language before leaving their home country, and its terms match those after they start work.

**How auditors check**
- Documents: list of agents and contracts; receipts for fees paid to agents (unusually low fees often mean the agent is charging workers); any "introduction fee" or "training fee" deductions on payslips.
- Interviews: asking workers "How much did you spend before coming to work here, and to whom?" gets truer answers than "Did you pay an agent fee?" For foreign workers, also ask who holds their documents and whether the contract matches what they saw before leaving their country.

**Red flags**
- Workers recruited by the same agent have clearly lower wages or fixed deductions in their first few months.
- Workers say "a fellow villager brought me", but the factory paid a fee to the "worker leader".
- Foreign workers' passports are "kept centrally to prevent loss".

For labour dispatch ratios and equal pay for equal work, see the relevant chapters of this guide.

### 13.4 Community and land

**Why it is audited now**: the UN Guiding Principles on Business and Human Rights (UNGPs) and the EU Corporate Sustainability Due Diligence Directive (CSDDD) extend affected stakeholders to communities outside the factory walls. A factory's noise, emissions, wastewater, traffic and land use can all become audit items.

**Main impacts and checkpoints**

| Impact type | Common situations | Audit checkpoints |
|-|-|-|
| Noise and vibration | Night shifts, generators, logistics vehicles | Resident complaint records; boundary noise monitoring reports |
| Air pollution | Boiler flue gas, VOCs, dust | Boundary monitoring data; resident complaints |
| Water pollution | Direct discharge or wastewater not meeting standards | Wastewater treatment operating records; discharge monitoring |
| Land and traffic | Expansion onto farmland; trucks blocking village roads | Planning and land use permits; community communication records |
| Jobs and economy | Conflict between migrant workers and local residents | Share of local hires; community complaints |

For detailed environmental monitoring requirements, see the [environmental compliance audit guide](/en/env-guide).

A **community complaint mechanism** should:
- be published in the local language, with channels that do not only go through factory management (they can also go directly to the buyer's compliance team or an independent third party);
- give a written reply within an agreed time (30 days is common);
- keep complainants' identities confidential and prohibit retaliation;
- log and file all complaints, and report serious complaints to the buyer.

During the audit, ask management: "If nearby residents have concerns about noise or pollution, whom should they contact and how?" If the answer is "come to the factory and find us" or "call the mayor's hotline", there is no formal community complaint mechanism. For designing complaint mechanisms, see the [grievance mechanism guide](/en/grievance-guide).

**Free, prior and informed consent (FPIC)**: a requirement of the UN Declaration on the Rights of Indigenous Peoples and IFC Performance Standard 7 (IFC PS7). It applies to projects built on indigenous peoples' traditional land, to agriculture, forestry or mining there, or to projects that affect their livelihoods, culture or religious sites.

| Element | Meaning | Common problems |
|-|-|-|
| Free | No force or coercion; the community has the right to say no | "Trading" jobs or road building for consent |
| Prior | Consultation before planning and decisions | "Informing" the community only after work has started |
| Informed | Complete information in a language the community understands | Only technical documents in Chinese or English |

Check: consultation meeting minutes, lists of community representatives attending and their signatures; for land acquisition or resettlement, a resettlement action plan in line with IFC PS5; records from independent third-party witnesses (local NGOs, research institutions).

::: tip Practice in China
Chinese law has no "indigenous peoples" concept matching the Declaration on the Rights of Indigenous Peoples, but land expropriation and transfer of collective land follow legal procedures. For suppliers running agriculture, forestry or mining projects in ethnic minority areas, check: whether the transfer of collective land contract management rights, or expropriation, went through the legally required vote of the villagers' assembly or villagers' representative assembly (for the exact thresholds, see the Land Administration Law (《土地管理法》), the Rural Land Contracting Law (《农村土地承包法》) and local rules); whether traditional customary land such as winter pastures or sacred mountains is affected; and whether compensation and resettlement standards meet local rules and have actually been paid.
:::

**Red flags**
- Residents have made collective complaints but there is no record of a written reply.
- Land compensation is "still being negotiated", but construction has already started.
- Community investment (building roads, donating to schools) is used instead of consultation.

### 13.5 Human rights defenders and retaliation

**Why it is audited now**: human rights defenders are people who lawfully raise concerns about a company's impacts on human rights or the environment. They include community representatives, worker representatives, trade union organisers, labour NGOs, journalists and legal aid lawyers. The UN Declaration on Human Rights Defenders (1998) and the UNGPs require companies not to retaliate against them. Some brands (for example, the Microsoft Supplier Code of Conduct) have specific clauses, and the CSDDD also brings this into the scope of due diligence.

**What is required**
- A written policy that clearly prohibits retaliation against human rights defenders and covers people outside the factory, not just internal whistleblowers.
- A complaint mechanism open to stakeholders outside the factory.
- A commitment not to use "SLAPP suits" (abusing lawsuits to silence critics, such as suing NGOs or journalists for defamation).

**How auditors check**
- Documents: whether the factory has sued community members, worker representatives, journalists or NGOs in the past three years; whether the dates on which workers were dismissed are close to the dates of their complaints or organising activity.
- Interviews: has any co-worker been dismissed or transferred for raising issues with the government, media or NGOs?

**Red flags**

| Situation | Why it is a red flag |
|-|-|
| Workers can name specific co-workers dismissed for external complaints | Retaliation has already happened, and other workers know about it |
| A worker representative is dismissed within 6 months of starting organising activity | Strong link in timing |
| The community has made collective complaints but received no written response | Complainants may turn to external channels and the conflict may escalate |
| Management does not know what SLAPP is | No awareness of how to prevent retaliation |

### 13.6 Animal welfare

**Why it is audited now**: brands may require animal welfare assessments from any supplier whose supply chain involves animals, including livestock, aquaculture, dairy and eggs, leather/wool/down raw materials, and pharmaceutical and cosmetics companies that use animal testing. Factories with no link to animals can skip this section.

**Basic framework: the Five Freedoms**

| Freedom | Content | Audit indicators |
|-|-|-|
| Freedom from hunger and thirst | Constant access to clean water and suitable feed | Feeding records; water point coverage; body condition scores |
| Freedom from discomfort | Suitable living environment | Stocking density; bedding quality; temperature records |
| Freedom from pain, injury and disease | Prevention and prompt veterinary treatment | Frequency of vet visits; mortality rate; medication records |
| Freedom to express normal behaviour | Enough space, facilities and company of their own kind | Pen area per animal; enrichment |
| Freedom from fear and distress | Husbandry and handling that avoid mental suffering | Handler training records; limits on electric prod use |

**Common requirements by sector**
- Livestock: brands widely push to phase out sow stalls and conventional battery cages for laying hens ("cage-free egg" commitments); beak trimming, tail docking and similar procedures require pain relief or anaesthesia.
- Aquaculture: stocking density meets certification standards; effective stunning before slaughter.
- Down: live plucking and force-feeding are prohibited; RDS (Responsible Down Standard) certification or equivalent traceability documents are required.
- Wool: focus on mulesing; prefer non-mulesed wool or RWS or ZQ certified wool.
- Cosmetics: the EU has banned animal testing of cosmetics and the sale of cosmetics tested on animals (Regulation EC 1223/2009). Suppliers exporting to the EU must make sure the whole supply chain complies. Use of laboratory animals follows the 3R principle (Replacement, Reduction, Refinement).

**How auditors check**
- Documents: animal welfare policy/procedures; vet visit records; monthly mortality (above the industry benchmark requires a cause analysis); slaughter records (stunning method, operator qualifications); RDS, RWS, ASC, Certified Humane and other certificates.
- Site: stocking density, bedding and water quality; abnormal animal behaviour (stereotypic pacing and feather pecking are signs of stress); whether handlers drive animals roughly, kick or beat them; maintenance records for stunning equipment.
- Interviews: Who decides to call the vet when an animal is sick? What was last quarter's mortality rate, and where is the cause analysis? How often are handlers trained?

**Common certifications**

| Certification | Scope | Applies to |
|-|-|-|
| RDS Responsible Down Standard | Duck and goose down | Apparel, home textiles |
| RWS Responsible Wool Standard | Wool | Apparel |
| ZQ | Merino wool (non-mulesed) | Premium apparel |
| ASC Aquaculture Stewardship Council | Farmed seafood | Aquaculture |
| Certified Humane | Multiple species | North America and global |
| Global Animal Partnership | Cattle, pigs, chickens, turkeys | US market |
| RSPCA Assured | Multiple species | UK market |

**Red flags**
- Down or wool comes only with a trader's declaration and cannot be traced to the farm or slaughterhouse.
- Mortality records are exactly the same every month or never exceed the benchmark.
- The certificate scope does not cover the factory or product being supplied.

### 13.7 Biodiversity

For detailed biodiversity audit methods (screening for key biodiversity areas, the mitigation hierarchy, the TNFD framework), see the [environmental compliance audit guide](/en/env-guide). From a social compliance point of view, two points matter:

- **Land conflict**: deforestation and land conversion often involve both the land rights of indigenous peoples or communities (FPIC required, see 13.4) and encroachment on protected areas. Palm oil, soy, cocoa, timber and natural rubber are high-risk raw materials.
- **Community livelihoods**: overfishing and water pollution hurt fishers' incomes; forest degradation hurts communities that depend on forest products such as mushrooms, medicinal herbs and honey; excessive industrial groundwater extraction hurts nearby farming.

**How auditors check**: whether raw material purchases can be traced to the plantation or forest; whether plantations have land title documents and community consultation records; whether the factory's water abstraction permit matches actual water use.

**Red flags**: raw materials come from near protected areas or recently deforested areas, but no plot information can be provided; community complaints about water or land use have no handling records.

---

## 14. E-commerce platforms and new business models

**Key points**
- E-commerce platforms' social compliance requirements for suppliers vary widely and change fast. Follow the platform's current published supplier code of conduct and seller back-office notices.
- Platform penalties are often account suspension, delisting and frozen payments. They come quickly and appeals are slow, so compliance in advance is much cheaper than fixing things afterwards.
- One SMETA 4-Pillar report shared through Sedex can usually satisfy several platforms and brands at once; some platforms also accept SLCP.
- The common baseline for exports to the US is raw material traceability under the Uyghur Forced Labor Prevention Act (UFLPA).
- Many platform suppliers are small and medium factories and workshops. The most common issues are very long hours, piece-rate pay below the minimum wage, no social insurance and fire safety not up to standard.

### 14.1 How e-commerce platforms differ from traditional retailers

| Dimension | Traditional retailers/brands | E-commerce platforms |
|-|-|-|
| Supplier relationship | Long-term contracts; compliance team deals directly with factories | Seller-account model; factories often supply indirectly through traders or sellers |
| Who starts the audit | Brand commissions a third-party audit firm | Platform requires sellers or suppliers to submit audit reports themselves |
| Penalties | Corrective action notice → re-audit → downgrade or contract termination | Account suspension, delisting, frozen payments, often with no warning |
| Order profile | Stable styles, large seasonal batches | Huge numbers of SKUs, small batches, very short lead times |
| Transparency of requirements | Supplier code is public and requirements are clear | Some platforms do not publish requirements, or change them often |
| Factory size | Mainly large and medium factories | Many small and medium factories, family workshops and subcontracting sites |
| Source of external pressure | Brand reputation, NGOs | US UFLPA and Customs; EU Forced Labour Regulation and Digital Services Act |

### 14.2 Requirements of the main platforms

The table shows the situation at the time of writing. Platform policies change quickly; confirm with the platform or client before accepting orders (to verify).

| Platform | Audits usually accepted | Key points |
|-|-|-|
| Amazon | Its own audit standard or equivalent standards (SMETA 4-Pillar, SA8000, amfori BSCI, etc.); the audit firm must be recognised by Amazon | Different requirements for direct suppliers (Vendor) and third-party sellers (Seller); sellers in high-risk categories must submit audit reports in the back office; direct suppliers must provide traceability documents for cotton and other raw materials |
| Shein | SMETA 4-Pillar, shared through Sedex | New suppliers complete an initial audit before onboarding; suppliers are managed by tier, and non-compliant ones may drop to zero orders; cotton origin information required; products must comply with REACH |
| Temu | Third-party social audits not yet generally required (to verify) | Under the fully managed model, factories are mostly unaware of the platform's compliance requirements; designated by the EU as a very large online platform |
| Zalando | SMETA 4-Pillar or SLCP | Directly subject to EU due diligence laws; partners must update compliance status regularly |
| ASOS | SMETA 4-Pillar | Linked to the UK Modern Slavery Act; high-risk factories may have to complete a modern slavery risk questionnaire and undergo extra investigation |

::: warning How platform penalties work
Platforms monitor compliance status continuously through their systems. Once triggered, they may directly suspend or close the account, delist products, freeze payments or put the supplier on a restricted list. Manual appeals usually take several weeks or more. For a small factory that depends entirely on one platform, this loss can be fatal.
:::

### 14.3 Small factories supplying platforms: what auditors focus on

The platforms' fast-response model (shipping in 7–14 days, many new styles every day) passes pressure straight to small and medium factories. When auditing these factories, focus on:

- **Working hours**: actual hours during rush periods. Small workshops often have no time-recording system, so cross-check using shipment records, courier pickup times, electricity bills and access control data.
- **Piece-rate wages**: when paid by the piece, workers' earnings within legal standard hours must not fall below the local minimum wage (as published by the local human resources and social security bureau), and overtime must be paid at the legal overtime rates.
- **Social insurance and contracts**: workshop workers often have no contract and no social insurance.
- **Subcontracting**: whether orders have been passed on to family workshops or other undeclared factories. Compare capacity with shipments; if capacity is clearly not enough, you can generally conclude there is subcontracting.
- **Fire safety and "three-in-one" buildings**: whether production, storage and accommodation are in the same building.
- **Child labour and summer workers**: the risk is highest when the fast-response peak season overlaps with school holidays.

Factories should declare to clients all sites that actually produce for the platform (including subcontracting sites). For managing subcontracting and outsourcing, see the relevant chapters of this guide and the [due diligence guide](/en/dd-guide).

### 14.4 UFLPA and raw material traceability

UFLPA (in force since June 2022) provides that goods made wholly or partly in Xinjiang, or by companies on the US government's Entity List, are presumed to be made with forced labour and are banned from import, unless the importer can rebut this with clear and convincing evidence. This applies to goods exported to the US through any platform.

- **Cotton**: trace to the spinning mill and further upstream, and keep proof of origin.
- **Polysilicon**: solar and electronic products must prove the origin of polysilicon raw material.
- **Other priority products**: tomato products, aluminium, PVC, seafood, etc. Follow the latest priority sectors published by US Customs and Border Protection (to verify).

What to do: sign origin declarations with main raw material suppliers, and keep purchase contracts, invoices, logistics documents and batch links as part of routine compliance files.

The US has ended the de minimis duty-free entry for low-value parcels. Platform sellers and factories that relied on direct small-parcel shipping to the US now face higher risk of customs inspection and detention (actual enforcement to verify).

### 14.5 How factories should respond

| Client type | Priority | Recommendation |
|-|-|-|
| Amazon direct supply | Highest | Complete an audit the platform recognises (SMETA 4-Pillar is usually accepted as equivalent) and choose an audit firm the platform recognises |
| Shein core supplier | High | Complete SMETA 4-Pillar and share it on Sedex; support cotton traceability |
| Zalando / ASOS | High | SMETA 4-Pillar shared through Sedex, or SLCP (Zalando) shared through an Accredited Host; follow EU legislative developments |
| Amazon third-party seller (high-risk categories) | Medium-high | Complete SMETA or an equivalent audit, and keep the report for checks |
| Temu fully managed | Medium | Few requirements for now, but build basic compliance files (contracts, time records, wages, social insurance, fire safety) |

- **One report, many uses**: a SMETA report shared with several clients on Sedex is usually valid for about two years (follow client requirements). Doing SLCP as well covers brands that accept SLCP data; see [SLCP report quality check](/en/slcp-qc).
- **Know your costs**: platform factory prices are very low, leaving little room to absorb compliance costs. Assess compliance costs before accepting orders. Do not absorb them by cutting wages and working excessive overtime; this is exactly what audits find most easily.
- **Watch for brand conflicts**: some international brands do not want their suppliers to also supply certain platforms. Check existing clients' contract terms before accepting orders.
- **Follow legislation**: the EU Forced Labour Regulation is expected to apply from late 2027; the timing of the EU CSDDD has been postponed and it is being revised (to verify). Once these laws take effect, platform requirements for supply chain due diligence will move closer to those of traditional brands.

## 15. Questions to ask

### 15.1 Questions the factory asks itself

- If we pick any month at random, do our attendance records, payroll and bank wage-payment records match?
- Does any worker do more overtime than the legal limit? How do we know?
- Do all workers (including those on probation, temporary workers and labour dispatch workers) have social insurance?
- Are young workers registered, given health checks, and kept away from prohibited work?
- Are fire exits and escape routes clear right now? When was the last drill?
- Who do workers go to when they have a problem? What was the last grievance? How was it handled?
- For the findings from the last audit, have the root causes really been removed?

### 15.2 Questions the buyer asks the factory

- What type was your most recent audit, and which firm did it? Can I see the report and the corrective action records?
- Do you subcontract or send work out for processing? Where is the list?
- How do you control working hours in peak season?
- How are wages calculated? How are overtime pay and piece-rate wages worked out?

### 15.3 Questions the buyer asks itself

- Are our delivery dates, prices and order changes forcing the factory into excessive overtime?
- Do we look only at the audit rating, and not at the findings and corrective actions?
- For risks an audit cannot see (building safety, subcontracting, recruitment agencies), do we have other sources of information?

### 15.4 Questions the auditor asks the factory

- Show me the original attendance and payroll records for the last 12 months, and the matching bank transfer records.
- Does the output shown in production and shipping records match the hours shown in attendance records?
- Which jobs need occupational disease health checks? Where are the list and the reports?
- I will choose the workers to interview at random, and interview them where no managers are present.

## 16. Red flags summary

The tables below collect the red flags from each chapter. One flag does not mean there is a serious violation, but each one should lead to deeper checking. When several appear together, the auditor should report to the client at once and follow the client's or scheme's escalation procedure.

### Documents

| Signal | What it may mean | Next step |
|---|---|---|
| All workers' wages are almost identical, with no differences in allowances or deductions | The payroll was made to meet the minimum standard; it is not the real payment record | Compare attendance and payroll; ask workers what they actually take home; ask workers to show their own payslips or bank statements |
| Attendance records clearly do not match daily production reports, shipments or energy data | Hidden overtime, double attendance records, or outsourced work | Cross-check attendance, daily production reports, power and generator records, and gate records for the same dates |
| Attendance is perfectly uniform: everyone clocks in and out at the same time every day, and no one is ever late | Records were made up after the fact | Check raw clock-in data or device exports; compare with roll-call sheets, duty rosters and late-night meal records |
| Labour contracts have blank clauses, or workers do not get their own copy | Contracts are taken back after signing, signed later, or filled in falsely | Sample the contract files; ask workers whether they hold a contract and when they signed it |
| Records of recruitment agency fees or charges, or deductions when workers join | Workers pay recruitment fees, which may lead to debt bondage | Check contracts and payment records with agencies and labour dispatch agencies; ask new workers what joining cost them |
| Resigning needs more than 30 days' notice, or a penalty payment, or wages are held back | Freedom to resign is restricted; a forced labour risk | Review the employee handbook and contract terms; check the final month's wage settlement of workers who left |
| Social insurance records are incomplete, or large back-payments were made shortly before the audit | Workers were not insured for a long time, or the contribution base was under-reported | Check social insurance payment lists and social insurance office records; compare the number insured month by month |
| The name, address or business scope on the business licence does not match reality | Wrong site audited, a "model factory", or operating without a licence | Check for branch factories or a "factory within a factory"; report to the client |
| Registered capital or order volume clearly does not match the number of workers or equipment | A "model factory", or undisclosed outsourcing | Calculate capacity and compare with shipping records; check material flows and outsourcing records |
| Dispatch workers are more than 10% of the workforce, or are used in core production jobs | Breaks the Interim Provisions on Labour Dispatch (《劳务派遣暂行规定》); risk of unequal pay for equal work | Check dispatch agreements, number of dispatch workers, their jobs, and wage comparisons |
| Zero grievances in a year, or the grievance log only has minor matters | Workers do not trust the grievance channel, or it does not exist | Ask workers what they know about the channel and whether they trust it; check where the suggestion box is and who holds the key |
| All documents were recently printed at the same time, with the same handwriting on signatures | Records were made up in bulk before the audit | Ask to see original records and electronic systems; ask how the records were produced |

### On site

| Signal | What it may mean | Next step |
|---|---|---|
| Dormitory or factory gates are locked outside emergencies, and workers cannot leave freely | Restriction of freedom of movement | Check gate access at different times; ask workers about rules for going in and out |
| Management keeps workers' ID cards or passports | Holding identity documents; forced labour | Interview workers; check document custody records and confirm workers can get them back at any time |
| Workers must pay deposits for tools, uniforms or dormitories | Bondage through deposits; forced labour | Check notice boards, deposit ledgers and payroll deductions |
| Workers cannot be interviewed alone; managers refuse to leave | Hiding problems; workers may be under pressure | Insist on the independent interview procedure; change location or interview off-site; record it as non-cooperation |
| Dense CCTV in dormitories or production areas, with no notice to workers | Watching workers and suppressing expression | Observe on site; check the CCTV management policy and notices |
| Workers look very young, or leave or hide when they see the auditor | Child labour, or young workers not registered | Check ID documents and personnel files on the spot; if needed, verify the ID number |
| People sleeping in dormitories during working hours, or many empty workstations | Overtime through the night before | Interview these workers and their co-workers; check the previous day's attendance and production records |
| Late-night meals, overtime meals, or people eating in the canteen on rest days | Night or rest-day production | Check canteen purchasing and meal records against attendance |
| Semi-finished goods, packaging or labels from other factories; heavy truck traffic | Outsourcing or contract manufacturing for others | Ask where they come from; check outsourcing records and warehouse in/out slips |
| Emergency exits locked, passages blocked, fire extinguishers missing | Fire safety management has failed; may endanger lives | Require correction on the spot and record it; report serious cases to the client at once |
| Extra floors added without approval, change of building use, or visible cracks in walls or floors | Structural safety risk | Ask for structural safety certificates and fire safety acceptance; advise an assessment by a qualified body and report at once |
| Some areas are closed to the auditor for "confidentiality" | Hiding workers, unsafe conditions or outsourcing | Ask for the reason and the customer agreement; note any area you could not enter in the report |

### Interviews

| Signal | What it may mean | Next step |
|---|---|---|
| Workers give almost identical answers, in words that sound memorised | Workers were coached beforehand | Ask from different angles with open questions; interview off-site; verify with documents |
| Workers cannot explain how their wages are calculated or what was deducted | Wages are not transparent; there may be improper deductions | Go through the worker's payslip item by item with them |
| Workers cannot leave without penalty, or say "I can't quit" | Restriction of freedom to resign | Check the resignation process and the wage settlement of workers who left |
| Workers paid introduction fees, deposits or training fees to get the job | Recruitment fees and debt bondage | Ask how much and to whom; check agency contracts |
| Workers cannot keep their own documents | Holding identity documents | Verify how documents are kept and how workers get them back |
| Workers do not know the grievance channel, or fear retaliation and will not use it | The grievance mechanism does not work | Check grievance records; confirm the non-retaliation commitment; recommend improvements to the channel |
| Workers say overtime is "voluntary", but also say that without overtime they get deductions, fines or worse jobs | Overtime is not truly voluntary, or basic wages are too low | Check overtime requests and records of overtime refusals; compare basic wages with local living costs |
| Workers mention "two sets of time cards" or "someone teaches us what to say during audits" | Double records; audit fraud | Look for original records; interview more workers from different departments to confirm |
| Start/finish times and rest days described by workers do not match the records | Records are false | Interview a larger sample; verify with production and energy records |
| Workers mention verbal abuse, physical punishment, harassment, or being required to take pregnancy tests | Discrimination, harassment, or disciplinary violations | Hold separate in-depth interviews; check health check items and complaint records; protect sources |

### Management

| Signal | What it may mean | Next step |
|---|---|---|
| The auditor is refused entry or kept waiting; during an unannounced audit no one in charge can be found | The site needs time to "tidy up" | Record the waiting time and what happened; after entry, first walk through crowded workshops and dormitories |
| Refusal to provide documents, or to allow copies or photos | Documents are false or missing | Record what was refused; report non-cooperation to the client |
| Threats to the auditor, demands to change the report, or stopping the auditor from leaving | Serious non-cooperation; there may be major problems | Make sure you are physically safe; record the facts and report to the client at once |
| Management says "we never do overtime" or "we don't outsource", but orders are full and turnover is high | Hidden overtime or outsourcing | Ask non-production staff such as electricians, warehouse keepers and canteen staff; check capacity |
| The risk assessment shows only low risks, and internal audits find nothing | The management system exists only on paper | Ask about the assessment method; compare with past audit findings |
| The same problems come back in audit after audit | Corrective actions are only on the surface; root causes were not found | Check past corrective action plans and evidence; require a root cause analysis |
| Factory rules include fines, or were not consulted on or posted | Disciplinary violations; the rules are not lawful | Check rule versions, evidence of consultation and posting, and payroll deductions |
| The outsourcing list is empty, or the factory refuses to disclose it | Unauthorised outsourcing | Compare shipment volume with capacity; check where materials go |
| The legal register and policies cite repealed laws | No one has maintained legal compliance for a long time | Require the legal register to be updated and an owner to be named |

---

## 17. Checklist

Filter by your role. Your ticks are saved only in this browser.

<ClientOnly><ExitChecklist lang="en" store-key="scdd-csr-en" :items="csrItems('en')" :phases="CSR_PHASES.en" :roles="CSR_ROLES.en" /></ClientOnly>

## Appendix Laws and reference links

Links are to official websites. For legal texts, the current version published in the National People's Congress "National Database of Laws and Regulations" applies. For local regulations (wage payment regulations, minimum wage, high-temperature allowance, etc.), check the latest version on the website of the local people's congress or human resources and social security bureau.

### Chinese laws and regulations

| Name | Current version | Link |
|-|-|-|
| National Database of Laws and Regulations | — | https://flk.npc.gov.cn/ |
| State Council Policy Documents Library | — | https://www.gov.cn/zhengce/ |
| Labour Contract Law (《劳动合同法》) | Amended 2012 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MDhiZmNlNDBjZjY |
| Social Insurance Law (《社会保险法》) | Amended 2018 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MDljMThhNDBkMzY |
| Interim Provisions on Labour Dispatch (《劳务派遣暂行规定》) (MOHRSS Order No. 22) | In force 2014 | https://www.mohrss.gov.cn/SYrlzyhshbzb/zcfg/gfxwj/ldgx/201401/t20140126_123501.html |
| Regulations on Ensuring Payment of Wages to Migrant Workers (《保障农民工工资支付条例》) | In force 2020 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE3MmE2NTdlZjAxNzJiYmM5OTZhNTBjYjU |
| Trade Union Law (《工会法》) | Amended 2022 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE4NTlhOGQ4MDAxODVhZDRjNmNhNjAwMjA |
| Law on the Protection of Women's Rights and Interests (《妇女权益保障法》) | Revised 2022 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE4NTlhOGQ4MDAxODVhOGZiYTkyMTAwMmI |
| Special Provisions on Labour Protection of Female Employees (《女职工劳动保护特别规定》) (State Council Order No. 619) | In force 2012 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MGE0YTVkNDBiNGU |
| Law on the Protection of Minors (《未成年人保护法》) | Revised 2020 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE3MmE2NTdlZjAxNzJiYmQ0ZDU0YTBjZWU |
| Population and Family Planning Law (《人口与计划生育法》) | Amended 2021 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE3ZjE3YTI0MjAxN2YyNWIwNjU5MzA5YjU |
| Civil Code (《民法典》) (sexual harassment and personal information protection provisions) | In force 2021 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE3MmE2NTdlZjAxNzJiYjVmMTYyMDBjNTU |
| Personal Information Protection Law (《个人信息保护法》) | In force 2021 | https://flk.npc.gov.cn/ (search for the law's name) |
| Measures on National Holidays and Commemorative Days (《全国年节及纪念日放假办法》) | Revised 2024; from 2025, 13 days of public holidays for all citizens | https://www.gov.cn/zhengce/ (search for the name) |
| Work Safety Law (《安全生产法》) | Amended 2021 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE3NmQ5OTI5ZDAxNzZlMmE3OWIwNTE1YTI |
| Law on the Prevention and Control of Occupational Diseases (《职业病防治法》) | Amended 2018 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MGIyNGVhNDBkMGM |
| Fire Protection Law (《消防法》) | Amended 2021 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE3NmQ5OTI5ZDAxNzZlMjg3NDI1MTI4YjA |
| Special Equipment Safety Law (《特种设备安全法》) | In force 2013 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MGI4YTE2NDBjZGY |
| Regulations on the Safety Management of Hazardous Chemicals (《危险化学品安全管理条例》) (State Council Order No. 645) | Revised 2013 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MGEzNzM5NDBiMzQ |
| Food Safety Law (《食品安全法》) | Amended 2021 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MGJkMzg3NDBkYzE |
| Environmental Protection Law (《环境保护法》) | Revised 2014 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MGMxMGZlNDBkZGE |
| Environmental Protection Tax Law (《环境保护税法》) | In force 2018 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MGNhNDhjNDBkZjE |
| Law on the Prevention and Control of Atmospheric Pollution (《大气污染防治法》) | Amended 2018 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MGMwZmVhNDBkYzU |
| Law on the Prevention and Control of Water Pollution (《水污染防治法》) | Amended 2017 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MGMwMTQ1NDBkYjQ |
| Law on the Prevention and Control of Environmental Pollution by Solid Waste (《固体废物污染环境防治法》) | Revised 2020 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE3MmE2NTdlZjAxNzJiYjQwODgwMzBjZDg |
| Law on the Prevention and Control of Noise Pollution (《噪声污染防治法》) | Adopted 2021 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE3ZmQ1MGZkMDAxN2ZkZDEzMzMyZjAwMGQ |
| Energy Conservation Law (《节约能源法》) | Amended 2018 | https://flk.npc.gov.cn/detail2.html?ZmY4MDgwODE2ZjNjYmIzYzAxNmY0MDliNWYwNDBkMjE |

Government authority websites:

| Authority | Main content | Link |
|-|-|-|
| Ministry of Human Resources and Social Security | Employment, wages, social insurance policy | https://www.mohrss.gov.cn/ |
| Ministry of Emergency Management | Work safety, fire safety, personal protective equipment | https://www.mem.gov.cn/ |
| National Health Commission | Occupational health, occupational disease | https://www.nhc.gov.cn/ |
| Ministry of Ecology and Environment | Environmental regulations and standards | https://www.mee.gov.cn/ |
| National Citizen Identity Information Center | Identity verification | http://www.nciic.com.cn/ |
| National Bureau of Statistics | Statistical data and standards | https://www.stats.gov.cn/ |

### International conventions and standards

| Name | Description | Link |
|-|-|-|
| ILO NORMLEX | Full texts and ratification status of international labour conventions (including C190, P029) | https://normlex.ilo.org/ |
| UN Global Compact | Ten Principles | https://unglobalcompact.org/ |
| ISO 26000:2010 | Guidance on social responsibility | https://www.iso.org/iso-26000-social-responsibility.html |
| ISO 45001:2018 | Occupational health and safety management systems (replaces OHSAS 18001) | https://www.iso.org/iso-45001-occupational-health-and-safety.html |
| GRI Standards | Sustainability reporting | https://www.globalreporting.org/standards/ |
| ETI Base Code | Labour standards basis for SMETA | https://www.ethicaltrade.org/eti-base-code |
| FLA Workplace Code of Conduct and Compliance Benchmarks (Simplified Chinese) | Fair Labor Association | https://www.fairlabor.org/wp-content/uploads/2022/04/fla_workplace_compliance_benchmarks_simplified_chinese.pdf |
| Global Living Wage Coalition (Anker Methodology) | Living wage benchmarks | https://www.globallivingwage.org/ |
| Asia Floor Wage Alliance | Asia floor wage | https://asia.floorwage.org/ |

### Audit schemes and platforms

| Name | Description | Link |
|-|-|-|
| SA8000 (SAI) | Social Accountability International | https://sa-intl.org/programs/sa8000/ |
| SAAS | Accreditation body for SA8000 certification bodies | https://saasaccreditation.org/ |
| amfori BSCI | Formerly BSCI | https://www.amfori.org/en/solutions/amfori-bsci |
| RBA Code of Conduct | Formerly EICC | https://www.responsiblebusiness.org/standards/ |
| Sedex / SMETA | Audit methodology and data-sharing platform | https://www.sedex.com/solutions/smeta-audit/ |
| SLCP | Social & Labor Convergence Program | https://slconvergence.org/ |
| ICS | Social audit scheme of French retailers | https://ics-asso.org/ (to verify) |
| Consumer Goods Forum SSCI | Formerly GSCP; benchmark recognition of audit schemes | https://www.theconsumergoodsforum.com/social-sustainability/ |
| BRCGS | Formerly BRC; food and consumer products standards | https://www.brcgs.com |

Related resources on this site: [Due diligence guide](/en/dd-guide), [Environmental compliance audit guide](/en/env-guide), [Grievance mechanism guide](/en/grievance-guide), [Comparison of peer audit programs](/en/peer-programs), [Glossary](/en/glossary).

---

## Templates for this guide

::: tip Ready-to-use templates
These templates match the content of this guide and can be used directly in social compliance audit work:

|Template|Use in this guide|
|-|-|
|[Supplier Code of Conduct (SCoC) §1 Labour rights clauses (Chinese)](/zh/templates/supplier-code)|Supplier onboarding; contract annex|
|[Supplier Self-Assessment Questionnaire Section B (Labour and CSR) (Chinese)](/zh/templates/saq)|Annual supplier assessment|
|[Pre-audit document request list Part 1 (CSR) (Chinese)](/zh/templates/audit-checklist)|Send 30 days before the on-site audit|
|[Interview question bank: confidential worker interviews / CSR management interviews / forced labour focus (Chinese)](/zh/templates/interview-questions)|On the day of the on-site audit|
|[Corrective action plan (CAP) (Chinese)](/zh/templates/forms#表单三-整改行动计划-cap)|Corrective action on findings after the audit|
:::

---

## Using AI to generate tailored CSR documents

::: tip 🤖 AI prompt quick start
Paste the prompts below into Claude, ChatGPT or another AI to quickly generate CSR compliance documents adapted to your factory. Use **\[DD Tools → AI Template Generator]** to insert your organisation's details automatically.

**Generate a labour SAQ:**

```
You are a senior supply chain CSR auditor. Generate a labour compliance self-assessment questionnaire (SAQ) for a [industry] factory,
covering: working hours and rest days, wages and benefits, child labour and forced labour, freedom of association, occupational health and safety.
For each question include: applicable standard (SA8000/SMETA/ILO convention number), required evidence documents, and a 0-1-2 scoring scale.
Output: Markdown table, in English.
```

**Generate a worker interview question bank:**

```
Generate a confidential worker interview question bank for an on-site audit of a [industry] factory.
Requirements: mainly open questions; cover working hours/wages/safety/grievance channels/accommodation.
Mark each sensitive question with a [Sensitive] tag, and add tips for the interviewer on how to handle it.
Avoid leading questions. Output: annotated numbered list, in English.
```

**Generate a corrective action plan (CAP):**

```
Generate a corrective action plan template for the following audit finding: [paste finding description].
Structure: root cause analysis (5 Whys) → immediate corrective action (7 days) → systemic corrective action (90 days) → preventive measures → evidence required for completion.
```

📖 Full prompt library and advanced tips → [Using AI to generate tailored compliance documents](/en/ai-prompts)
:::
