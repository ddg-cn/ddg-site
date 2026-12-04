---
title: Supply Chain Due Diligence Practical Guide
description: "A practical supply chain due diligence handbook organised around the OECD six steps: why to do it, what to do and how to do it, with tools, templates and checklists"
outline: [2, 3]
---

<script setup>
import ExitChecklist from '../components/ExitChecklist.vue'
import { DD_PHASES, DD_ROLES, ddItems } from '../components/dd/checklist.js'
</script>

<style>
.dd-m { background: var(--vp-c-brand-soft); border-left: 3px solid var(--vp-c-brand-1); padding: 1px 6px; border-radius: 3px; }
.dd-o { background: var(--vp-c-default-soft); border-left: 3px solid var(--vp-c-text-3); padding: 1px 6px; border-radius: 3px; }
</style>

# Supply Chain Due Diligence Practical Guide

**Find the harm to people and the environment in your supply chain. Prevent it, reduce it, put it right, and be able to show evidence of what you did.**

*November 2026 edition. For: buyers (brands, importers, trading companies), factories (owners, HR, EHS, compliance), and auditors and verifiers. The focus is small and medium-sized manufacturers.*

::: tip How to use this guide
- **Short on time?** Read "Key points" and "The six steps on one page", then go to the step you are working on.
- **Just starting to build a system?** Read Chapters 1, 4 and 5, then use the checklist in Chapter 13.
- **Buyer who needs to score suppliers?** Chapter 5 and Appendix A (minerals).
- **Factory preparing for an audit or questionnaire?** Chapters 4 and 6, and "What auditors will ask" in Chapter 12.
- **Need to fix problems found in an audit?** Chapters 6 and 7.
- **Harm has already happened, or you need to end the relationship?** Chapter 9, plus [Grievance Mechanisms](/en/grievance-guide) and the [Responsible Exit Guide](/en/exit-guide).
- **Need to write a report or answer a customer questionnaire?** Chapter 8.
:::

---

## Key points

1. **Due diligence is not one audit. It is a cycle.** An audit is only one way to verify, inside step ③.
2. **Set priorities by severity. Do not aim for zero risk.** Deal first with the most severe harms and those hardest to reverse. Not covering everything is not failure. Not knowing where your risks are is.
3. **Today it reaches you by three routes: customers, foreign laws and Chinese law.** For most Chinese factories the first consequence is not a fine. It is lost orders.
4. **Publish version 1.0 first, then improve it.** Your policy and supplier code of conduct should have a first version within 30 days. Delaying information collection to get the wording perfect is the most common mistake.
5. **Evidence matters more than promises.** Every step must leave a record of what you did, why, and what the result was.
6. **A failed corrective action does not mean immediate exit.** Cutting orders suddenly often makes workers pay the price. An exit needs a notice period, records and remediation.
7. **Say clearly what you identified, not just "we carried out an assessment".** Only a report that stands up to questions counts.

### The six steps on one page

```mermaid
flowchart LR
  S1["① Policy and management system"] --> S2["② Identify and assess"]
  S2 --> S3["③ Cease, prevent, mitigate"]
  S3 --> S4["④ Track effectiveness"]
  S4 --> S5["⑤ Communicate"]
  S5 --> S2
  S3 -.-> S6["⑥ Remediation"]
  S6 -.-> S4
```

| Step | Chapter in this guide | What the buyer does | What the factory does | Deliverables (evidence) |
|-|-|-|-|-|
| ① Policy and management system | Chapter 4 | Publish a due diligence policy and supplier code of conduct; name responsible people | Have its own policy; pass requirements upstream | Policy, code of conduct, RACI matrix |
| ② Identify and assess | Chapter 5 | Map the supply chain; give suppliers a risk score | Map its own materials and subcontracting | Supply chain map, risk scoring sheet |
| ③ Cease, prevent, mitigate | Chapter 6 | Commission verification; push corrective action | Prepare for audits; carry out corrective action | Audit report, CAP |
| ④ Track effectiveness | Chapter 7 | Track CAPs and KPIs | Prove corrective action works | KPI sheet, follow-up records |
| ⑤ Communicate | Chapter 8 | Annual disclosure; answer enquiries | Answer customer questionnaires, CMRT | Report, questionnaire answers |
| ⑥ Remediation | Chapter 9 | Take part in remediation; responsible exit | Run a grievance channel; compensate and correct | Grievance records, remediation records |

---

## 1. What due diligence is (and what it is not)

### 1.1 The name

Chinese texts use two terms for "due diligence". The common one, 尽职调查, is also used for financial due diligence in mergers and acquisitions, so the two are easily confused. The Chinese edition of this series uses 尽责管理 ("responsible management"), because due diligence is not a one-off investigation but a set of management practices that run continuously. Both terms appear in customer questionnaires and in Chinese translations of laws, and they mean the same thing.

### 1.2 What it is

The UN Guiding Principles on Business and Human Rights (UNGPs, 2011) and the OECD Due Diligence Guidance for Responsible Business Conduct (2018) give the common definition: a company identifies **actual and potential adverse impacts** in its own operations and business relationships, ceases, prevents and mitigates them, tracks the results, and explains how it addresses them. Where it has caused harm, it provides or cooperates in remediation.

Three key ideas:

- **Risk to people and the environment**, not risk to the company itself. The two often overlap, but the starting point is different.
- **Risk-based**: set priorities by severity (scale, scope, whether it can be reversed) and likelihood.
- **Ongoing**: business changes, new suppliers and new laws all change the risk picture.

### 1.3 What it is not

| Common misunderstanding | Reality |
|-|-|
| Due diligence = social compliance audit | An audit is one way to verify in step ③. It cannot replace policy, risk assessment, corrective action tracking and remediation |
| Due diligence = business continuity management (BCM) | BCM protects the company's own operations; due diligence looks at impacts on workers, communities and the environment. The two meet at "changing suppliers"; see the [landscape map](/en/ddg) |
| If you do it, there can be no problems | Standards require reasonable effort and evidence, not zero risk |
| Only big brands need it | Obligations pass down through contracts and questionnaires to small factories |
| You should cut orders as soon as you find a problem | Exit is a last resort, and must itself be responsible; see Chapter 9 |

### 1.4 What this guide covers

This guide is the "general part" of the whole series: it explains how to do the six steps. For the specific audit points on each topic (labour, environment, safety, intellectual property, business ethics and finance, minerals), see the [topic guides](/en/start#six-topic-guides). In-depth material on mineral traceability is in Appendix A.

---

## 2. Why: what happened when things went wrong

### 2.1 Some costs

The site's [case library (Chinese)](/zh/cases/) collects real supply chain failures. What they have in common: there were early warning signs, but nobody treated the risk as their own problem.

| Event | What happened | Cost | Where due diligence could have caught it |
|-|-|-|-|
| [Rana Plaza building collapse (Chinese)](/zh/cases/csr/rana-plaza) (Bangladesh, 2013) | Cracks were found the day before; workers were still told to return to work | 1,134 dead, more than 2,500 injured | ② Identify: social auditors had no structural safety competence; the risk was outside audit scope |
| [Foxconn worker suicides (Chinese)](/zh/cases/csr/foxconn-apple) (Shenzhen, 2010) | Long hours, military-style management | 18 falls from buildings, 14 deaths; long-term reputational pressure on the brand | ③ Verify: working hours issues came up again and again in audits but were never fixed at the root |
| [Siemens global bribery (Chinese)](/zh/cases/ethics/siemens) (2008) | Systematic bribery through "consultant fees" | Settlements totalling USD 1.6 billion | ① Policy and ② third-party assessment |
| [Target data breach (Chinese)](/zh/cases/security/target-hvac) (2013) | Hackers got in using the credentials of an HVAC supplier | Direct settlement costs of USD 148.5 million | ② Supplier security assessment |
| [NotPetya (Chinese)](/zh/cases/security/notpetya) (2017) | Spread through an update to accounting software | Maersk lost about USD 300 million | ② Software supply chain risk |

### 2.2 What this means for Chinese factories

- **Orders**: customers' supplier approval, annual evaluations and audit results directly affect orders.
- **Customs clearance**: the US UFLPA and Withhold Release Orders, and the EU Forced Labour Regulation, mean problem goods can be held at the port. Importers pass the losses back to you.
- **Legal liability**: unpaid wages, unpaid social insurance, environmental violations and safety accidents bring administrative and even criminal liability under Chinese law, whatever customers require.
- **Finance and insurance**: banks and insurers increasingly ask for ESG information.

### 2.3 If you do nothing

| What you do not do | The usual result |
|-|-|
| No policy and no responsible person | You cannot answer the first page of a questionnaire and are listed as a high-risk supplier |
| Do not map the supply chain | When problems happen upstream, you cannot prove you are clean; when goods are held, you cannot show evidence of material origin |
| Audit only, no follow-up | The same problems appear every year, and you pay for audits every year |
| Keep no records | What you did counts as not done |
| No grievance channel | Small disputes become collective incidents, labour arbitration or media exposure |
| Cut orders suddenly | Workers lose jobs and wages, the buyer's reputation suffers, and under laws such as CSDDD it may also breach obligations |

---

## 3. The rules that apply

### 3.1 First, know four documents

| Document | Type | Why it matters |
|-|-|-|
| UN Guiding Principles on Business and Human Rights (UNGPs, 2011) | International soft law | The source of all later laws and standards |
| OECD Due Diligence Guidance for Responsible Business Conduct (2018) | International soft law | Where the six steps come from; the backbone of this guide |
| OECD Due Diligence Guidance for Responsible Supply Chains of Minerals (third edition) | International soft law | Five-step framework for mineral traceability; the basis of RMAP and CMRT |
| Your customer's supplier code of conduct | Contract | The most direct obligation on you |

### 3.2 Foreign laws that reach Chinese suppliers through buyers

| Law | Who it applies to | Practical effect on suppliers |
|-|-|-|
| German Supply Chain Due Diligence Act (LkSG) | Companies with a certain number of employees in Germany | Buyers ask for risk analysis information, signed codes of conduct, grievance channels |
| EU Corporate Sustainability Due Diligence Directive (CSDDD) | Large EU and non-EU companies above the thresholds (see 3.5) | Contract clauses, corrective action plans, cooperation with verification |
| EU Batteries Regulation (2023/1542) | Batteries placed on the EU market | Raw material due diligence, carbon footprint; see the [EU Batteries Regulation practical guide (Chinese)](/zh/eubr-dd-guide) |
| EU Deforestation Regulation (EUDR) | Cattle, cocoa, coffee, oil palm, rubber, soya, wood and products made from them | Geolocation and evidence of legality |
| EU Forced Labour Regulation | All products placed on the EU market | Products may be banned from the market |
| US UFLPA and Withhold Release Orders | Goods imported into the US | Must prove no forced labour, or goods are held |

### 3.3 Chinese law: the baseline

Whatever customers require, these Chinese laws are the baseline in their own right: the Labour Law, the Labour Contract Law, social insurance and the housing provident fund, the Work Safety Law, the Law on the Prevention and Control of Occupational Diseases, environmental protection and pollutant discharge permits, the Anti-Unfair Competition Law (commercial bribery), the Data Security Law, the Personal Information Protection Law, and provisions of the Criminal Law such as the crime of refusing to pay labour remuneration. Each topic guide has a map of the laws for its topic.

### 3.4 Customer standards and audit programmes

SMETA, amfori BSCI, RBA, SA8000, SLCP, EcoVadis, RMAP and others are tools that turn the requirements above into checklist items. For a comparison of their scope and audit volumes, see [Main social compliance audit programmes at a glance](/en/peer-programs).

### 3.5 Latest status of CSDDD

::: warning To be verified
In 2026 the EU adopted the "Omnibus I" amending directive ((EU) 2026/470, in force on 18 March 2026). According to secondary sources: the deadline for member states to transpose it is 26 July 2028, and it applies from July 2029; the thresholds have been raised sharply; the obligation to "terminate the relationship as a last resort" has been removed, leaving only "suspension" and a strengthened prevention/corrective action plan. Sections 3.5.1–3.5.3 below keep the analysis from before the amendment. They must be updated against the official text before publication.
:::

#### 3.5.1 CSDDD scope and phased timetable

CSDDD applies directly to EU companies, but it passes to non-EU suppliers through contractual obligations:

|Phase|Applies from|Companies covered|Knock-on effect on suppliers|
|-|-|-|-|
|Phase 1|July 2027|Companies with >5,000 EU employees and global net turnover >EUR 1.5 billion|These buyers must carry out supply chain DD and pass compliance requirements to suppliers|
|Phase 2|July 2028|Companies with >3,000 EU employees and net turnover >EUR 900 million|More buyers are covered; pressure passed down increases|
|Phase 3|July 2029|Companies with >1,000 EU employees and net turnover >EUR 450 million|Almost all major EU importers must meet the obligations|

*Note: non-EU companies (including Chinese companies) whose net turnover in the EU exceeds the thresholds above must also meet CSDDD obligations directly.*

#### 3.5.2 The six core obligations of CSDDD

CSDDD requires companies to set up and carry out the following six obligations. They are closely aligned with the OECD five-step DD framework:

|CSDDD obligation|Practical requirement|Matching OECD step|
|-|-|-|
|1. Integrate due diligence into company policy|Write a due diligence policy covering the whole value chain; review it every year|Step 1|
|2. Identify actual and potential adverse impacts|Carry out full due diligence on direct suppliers; focus on risk for indirect suppliers|Step 2|
|3. Prevent potential adverse impacts|Sign contract clauses with suppliers that include DD obligations; provide capacity-building support|Step 3|
|4. Bring actual adverse impacts to an end or minimise them|Design a corrective action plan (CAP); start a responsible exit from suppliers that refuse to correct|Step 3|
|5. Set up and maintain a grievance mechanism|Provide accessible, confidential reporting channels for affected people (workers, communities)|Step 3|
|6. Annual reporting and public disclosure|Publish an annual due diligence report on the company website; companies under CSRD/ESRS meet this through their sustainability report|Step 5|

#### 3.5.3 Priorities for Chinese suppliers

For Chinese manufacturers supplying EU companies, the following preparation has the highest priority:

**Can do now (0–6 months):**

* Check whether existing labour and environmental compliance documents (audit reports, CAP records) meet buyers' new CSDDD contract requirements
* Expect buyers to add "commitment" clauses to purchase contracts, requiring suppliers to declare that they comply with the ILO core conventions and specific environmental standards
* Update the supplier SAQ to add the disclosures CSDDD requires (wage payment records, working hours records, validity of environmental permits)

**Medium-term build (6–18 months):**

* Write an internal due diligence policy document, using the template in Section 4.1 of this guide
* Align the SMETA/RBA audit cycle with EU buyers' CSDDD compliance reporting cycle
* Build basic risk screening for sub-suppliers (T2), because CSDDD requires buyers to extend into the supply chain

Link to this series: the six specialist areas of this series (social, environment, security, IP, ethics, due diligence) together cover all the material risk categories that CSDDD requires companies to assess. A company that uses this series to build its compliance system will be able to show EU buyers that it has a due diligence system in line with the spirit of CSDDD.

---

## 4. Step ①: Policy and management system

**Questions to answer:** Who is responsible? What have you committed to? What method will you use?

**What happens if you do not:** You cannot answer the first page of customer questionnaires. Departments each do their own thing, and you have no single answer to give in an audit.

**Minimum deliverables:** due diligence policy, supplier code of conduct, division of responsibilities (RACI), risk assessment method, supplier questionnaire, grievance procedure.

**Supporting material:** [Policy templates (Chinese)](/zh/templates/policies) · [Supplier code of conduct (Chinese)](/zh/templates/supplier-code) · [Supplier self-assessment questionnaire (Chinese)](/zh/templates/saq) · [Policy document consistency check](/en/policy-qc) · Appendix B.1 full policy sample

Before doing any real due diligence work, what written documents does a company need internally? These documents are not for getting through audits. They are the legal basis, operating procedures and communication interface the company uses to manage its supply chain. The six types of documents below are listed in the suggested order of creation:

• Document 1 Supply chain due diligence policy (DD Policy)

• Document 2 Supplier Code of Conduct (SCoC)

• Document 3 Internal governance charter and responsibility matrix (RACI Matrix)

• Document 4 Risk assessment framework and scoring method (Risk Assessment Methodology)

• Document 5 Supplier due diligence questionnaire (SAQ)

• Document 6 Grievance and remediation procedure (Grievance \& Remediation Procedure)

::: warning Common mistake
To respond to customer enquiries and audits, companies keep polishing the wording of their policy documents and delay starting to collect real supplier information. Advice: Documents 1 and 2 should be completed and published as v1.0 within 30 days, even if they are not yet perfect (perfect is the enemy of effective).
:::

### 4.1 Document 1: Supply chain due diligence policy template

Template notes: <span class="dd-m">blue shading = mandatory</span>, <span class="dd-o">grey shading = recommended</span>. The shading is not copied with the text. Below is the structure of the core clauses; companies can expand on it.

**[Template] Supply chain responsible sourcing and due diligence policy**

<span class="dd-m">Document number and version: DD-POL-001 v1.0</span>

<span class="dd-m">**Effective date:***\[please fill in]*</span>

<span class="dd-m">Approved by (position): Chief Executive Officer / Chair of the Board</span>

<span class="dd-m">Scope: all group employees and third parties carrying out purchasing on the company's authority</span>

<span class="dd-m">Review cycle: reviewed once a year, or promptly when relevant laws change significantly</span>

Article 1 Purpose of the policy

The company commits to identify, prevent, mitigate and account for negative impacts on human rights, labour rights, the environment and business ethics at all tiers of its supply chain, following the framework of the OECD Due Diligence Guidance for Responsible Business Conduct (2018) and the UN Guiding Principles on Business and Human Rights (UNGPs). This policy may not fall below the minimum requirements of the following applicable laws: \[list: German LkSG / EU CSDDD / UFLPA / relevant Chinese laws, etc.].

Article 2 Scope

This policy applies to all tiers of the supply chain. It covers direct suppliers (tier 1) first, and extends to tier 2 and raw material source tiers depending on the level of risk. Topics covered include: forced labour (including debt bondage and human trafficking), child labour, unsafe working conditions, forced overtime, discrimination, restrictions on freedom of association, bribery and corruption, violations of land rights, emissions of hazardous substances, and illegal mining.

Article 3 Due diligence process

The company carries out ongoing supply chain due diligence according to the OECD DDG five-step method: (1) establish a management system; (2) identify and assess risk; (3) design and carry out a response; (4) track implementation and results; (5) communicate and disclose externally. The detailed operation of each step is set out in the supporting operating procedure \[document number].

Article 4 Supplier requirements

All suppliers must sign and comply with the Supplier Code of Conduct, and cooperate with information collection, site visits and third-party verification. Compliance will be taken into account in supplier qualification, renewal decisions and allocation of purchases.

<span class="dd-m">Clause for mineral supply chains: suppliers must also comply with the Supplementary Requirements for Responsible Mineral Sourcing, including providing CMRT reports, proving the RMAP compliance status of smelters, and providing proof of origin for high-risk mining areas.</span>

<span class="dd-o">UFLPA clause: where applicable, set out disclosure requirements and handling procedures for supply chains linked to Xinjiang</span>

Article 5 Responsibility

\[Named department/position] is responsible for day-to-day implementation of this policy. \[Named cross-functional committee] reviews implementation every quarter and reports to \[the Board/ESG Committee].

Article 6 Reporting and remedy

Any supply chain worker, community member or internal employee can submit a grievance through \[email/hotline/anonymous platform]. The company commits to give a first response within \[X] working days of receiving a grievance, and to protect whistleblowers from retaliation.

### 4.2 Document 2: Required clauses of the Supplier Code of Conduct (SCoC)

The SCoC must be an annex to the purchase contract, and the contract must state clearly that "breach of the SCoC is a material breach". Otherwise the SCoC is only an ethical statement and is not legally binding. The clauses it must cover are listed below:

• Basic labour standards (ILO core conventions): no forced labour; no child labour (no younger than 18 in industry/mining); freedom of association and the right to collective bargaining; equal pay for equal work and no discrimination; comply with rules on minimum wage, statutory benefits, working hours and rest days

• Health and safety: a safe working environment; procedures for managing hazardous materials; duty to report accidents; provision of personal protective equipment

• Environmental compliance: comply with local environmental laws; dispose of hazardous waste in compliance; no illegal discharges; new manufacturing sites must check whether they are in a KBA (Key Biodiversity Area, keybiodiversityareas.org) or the buffer zone of a nature reserve; purchases of agricultural raw materials must meet EUDR deforestation-free requirements

• Biodiversity and land: no sourcing of agricultural raw materials from land deforested after 31 December 2020; operations in IFC critical habitat must provide proof of net gain; identify and disclose material nature-related risks using the TNFD LEAP approach (strategic suppliers)

• Community wellbeing: set up an independent grievance channel for nearby communities affected by operations; operations on the land of indigenous or traditional communities must complete an FPIC (free, prior and informed consent) process (with reference to IFC PS7); do not proceed with projects affecting indigenous rights without completing FPIC

• Animal welfare (for suppliers dealing with live animals): follow the Five Freedoms (Brambell framework); no gestation crates, painful procedures without anaesthesia, live plucking, force-feeding, or antibiotics as growth promoters; slaughter must meet OIE humane stunning standards; holding certifications such as RSPCA/GAP/ASC/RDS is encouraged

• Business ethics: no bribery; disclosure of conflicts of interest; anti-money laundering compliance; data protection

• <span class="dd-m">Clause for minerals: carry out OECD DDG due diligence on minerals sourced; disclose the names and countries of origin of all smelters/refiners; do not source from mines controlled by armed groups; support independent verification; pass equivalent requirements to tier 2 suppliers.</span>

• <span class="dd-m">Special ASM disclosure: if the supply chain includes ASM minerals, also disclose mine site coordinates (if available), names of intermediate traders, and the due diligence measures used (CRAFT assessment, IPIS verification, etc.)</span>

• <span class="dd-o">Cascade requirement: suppliers must pass the code's requirements on to their direct suppliers, and have a duty to monitor the compliance of their tier 1 suppliers.</span>

### 4.3 Document 3: RACI matrix (responsibility for core activities)

R = Responsible (does the work), A = Accountable (final accountability), C = Consulted, I = Informed:

| Activity | R (does the work) | A (accountable) | C (consulted) | I (informed) |
|-|-|-|-|-|
| Supplier risk tiering | Purchasing/supply chain | Compliance Director | Legal | Senior management |
| SAQ collection and checking | Purchasing | Compliance | Quality | Finance |
| Corrective plans for high-risk suppliers | Purchasing + Compliance | VP Purchasing | Legal + HR | CEO |
| Commissioning third-party verification | Compliance | Compliance Director | Purchasing + Legal | Audit Committee |
| External annual report | ESG/Compliance | CEO | Legal + IR | Board |
| Handling grievance cases | Compliance | Compliance Director | Legal + HR | CEO (major cases) |
| Annual policy review | Compliance | CEO/Board | All functions | All employees |

### 4.4 Supplier SAQ design principles

Most SAQs fail because they ask too many questions that give little information. These principles help design an effective SAQ:

• Tiered design: a basic version (all suppliers, about 15 questions) + a minerals extension (mineral suppliers, 20 extra questions) + a high-risk extension (triggered by the basic version)

• Ask about "facts", not "commitments": do not ask "Do you commit not to use child labour?" Ask "As of this quarter, what share of total employees are workers aged 16–18? Has the work they do been through an occupational health risk assessment?"

• <span class="dd-m">Key questions in the minerals version: list the names of all 3TG/cobalt/lithium mineral suppliers this quarter (with company registration numbers); which have passed RMAP audit? For those that have not passed RMAP, how do you check the origin of their minerals? Names and RMAP status of all known smelters.</span>

• Build in "consistency traps": ask for the same information in two ways (for example "lowest hourly wage" and "monthly wage ÷ hours worked") to spot made-up answers

• Require supporting documents to be attached (see the document list in section 6.3)

### 4.5 Lessons from practice

**BP-01 Act first, refine later: publish a usable version in 30 days**

Good practice: set a standard of "publish when usable", not "publish when perfect". A v1.0 policy that covers the core elements and is clearly worded, even if details are not finished, is far more effective than a perfect policy that is discussed and revised for 18 months and still never published. The value of a policy lies in carrying it out, not in polished text.

How to do it: set a publication countdown (30 days is suggested). Before that date, complete internal approval and formally communicate v1.0 to suppliers, even if it does not yet cover every edge case. At the formal annual review in month 12, you can upgrade to v2.0 based on experience.

**BP-02 Turn policy requirements into contract obligations**

Good practice: a responsible sourcing policy only has real binding effect when it is made legally binding in purchase contracts. Add the following types of clauses to all purchase contracts (new and renewed): the supplier must comply with the Supplier Code of Conduct (as an annex to the contract); serious violations (forced labour, falsified data) are grounds for immediate termination of the contract; the buyer has the right to commission third-party verification and require the supplier to cooperate; the supplier must pass equivalent requirements to its direct suppliers.

How to do it: work with legal advisers to put these four items into the standard purchase contract template, and have existing suppliers sign them at their next renewal. Use the new template for all new suppliers at approval.

**BP-03 A RACI matrix must cover specific activities, not general job descriptions**

Good practice: an effective RACI matrix assigns responsibility for "specific, actionable activities", not broad departmental duties. "The purchasing department is responsible for supply chain compliance" does not work. "The purchasing department is responsible for checking RMAP status on the supplier approval form" does. Break each due diligence activity down into actionable steps, then assign R/A/C/I roles to each step.

---

## 5. Step 2: Identify and assess risks

**Question to answer:** Where is the risk: which country, which tier of supplier, which topic? Which risks are the most severe?

**If you skip it:** The risks you cannot see cost the most. Import bans and major accidents often happen at tier-2 and tier-3 suppliers that nobody has mapped.

**Minimum deliverables:** A supply chain map (at least to direct suppliers and the sources of their key raw materials), a risk scoring sheet, and a list of high-risk suppliers.

**How to do it:**

1. **Map the supply chain.** First list direct suppliers by purchase value. Then trace high-risk product categories further upstream. Traders make information "thinner". For tracing methods, see Appendix A.
2. **Screen with public data.** Country risk, sanctions lists, sector risk (5.1, 5.2).
3. **Score and rank.** Use one scoring framework to turn many kinds of information into comparable levels (from 5.3).
4. **Set priorities by severity.** The score is only a starting point. Signals of forced labour, child labour or danger to life come first, whatever the score.

**Related resources:** [Country and region reference](/en/country-ref) · [Climate and ESG ratings at a glance](/en/esg-glance) · [Supplier self-assessment questionnaire (Chinese)](/zh/templates/saq) · [Industry-specific templates (Chinese)](/zh/industry/) · [International regulatory frameworks (Chinese)](/zh/international/ddg)

### 5.1 Data weighting tiers: which information triggers action

| Tier | Data | How to use it |
|-|-|-|
| **1 Direct hit** (action-triggering) | A supplier, trader or smelter appears directly on a sanctions list (OFAC SDN, UFLPA Entity List, EU sanctions, UN sanctions) or on a CBP WRO list | Suspend the related business at once and start a legal assessment. Do not wait for the risk score. |
| **2 Strong risk signals** | The smelter fails the check against the RMI conformant smelter list; the IPIS database shows armed group activity at the mine site the supplier names; a hit on the BIS Entity List; the DoL ILAB goods list directly lists this mineral × source country combination | Strong signals about this supplier |
| **3 Background risk scores** | The source country's combined rating on TI-CPI, the HIIK conflict index and the FSI Fragile States Index; the ITUC Global Rights Index; the Freedom House rating; the Walk Free Global Slavery Index | Background signals. Judge them together with Tier 1 and Tier 2 signals. They cannot trigger action on their own. |
| **4 Reference data** | Global Slavery Index sector reports, KnowTheChain sector benchmarks, NGO investigation reports | They show sector trends and credible cases. Do not use them as a direct input to the risk score of an individual supplier. |

### 5.2 Sanctions and entity lists: a guide to accurate screening

**Why you need to screen several sources at once**

Every single list has blind spots. OFAC SDN mainly covers US sanctions targets. The EU sanctions list overlaps with OFAC to some extent (about 40%). The UN sanctions list is usually the lowest common denominator of national sanctions. The UFLPA Entity List has a specific focus and overlaps little with the other lists. We suggest a one-time multi-list screening through OpenSanctions (which combines 329 sources). For new or recently changed entities, go back to the original source of each list to verify.

**The practical problem of name matching**

Chinese company names have many variants in Latin spelling (Cantonese vs Mandarin pinyin; abbreviation vs full name; registered name vs trading name). Suggestion: screen with the Unified Social Credit Code and several possible English spellings at the same time. For high-risk related companies, use UBO analysis tools to trace the ultimate controller.

**The UFLPA list keeps changing**

As of March 2025, the UFLPA Entity List included 144+ entities, and it keeps growing (29 were added in November 2024). We suggest putting UFLPA list screening into a quarterly automated update process, not only screening once when a supplier is onboarded.

### 5.3 Overall design of the scoring framework (100-point scale; a higher score means higher risk)

| Dimension | Weight | Maximum points |
|-|-|-|
| Geographic risk (Country/Region Risk) | 25% | 20 |
| Mineral inherent risk (Mineral Inherent Risk) | 25% | 20 |
| Supply chain tier risk (Tier Opacity Risk) | 20% | 16 |
| Supplier compliance status (Compliance Status) | 20% | 16 |
| Sanctions and regulatory exposure (Regulatory Exposure) | 10% | 8 |

A hit on a sanctions list triggers immediate action directly and does not go through normal scoring.

Overall risk rating bands (reverse scoring: a higher score means higher risk, so for compliance status, better compliance gives a lower score):

| Rating | Score | What to do |
|-|-|-|
| Very high risk | 80-100 | Act now, suspend purchasing, enhanced due diligence |
| High risk | 60-79 | Complete an on-site verification or equivalent assessment within 90 days; set up a corrective plan |
| Medium risk | 40-59 | Annual independent assessment, SAQ updated every year, verify existing audit reports |
| Low risk | 20-39 | SAQ + valid third-party audit report; reassess every 2 years |
| Very low risk | 0-19 | Simplified SAQ; reassess every 3 years |

### 5.4 Dimension 1: Geographic risk score (0-20 points)

Data sources combined: TI-CPI + HIIK Conflict Barometer + Freedom House + WJP Rule of Law Index + FSI Fragile States Index:

| Source | Highest | High | Medium | Low |
|-|-|-|-|-|
| TI-CPI | <30 (very high corruption): +8 | 30-49: +5 | 50-69: +3 | >=70: +0 |
| HIIK conflict intensity | 4-5 (war / limited war): +6 | 3 (violent crisis): +4 | 2: +2 | 0-1: +0 |
| Freedom House | "Not Free": +4 | "Partly Free": +2 | | "Free": +0 |
| FSI | >90: +2 | 70-90: +1 | | <70: +0 |

::: tip Example comparison
DRC: TI-CPI about 20 (+8) + HIIK intensity 5 (+6) + Not Free (+4) + FSI >100 (+2) = 20/20. Chile: TI-CPI about 67 (+3) + HIIK intensity 1 (+0) + Free (+0) + FSI about 45 (+0) = 3/20. For the same cobalt supplier, a different source location means a 17-point difference in geographic risk.
:::

### 5.5 Dimension 2: Mineral inherent risk (0-20 points)

| Risk level | Points | Minerals |
|-|-|-|
| Highest risk | +20 | Cobalt (from the DRC, large-scale ASM + child labour); 3TG sourced from CAHRAs |
| High risk | +15 | Mica (ASM in India/Madagascar, child labour); diamonds (the limits of the Kimberley Process are well known); gold (ASM is widespread, high money-laundering risk) |
| Medium-high risk | +10 | Nickel (environmental and labour risks in Indonesia/the Philippines); bauxite (land rights in Guinea/Ghana); tungsten (China produces 85%+ of global output; supply is concentrated) |
| Medium risk | +6 | Copper (record of community conflict in Chile/Peru); steel (complex global supply chain); lithium (growing Indigenous land rights issues) |
| Baseline risk | +3 | Aluminium (covered by ASI); tin/tantalum/tungsten (non-CAHRA sources); platinum group metals (mainly produced in South Africa; labour conditions have improved greatly) |

### 5.6 Dimension 3: Supply chain tier risk (0-16 points)

| How the mineral is bought | Points |
|-|-|
| Directly from the mine (rare) | +2 |
| Directly from the smelter/refiner (highest transparency) | +4 |
| Through 1 trader | +8 |
| Through 2+ traders (several layers of intermediaries) | +12 |
| Source unknown / cannot be traced to a smelter (classed directly as high risk; triggers action) | +16 |
| Reduction: the supplier provides verified, complete batch-level traceability records | up to -4 |

### 5.7 Dimension 4: Supplier compliance status (0-16 points, reverse scoring)

| Compliance status | Effect on the score (maximum 16) |
|-|-|
| Holds a valid RMAP conformant smelter status (3TG/cobalt) | Deduct 12 points: score = 4 |
| Holds another equivalent certification (IRMA, ASI, RJC CoC, etc.) | Deduct 10 points: score = 6 |
| Holds a valid social compliance audit report with no major risk issues in the report (SA8000, SMETA 4-Pillar, RBA VAP, SLCP, etc., within 12 months) | Deduct 6 points |
| SAQ fully completed and passed internal checks | Deduct 4 points |
| No compliance record at all | No deduction (full 16 points) |
| Previous major non-compliances recorded and not closed | Add 4 more points |
| Previously found to have falsified data | Triggers "very high risk" directly; does not go through normal scoring |

### 5.8 Dimension 5: Sanctions and regulatory exposure (0-8 points)

| Exposure | Points |
|-|-|
| Source country falls within a specific sector scope under US/EU/UN sanctions | +6 |
| Supplier is in a UFLPA high-priority sector and inside a supply chain located in the specified region | +8 |
| Supplier has a known record of business with a sanctioned entity (although not sanctioned itself) | +4 |
| Mineral x source country combination is on the DoL ILAB goods list | +3 |

::: warning Principle for handling sanctions hits
If the supplier itself, its UBO, or its main trader is a direct hit on OFAC SDN, the UFLPA Entity List, EU sanctions or UN sanctions lists, it does not enter the normal scoring process. Start the "immediate suspension and legal assessment" procedure directly.
:::

### 5.9 Lessons from practice: collecting information

**BP-04 Use "consistency check questions" in the SAQ to make data more reliable**

Good practice: Design questions in the SAQ that cross-check the same information from different angles. This can make data much more reliable without raising audit costs. For example: after asking for the "monthly minimum wage", ask for "the monthly pay of the worker with the fewest working hours". The two answers should be very close. After asking "Do you have interns?", ask "Do you have a cooperation agreement with a vocational school?". If the first answer is "No" and the second is "Yes", there is a clear contradiction worth following up.

**BP-05 Collect "batch-level" traceability data first, not "company-level" statements**

Good practice: "Our company does not buy minerals from CAHRAs" is a company-level statement that cannot be verified. "The tin in this delivery batch (batch no.: XXXXX, date: Q1 2025) came from the following smelters, with the following RMAP status" is batch-level data that can be verified. In the SAQ and in document requests, steer questions as far as possible towards specific information about specific batches, not broad policy commitments.

**BP-06 Ask traders for "proof of the trade chain", not only a declaration of origin**

Good practice: A trader's "Letter of Origin" is one of the easiest documents to forge. Documents that are harder to forge are: export customs declarations (showing customs records of the exporting country), import clearance records (showing the importer and port of import), and mineral sales contracts (showing the legal names and addresses of buyer and seller). Ask traders for this "proof of the chain", and do not rely only on a letter declaring the origin. If you need further verification, use trade data platforms such as Panjiva or Import Genius to cross-check actual trade records.

### 5.10 Lessons from practice: risk assessment

**BP-07 Check CAHRA status with "coordinate verification" instead of "place-name statements"**

Good practice: A supplier says its mine site is "in a low-risk area of southern Katanga". You cannot judge this from a place name alone. A check that really works: ask the supplier for the GPS coordinates of the mine site (precise to the second, i.e. about 0.001 degree), then locate the coordinates on the IPIS interactive map and see whether there are records of armed group activity in the surrounding area. At the same time, search ACLED for event records within 50 km of the coordinates. These two steps take about 15 minutes each time, but the information is of far higher quality than any declaration.

**BP-08 Change "sanctions list screening" from an annual task to an automated quarterly task**

Good practice: Supplier relationships are long-term, but sanctions lists change all the time. In November 2024 the UFLPA Entity List added 29 entities in one update. "Screening once at onboarding" for existing suppliers cannot keep up with these changes. Upgrade sanctions screening to an automated quarterly task (using the OpenSanctions API, or a Python script that downloads the OFAC XML file), and set up an instant alert when new entries are added to a list. Cost: low (can be done with the free OpenSanctions API + a scheduled GitHub Actions script). Benefit: high (avoids legal risk from continuing to trade with sanctioned parties).

**BP-09 Separate "country risk" from "supplier-specific risk"**

Good practice: A high overall risk for the source country (for example DRC geographic risk 20/20) does not mean that all suppliers from that country have the same risk. An industrial mine in southern Katanga recognised under RMAP has a much lower real risk than an untraceable trader in North Kivu in the east. Where geographic risk is high, you need an even more detailed assessment of the supplier's exact location, operating model and compliance status in that country. Do not simply mark every supplier from a high-risk country as high risk across the board.

---

## 6. Step 3: Stop, prevent and mitigate

**Question to answer:** How do you verify whether a risk really exists? Once you find a problem, how do you fix it?

**If you skip it:** If audits only find problems and nobody follows up, the same findings appear every year, and you pay for audits every year.

**Minimum deliverables:** Verification or audit reports, a corrective action plan (CAP) with evidence, and records of escalation decisions.

**Related resources:** [Pre-audit document checklist (Chinese)](/zh/templates/audit-checklist) · [Interview question bank (Chinese)](/zh/templates/interview-questions) · [CAP forms (Chinese)](/zh/templates/forms) · [Report quality check](/en/report-qc) · [SLCP verification tool quality check](/en/slcp-qc) · the [topic guides](/en/start#six-topic-guides)

### 6.1 Choosing an audit body (Verification Body, Notifying Body)

• Accreditation: For RMI RMAP assessments, only audit firms approved by RMI may carry them out (list at responsiblemineralsinitiative.org/rmap/audit-firms/). For CRAFT Code assessments, there is currently no single list of approved bodies, but the commissioned body should have experience of on-site visits in mineral supply chains and local language skills.

• Geographic access: Bodies doing on-site verification in high-risk areas such as eastern DRC and Central Africa need secure access capability and a local partner network. You can check whether the body works with local organisations such as IPIS.

• Technical depth: Mineral supply chain verification (especially at smelter level) needs specialist knowledge. It is different from general labour compliance audits. Ask the body how many mineral supply chain verifications it has done in the past 12 months, and for client cases.

• Managing conflicts of interest: The audit body should not have consulting, training or other commercial relationships with the audited supplier. The engagement contract must include a clear clause prohibiting conflicts of interest.

• APSCA accreditation (labour compliance component): If the audit includes factory labour compliance, the auditor must hold CSCA certification or come from an APSCA member firm.

### 6.2 What the audit engagement letter must contain

<span class="dd-m">Audit subject: name of smelter / mine site / trader + address + contact person</span>

<span class="dd-m">Audit method: document review (Desk Review) / on-site visit (On-site Visit) / remote assessment (Remote Assessment)</span>

<span class="dd-m">Audit standard: for example, the OECD DDG five-step framework; the RMI RMAP audit protocol; CRAFT Code v2.1; tailored audit requirements</span>

<span class="dd-m">Minerals covered: for example, cobalt; or all 3TG minerals; or source verification of specific batches</span>

<span class="dd-m">Geographic scope: coordinate range of the verification sites (especially for mine-site verification)</span>

<span class="dd-m">Priority audit items (must be listed clearly): presence of armed groups / evidence of taxes; completeness of batch records of raw material sources; mix of ASM and LSM; worker interviews (must include anonymity protection); records of refused access or restricted information</span>

<span class="dd-m">Report format requirements: executive summary; list of non-compliances (graded); evidence annexes; auditor APSCA certification number (if applicable)</span>

<span class="dd-m">Data sharing rights: Can audit results be shared with customers? Can they be uploaded to the SEDEX/RMI platforms?</span>

<span class="dd-m">Verification timeline and fees: *Reference: [Due Diligence Cost Guide](/en/cost-guide)*</span>

### 6.3 Supplier document preparation checklist (by audit type)

Send the following document checklist to the supplier at least 30 days before the audit starts. Make clear which originals must be shown during the on-site audit and which can be submitted in advance (for example by email).

**Category A: Basic compliance documents for all suppliers**

• Business licence / proof of company registration (with Unified Social Credit Code)

• Mining licence / refinery operating licence (if applicable)

• Environmental impact assessment report (government-approved version) and the latest environmental monitoring report

• Tax registration certificate and tax payment records for the last 12 months (to check whether illegal taxes were paid to armed groups)

• List of main customers and suppliers (top 10 by transaction volume in the last 12 months)

• The latest independent audit report (if any) and records of how the related corrective plan was carried out

**Category B: Mineral traceability documents specific to smelters/refiners**

• List of all mineral source suppliers (with address, business licence number, purchase volume)

• Due diligence records for each source supplier/mine (Which tools were used? How was compliance checked?)

• The latest CMRT (Conflict Minerals Reporting Template), with information on all source smelters/mines

• Raw material purchase records (receiving notes, export customs declarations, certificates of origin) — these must cover the full chain for the batches sampled in this audit

• RMI RMAP audit report or equivalent recognised proof of conformance (if any)

• Specific due diligence documents for minerals sourced from CAHRAs (if there are such sources)

• Written policy on refusing to buy from non-conformant sources, and examples of how it was applied

**Category C: Documents specific to ASM sources**

• ASM cooperation agreements or purchase contracts (including code of conduct requirements for ASM miners/cooperatives)

• CRAFT Code self-assessment report (if completed), or the engagement letter and report for a third-party CRAFT assessment

• Records of visits to ASM mine sites (date, visitors, summary of findings)

• Sales/purchase receipts with ASM miners (proving that the economic benefit goes to miners, not armed groups)

• Geographic coordinates of mine sites (for cross-checking against the IPIS map)

**Category D: Labour compliance component documents**

• Worker register (with employment type: direct hire / agency dispatch / contractor)

• Payroll records for the last 12 months (must include overtime pay calculation details)

• Attendance records (including leave records; must match the payroll records)

• Register of student workers/interns and related agreements (if any)

• Recruitment contracts and recruitment fee declarations (proving there is no debt bondage)

• Safety training records and accident report records (last 12 months)

• Minutes of worker representative / union committee meetings (last 12 months)

### 6.4 Guide to on-site observation

**Before the audit (1-2 weeks ahead)**

• Research public background information on the supplier/mine site (IPIS data, HIIK regional ratings, past audit records). List the 3-5 key questions you care about most

• Prepare your own observation record sheet to record objective facts such as the timeline, the order of locations, and the profile of workers interviewed

**During the audit (key observation points)**

• Opening meeting: Does the audit body clearly tell the supplier the audit scope? Is management cooperative, or does it set many limits?

• Document review stage: The observer does not intervene, but records whether the auditor asks to see Category B/C documents, and whether the auditor follows up properly on missing documents

• <span class="dd-m">Worker interviews: Are interviews held in a private setting without managers present? Does the interviewer use the workers' native language? Are the interviewed workers chosen at random, or arranged by supplier management? Do the interviews cover grievance channels, workers' views on whether their pay is accurate, whether they work voluntarily, and so on?</span>

• Mine site / facility walk-through: Did the auditor visit all areas, or was access to some areas restricted? What are the names of the restricted areas, and what reasons were given?

• If you have doubts, raise them privately with the auditor. The auditor decides whether to ask further questions

**After the audit (report stage)**

• Compare your own observation records with the auditor's draft report. If there are important differences, raise them in writing with the audit body and ask for an explanation or a revision

• Compare the non-compliances in the audit report with the risk scoring framework, and decide whether to adjust the supplier's overall risk rating

### 6.5 Designing an effective corrective action plan (CAP)

• Two different scales: findings are graded by severity (critical / major / minor), while suppliers are rated by overall risk (very high to very low, section 5.3). One critical finding normally puts the supplier in the very-high-risk band until it is closed.

• For every non-compliance, separate "immediate correction (Correction)" from "systemic corrective action (Corrective Action)". The first deals with a problem that has already happened (for example, paying workers their unpaid wages). The second fixes the management gap that caused it (for example, setting up a wage checking process). Doing only the first does not prevent the problem from happening again.

• The CAP for a critical non-compliance (for example, CAHRA minerals mixed in) must include: suspension of purchases of the minerals from the problem source, and the date it takes effect; a plan to develop alternative suppliers; and deadlines for reporting to senior management and regulators.

• <span class="dd-m">Deadline standards: critical <=30 days; major <=60 days; minor <=90 days. Items not closed by the deadline are escalated automatically to the next level of handling.</span>

• Tracking: Each CAP must have a named internal owner for tracking (not the audit body), with due-date reminders set in the system.

### 6.6 Graded response strategies

**Scenario A: The supplier is willing but lacks capacity (most common)**

• Core strategy: capacity-building support. Provide: document templates (CMRT completion guidance, batch tracking sheets); organise supplier training; connect the supplier with certification programmes (such as CRAFT assessment bodies); offer one "coaching follow-up review".

• Limit: If capacity is still clearly insufficient after two corrective cycles, assess whether this is a systemic problem that "cannot be improved", and consider switching to an alternative supplier with more mature capacity.

**Scenario B: The supplier has the capacity, but its willingness to comply is in doubt**

• Red flags: documents are well prepared but inconsistent with each other; clear differences between worker interviews and document records; access to certain areas is restricted; vague answers or changing the subject.

• Strategy: increase the frequency of independent verification (from annual to every six months); ask for extra supporting documents; use unannounced audits; consider using an independent monitor for parallel visits.

**Scenario C: Very high risk or zero-tolerance violations (forced labour, proof of armed group involvement)**

• The corrective process does not apply. Act directly: suspend purchases of the related batches / from the supplier at once (written confirmation within 48 hours); tell internal legal counsel to assess whether there is a duty to report proactively to regulators; record the full basis for every decision.

• If the case involves harm to people: assess whether you must provide remediation directly — including helping affected people get medical/legal assistance, providing financial compensation, and helping them move to a safe environment.

### 6.7 Lessons from practice

**BP-10 The audit engagement letter must clearly list the "most critical verification items"**

Good practice: Before you engage an audit body, list in writing the 3-5 most critical verification priorities (not just "please verify according to the OECD DDG"). For example: check in particular whether this supplier used minerals from problem mine sites identified in the CRAFT Code self-assessment; check in particular whether there is evidence that mineral output is higher than the volume declared in the mining licence; check in particular whether worker interviews include statements about recruitment fees. Specific requirements like these help the audit body spend its time where it matters, instead of treating high-, medium- and low-risk topics the same.

**BP-11 Use "dual independent verification" when verification results strongly contradict other evidence**

Good practice: When the conclusion of a verification report strongly contradicts known risk signals (for example, IPIS shows armed group activity at the mine site, but the verification report concludes "no major non-compliances"), consider engaging a second independent body for a parallel audit (Parallel Verification). This costs more, but for high-risk decisions (such as whether to keep the purchasing relationship), the value of the information from dual independent verification is far higher than the cost.

**BP-12 Use CAP root cause analysis as the starting point for capacity building**

Good practice: A good CAP root cause analysis often points straight to the capacity-building needs. If, for several suppliers, the root cause of the same type of non-compliance is "no training on completing the CMRT", you should organise group training on that topic instead of coaching each supplier separately. By looking for common root causes across CAPs, you can turn scattered case-by-case corrections into a systematic plan to raise supply chain capacity, at much better cost efficiency.

---

## 7. Step 4: Track effectiveness

**Question to answer:** Did the corrections really work? Is the programme improving overall?

**If you skip it:** You cannot prove progress. Management cannot see the return on the investment. External reports can only say "how many audits we did".

**Minimum deliverables:** A CAP tracking sheet, quarterly KPIs, and follow-up review records.

### 7.1 What to track

- **Individual issues:** Is each CAP item closed on time? Does the closure evidence show that the root cause has been removed (not just that documents were added)?
- **Individual suppliers:** Is the risk score going down? Do similar problems come back?
- **The whole programme:** Coverage, on-time closure rate, grievance handling (7.2).

### 7.2 How to judge whether a correction is "effective"

| Strength of evidence | Examples |
|-|-|
| Weak | New policy documents or training sign-in sheets submitted by the supplier |
| Medium | System records (attendance, payroll, discharge monitoring) show compliance for several months in a row |
| Strong | An unannounced follow-up visit or worker interviews confirm the situation has changed; changes in the number and content of grievances |

A CAP item with only "weak" evidence should not be marked as closed.

**Related resources:** [Report data extraction](/en/data-extract) (combine several audit reports into one table to see trends) · [Operational forms (Chinese)](/zh/templates/forms)

### 7.3 Internal reporting and KPIs

Set up two levels of internal reporting: an operational level (monthly/quarterly, for purchasing/compliance teams) and a governance level (annual, for the board / ESG committee). Suggested core KPIs for operational reports:

• Supplier coverage: share of total purchase value from direct suppliers whose risk assessment was completed this quarter (target: >=90%)

• On-time CAP closure rate for high-risk suppliers (target: critical >=85%, major >=80%)

• Suppliers added to sanctions (entity) lists: number of suppliers identified each month/quarter, and their handling status

• Grievance handling: number of grievances received, breakdown by category, average handling time

• Audit plan completion rate: audits completed in the period as a share of all planned audits.

---

## 8. Step 5: External communication

**Question to answer:** How do you tell customers, regulators and the public what you found, what you did and how well it worked?

**If you skip it:** Disclosure reads like marketing copy. It cannot stand up to follow-up questions and becomes a risk in itself. Answers to customer questionnaires contradict each other.

**Minimum deliverables:** An annual report or due diligence statement, and consistent answers in customer questionnaires and the CMRT.

**Related:** [ESG Report Lens](/en/esg-lens) (check figures and claims before you publish) · [Slide deck downloads](/en/downloads)

### 8.1 Annual external report: make it "stand up to questions"

• <span class="dd-m">Must disclose: the most important risks identified this year (do not only say "we carried out a risk assessment"; also say "what we found"); major non-conformities that were closed (case summaries, anonymised); risks not yet fully resolved, and why.</span>

• <span class="dd-m">Must disclose: how the grievance mechanism actually works in practice (How many grievances were received? Breakdown by category? Share handled within the target time?)</span>

• Recommended: supply chain coverage data; number of verification activities (How many independent verifications were commissioned? Which minerals / source regions did they cover?)

::: tip Test
Before you publish the annual report, try to answer this question: "If an external regulator read our report, could he or she judge from it whether we really carried out due diligence seriously?" If the answer is "no", review the disclosures in the report again.
:::

### 8.2 Communication with brand customers / buyers

• Understand the logic of the CMRT: the CMRT does not ask "which minerals are used" in the product. It traces the source path of 3TG minerals down to smelter level. If the product contains no 3TG, state this clearly on the first page of the CMRT. Do not leave it blank.

• "Unknown smelters": if you really cannot trace back to the smelter, report "Unknown" honestly. Do not make up a smelter name that looks compliant. The first is a transparency issue; the second is fraud.

• Build a CMRT database early: combine the CMRT data that suppliers submit into an internal system (see the automation suggestions in Appendix C). This greatly reduces the work of the annual submission.

### 8.3 Lessons from practice

**BP-13 "Transparent disclosure of negative information" is the most effective way to build trust**

Good practice: in the annual supply chain report, actively disclose "which risks we identified this year, how we responded, and what is still unresolved". This builds more trust with customers, investors and regulators than a "highlights report" that avoids negative information. When brand customers and ESG rating agencies (such as EcoVadis and Sustainalytics) assess the maturity of a supplier's due diligence, they tend to give higher maturity scores to companies that disclose negative information openly, because it shows that the company is really running a due diligence process.

**BP-14 Check data consistency internally before the annual CMRT submission**

Good practice: before you submit the annual CMRT to brand customers, spend 30–60 minutes on an internal consistency check (using AI is recommended): check that every listed smelter name is spelled the same way as in the official RMI list (spelling differences affect the buyer's automated checking system); confirm that the RMAP status is the latest (it is updated every quarter); check for duplicate smelters or obvious gaps in important sources. These 30 minutes of preparation can stop the buyer from asking you to resubmit because of data quality problems, and they show that you manage data professionally.

---

## 9. Step 6: Remediation

**Question to answer:** Harm has already happened. How do you put it right? Who is responsible?

**If you skip it:** Small disputes grow into collective incidents, arbitration, lawsuits or media exposure. Under the LkSG and the CSDDD, the lack of a grievance and remediation mechanism is itself a breach.

**Minimum deliverables:** A working grievance channel, grievance and remediation records, and an assessment and record of any decision to end the business relationship.

### 9.1 Grievance channels

Workers and communities must be able to raise issues without fear of retaliation. The company must be able to handle them and respond in time. For channel design, handling process and common reasons for failure, see [Grievance channels](/en/grievance-guide).

### 9.2 Remediation

The aim of remediation is to bring affected people back, as far as possible, to the position they were in before the harm happened: back pay and social insurance, compensation, medical care, reinstatement, an apology, and measures to stop it happening again. Even if the buyer did not cause the harm directly, if it is linked to it, it should use its leverage to push for remediation and share the cost where needed.

### 9.3 Responsible exit

When corrective action fails or the business relationship has to end, the exit itself must also be responsible. The points below are from the original version. For full guidance on five situations — the buyer leaves, the factory leaves a customer, closure, relocation, and forced exit due to sanctions — see the [Responsible exit guide](/en/exit-guide), the [Checklist](/en/exit-checklist) and the [Model exit policies](/en/exit-policies).

The OECD DDG states clearly that suddenly cutting ties with a problem supplier can make workers lose their livelihoods and communities lose their economic base. Sometimes this causes more harm than staying and pushing for improvement.

• Give enough advance notice (>=90 days recommended, to give workers time to find other jobs; consider a longer transition for large suppliers)

• Keep supporting the supplier's corrective action during the notice period (even if you will exit in the end)

• If other buyers continue to work with the supplier, consider coordinating to pass on improvement requirements, within a lawful and compliant framework

• Record all grounds for the exit, including the improvement support given, the deadlines for corrective action, and specific evidence that the supplier did not meet them, in case regulators ask.

---

## 10. Sector notes

### 10.1 Why sector-specific due diligence is needed

The OECD five-step due diligence framework described in the earlier chapters is a general method that applies to all sectors. But sectors differ a lot in how they are exposed to supply chain risk, in regulatory requirements and in the main certification tools. Conflict minerals compliance in electronics and deforestation compliance in food follow completely different sector rules and certification systems. This chapter sets out the sector-specific DD frameworks of the main global sectors, to help due diligence practitioners combine the general method with sector-specific tools.

This chapter uses three core concepts that run through all sector certification systems:

* Chain of Custody (CoC): a system that proves certified material can be traced all the way from the certified source to the final product. CoC certification works through Scope Certificates (SC) and Transaction Certificates (TC). It is the technical basis of all sector certification schemes.
* Transaction Certificate (TC): a document issued by the certification body for a specific batch / shipment. It confirms that the batch comes from a certified supplier and is used to verify certification compliance for a specific transaction.
* Scope Certificate (SC): proves that a production site (factory, farm, processing plant) is certified to a specific standard and is valid to carry out the relevant business within a specific certification scope. A TC is valid only if the supplier holds a valid SC.
  *Practical tip: when you buy against TCs, first check that the supplier's SC is still valid. After an SC expires, all TCs issued during that period lose legal effect. Check SC status before each buying season starts, not only at shipment.*

Whatever CoC certification scheme applies, the steps below are the minimum due diligence practice:

* Before placing a purchase order: check that the supplier currently holds a valid SC for the relevant standard (check the validity date, certification scope and whether the product category matches). If the SC has expired, stop buying until the supplier has renewed the certificate
* At shipment: ask the supplier for a TC for this shipment. The TC must state: (a) the name of the standard; (b) the supplier's SC number; (c) product category and quantity; (d) the name and seal of the certification body. Check the goods against the TC to make sure they match the certificate description
* Record keeping: keep all SCs and TCs for at least 5 years. In the records system, file each TC together with the purchase order and invoice, so it is ready for review by customers or regulators
* Annual check: before each buying season, actively check the renewal status of the supplier's SC. Remind the supplier 60 days in advance to renew the certificate, so the compliance chain is not broken by an expired SC
* Supplier notice: state clearly in supplier contracts and purchasing terms: the applicable CoC standard, the claim type (physical segregation / Mass Balance), TC obligations, and the duty to notify if a certificate lapses
* Corrective action: when you find a TC gap (for example a batch has no TC), start a corrective action plan (CAP). Assess whether you need to disclose it to customers, the certification body or regulators. Do not keep claiming certified status while the gap is unresolved

#### 10.1.1 Chain of custody schemes: quick comparison

|Sector|Main CoC certification schemes|Mechanism|Verification level|
|-|-|-|-|
|Electronics / tech|CMRT (RMI); RMAP; RBA VAP|Reporting template + smelter audit|Smelter / refiner|
|Automotive / new energy|CMRT+CRT; IRMA; EU Battery Passport|Reporting + mine audit + digital passport|Mine + smelter|
|Apparel / textiles|GOTS; GRS; OCS; BCI; Fairtrade|TC+SC dual certification|Whole chain (farm → brand)|
|Food / agriculture|RSPO; RTRS; Rainforest Alliance; Fairtrade|TC+SC dual certification + EUDR statement|Farm → processing → trader|
|Forestry / paper|FSC CoC; PEFC CoC|TC+SC dual certification|Forest → processing → end product|
|Jewellery / precious metals|RJC CoC; Fairmined; RMAP Gold|Member audit + refiner certification|Mine → refiner → brand|
|Seafood|MSC CoC; ASC CoC; BAP|TC+SC dual certification|Fishery → processing → retail|
|Construction / steel and aluminium|ResponsibleSteel; ASI CoC|Site certification + CoC certificate|Mine → production → builder|

### 10.2 Electronics and technology

[Risk profile] Electronics is the main sector driving conflict minerals regulation. Tin, tantalum, tungsten and gold (3TG) are basic raw materials for electronic products. A large share comes from conflict-affected and high-risk areas (CAHRAs), especially the Democratic Republic of the Congo and its neighbours. As demand for new energy batteries has surged, the compliance of cobalt sources has become a core issue alongside 3TG.

* Core certification body: RBA (Responsible Business Alliance, formerly EICC) — the main supply chain compliance alliance in electronics and ICT. Members include major brands such as Apple, Samsung and Dell
* Core tools: CMRT (Conflict Minerals Reporting Template, run by RMI) — the common tool for collecting 3TG supply chain information; CRT (Cobalt Reporting Template) — the matching tool for cobalt supply chains, with a structure parallel to the CMRT
* RMAP (Responsible Minerals Assurance Process): third-party audits of smelters / refiners. It is the core verification point for conflict minerals compliance. Brands must make sure their 3TG / cobalt smelters / refiners are RMAP-conformant
* Regulatory requirements: Section 1502 of the Dodd-Frank Act (US listed companies); EU Conflict Minerals Regulation 2021/821 (EU importers); UFLPA (cotton / forced labour)

### 10.3 Automotive and new energy batteries

[Risk profile] The energy transition has sharply increased demand for cobalt, lithium, nickel, manganese and natural graphite. This makes the automotive sector one of the most complex sectors for mineral traceability compliance. Compared with the traditional automotive supply chain, the battery materials supply chain has more tiers (mine → refining → precursor → cathode / anode materials → cell → battery pack), so tracing is very difficult.

* RBA / Drive Sustainability: Drive Sustainability is made up of major carmakers such as BMW, Ford and Volkswagen. Its members jointly use the SAQ as a supplier self-assessment tool. The RBA VAP is a supplier audit tool; many electronics companies and carmakers already use it to manage suppliers
* EU Battery Regulation (2023/1542): requires a Battery Passport, a carbon footprint declaration and disclosure of recycled content shares. It sets mandatory supplier due diligence requirements for cobalt, lithium, nickel and natural graphite
* IRMA (Initiative for Responsible Mining Assurance): environmental and social standards at mine level. More and more major automotive OEMs (BMW, Volkswagen, Tesla and others) refer to it as their mine assessment standard
* Frontier challenge in battery traceability: cell-level traceability is a technical problem recognised across the industry. The Battery Passport will require tracing down to cell level, which means digital tracking of the whole chain from mine to vehicle

### 10.4 Apparel, textiles and footwear

[Risk profile] The apparel sector faces two layers of risk at once: raw material traceability risk (cotton origin, recycled content of synthetic fibres, leather origin) and labour risk at factory level. It is one of the sectors with the most complex supply chain compliance systems in the world.

#### 10.4.1 Chain of custody certification systems

|Standard|Operator|Scope|Key features|
|-|-|-|-|
|GOTS (Global Organic Textile Standard)|GOTS International Working Group|Organic fibre content ≥70% (label grade) or ≥95% (organic grade)|Covers social criteria + chemical requirements; the strictest overall standard for organic textiles; TC+SC dual certificate system|
|OCS (Organic Content Standard)|Textile Exchange|Verifies organic material content only; no social / chemical criteria|Lower threshold than GOTS; suits organic content claims for intermediate products|
|GRS (Global Recycled Standard)|Textile Exchange|Recycled input material content (polyester, nylon, cotton, etc.)|Core circular economy tool; covers social / chemical requirements; the whole chain must be certified|
|RCS (Recycled Claim Standard)|Textile Exchange|Verifies recycled content only; a light version of GRS|No social / chemical requirements; content claim only; low conversion cost|
|Fairtrade textiles|Fairtrade International|Fairtrade cotton and other fibres|Minimum price guarantee + Fairtrade Premium; the most direct impact at farm level|
|BCI (Better Cotton)|BCI (Better Cotton Initiative)|Sustainable cotton farming (quality improvement)|Mass balance system (not physical segregation); mainly farm training; not suitable for claims that need physical traceability|

### 10.5 Food, agriculture and beverages

[Risk profile] Deforestation, child labour, land rights abuses and competition for water are the main risks. From 2025, the EU Deforestation Regulation (EUDR) brings importers of cattle, cocoa, coffee, palm oil, soy, wood, rubber and their derived products under mandatory compliance requirements. This has reshaped the sector's DD framework.

|Certification / tool|Raw materials covered|Mechanism|Key compliance requirements|
|-|-|-|-|
|RSPO (Roundtable on Sustainable Palm Oil)|Palm oil and palm kernel oil|CoC certification; whole-chain tracing from farm to end product|Buyers must hold RSPO membership; SC/TC dual verification; RSPO-P (physical segregation) and RSPO-MB (mass balance) are the main models|
|RTRS / ProTerra (soy)|Soy (mainly from South America)|CoC certification; farm → crushing → trading → food manufacturer|Compatible with the EU EUDR; RTRS has a mature certification base mainly in Brazil / Argentina|
|Rainforest Alliance (coffee / cocoa / tea)|Coffee, cocoa, tea, bananas, flowers|Farm certification + supply chain tracing|Merged with UTZ in 2018; the standard stresses environmental protection + farmer livelihoods; the TC system is moving from batch certification to digital|
|Fairtrade International|Coffee, cocoa, sugar, bananas, cotton, gold|Minimum price guarantee + Fairtrade Premium|The Premium is reserved for community development; especially suited to smallholder organisations (cooperatives)|
|EUDR compliance|Cattle, cocoa, coffee, palm oil, soy, wood, rubber|Government regulation + industry self-regulation|Operators must collect GPS coordinates of agricultural plots; submit a due diligence statement; the risk of irreversible deforestation must be reduced to a minimum|

### 10.6 Forestry, paper and packaging

[Risk profile] Illegal logging, deforestation and loss of biodiversity are the main risks. Timber was the first regulated commodity to set up a chain of custody certification system.

* FSC CoC: the Forest Stewardship Council's chain of custody certification, the most authoritative forest product certification system in the world. Certification covers two levels, forest management (FSC FM) and chain of custody (FSC CoC). The TC+SC dual certificate mechanism is similar to the textile sector
* PEFC CoC: the Programme for the Endorsement of Forest Certification, which endorses national forest certification systems through mutual recognition (such as China's CFCC). It is especially active in Europe and, together with FSC, is one of the main certifications
* Regulatory framework: the EU Timber Regulation (EUTR, since 2013) bans placing illegally harvested timber on the EU market. From 2025 the EU Deforestation Regulation (EUDR) strengthens the requirements further — wood-related products must have geolocation data and a DD statement
* Practical DD requirements: check the status and validity of suppliers' FSC / PEFC CoC certificates every year; check that product categories match the SC; carry out extra checks on timber from high-risk regions (Southeast Asia, the Congo Basin, the Amazon)

### 10.7 Jewellery, diamonds and precious metals

* RJC CoC (Responsible Jewellery Council): a two-level certification system — (1) Code of Practices (COP) certification: an overall audit of business ethics, human rights, labour and environmental responsibility; (2) CoC certification: verifies whole-chain tracing of gold, platinum group metals (PGMs) and diamonds as they move from certified member to member. The 2024 COP/COC took effect in January 2025 and adds ESG disclosure requirements. The jewellery sector has more than 2,000 members
* Kimberley Process (KPCS): an intergovernmental certificate system for rough diamonds. It is the minimum threshold for diamond compliance in international trade. Note: the KPCS covers rough diamonds only, not cutting / polishing. Critics say its definition of "conflict diamonds" is too narrow (it covers only rebel groups, not abuses by government forces)
* Fairmined / Fairtrade Gold: mine-to-refiner CoC certification for gold / silver / platinum group metals from ASM (artisanal and small-scale mining). The standards are the strictest, but certified supply is limited. Suits brands that commit to paying a premium for ASM gold
* RMAP Gold: RMI's audit programme for gold refiners. It is similar to the RMAP for 3TG and focuses on how refiners control the risks of conflict gold and ASM gold

### 10.8 Seafood and aquaculture

* MSC (Marine Stewardship Council) CoC: certification for wild-caught seafood. The fishery must be certified to the MSC Fisheries Standard; after that, every processing / trading step must hold a CoC certificate; only then can the final product carry the blue MSC label
* ASC (Aquaculture Stewardship Council) CoC: certification for farmed seafood. The farm must be certified to an ASC farm standard; it is also traced to retail through the TC+SC dual certificate system
* BAP (Best Aquaculture Practices): a four-star certification covering farms, hatcheries, feed mills and processing plants. It is widely recognised in the US market; the more levels certified (four stars), the more complete the traceability chain
* EU IUU Regulation: all marine fishery products entering the EU must come with a Catch Certificate (CC) proving that the catch was legal and compliant; a CC issued by the flag state government is a precondition for compliance
* Labour risk: forced labour on fishing vessels is a well-documented high-risk area, especially in deep-sea fishing in Southeast Asia, such as Thailand and Indonesia. The ILO Work in Fishing Convention (C188) is the monitoring framework, but enforcement in high-risk flag states is limited

### 10.9 Construction and building materials

* ResponsibleSteel: mine-to-market CoC certification for the steel sector. Site-level certification covers environment, human rights, labour and corporate governance. It can serve as positive evidence of reduced risk in steel supply chains for construction
* ASI (Aluminium Stewardship Initiative): performance and CoC standards for the aluminium sector. The ASI CoC certificate tracks the chain of custody of aluminium from mining → smelting → processing to end product. It applies to building aluminium profiles, curtain walls and similar products
* Timber: FSC / PEFC CoC — construction timber (structural timber, flooring, formwork) falls under the certification framework described in Section 10.6
* Migrant labour risk: construction is one of the sectors with the highest share of migrant workers, especially on construction projects in the Gulf region (UAE, Qatar) and Southeast Asia. Labour risk under the Kafala system is a compliance priority. The ILO Protocol on Forced Labour (2014) and Canada's supply chain transparency act both list construction as a high-risk sector

### 10.10 Medical devices and cosmetics

* Mineral exposure: medical devices contain many critical minerals — cobalt (surgical implants, batteries), tungsten (catheters, radiation shielding), platinum group metals (conductive contacts, blood glucose meters). The 3TG / cobalt DD framework applies
* Mica (cosmetics): mica is widely used in cosmetics (for shimmer / shine in eyeshadow, lipstick and nail polish). The main supplying countries are India (Jharkhand, Bihar) and Madagascar, with very high risk of child labour and illegal mining. The Responsible Mica Initiative (RMI) is currently the main joint industry response
* Palm derivatives (cosmetics): palm oil derivatives are common in cosmetic formulas (sodium lauryl sulphate, glycerine, etc.). RSPO certification (Section 10.5) applies to palm oil derivatives in the cosmetics sector
* Regulatory requirements: EU Cosmetics Regulation / REACH — bans specific hazardous substances and requires ingredient traceability documents; FDA (US) — cosmetics production facilities must follow GMP standards; the MDR/IVDR regulations for medical devices contain supply chain documentation requirements

---

## 11. Red flags

Any one of these signals is worth following up. If two or more appear, raise the risk level.

**Documents and data**
- Documents are "too perfect": attendance records are uniform, with no overtime or exceptions at all
- Figures do not match across documents (payroll, attendance, social insurance headcount, capacity)
- The self-assessment questionnaire answers "yes" to everything, but no evidence can be shown
- Origin, smelter or raw material source is filled in with a vague name other than "unknown", or does not match public lists

**Site and people**
- Access to certain areas or at certain times is refused or restricted
- Worker interview answers are highly uniform, or managers insist on being present
- Undeclared subcontracting, outsourced processing or temporary workers
- Dormitories, fire exits or chemical storage do not match what the report describes

**Commercial and financial**
- Prices are clearly below market, with no explanation
- Frequent changes of company name, legal representative or bank account
- Signs of unpaid wages, social insurance or supplier payments
- Fees paid through third-party "consultants", or requests for cash transactions

**Supply chain**
- Several layers of traders, with no explanation of upstream sources
- Raw materials from high-risk regions or from parties linked to sanctioned entities
- Capacity does not match order volume (possible undeclared outsourcing)

---

## 12. Questions to ask

### 12.1 Buyers ask themselves

- Who approved our policy? Who is accountable for the results?
- Do we know the suppliers behind the top 20% of our spend? Where do their key raw materials come from?
- Do our purchasing practices (price pressure, rush orders, frequent order changes) create risk themselves?
- How many of last year's CAPs were closed on time? Based on what evidence?
- If we had to end a relationship with a supplier tomorrow, do we have an exit procedure?

### 12.2 Buyers ask suppliers

- Who is responsible for due diligence in your company? Show me the record of your latest management review.
- How do you select and monitor your own suppliers and subcontractors?
- What grievances from workers did you receive in the past year? How were they handled?
- Are there problems that you found yourselves and are now fixing?

### 12.3 Factories ask themselves

- For the findings of the customer's latest audit, have the root causes really been removed?
- Can our working hours, wage and social insurance records stand up to month-by-month spot checks?
- Do we know where our key raw materials and outsourced processing are?
- If we lost our biggest customer, could we pay wages and severance in full and on time?

### 12.4 What auditors will ask

- Who approved the policy? Do employees know about it?
- How was the risk assessment done? What were the results?
- Show me a corrective action item that has been closed, and the records that prove it worked.
- Who do workers go to when they have a problem? What was the most recent grievance?

---

## 13. Checklist

Filter by your role. Your ticks are saved only in this browser.

<ClientOnly><ExitChecklist lang="en" store-key="scdd-dd-en" :items="ddItems('en')" :phases="DD_PHASES.en" :roles="DD_ROLES.en" /></ClientOnly>

---

## Appendix A Minerals and Raw Material Traceability

This appendix holds the in-depth material on mineral supply chains from the original edition: mapping supply chains through several layers of traders, identifying conflict-affected and high-risk areas, mineral-specific programmes, and resource lists at smelter and mine level. It is for companies in electronics, automotive and batteries, jewellery and other sectors that use 3TG, cobalt, lithium, nickel, mica and similar minerals.

### A.1 Typical Structure of a Mineral Supply Chain and Where Information Is Lost

```mermaid
flowchart TB
  T1["Tier 1: Mine. Large-scale industrial mine (LSM) or artisanal and small-scale mining (ASM)"]
  T2["⚠ Tier 2: Primary processing / export warehouse / ore trading house (comptoir). First key point where information is lost"]
  T3["⚠ Tier 3: Intermediate traders. Sources are mixed and lots are combined, so information is diluted further"]
  T4["Tier 4: Smelter / refiner, what the OECD calls the pinch point"]
  T5["Tier 5: Material processor"]
  T6["Tier 6: Component manufacturer → product manufacturer → brand → consumer"]
  T1 --> T2 --> T3 --> T4 --> T5 --> T6
  classDef loss fill:#fdf0e6,stroke:#d9822b
  classDef pinch fill:#e8f1fb,stroke:#2f6fb5
  class T2,T3 loss
  class T4 pinch
```

::: info Core tension
The OECD DDG requires traceability up to the smelter, and the RMI's RMAP audits only smelters. Even when a smelter passes RMAP, this does not mean its raw material sources are free of problems. It only means the smelter applied the OECD process in its own sourcing. Before ASM minerals reach a formal smelter, they often pass through 2-4 traders. At each layer, ore can be mixed (commingling), which makes traceability very hard in practice.
:::

### A.2 The Trader Problem: How Information Is Systematically Hidden

**Pattern A: Legal Commingling**

Traders combine ore from several mines. There is usually a legitimate business reason, but after combination a lot can no longer be traced precisely to a single mine.

• How to identify: If the purchase volume covered by certificates of origin is much smaller than the actual shipment volume, sources have been combined. Ask the supplier for source details for each lot (Lot Traceability Record).

• Response: Accept reasonable commingling, but require the trader to show that each source mine has had an OECD compliance assessment. At minimum, ask for the GPS coordinates and compliance status of each mine.

**Pattern B: Relabeling**

Minerals from high-risk sources are given origin labels from low-risk countries. This is very common in the DRC and Central Africa.

• Red flags: Claimed origin is a low-risk area, but the price is well below market; certificate of origin does not match the logistics route; no export-country customs records can be provided.

• Verification: Cross-check the mine coordinates reported by the trader against the IPIS DRC map; ask for the export declaration, not only the certificate of origin; check that the logistics route makes geographic sense for the declared origin.

**Pattern C: Layered Beneficial Ownership**

Traders use several legal entities to separate themselves from high-risk links (for example, armed groups holding shares), and so "launder" problem minerals.

• How to identify: Cross-check the trader's ultimate beneficial owner (UBO) against OpenSanctions, OFAC and UN sanctions lists. Ask the trader for a UBO declaration and compare it with local business registration records.

• Limits: Business registration data in low-income countries varies in quality, and UBO declaration systems are weak. IPIS field survey reports and Global Witness investigations can be used as additional signals.

**Pattern D: ASM/LSM Mislabeling**

Artisanal minerals are labelled as coming from an industrial mine that holds a formal mining licence.

• How to identify: Check whether the mine's declared production matches customs export volumes. If actual exports are much higher than declared production, ASM minerals may have been mixed in. Commission IPIS or a similar organisation to carry out a site check and confirm the mine's real size.

### A.3 Practical Steps for Supply Chain Mapping

```mermaid
flowchart TB
  S1["1 List the minerals you buy"] --> S2["2 Identify direct suppliers and collect basic information"]
  S2 --> S3["3 Collect mineral traceability declarations"]
  S3 --> S4["4 Compare smelters with the RMI conformant list"]
  S4 --> D{"High-risk mineral?"}
  D -->|Yes| S5["5 Extend to the trader level"]
  D -->|No| S6["6 Build the supply chain map"]
  S5 --> S6
```

1. **List the minerals you buy.** Confirm OECD priority minerals (3TG, cobalt), EU Batteries Regulation minerals (lithium, nickel, cobalt, natural graphite) and minerals of extended concern (mica, bauxite, tungsten, PGMs).
2. **Identify the direct suppliers** involved with these minerals and collect basic information (business licence, registered address, main customers, annual purchase volume, description of their relationship with traders/mines).
3. **Ask direct suppliers to complete a mineral traceability declaration form.** It should give a list of source smelters (with RMI IDs), the trader relationship chain (at least up to the first trader), and further explanation for smelters not covered by RMAP.
4. **Compare the smelter names** provided by suppliers with the RMI list of conformant smelters. For smelters not on the list, ask the supplier to explain their compliance status. Depending on the risk, decide whether to commission verification or require a change of source.
5. **For high-risk minerals** (conflict minerals, high ASM share), extend to the trader level. Ask for records of mine site visits, or commission IPIS or an equivalent organisation to carry out a site check.
6. **Bring all of this information together in a supply chain map** (spreadsheet or a visual tool such as Sourcemap). Mark the risk status and open verification items for each node.

::: tip ASM practice tip
For ASM-sourced minerals, do not aim for the same traceability precision as for industrial mines. This is not possible in practice. The OECD DDG position is "proportionality": what matters is being able to show you took reasonable steps in line with the risk. Acceptable alternative routes include: suppliers using the CRAFT Code self-assessment; joining certification programmes such as Fairmined or the Fair Cobalt Alliance; or commissioning a recognised body to do an independent site visit and assessment.
:::

### A.4 Identifying Conflict-Affected and High-Risk Areas: A Triangulation Set

Using any one conflict database on its own leads to missed or wrong judgements. We suggest using the following combination:

• HIIK Conflict Barometer (published every December): gives a high-level classification of conflict areas (levels 1-5). Useful for setting a yearly risk baseline and for an initial view of which source regions count as CAHRAs.

• ACLED (updated in real time): locates conflict events down to county level. You can overlay these with the mine coordinates suppliers (claim to) use. If armed conflict events were recorded within 50 km of the mine in the past 12 months, raise the risk level. The ACLED API supports queries by geographic coordinates and can be built into automated systems.

• IPIS DRC mine site database: mine-level data for the DRC, the Republic of the Congo and the Central African Republic, covering more than 2,800 mine sites, with armed group presence, minerals and mining status. For companies buying DRC minerals, this is an essential direct data source.

::: tip Worked example
A supplier says its cobalt comes from an LSM mine in eastern Congo. Steps: (1) search the mine coordinates on the IPIS map; (2) query ACLED for events within 50 km of those coordinates in the past 12 months; (3) use HIIK's conflict rating for the DRC's Katanga province as background; (4) decide overall whether the CAHRA criteria are met. If all three sources show active armed groups in the area, mark the source as "CAHRA high risk". This triggers a requirement for an independent third-party mine site check.
:::

### A.5 How to Use Mineral-Specific Programmes in Practice

**Type 1: Sourcing-decision triggers — whether a site is on the list directly affects sourcing decisions**

• RMI RMAP RMI RMAP conformant smelter list (3TG + cobalt): the only smelter audit programme explicitly recognised under Dodd-Frank and by the OECD. It is the core compliance tool in electronics and automotive. If a supplier uses a smelter that is not on the conformant list, this should directly trigger a corrective action request.

• LBMA LBMA Responsible Gold refiners list: linked to the OFAC SDN list (a sanctioned refiner automatically loses LBMA recognition). Must be checked in gold-related sectors.

• RJC RJC certified members list (gold / PGMs / diamonds): whole-chain certification for the jewellery sector.

**Type 2: Sourcing support — certification supports positive statements, but its absence does not directly trigger a breach**

• ASI (aluminium) Certified sites can be treated as lower-risk sources in the aluminium supply chain. Coverage is still growing.

• CopperMark / NickelMark Covers copper, nickel, zinc and molybdenum. Certified mines and refiners can be used as evidence of lower risk. NickelMark is CopperMark's extension for nickel and shares the same infrastructure.

• ResponsibleSteel Certified sites can be treated as a positive signal in the steel supply chain.

• Fair Cobalt Alliance (cobalt) The Fair Cobalt Alliance's cobalt credits mechanism is one of the few tools today that can deal with ASM cobalt sources.

**Type 3: ASM-specific — designed for informal mining, with standards different from industrial mines**

• CRAFT Code v2.1 Open-source framework (CC BY-SA 4.0). Version 2.1 (October 2024) is fully aligned with the OECD DDG. It is the most practical tool for assessing ASM supply chains.

• Fairmined For ASM gold, silver and PGMs. It has the strictest certification standard, but certified supply is limited.

• Responsible Mica Initiative Specific to mica from India and Madagascar. It is the main tool for the cosmetics and automotive coatings sectors to manage mica risk.

### A.6 Smelter / Refiner Audit Programmes

> RMI RMAP (3TG + cobalt conformant smelter list)
  https://www.responsiblemineralsinitiative.org/rmap/conformant-smelters-and-refiners/

-> Look up the conformant smelter list; see which smelters have an active audit status

> LBMA Responsible Gold refiners list
  https://www.lbma.org.uk/responsible-sourcing/responsible-sourcing-gold/gold-refiners

-> Compliance checks on gold refiners; linked to OFAC

> RJC certified members search (gold / PGMs / diamonds)
  https://www.responsiblejewellery.com/members/

-> Search for full supply chain certification in the jewellery sector; the 2024 COP/COC took effect in January 2025

### A.7 Mine-Level Certification Programmes

> IRMA certified sites search
  https://responsiblemining.net/irma-certification/certified-sites/

-> Social and environmental performance certification for industrial mines; covers all minerals (excluding energy minerals); v2.0 under revision

> Fairmined list of certified mining organisations
  https://fairmined.org/fairmined-certified-mines/

-> Certification for ASM gold, silver and PGMs; one of the strictest ASM standards

> CRAFT Code v2.1 (open-source framework, CC BY-SA 4.0)
  https://www.craftmines.org/the-code/

-> ASM due diligence assessment framework, fully aligned with the OECD, free to use

> Fair Cobalt Alliance / Re|Source (cobalt credits + traceability)
  https://faircobaltalliance.org/

-> Credits mechanism and blockchain traceability platform for the ASM cobalt supply chain

> Alliance for Responsible Mining (ARM) — home of Fairmined
  https://www.responsiblemines.org/en/

-> The largest organisation promoting responsible sourcing of ASM minerals

### A.8 Tools for Identifying Conflict-Affected and High-Risk Areas (CAHRAs)

> HIIK Conflict Barometer (Heidelberg)
  https://hiik.de/conflict-barometer/?lang=en

-> Yearly global conflict ratings, published every December; used to set the yearly CAHRA baseline

> ACLED armed conflict database (with API)
  https://acleddata.com/data/

-> Real-time conflict events; supports coordinate queries and overlay with mine locations; free with registration

> Fund for Peace Fragile States Index (FSI, with Excel download)
  https://fragilestatesindex.org/excel/

-> Yearly country fragility scores; used for geographic risk scoring

> IPIS interactive map of Congo Basin mine sites (DRC/COG/CAR)
  https://ipisresearch.be/mapping/webmapping/drcongo/

-> Records of armed activity at 2,800+ DRC mine sites; the most important public data for DRC supply chains

> Global Witness investigations library
  https://www.globalwitness.org/en/campaigns/conflict-minerals/

-> In-depth case investigations, with evidence of specific conflict mineral trading chains

> Enough Project — DRC minerals reports
  https://enoughproject.org/

-> In-depth investigations into armed groups and mineral financing in the Democratic Republic of the Congo

### A.9 Mineral-Specific Responsible Sourcing Programmes

> ASI — Aluminium Stewardship Initiative (certified entities search)
  https://aluminium-stewardship.org/asi-certifications/certified-entities/

-> Certification across the whole aluminium value chain

> CopperMark (copper / nickel / zinc / molybdenum, certified participants)
  https://coppermark.org/participants/

-> Mine and refiner certification, covering 30%+ of global copper production

> NickelMark (nickel, CopperMark extension)
  https://nickelinstitute.org/en/sustainability/esg/responsible-sourcing-and-esg-due-diligence

-> Due diligence framework for the nickel supply chain, sharing CopperMark's structure

> Responsible Mica Initiative (mica, India / Madagascar)
  https://responsible-mica-initiative.com/our-members/

-> Mica supply chain certification; must be checked in cosmetics and automotive coatings

> ResponsibleSteel (steel, certified sites)
  https://www.responsiblesteel.org/find-certified-sites/

-> Whole-chain steel certification, covering 80+ sites

> TI-CMC — Tungsten Industry Conflict Minerals Council
  https://www.ti-cmc.org/

-> OECD compliance validation mechanism for the tungsten sector

> Cobalt Institute Responsible Sourcing standard (2021 edition)
  https://www.cobaltinstitute.org/responsible-supply-chain/

-> Due diligence standard for cobalt refiners

> LME responsible sourcing requirements (mandatory public disclosure from April 2025)
  https://www.lme.com/Sustainability-and-Physical-Markets/Sustainability/Responsible-sourcing

-> Compliance requirements of the main metals exchange

> Global Battery Alliance — Battery Passport
  https://www.globalbattery.org/battery-passport/

-> Whole-chain traceability for EV battery supply chains, responding to the EU Batteries Regulation

> RJC — Responsible Jewellery Council (gold / PGMs / diamonds)
  https://www.responsiblejewellery.com/

-> Full supply chain standard for the jewellery sector, including Chain of Custody certification, 2,000+ members

---

## Appendix B Complete Sample Documents

Below are fully completed samples of three documents, to show the depth of content and writing style of real documents. The samples are based on a hypothetical "mid-sized export manufacturer (electronics sector, annual turnover RMB 500 million, mainly supplying European and US brands)". Adjust them to your own situation.

### B.1 Supply Chain Due Diligence Policy — Completed Sample

────────────────────────────────────────────────────────────────────────

Document No.: DD-POL-001 v1.0

Effective date: 1 January 2025

Approved by: Chief Executive Officer, Li \[surname]

Next review date: 1 January 2026

────────────────────────────────────────────────────────────────────────

Article 1 Purpose and Commitment

\[Company name] ("the Company") commits to identify, prevent, mitigate and account for adverse impacts on human rights, labour rights, the environment and business ethics at all tiers of its supply chain. In doing so, the Company follows the framework of the OECD Due Diligence Guidance for Responsible Business Conduct (2018) and the UN Guiding Principles on Business and Human Rights (UNGPs, 2011).

This policy meets the minimum requirements of the following laws and regulations, while moving towards higher standards: China's Guidelines on Compliance Management of Enterprises' Overseas Operations (Ministry of Commerce, 2021); the US UFLPA (2022, applies to products exported to the US); Germany's Supply Chain Due Diligence Act (LkSG, 2023, applies to products made for German customers); the EU Corporate Sustainability Due Diligence Directive (CSDDD, 2024, applies to business supplying EU customers).

Where this policy and local law differ, the Company follows the higher standard.

Article 2 Scope

Who: This policy applies to all Company employees (including regular employees and agency workers) and to third-party agents who carry out purchasing in the Company's name.

Supply chain: Priority coverage is the Company's direct suppliers (Tier 1; direct suppliers making up more than 90% of annual purchase value must complete all due diligence procedures required by this policy). Coverage must extend to Tier 2 and raw material sources when: purchasing 3TG minerals (tin, tantalum, tungsten, gold) or cobalt-related materials; purchasing agricultural products with known forced labour risk (cotton, mica); a customer requests due diligence on a specific supplier or raw material source.

Topics: forced labour (including debt bondage, coercive recruitment and human trafficking); child labour (no one under 18 in industrial settings); unsafe working conditions and occupational injuries and deaths; forced or excessive overtime; any form of employment discrimination; denial of freedom of association and the right to collective bargaining; bribery, corruption and commercial fraud; violations of land rights and forced relocation; illegal discharge of toxic or hazardous substances and pollution; illegal mining and sourcing of products from mines controlled by armed groups.

Article 3 Due Diligence Process

The Company carries out ongoing supply chain due diligence in line with the OECD DDG five-step framework:

• Step 1 Establish management systems: keep this policy and its supporting documents (SCoC, SAQ, risk assessment method, grievance procedure) effective; appoint internal owners; secure a budget for due diligence.

• Step 2 Identify and assess risks: each year, carry out a systematic risk assessment of the direct supplier base; collect SAQ data; cross-check against third-party public databases (see the Supplier Risk Assessment Procedure, DD-PROC-002).

• Step 3 Design and implement responses: set corrective action plans (CAPs) for the risks identified; support supplier capacity building; commission third-party verification for high-risk suppliers; start the exit procedure for serious violations that cannot be corrected.

• Step 4 Track effectiveness: review CAP status every quarter; assess the effectiveness of the due diligence system every year; report KPIs to senior management.

• Step 5 Communicate and disclose: publish a supply chain sustainability report every year; provide CMRTs and related due diligence information to brand customers; meet mandatory reporting duties to regulators (where applicable).

Article 4 Supplier Requirements

All suppliers must sign the Supplier Code of Conduct (SCoC, document No. DD-COC-001) and commit to follow it before business starts. The SCoC is a legally binding annex to the purchase contract. A breach of the SCoC is a material breach of the purchase contract, and the Company may suspend purchasing or terminate the contract immediately.

Suppliers must cooperate with the following activities under this policy: completing the Supplier Due Diligence Questionnaire (SAQ) each year and providing supporting documents; accepting on-site or remote assessments by the Company or a third-party verification body it authorises; setting and carrying out corrective action plans for non-conformities found; for mineral-related suppliers, also following the Supplementary Requirements for Responsible Mineral Sourcing (DD-PROC-003), including providing CMRT reports and proof of smelters' RMAP conformance status.

Article 5 Responsibilities and Governance

The Compliance Department is responsible for day-to-day implementation of this policy. Its duties include: coordinating supplier risk assessments; collecting and first-checking SAQs; commissioning and managing third-party verification; tracking corrective action plans; preparing the annual report.

The Procurement Department is responsible for building due diligence requirements into supplier onboarding and renewal decisions, and for passing supplier risk signals to the Compliance Department.

The Supply Chain Sustainability Committee (cross-functional, with representatives from procurement, compliance, legal, quality and finance) meets once a quarter. It reviews due diligence progress and decides how to handle high-risk suppliers. The committee reports to the Chief Executive Officer, who is accountable to the Board's ESG Committee.

Article 6 Reporting Channels and Grievance Mechanism

Any supply chain worker, community member, supplier employee or Company employee can submit a grievance or report related to this policy through these channels:

Reporting email: supply-ethics@\[company domain].com (Chinese and English, received 24 hours a day)

Reporting hotline: \[phone number] (answered during working hours)

Anonymous reporting platform: \[platform link] (fully anonymous submission supported; the system does not record IP addresses)

The Company commits to: give an initial response within 5 working days of receiving a grievance; complete investigation and handling of serious grievances within 30 working days; protect reporters from any form of retaliation throughout; not disclose reporter information to the party reported. Grievance outcomes will be included in the annual due diligence report in anonymised, aggregated form.

────────────────────────────────────────────────────────────────────────

::: tip Note on the sample
The sample above is about 650 Chinese characters long in the original. A stand-alone policy document is usually 1,500-3,000 characters, with more detailed procedure descriptions. Note: the blanks in this sample (such as phone number and company name) must be completed before the document is published. Before publication, have legal counsel review it to make sure it matches local legal requirements.
:::

### B.2 Supplier Mineral Traceability Declaration Form — Completed Sample

────────────────────────────────────────────────────────────────────────

Document No.: DD-FORM-003 Supplier Mineral Traceability Declaration Form (3TG + cobalt)

Reporting cycle: yearly (deadline: 31 January each year, reporting data for the previous calendar year)

How to submit: upload through the supplier portal (portal.\[company domain].com), or send to supply-minerals@\[company domain].com

────────────────────────────────────────────────────────────────────────

Part 1 Supplier Basic Information

Supplier name (full legal name in Chinese): \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

Unified social credit code (or overseas business licence number): \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

Main product categories (supplied to the Company): \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

Contact name and position: \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

Contact email and phone: \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

Declaration date: \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

Part 2 Declaration of Mineral Content in Products

Question 1: Do the products your company supplies to the Company contain any of the following minerals (including in alloys, compounds or other processed forms)? Tick "Yes / No / Not applicable" for each mineral:

□ Tin (Sn) and its compounds (e.g. solder, tin plating, tin oxide)  Yes □ / No □ / Not applicable □

□ Tantalum (Ta) and its compounds (e.g. tantalum powder for capacitors, tantalum oxide)  Yes □ / No □ / Not applicable □

□ Tungsten (W) and its compounds (e.g. cemented carbide, tungsten wire)  Yes □ / No □ / Not applicable □

□ Gold (Au) and its alloys (e.g. gold plating, gold wire, gold solder)  Yes □ / No □ / Not applicable □

□ Cobalt (Co) and its compounds (e.g. battery cathode materials, cemented carbide, coatings)  Yes □ / No □ / Not applicable □

If you answered "No" or "Not applicable" for all minerals above, sign this declaration and submit: I / we declare that the products above contain no 3TG or cobalt. If this declaration is wrong, I / we accept the related legal liability. Signature: \[], Date: \[]. Then skip Parts 3 to 5 and submit this form directly.

Part 3 Smelter / Refiner Information (for each mineral answered "Yes" in Part 2, fill in one table per mineral; if several smelters are involved, copy the rows)

Tin smelter information table:

Full smelter / refiner name (in English): \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

Country where smelter is located: \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

RMI RMAP status: Conformant (Active) □ / In progress □ / Not participating □ / Don't know □

If RMI conformant, RMAP ID: \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

If not conformant, describe the smelter's compliance status and how you check its sources: \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

(Note: the format for the other minerals — gold, tantalum, tungsten, cobalt — is the same and is left out here)

Part 4 Country of Origin and Source Declaration

Question 2: Main source countries of the raw materials for these minerals (the country where the source mine is, not where the smelter is): \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

Question 3: Do these source countries include any CAHRA (conflict-affected and high-risk area)? Reference: HIIK conflict level 3 or above, or high-risk areas identified by the OECD.

Yes □ (please give further information in Part 5) / No □

Part 5 CAHRA Source Details (complete only if you answered "Yes" to Question 3 in Part 4)

Question 4: Describe the due diligence measures your company has taken for minerals from CAHRA sources (tick all that apply):

□ We have asked upstream suppliers to complete the CRAFT Code self-assessment and provide the report

□ We have commissioned a third party to carry out an independent on-site assessment of the mine site

□ We have checked the mine coordinates against the IPIS database and confirmed the site is not listed as controlled by armed groups

□ We are moving to RMAP-conformant sources; expected completion date: \[\_\_\_\_]

□ Other (please describe): \[\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_]

Part 6 Declaration and Signature

We declare that the information above is true, accurate and complete. If any information is false or wrong, we accept liability for breach and support the contract terms between the two parties on handling untrue information. We agree that the Company may upload the smelter names and RMAP status in this form to the RMI data platform, or disclose them to brand customers (to meet brand customers' due diligence requirements), after removing our commercially sensitive information.

Authorised signatory name: \[**] Position: \[**] Signature: \[\_\_\_\_] Date: \[\_\_\_\_\_\_\_\_]

Company seal: (please stamp)

────────────────────────────────────────────────────────────────────────

### B.3 Corrective Action Plan (CAP) — Completed Sample

Below is a sample CAP for a typical "major non-conformity": the supplier used a tin smelter that is not on the RMI RMAP conformant list.

────────────────────────────────────────────────────────────────────────

Corrective Action Plan (CAP)

Document No.: CAP-2025-032 Date opened: 15 March 2025

Supplier name: \[XXXXX Co., Ltd.] Supplier ID: SUP-0078

Related audit report: DD-RPT-2025-028 (audit body: \[audit body name]; verification date: 10 March 2025)

Company internal tracking owner: Wang \[surname], Procurement Compliance Specialist, wang@\[company domain].com

────────────────────────────────────────────────────────────────────────

[Description of Non-conformity]

In its CMRT report, the supplier declared a tin smelter named "\[smelter name]" (country: Indonesia), used for the solder in the \[product name] supplied to the Company. On checking, this smelter does not appear on the latest RMI RMAP conformant smelter list (checked on 14 March 2025). The supplier could not provide proof that the smelter has passed an audit under any equivalent recognised programme.

[Related Standard Clauses]

OECD DDG minerals guidance Step 3 (design and implement a strategy to respond to identified risks); Supplier Code of Conduct clause 6.2 (mineral sourcing compliance requirements); the Company's Supplementary Requirements for Responsible Mineral Sourcing (DD-PROC-003) clause 4.1.

[Severity Rating]

■ Major — the smelter's RMAP status is unknown. There is a risk that the mineral sources do not meet OECD DDG requirements, but there is not yet direct evidence that the minerals come from a CAHRA. If a CAHRA origin is confirmed, upgrade to "Critical".

[Root Cause Analysis]

When choosing smelters, the supplier had no "RMAP status check" procedure. It chose suppliers only on price and supply capacity, which led to a non-RMAP smelter being included as a source. Root causes: (1) the supplier's purchasing policy does not state an RMAP conformance requirement; (2) the purchasing decision process has no RMAP status review step.

[Correction]

(Immediate handling of what has already happened)

Action 1: The Company immediately stops accepting product lots sourced from this smelter, until the supplier provides proof of a compliant source or completes correction.

Owner: Wang \[surname], Company Procurement Department Deadline: 18 March 2025 (immediate)

Action 2: Within 5 working days, the supplier must give a written explanation confirming whether the smelter is taking part in an RMAP audit, the expected completion date, and whether an RMAP-conformant alternative smelter is available.

Owner: Supplier \[contact name], Purchasing Director Deadline: 22 March 2025

[Corrective Action]

(Systematic improvement of the management gaps that caused the problem)

Action 3: The supplier must add an RMAP conformance check to its smelter selection procedure. Specific measures: revise the supplier qualification checklist in its Purchasing Management Procedure to add a "smelter RMAP status check (3TG/cobalt)" step; appoint a named person to check the smelters in use against the RMI conformant list every quarter and record the results.

Owner: Supplier \[contact name], Purchasing Director Deadline: 15 May 2025

Action 4: If the smelter still cannot provide proof of RMAP conformance within 60 days, the supplier must switch to an alternative smelter on the RMI conformant list, and submit an updated CMRT report within 5 working days after the switch.

Owner: Supplier \[contact name], Purchasing Director Deadline: 15 May 2025 (if triggered)

[Verification Method]

Verification of Action 3: the Company's Compliance Department will verify through document review (asking the supplier for the revised Purchasing Management Procedure and the first RMAP status check record), to be completed by 20 May 2025.

Verification of Action 4 (if triggered): the Company's Compliance Department will check the updated CMRT report and confirm the new smelter is on the RMI conformant list, to be completed by 22 May 2025.

[Current Status]

□ Open □ In Progress □ Closed, verified

Closing date: \[to be completed] Closure confirmed by (Company): \[to be completed]

────────────────────────────────────────────────────────────────────────

---

## Appendix C Using AI and automation to support due diligence

### C.1 What you can automate and what you cannot

**Well suited to automation**

• Regular screening against sanctions lists and entity lists (OFAC SDN, UFLPA, BIS Entity List and EU sanctions lists all offer bulk downloads in machine-readable formats)

• Regular refresh of public databases (ACLED conflict data, HIIK annual report, updates to the RMI list of conformant smelters, annual release of the CPI index)

• Automatic calculation and update of supplier risk scores (based on scoring rules you have already set, recalculated automatically after each data update)

• Due-date reminders and workflow triggers (reminders when a corrective action plan is due, warnings when an audit report is about to expire, automatic sending of SAQ update requests)

• Collecting CMRT data and converting formats

• Alerts on changes to policy texts (use an LLM to monitor official updates from the OECD, the EU and national legislatures, and push summaries)

**Do not rely fully on automation for**

• Assessing the content of a supplier's corrective action plan (Is it substantive? Is the root cause analysis correct?)

• Judging the quality of worker interviews and on-site verification

• Characterising risk in complex cases (for example, whether a trader has a substantive link to armed groups)

• Designing exit decisions and remediation actions

### C.2 Machine-readable sources of public data

• Sanctions lists OFAC SDN list: updated daily, bulk XML download. URL: https://www.treasury.gov/ofac/downloads/sdn.xml
(You can parse it directly with Python's xml.etree library or pandas.)

• BIS Entity List US BIS Entity List: available as CSV/Excel download. We suggest downloading it every month and comparing it with your supplier database.

• OpenSanctions OpenSanctions API (opensanctions.org/api/): brings together 329 sanctions sources. It offers a free API for research and a commercial bulk screening API. It is suitable for building an internal sanctions screening service.

• ACLED conflict data ACLED API (acleddata.com): register for free to get an API key. You can query conflict events by country, time range and coordinate range. You can call it directly with the Python requests library.

• RMI RMAP list RMI list of conformant smelters: RMI provides an Excel download. We suggest downloading it every quarter, comparing it automatically with the smelter list for your supply chain, and flagging changes in status.

• Annual index data TI-CPI, FSI, Freedom House and other annual indices all offer Excel/CSV downloads. We suggest triggering an automatic recalculation of supplier risk scores after each annual index release.

### C.3 Suggested architecture for automated workflows

An automation architecture for a mid-sized compliance team (3–10 people) that needs no large IT investment:

• Data layer: set up a central supplier database (Airtable, Notion or PostgreSQL). Fields include: basic supplier information, risk scores (each dimension + overall), audit status, corrective action plan status, date of last update.

• Data refresh layer: use Python scripts (deployed on GitHub Actions, AWS Lambda or any scheduled task service) to download and parse the public data above at regular intervals (daily/weekly/quarterly), and update the relevant risk factors in the supplier database.

• Risk calculation layer: write the scoring formulas in Sections 5.3–5.8 as functions. After each data refresh, recalculate the overall risk score automatically. Flag suppliers whose score changes by more than a threshold (for example, a change of more than 10 points at once), and send an alert to the compliance team's email or Slack channel.

• Workflow layer: use low-code tools such as Zapier, n8n (open source) or Power Automate to: send a reminder email automatically 15 days before an SAQ deadline; trigger a workflow to schedule a new audit 60 days before an audit report expires; send a reminder to the internal owner 10 days before a corrective action plan is due.

• LLM integration layer (policy monitoring): use an LLM to analyse updates from sources such as the OECD, EU legislation websites and the US Federal Register at regular intervals, and extract summaries of regulatory changes relevant to supply chain due diligence. An LLM can also help draft policy updates (published after human review), cutting the policy update cycle from months to weeks.

### C.4 Using AI tools for risk intelligence analysis

• News monitoring and summaries: set up an LLM to scan the latest reports on the websites of Global Witness, the Business \& Human Rights Resource Centre and IPIS at regular intervals. It extracts information related to your supplier list or sourcing mine areas and produces a weekly briefing.

• CMRT data extraction: automatically extract smelter lists from the CMRT Excel files that suppliers submit, combine them into your internal database format, compare them automatically with the RMI conformant list, and flag smelters that are not on the list.

• Consistency analysis of supplier answers: put supplier SAQ answers into an LLM to identify internal contradictions (for example, wage data that does not match working hours data) and deviations from what is common in the industry. The LLM analysis is only support. Compliance staff make the final judgement.

• Drafting corrective action plans: based on the non-conformities in a verification report, use an LLM to generate a first draft CAP (including suggested corrective actions and deadlines). After human review, use it as the starting document for discussion with the supplier. This can cut the time to prepare a CAP from several days to a few hours.

::: warning Important limit
All AI-generated analysis and documents must have a substantive review by compliance staff. In particular, final confirmation that a supplier is on a sanctions list, risk rating decisions and approval of corrective action plans must be done by qualified people (AI is a tool for efficiency, not the decision-maker).
:::

### C.5 A framework for choosing between a commercial platform and your own system

• Commercial platform New compliance programme (<500 suppliers, team <5 people): start with ready-made platforms such as Assent Compliance (minerals) or EcoVadis (general ESG). Main questions: Does it support automated CMRT collection? Does it support Chinese?

• Hybrid approach Upgrading a mature programme (500–5,000 suppliers, dedicated compliance team): add automation scripts on top of a commercial platform (sanctions list refresh, automatic risk score calculation). IntegrityNext or Sphera can serve as the platform backbone, combined with a custom module for mineral traceability.

• Your own system Large, multi-category supply chain (>5,000 suppliers or special industry needs): consider building your own, or a deeply customised, supply chain intelligence system. Integrate ACLED/RMI/OFAC data pipelines and connect it to your ERP system (SAP/Oracle), so that sourcing decisions and compliance risk are linked in real time.

### C.6 Lessons from practice

**BP-15 Start automation with the "single task with the highest ROI"**

Good practice: do not try to automate the whole due diligence process at once. The system becomes too complex and hard to maintain. Start with the single tasks with the highest ROI: automated sanctions list screening (automatic download + comparison every quarter, saving 3–4 hours of manual work each time) and automated comparison with the RMI conformant smelter list (automatic download + comparison with CMRT data every quarter, saving 2–3 hours of manual work each time). Together these two take about 2–3 working days to set up, but save about 30–40 hours of manual work each year, and clearly improve timeliness and accuracy. Once these two run reliably, extend step by step to other automated tasks.

**BP-16 Let the LLM help draft, but set a clear "review threshold"**

Good practice: when you use an LLM (such as the Claude API) to help draft policy documents and corrective action plans, set up a clear checklist of "minimum human review requirements". Make sure every LLM-generated document is checked item by item against this checklist before it is issued. The checklist should at least include: Are the names and articles of the laws cited correct? Have the specific supplier details been filled in correctly (and not left as the LLM's template placeholders)? Are the deadlines for corrective action realistic (and not generic suggestions from the LLM)? Are the signature blocks complete? Making this checklist a fixed review step keeps the efficiency of the LLM and makes sure the documents are legally reliable.

========================================================================

For the full prompt library, see [Using AI to generate custom compliance documents](/en/ai-prompts).

---

## Appendix D Resource index

For terms and abbreviations, see the [Glossary](/en/glossary).

### D.1 Sanctions and entity lists (all offer bulk download)

> OpenSanctions (brings together 329 sanctions sources, with API)
  https://www.opensanctions.org/

-> Free for research; commercial API for bulk screening; recommended for screening against many lists at once

> OFAC SDN list (XML/CSV bulk download)
  https://www.treasury.gov/ofac/downloads/sdn.xml

-> The most important US sanctions list, updated daily, supports automated bulk parsing

> US BIS Entity List (Excel download)
  https://www.bis.doc.gov/index.php/policy-guidance/lists-of-parties-of-concern/entity-list

-> US export control entity list, mainly affects technology goods

> UFLPA Entity List (DHS/CBP)
  https://www.dhs.gov/uflpa-entity-list

-> Entities linked to forced labour in Xinjiang, new entries added regularly, quarterly automated screening recommended

> EU Financial Sanctions Database (FSF) and Sanctions Map
  https://www.sanctionsmap.eu/

-> Interactive EU sanctions map; the financial sanctions database offers bulk download

> UN Security Council Consolidated Sanctions List (XML download)
  https://main.un.org/securitycouncil/en/content/un-sc-consolidated-list

-> The global minimum baseline sanctions list, 727 individuals + 273 entities

> CBP WROs/Findings (US forced labour withhold release orders)
  https://www.cbp.gov/trade/forced-labor/withhold-release-orders-and-findings

-> US Customs detention orders, product-level records of forced labour enforcement

### D.2 Country/regional risk indices

> Transparency International CPI (with Excel download)
  https://www.transparency.org/en/cpi

-> Corruption Perceptions Index, published yearly, a core data source for geographic risk scoring

> Freedom House Freedom in the World report
  https://freedomhouse.org/report/freedom-world

-> Annual ratings of political rights and civil liberties, 195 countries

> WJP Rule of Law Index (with data download)
  https://worldjusticeproject.org/rule-of-law-index/

-> Quantified rule-of-law data for 143 countries, covering 8 dimensions including corruption, fundamental rights and regulatory enforcement

> Walk Free Global Slavery Index
  https://www.walkfree.org/global-slavery-index/

-> Country estimates of forced labour and modern slavery, 160 countries

> ITUC Global Rights Index (annual)
  https://www.ituc-csi.org/global-rights-index

-> Annual rating of workers' rights protection, 149 countries

> US DoL ILAB List of Goods (Excel download)
  https://www.dol.gov/agencies/ilab/reports/child-labor/list-of-goods

-> List of child labour/forced labour covering 204 goods x 82 countries, greatly expanded in 2024

### D.3 ESG and labour assessment platforms

> EcoVadis supplier sustainability ratings
  https://ecovadis.com/

-> 150,000+ companies rated, questionnaire + document review, no on-site verification

> CDP Supply Chain programme
  https://www.cdp.net/en/supply-chain

-> Supplier environmental data disclosure, annual disclosure cycle, 45,000+ suppliers taking part

> KnowTheChain forced labour benchmark
  https://www.business-humanrights.org/en/from-us/knowthechain/

-> Due diligence maturity scores and good practice for companies in electronics, apparel and food

> Business \\\\\\\& Human Rights Resource Centre
  https://www.business-humanrights.org/

-> The largest public database of news and cases on business and human rights

> CHRB — Corporate Human Rights Benchmark (WBA)
  https://www.worldbenchmarkingalliance.org/benchmark/corporate-human-rights-benchmark

-> Benchmark of human rights performance of 100 companies, including supply chain due diligence indicators

### D.4 Automation, AI and trade data tools

> OpenSanctions API (sanctions screening API)
  https://www.opensanctions.org/api/

-> One API for 329 sanctions sources, free (non-commercial) and commercial versions available

> ACLED API (real-time conflict data API)
  https://acleddata.com/data/

-> Query real-time conflict data by coordinates/country/time range, free registration

> Sourcemap — supply chain mapping and monitoring
  https://www.sourcemap.com/

-> Supply chain mapping + satellite monitoring + AI fraud detection

> Assent Compliance — minerals compliance automation
  https://www.assent.com/

-> Platform dedicated to minerals compliance, automates CMRT collection and smelter screening

> IntegrityNext — multi-tier supply chain compliance
  https://www.integritynext.com/

-> Used by 500+ procurement teams, covers REACH/EUDR/conflict minerals/carbon emissions

> Sphera SCRM — supply chain risk management
  https://sphera.com/solutions/supply-chain-risk-management/

-> Real-time risk monitoring + AI alerts, suited to large supply chains

> Import Genius — trade data analysis
  https://www.importgenius.com/

-> 8M+ company trade records, to verify supplier credibility and supply chain relationships

> Panjiva (S\\\\\\\&P Global) — supply chain intelligence
  https://panjiva.com/

-> Trade records for 9M+ companies from 30 data sources, supply chain visibility analysis

### D.5 Main international guidance documents (listed only, widely available)

> OECD DDG for Responsible Business Conduct (2018)
  https://mneguidelines.oecd.org/duediligence/
> OECD DDG for Responsible Supply Chains of Minerals (3rd Ed.)
  https://www.oecd.org/daf/inv/mne/OECD-Due-Diligence-Guidance-Minerals-Edition3.pdf
> UN Guiding Principles on Business and Human Rights (UNGPs)
  https://www.ohchr.org/sites/default/files/documents/publications/guidingprinciplesbusinesshr\\\\\\\_en.pdf
> EU CSDDD official text (2024/1760)
  https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024L1760
> German LkSG official implementation guidance (BAFA)
  https://www.bafa.de/DE/Lieferketten/lieferketten\\\\\\\_node.html
> EU Battery Regulation (2023/1542)
  https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R1542
> UFLPA Strategy (DHS)
  https://www.dhs.gov/sites/default/files/2022-06/2022\\\\\\\_0617\\\\\\\_CBP\\\\\\\_UFLPA\\\\\\\_Strategy.pdf

========================================================================

*This guide is a practical reference. It is not legal advice. Use it together with advice from legal counsel in the relevant jurisdiction. It is updated as regulations change; the latest version is the one with the most recent publication date.*

---

*This guide is a practical reference. It is not legal advice. Use it together with advice from legal counsel in the relevant jurisdiction. Regulations change at any time; check official sources before use.*
