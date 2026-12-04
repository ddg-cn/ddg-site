---
title: Business Ethics and Financial Resilience Audit Guide
description: "Practical guide to business ethics and financial resilience in supply chains: requirements, laws, audit methods, red flags and common corrective actions for anti-bribery, gifts, hospitality and kickbacks, conflicts of interest, sanctions and export control, supplier financial health, and speak-up and investigations"
outline: [2, 3]
---

<script setup>
import ExitChecklist from '../components/ExitChecklist.vue'
import { ETH_PHASES, ETH_ROLES, ethItems } from '../components/eth/checklist.js'
</script>

# Business Ethics and Financial Resilience Audit Guide

**No bribes, no kickbacks, no sanctions breaches, and no supplier collapsing without warning: what the requirements are, what the law says, what audits check, and how to fix problems.**

*November 2026 edition. For: buyers' compliance, procurement, finance and internal audit staff; suppliers' management and finance staff; and business ethics auditors.*

::: tip How to use this guide
- **Short on time?** Read "Key points" and the topic map below, then go to the topics you care about.
- **Using agents or intermediaries?** Chapter 3.
- **Gifts, kickbacks and conflicts of interest in the purchasing team?** Chapters 4–5.
- **Worried that a customer, supplier or bank is on a sanctions list?** Chapter 6.
- **Worried that a key supplier will suddenly stop production?** Chapters 7–8; the appendix has a Z-score calculation table.
- **Auditor?** The "How auditors check" section in each chapter, plus Chapters 10 and 12.
:::

---

## Key points

1. **Buyers are responsible for what their suppliers and agents do.** The US FCPA, the UK Bribery Act and Chinese law can all hold a company liable for bribes paid through third parties.
2. **Kickbacks and conflicts of interest are the most common fraud in purchasing.** A normal price does not mean there is no problem; look at where the money goes and who has links to the supplier.
3. **Do sanctions screening before onboarding, and repeat it when things change.** Customers, suppliers, banks and end users are all in scope.
4. **Financial decline gives early warning.** Months before a supplier stops production, there are usually signals in its financial statements, payment habits and public records.
5. **Speak-up channels must be open to outsiders and must guarantee no retaliation.** Many problems are first spotted by supplier employees or competitors.
6. **Due diligence depth follows risk.** Check critical, high-risk suppliers in depth; basic screening is enough for low-risk ones.

### Topic map

| Topic | Chapter | Most common finding | Severity |
|-|-|-|-|
| Anti-bribery and third-party intermediaries | 3 | No due diligence on agents; payments without evidence of services | High |
| Gifts, hospitality and kickbacks | 4 | No register; rebates paid to personal accounts | Medium–High |
| Conflicts of interest and related parties | 5 | Not declared; supplier shareholders linked to employees | High |
| Sanctions and export control | 6 | No screening, or screening only once at onboarding | High |
| Financial health assessment | 7 | Statements not reviewed; litigation and enforcement records ignored | Medium–High |
| Financial due diligence and early warning | 8 | Warning signs present but no escalation process | Medium |
| Speak-up and internal investigations | 9 | Channel only open internally; investigations not independent | Medium |

---

## 1. Business ethics and financial resilience: what and why

**Key points**
- This guide covers three linked risk areas: anti-bribery and anti-corruption, conflicts of interest and financial fraud, and supplier financial resilience.
- The US FCPA and the UK Bribery Act can both make a buyer liable for bribes paid by its suppliers or agents, even if the buyer itself did not know.
- A supplier's financial decline usually leaves signals in its statements and payment behaviour before production stops, so it can be spotted early.
- Due diligence intensity should match the supplier's importance and risk; do not use one approach for all.
- Anti-corruption clauses in a contract do not replace due diligence that is actually carried out.

### 1.1 What this guide covers

| Risk area | Core question | Main consequences | Common tools |
|-|-|-|-|
| Anti-bribery / anti-corruption | Does the supplier use bribes to win contracts, permits or customs clearance? Do purchasing staff take kickbacks? | Civil/criminal penalties; void contracts; reputational damage | Supplier due diligence; third-party background checks; review of gift and hospitality records; analysis of unusual payments |
| Conflicts of interest / financial fraud | Are there hidden links between purchasing decision-makers and suppliers? Are the supplier's financial data genuine? | Contracts may be cancelled; staff held responsible; purchasing losses | Conflict of interest declarations; ultimate beneficial owner (UBO) checks; financial statement review |
| Financial resilience / credit risk | Can the supplier keep operating? Would a problem at a key supplier cut off supply? | Supply disruption; delivery default; loss of prepayments; cost of developing new suppliers | Financial ratio analysis; credit reports; cash flow assessment; testing of alternative suppliers |

The three areas affect each other: a supplier short of cash is more likely to trade kickbacks for orders, falsify data or cut corners on quality; and a supplier that wins orders through connections often lacks solid internal controls.

### 1.2 Why buyers are responsible for suppliers and agents

Many companies see anti-corruption as an internal control matter of "managing our own employees". In global supply chains this is no longer enough:

- **Legal liability extends to third parties.** Under the US FCPA, a company can be held liable for paying bribes through agents or intermediaries, or for paying a third party while knowing (including deliberately ignoring) that the money will be passed to officials. Section 7 of the UK Bribery Act makes it an offence for a commercial organisation to fail to prevent bribery by its "associated persons" (which can include agents and suppliers) for its benefit; the only defence is to show it had "adequate procedures".
- **The supply chain is a common channel for bribes.** A typical method is for the buyer or seller to pay an intermediary an inflated commission or service fee, which the intermediary then uses for bribes.
- **Fraud passes upstream.** If a supplier inflates revenue or hides debt, the buyer makes wrong decisions on supplier selection and concentration.
- **Disclosure requirements.** For example, GRI 205 (Anti-corruption) requires disclosure of anti-corruption measures; under EU reporting frameworks, supply chain anti-corruption information may also need to be disclosed (exact scope to verify).

::: warning Common misconceptions
- "We are small, so the FCPA does not apply to us." — FCPA jurisdiction does not depend on company size; it depends on whether there is a US connection (see Chapter 2).
- "If a supplier pays bribes, that is their business." — If your payments (for example, paying a premium) become the source of bribe money, you may be liable.
- "We put an anti-corruption clause in the contract, so the liability has been transferred." — Regulators look at whether you actually carried out due diligence and monitoring.
- "Financial assessment is the finance department's job." — Financial difficulty is closely linked to corruption and fraud; procurement and compliance must also pay attention.
- "One audit a year is enough." — A financial position can decline within a few months, and sanctions lists are updated all the time; continuous monitoring is needed.
:::

### 1.3 Matching due diligence intensity to supplier type

| Dimension | Needs in-depth due diligence | Standard due diligence is enough |
|-|-|-|
| Region and industry | Countries/regions with low Transparency International Corruption Perceptions Index (CPI) scores; mining, infrastructure, and industries needing many government approvals or customs steps | Mature markets with high CPI scores; industries with little government contact |
| Strategic importance | Sole source of a critical material; long replacement time (e.g. more than 6 months); large share of purchasing spend (e.g. more than 10%) | Standard commodities; several suppliers can replace it |
| Use of third parties | Business carried out through local agents; agents handle government relations, permits or customs clearance | Direct purchasing, no intermediaries |
| Payment method | High share of prepayment; payment to accounts in third countries; cash payment | Normal payment terms; payment to a bank account in the supplier's country of registration |
| Financial transparency | No audit report, or refuses to give financial information; frequent changes of shareholders or management | Annual audit report available; stable management team |

The figures in the table are common internal reference values, not legal standards; companies can adjust them to their own situation. If any dimension falls in the "in-depth due diligence" column, raise that supplier's due diligence level.

### 1.4 What happens if you do nothing

- **For buyers:** possible investigation and penalties for bribery by third parties; inflated prices because purchasing staff take kickbacks; supply disruption when a key supplier suddenly fails, with prepayments that cannot be recovered.
- **For suppliers and factories:** paying bribes or kickbacks is also illegal in China (see Chapter 2) and can lead to fines and confiscation of illegal gains, and individuals can face criminal liability; once a customer finds out, it usually ends the relationship straight away.
- **For both sides:** once a problem comes to light, the cost of investigation, corrective action and reputational damage is usually far higher than the cost of due diligence up front.

For the overall due diligence framework, see the [Due Diligence Practical Guide](/en/dd-guide).

---

## 2. Laws and rules

**Key points**
- For exporters, the FCPA, the UK Bribery Act and Chinese law may all apply at the same time.
- The FCPA does not only cover US companies: a US listing, involvement of US persons, or relevant acts carried out in the US can all trigger jurisdiction.
- The UK Bribery Act is broader than the FCPA: it also prohibits bribery between private-sector parties and creates the offence of "failure to prevent bribery".
- Chinese law punishes both giving and taking bribes; commercial bribery carries both administrative and criminal liability.
- ISO 37001 is a certifiable anti-bribery management system standard and can be used as a reference for assessing a supplier's compliance maturity.

### 2.1 Comparison of main laws

| | US Foreign Corrupt Practices Act (FCPA) | UK Bribery Act 2010 | China: Anti-Unfair Competition Law (《反不正当竞争法》) + Criminal Law (《刑法》) |
|-|-|-|-|
| Who is covered | US-listed companies (issuers); US citizens, residents and companies; foreign companies and individuals carrying out relevant acts in the US | Organisations incorporated in the UK; foreign organisations carrying on part of their business in the UK ("failure to prevent bribery" offence); individuals whose conduct has a close connection with the UK | Companies and individuals operating in China; the Criminal Law also covers bribing foreign public officials |
| What is prohibited | Bribing foreign government officials to obtain or retain business | Giving and taking bribes (including in the private sector); bribing foreign public officials; an organisation failing to prevent bribery by associated persons | Business operators using money, goods or other means to bribe staff of the counterparty, entities or individuals entrusted by it, or anyone able to influence the transaction; bribing state functionaries; bribe-taking by non-state functionaries |
| Private-sector bribery | Not covered by the anti-bribery provisions (but may breach other US laws) | Covered | Covered |
| Third-party liability | The company is liable for bribes paid through third parties, or for paying while knowing/deliberately ignoring that a third party will pass on bribes | Section 7: if an associated person (can include agents and suppliers) pays a bribe for the organisation's benefit, the organisation commits an offence | Bribery by an employee is usually treated as the act of the business operator, unless the operator can prove it is unrelated to obtaining trading opportunities for it |
| Defences / exceptions | Facilitation payment exception (for speeding up routine government action); payments allowed by local written law; reasonable, bona fide promotional expenses | No facilitation payment exception; organisations can use the "adequate procedures" defence | No facilitation payment exception; discounts and commissions recorded truthfully in the accounts are legal |
| Accounting requirements | Listed companies must keep accurate books and records and internal accounting controls | No separate accounting provision | Discounts and commissions must be recorded truthfully in the accounts |
| Penalties | Criminal fines and imprisonment for both companies and individuals; alternative fines up to twice the gain or loss; up to 20 years' imprisonment for individuals breaching the accounting provisions | Unlimited fines for companies; up to 10 years' imprisonment for individuals | Administrative fines and confiscation of illegal gains; in serious cases the business licence can be revoked; criminal liability when giving or taking bribes reaches the prosecution threshold |

### 2.2 FCPA

- **Enforcement agencies:** the US Department of Justice (criminal) and the Securities and Exchange Commission (civil enforcement against listed companies).
- **What it means for Chinese suppliers:** a Chinese factory itself is usually not a direct target of the FCPA, but if you are an agent or joint venture partner of a US customer or a US-listed customer, your conduct may make the customer liable, so the customer will ask you to sign anti-corruption clauses and accept audits.
- **The facilitation payment exception is very narrow.** Many companies' internal policies ban facilitation payments outright, and suppliers should do the same.

### 2.3 UK Bribery Act

- Four offences: bribing (Section 1), being bribed (Section 2), bribing a foreign public official (Section 6), and failure of a commercial organisation to prevent bribery (Section 7).
- The six principles of "adequate procedures" (UK Ministry of Justice guidance): proportionate procedures, top-level commitment, risk assessment, due diligence, communication (including training), and monitoring and review. These six are also a good framework for assessing a supplier's anti-bribery system.

### 2.4 Chinese law

- **Anti-Unfair Competition Law:** in the 2019 version, Art. 7 prohibits commercial bribery and Art. 19 sets fines and confiscation of illegal gains. The law was revised in 2025, with changes to the numbering of the commercial bribery provisions, penalties for the bribe-taker and the range of fines (exact article numbers and amounts to verify).
- **Criminal Law:**
  - Art. 164: the crime of offering bribes to non-state functionaries; the crime of offering bribes to foreign public officials or officials of international public organisations.
  - Art. 163: the crime of bribe-taking by non-state functionaries (e.g. company purchasing staff taking kickbacks).
  - Art. 389 and Art. 390: the crime of offering bribes (bribing state functionaries).
  - Art. 385: the crime of accepting bribes (state functionaries).
  - For the prosecution thresholds, see the relevant judicial interpretations of the Supreme People's Court and the Supreme People's Procuratorate (exact amounts to verify).
- **Practical points:** if a supplier gives kickbacks to a customer's purchasing staff, both sides break the law. Discounts and commissions given "off the books and in secret" are commercial bribery; those given openly and recorded truthfully in the accounts are legal.

### 2.5 ISO 37001 Anti-bribery management systems

ISO 37001 is an anti-bribery management system standard that can be certified by a third party (published in 2016; a revised edition exists, edition year to verify). It does not replace the law, but it helps you judge whether a supplier's anti-bribery work is "systematic". Holding a certificate does not mean bribery cannot happen; audits should still sample evidence of implementation.

| Element | Core content | What to look at in an audit |
|-|-|-|
| Leadership and commitment | Top management commitment; appointed compliance officer | Anti-bribery policy signed by management; compliance officer's appointment letter and duties |
| Risk assessment | Identify bribery risks (region, industry, business model, customer type) | Written risk assessment and update records |
| Due diligence | Due diligence on business partners in proportion to risk | Records of the supplier's due diligence on its agents and subcontractors |
| Financial and non-financial controls | Separation of approvals, expense records, gift and hospitality ledger | Dual-signature approval records; expense policy; gift register |
| Speak-up mechanism | Channels that protect whistleblowers; investigation and corrective action | Whether the channel works and employees know about it; case-handling records |
| Monitoring and review | Regular internal audits and management reviews | Most recent internal audit report and management review records |

---

## 3. Anti-bribery and third-party intermediaries

**Key points**
- Many cross-border bribery cases happen through third parties such as agents, distributors and consultants, and third parties are often harder to control than your own employees.
- Third-party management needs "three lines of defence": onboarding review, contractual controls and ongoing monitoring. All three are needed.
- The most common red flags are unusually high commissions, payments to accounts in third countries, and refusal to disclose the ultimate beneficial owner.
- Due diligence on an agent should match how much contact it has with government and customs.

### 3.1 What the requirements are

The main laws and standards agree: a company must know who its third parties are, why it needs them, whether what it pays them matches the services, and must monitor them continuously. See Chapter 2 for details: third-party liability under the FCPA, Section 7 and "adequate procedures" under the UK Bribery Act, and the due diligence element of ISO 37001.

### 3.2 What Chinese law says

The Anti-Unfair Competition Law prohibits bribery through entrusted entities or individuals and people able to influence a transaction; bribery by an employee or agent is usually presumed to be the act of the business operator. Commissions are legal only when paid to an intermediary and recorded truthfully in the accounts. See Section 2.4 for details.

### 3.3 How auditors check

**Documents (usually the past 12–24 months):**
- List of agents, consultants and distributors, and their contracts; whether contracts include anti-corruption clauses, audit rights and termination rights.
- Onboarding due diligence records: business licence, ownership structure and ultimate beneficial owner, background check results, referrer.
- Commission and service fee payment records: check against contract rates; check whether the receiving account matches the contracting party and its place of registration.
- Evidence of services: reports, meeting minutes, customs documents, etc., proving that the services were actually provided.

**Cross-checks:**
- Compare commission rates with practice in the same industry and region.
- Compare the payee name with the bank account holder name.
- Compare large or unusual payments with the timing of the related orders and projects.

**Interviews:**
- Head of sales: why do you need this agent? How was it chosen? How was the commission set?
- Finance: who approves commission payments? Have any been paid to third-party or overseas accounts?
- Compliance or legal: when was the last re-review of the agents?

For a question list, see the [interview question bank (Chinese)](/zh/templates/interview-questions).

### 3.4 Third-party onboarding and monitoring methods

| Line of defence | What to do | Key outputs |
|-|-|-|
| Onboarding review | Background check, UBO check, sanctions list screening, interviews with reference customers; explain the business need and reason for selection | Due diligence file, risk rating, approval record |
| Contractual controls | Anti-corruption clause, audit rights, termination right for breach; commission calculation method written down; payment only to the account in the third party's place of registration | Signed contract and compliance undertaking |
| Ongoing monitoring | Analysis of commission and payment patterns; high-risk third parties re-certified at least once a year; re-review when key people change | Monitoring records, re-certification conclusions |

### 3.5 Red flags

| Red flag | Typical situation | Response |
|-|-|-|
| Unusually high commission | Clearly above industry practice, or a sudden demand for a large increase | Ask for an explanation of the services; compare with industry norms; get an independent assessment if needed |
| Refuses transparency | Refuses to disclose the ultimate beneficial owner, business licence or audit report; refuses to sign anti-corruption clauses | Make acceptance of compliance clauses a condition of doing business; treat refusal as a major red flag |
| Offshore or third-party payment | Asks for payment to a third-country account or to a company unrelated to the contract | Insist on payment to the account in the contracting party's place of registration; carry out enhanced due diligence |
| Only "connections", no capability | Its only value is government or customs connections; cannot show professional services | Assess whether the services match the pay; record the services actually provided |
| Family links | The agent is a relative of a relevant official or a buyer decision-maker | Conflict of interest declaration; independent approval; seek legal advice |
| Asks for no records | Asks for verbal instructions only, or for some payments not to be recorded | All business arrangements must be in writing; refuse to go ahead |

### 3.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that it works |
|-|-|-|-|
| No onboarding due diligence records for agents | No third-party management system; sales decide on their own | Set up a third-party onboarding procedure; carry out due diligence on existing agents | Written procedure; due diligence file for each agent |
| Contracts have no anti-corruption clause or audit rights | Old contract template used | Update the template; sign supplementary agreements for existing contracts | New template; signed supplementary agreements |
| Commissions paid to an account different from the contracting party | Finance does not check the payee before paying | Add a check "account name matches contracting party" to payment approval | Revised payment process; sample payment records |
| High commissions but no evidence of services | Agents not required to provide service outputs | Specify deliverables in the contract; check evidence of services before paying | Records matching each service report to each payment |
| Agents not re-reviewed for years | Reviewed only at onboarding | Set re-certification cycles by risk level | Re-certification plan and completion records |

Finding grades for reference:

| Grade | Examples |
|-|-|
| Critical | Evidence of payments to officials or customer employees; refusal to provide agent information; unexplained payments to unrelated third parties |
| Major | No third-party due diligence procedure; contracts lack anti-corruption clauses; commissions without evidence of services |
| Observation | Incomplete due diligence files; re-certification slightly overdue |

### 3.7 Supplier self-check

- Do you have a complete list of agents, consultants and distributors, and do you know the ultimate beneficial owner of each?
- Does each third party have onboarding due diligence records and a reason for selection?
- Do contracts include anti-corruption clauses, audit rights and termination rights?
- Are commissions paid only to the account in the contracting party's place of registration, with matching evidence of services?
- Are high-risk third parties re-reviewed at least once a year?

For policy and clause templates, see the [policy templates (Chinese)](/zh/templates/policies) and [Supplier Code of Conduct template (Chinese)](/zh/templates/supplier-code).


## 4. Gifts, hospitality and kickbacks

**Key points**
- Gifts and hospitality are not illegal in themselves; the problem is when they are "in exchange for business opportunities or improper benefits". The aim of controls is: clear rules, records, and auditability.
- Cash and cash equivalents (gift cards, shopping cards, red envelopes, transfers) should never be given or accepted under any circumstances.
- Anything given to government officials (including staff of state-owned enterprises, customs and regulators) needs separate, strict approval.
- Kickbacks are usually disguised as "consulting fees", "service fees", "rebates" or lavish hospitality; checking the accounts works better than checking the policy.
- A written policy does not mean controls are effective; audits look at whether the ledger, approvals and payment records match.

### 4.1 What the requirements are

The main frameworks agree: no cash-type gifts; gifts and hospitality must be reasonable, proportionate, transparent and have a business purpose; they must be registered and approved; nothing may be given or accepted during negotiations or tenders.

| Framework | Focus | Difference from other frameworks |
|-|-|-|
| US FCPA | Bribing foreign public officials; books and records and internal controls | Defence for "reasonable, bona fide" promotional expenses, but they must be recorded truthfully |
| UK Bribery Act 2010 | Giving and taking bribes in public and private sectors; corporate liability for "failure to prevent bribery" | Companies can use "adequate procedures" as a defence, so they need a written policy and evidence of implementation |
| ISO 37001 | Anti-bribery management system | Certifiable; requires risk assessment, due diligence, and financial and non-financial controls |
| Buyer supplier codes of conduct | Usually prohibit gifts to buyer employees, or allow only token gifts | Value limits differ by brand; the contract and code apply |

Common internal company practice (not legal standards; set by company policy):

| Element | Common practice |
|-|-|
| Value limits | Limits per occasion and per year; lower limits for public officials, or token souvenirs only |
| Approval | Routine items approved by the direct manager; above the threshold, by the compliance department; involving public officials, by legal or senior management |
| Prohibited types | Cash and equivalents; gifts during negotiations/tenders; travel and entertainment unrelated to business |
| Records | Gift and hospitality ledger: both parties, value, occasion, business reason, approver; documents kept as per company policy (often 3–5 years) |
| Return | Gifts over the limit returned by procedure; those that cannot be returned are handed in or donated, with a record kept |

### 4.2 What Chinese law says

- **Anti-Unfair Competition Law**: prohibits business operators from using money, goods or other means to bribe staff of the counterparty, entities or individuals entrusted to handle the relevant matters, or entities or individuals that use their power or influence to affect the transaction (Art. 7 of the 2017 revised version; article number after the 2025 revision to verify). Discounts and commissions given off the books and in secret are commercial bribery; discounts and commissions recorded truthfully in the accounts are legal.
- **Interim Provisions on Prohibiting Commercial Bribery (《关于禁止商业贿赂行为的暂行规定》)** (former State Administration for Industry and Commerce, 1996): explains "money and goods" and "other means"; money and goods include cash and goods given under the name of promotion fees, publicity fees, sponsorship fees, consulting fees, handling fees, etc.
- **Criminal Law**: Art. 163 (bribe-taking by non-state functionaries), Art. 164 (offering bribes to non-state functionaries), Art. 385 (accepting bribes), Art. 389 (offering bribes), Art. 391 (offering bribes to an entity). Entities can also be offenders for offering bribes.
- For prosecution thresholds, see the relevant judicial interpretations of the Supreme People's Court and the Supreme People's Procuratorate. Audits do not need to quote exact amounts; any suspected lead should be passed to legal.

### 4.3 How auditors check

**Documents (usually the most recent 12 months, with focused sampling around holidays)**

| What to request | What to look at | Cross-check |
|-|-|-|
| Anti-bribery / gift and hospitality policy | Whether it has value limits, prohibited types, approval process, public official clauses | Whether employees signed for it and were trained |
| Gift and hospitality ledger (given and received) | Whether entries are continuous and business reasons specific | Check against expense claims and purchase invoices |
| Details of entertainment expenses, consulting fees, service fees, commissions | Who the payee is; whether there is a contract and deliverables | Whether the payee is linked to employees or buyer employees (Tianyancha/Qichacha) |
| Sales rebate and discount agreements | Whether in writing, recorded in the accounts, paid to the customer entity rather than an individual | Receiving account names in bank statements |
| Purchase records for gift cards and shopping cards | Whether quantities bought match distribution records | Bulk purchases before holidays |

**On site and in systems**
- Look at how expense accounts are set up in the finance system: are there large balances under "other" or "miscellaneous"?
- Look at the expense approval flow: are claims reimbursed first and approved later, or split to avoid approval?
- Look at cash management: size of petty cash and what cash spending is used for.

**Interviews**

| Who | What to ask |
|-|-|
| Head of sales | What do you give customers at holidays? Who decides and who approves? Have customer employees ever asked for anything? |
| Purchasing staff | Have suppliers given you gifts? How did you handle them? Has anyone asked you to "show appreciation"? |
| Finance | Who are consulting and service fees paid to? Any paid to personal accounts? |
| Ordinary employees | Do you know the company's gift rules? Who would you report a problem to? |

### 4.4 How to identify kickbacks

| Form | How it works | Warning signs |
|-|-|-|
| Cash / rebates to personal accounts | A percentage of purchase value returned to the purchasing decision-maker | Quoted price far above the cost structure; payment to a personal account |
| Fake service invoices | Money channelled as consulting, training or meeting fees | Service provider has no business background, no deliverables, round-number amounts |
| Lavish hospitality and travel | Trips and entertainment beyond normal business scope | Travel purpose does not match business; frequent trips to the same supplier's location |
| Hidden equity | Relatives of purchasing staff hold shares in or work at the supplier | Unexplained individuals among shareholders; same surname or address as employees |

Method: trace back from payments. Sample consulting fee, service fee and commission payments; check each one against the contract, deliverables, and the payee's business registration information and shareholders; then compare with the list of employees and their relatives.

### 4.5 How to grade findings

| Grade | Examples |
|-|-|
| Critical | Cash or shopping cards given to public officials or buyer employees; off-the-books rebates; fake service invoices |
| Major | Policy exists but no ledger; gifts over the limit not approved; consulting fees lack contracts or evidence of deliverables |
| Observation | Business reasons in the ledger too general; training does not cover new employees |

### 4.6 Red flags
- Large purchases of shopping cards or gift cards before holidays, but no distribution records.
- Consulting or service fees paid to individuals or newly set-up small companies, with no deliverables.
- Entertainment expenses as a share of sales clearly higher than peers or previous years.
- Gift ledger with "zero entries" for long periods.
- Employees cannot answer questions on the gift rules, or say "everyone does it".

### 4.7 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that it works |
|-|-|-|-|
| No gift and hospitality ledger | Belief that "writing the rule is enough" | Set up a ledger, set a deadline for entries, make it a precondition for expense claims | 3 consecutive months of ledger entries that can be checked against expense records |
| Shopping cards or cash red envelopes given | Sales habit, not clearly prohibited | Policy explicitly prohibits it; stop buying cards and vouchers; switch to low-value items that can be registered | Zero card/voucher purchases; revised policy and sign-off records |
| Consulting fees without contracts or deliverables | Payment approval only looks at the invoice | Payments must be supported by a contract, deliverables and a payee check record | Sampled payment files complete; payee check sheet |
| Gifts over the limit not approved | Approval thresholds unclear | Set clear value thresholds and approval levels | Approval records match the ledger |
| Employees do not know the policy | No training | Training on joining and every year, with a signed commitment | Training attendance and test records |

### 4.8 Supplier self-check
- Is there a written gift and hospitality policy? Does it prohibit cash and cards/vouchers?
- Are all gifts given and received registered? Does the ledger match the expense claims?
- Do all consulting fees, service fees and commissions have contracts and deliverables, and are they paid to the other party's company account?
- Are rebates and discounts agreed in writing and recorded truthfully in the accounts?
- Do employees know the speak-up channel?

Reference templates: [Policy templates (Chinese)](/zh/templates/policies), [Interview questions (Chinese)](/zh/templates/interview-questions).

## 5. Conflicts of interest and related parties

**Key points**
- A conflict of interest is when the person making a decision has a personal interest in the other party that could affect their judgement. It is not necessarily a breach in itself; hiding it and not stepping aside are the problem.
- Declaration systems must be backed by independent checks: use business registration information to trace ownership and compare it with lists of employees and relatives.
- For related-party transactions, check three things: was it disclosed, was it approved, and is the price fair?
- Check both sides: buyer purchasing staff's interests in suppliers, and supplier management's interests in its subcontractors and raw material suppliers.

### 5.1 What the requirements are

| Source | Requirement |
|-|-|
| Buyer codes of conduct | Suppliers must disclose family, shareholding and employment relationships with buyer employees |
| ISO 37001 | Identify and manage conflicts of interest as part of anti-bribery controls |
| Accounting standards | Related-party relationships and transactions must be disclosed in the financial statements (China's Accounting Standard for Business Enterprises No. 36 — Related Party Disclosures (《企业会计准则第 36 号——关联方披露》)) |

**Scope of declarations (common practice)**: staff involved in supplier selection, contract approval, price negotiation or performance evaluation must declare: shares or financial interests in a supplier held by themselves, their spouse, parents or children; immediate family members employed by a supplier; loan or guarantee relationships with a supplier; recent employment at that supplier (look-back period per company policy, often 3 years).

**Declaration frequency**: on joining, once a year, and immediately when circumstances change.

**Handling**: people with a real conflict step aside from the related decisions, and their manager appoints a replacement; declarations are kept confidential; failure to declare is treated as a disciplinary breach.

### 5.2 What Chinese law says
- **Company Law (《公司法》) (2023 revision)**: directors, supervisors and senior managers have duties of loyalty and diligence (Art. 180); if they directly or indirectly enter into contracts or transactions with the company, they must report to the board or shareholders' meeting and get a resolution as per the articles of association (Art. 182; also applies to close relatives and enterprises they control); they must not take business opportunities belonging to the company (Art. 183); without reporting and a resolution, they must not run the same type of business for themselves or others (Art. 184).
- **Company Law Art. 22**: controlling shareholders, actual controllers, directors, supervisors and senior managers must not use related-party relationships to harm the company's interests, and must compensate any losses caused.
- **Criminal Law Arts. 165 to 169**: cover crimes such as illegally running the same type of business and illegally seeking profit for relatives and friends, mainly applying to staff of state-owned companies and enterprises (scope to verify; Criminal Law Amendment (XII) of 2023 extended some provisions).
- On the tax side of related-party transactions, transfer pricing must follow the arm's length principle (Enterprise Income Tax Law (《企业所得税法》) Art. 41).

### 5.3 How auditors check

**Documents**

| What to request | What to look at | Cross-check |
|-|-|-|
| Conflict of interest policy and declaration forms | Which positions are covered; date of most recent declaration | Whether all key positions have declared |
| Register of shareholders, business licence, articles of association | Actual controller; history of ownership changes | Ownership tracing on Tianyancha/Qichacha |
| Related-party list and details of related-party transactions (most recent financial year) | Counterparty, amount, pricing method, approval records | Related-party disclosures in the notes to the audit report |
| List of main suppliers, subcontractors and customers | Any entity with the same name, address or phone number as management | Legal representative, shareholders and contact details in business registration |
| Employee roster (key positions) | Heads of purchasing, finance and quality | Compare with lists of supplier shareholders and senior managers |

**Method: related-party matching**
1. Take the list of main suppliers, subcontractors, logistics providers and consulting service providers.
2. Use business registration tools to find each one's shareholders, legal representative, senior managers, registered address, phone number and email.
3. Compare with the company's shareholders, directors, supervisors and senior managers, and key purchasing and finance staff (and their declared relatives).
4. For each match, check whether it was declared, whether it was approved, and whether the price is comparable with the market or other suppliers.

**Interviews**

| Who | What to ask |
|-|-|
| General manager / owner | Do family members or relatives run related companies? Do they trade with this company? |
| Head of purchasing | How are suppliers chosen? Has anyone recommended or specified a supplier? |
| Finance | How are related-party transactions priced? Who approves them? |

### 5.4 Red flags
- A supplier's registered address or phone number is the same as a company employee's home address or phone number.
- A newly set-up supplier quickly wins large orders, at prices higher than other suppliers.
- Key staff never declare, or declaration forms have not been updated for years.
- Related-party transactions have no contract or approval, and no basis for pricing.
- Related-party disclosures in the audit report do not match actual transactions.

### 5.5 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that it works |
|-|-|-|-|
| No conflict of interest declaration system | Belief that only large companies need one | Write a policy; key positions declare on joining and every year | Declaration coverage records; signed declaration forms |
| Purchasing staff's relative holds shares in a supplier, not declared | No independent check | Late declaration, reassignment to step aside, re-assess that supplier's prices | Records of stepping aside; new price comparison results |
| Related-party transactions not approved | The owner "decides everything" | Set up an approval process and pricing basis for related-party transactions | Board/shareholders' meeting resolutions; price comparison sheets |
| No related-party list | Finance unaware of disclosure requirements | Prepare a related-party list and update it regularly | Latest list matches business registration information |

### 5.6 Supplier self-check
- Do key positions such as purchasing, finance and quality declare conflicts of interest every year?
- Do you regularly check the shareholders and senior managers of main suppliers using business registration information?
- Do transactions with enterprises controlled by the owner or their relatives have contracts, approvals and a basis for fair pricing?
- Do you know which relationships with its employees the buyer requires you to disclose?


## 6. Sanctions and export control

**Key points**
- Sanctions target "who" (specific countries, entities, individuals). Export control targets "what" (specific items, technology, software, and their end use and end users). Check the two separately.
- Do not screen only the registered name. Look through to shareholders, ultimate controllers and senior managers. US OFAC applies the same restrictions to entities owned 50% or more, in total, by SDNs.
- Lists change often. One check at onboarding is not enough. Monitor high-risk suppliers continuously, and screen again before payment.
- Chinese companies are also bound by China's Export Control Law (《出口管制法》) and Anti-Foreign Sanctions Law (《反外国制裁法》), which may conflict with foreign sanctions requirements. When there is a conflict, pass it to legal.

### 6.1 What is required

| Regime | Authority | Main lists | Supply chain focus |
|-|-|-|-|
| US economic sanctions | Treasury OFAC | SDN List and other lists | Transactions in US dollars or involving US persons are covered; 50% rule |
| US export control | Commerce BIS (EAR) | Entity List and others | Foreign products with US content or technology may be covered (de minimis rule, foreign direct product rule) |
| US UFLPA | Department of Homeland Security | UFLPA Entity List | Goods linked to listed entities imported into the US are presumed to involve forced labour; see the [Social Compliance Audit Guide](/en/csr-guide) |
| EU sanctions | Council of the EU, enforced by member states | EU consolidated sanctions list | Transactions in the EU and by EU persons and entities |
| UK sanctions | HM Treasury OFSI | UK Sanctions List | UK persons, UK entities and transactions in the UK |
| Chinese countermeasures | MOFCOM, Ministry of Foreign Affairs, etc. | Unreliable Entity List, export control control list, countermeasure list | Transactions with listed parties may be restricted or prohibited |

OFAC has more lists than the SDN List. For markets such as Russia, Iran and North Korea, also check the sectoral sanctions lists.

### 6.2 What Chinese law says
- **Export Control Law (《出口管制法》)** (in force 1 December 2020): controls dual-use items, military items, nuclear items and other items related to national security and interests; requires export licences; sets up a control list that prohibits or restricts transactions with listed importers and end users; applies to transfers of controlled items from China to other countries, and to Chinese citizens and legal persons providing controlled items to foreign organisations and individuals.
- **Regulations on Export Control of Dual-Use Items (《两用物项出口管制条例》)** (in force 1 December 2024) and the dual-use items control list: the specific items are those on the list published by MOFCOM.
- **Anti-Foreign Sanctions Law (《反外国制裁法》)** (in force 10 June 2021): the state may put individuals and organisations that take part in making or applying discriminatory restrictive measures on a countermeasure list. No organisation or individual may apply, or help apply, discriminatory restrictive measures taken by a foreign state against Chinese citizens or organisations. If they do, the affected party can sue to stop the harm and claim damages.
- **Provisions on the Unreliable Entity List (《不可靠实体清单规定》)** (MOFCOM Order No. 4 of 2020): foreign entities on the list may be restricted or prohibited from China-related import and export, investment in China, and so on.
- **Rules on Counteracting Unjustified Extra-territorial Application of Foreign Legislation and Other Measures (《阻断外国法律与措施不当域外适用办法》)** (MOFCOM Order No. 1 of 2021): when a Chinese party faces foreign law that prohibits or restricts its normal business with a third country, it should report to MOFCOM within 30 days (reporting deadline (to verify)).

::: warning Compliance conflict
If a supplier stops trading with a Chinese party in order to comply with foreign sanctions, this may engage the Anti-Foreign Sanctions Law and the Blocking Rules. Neither the buyer nor the supplier should decide alone. Pass it to legal for assessment, and keep a record of the decision.
:::

### 6.3 How auditors check

**Documents**

| What to ask for | What to look at | Cross-check |
|-|-|-|
| Sanctions and export control policy | Owner, screening scope, frequency, process for handling hits | Is it actually followed? |
| Screening records (last 12 months) | Whether customers, suppliers, payees and banks are screened; tools and dates | Re-screen a sample of customers and suppliers yourself |
| Ownership structure and UBO information | Parent company, ultimate controller, senior managers | Look through using business registration data |
| Product item classification | HS code, ECCN (if applicable), whether on the dual-use items list | Export licences, customs declarations |
| Sales records and end-user statements | Destination country, end user, end use | Any signs of transshipment to restricted countries? |

**Screening process (new suppliers, new customers and before payment)**
1. Check the registered entity name (including former names and English names).
2. Look through to shareholders and ultimate controllers. For OFAC, add up all direct and indirect SDN holdings and check whether they reach 50%.
3. Check key senior managers.
4. Check the receiving bank and its country.
5. Hit or possible hit: suspend the transaction and pass it to legal or trade compliance to decide. No hit: keep the screening record.

| Who | Frequency |
|-|-|
| New suppliers, new customers | Full screening at onboarding |
| Existing high-risk suppliers | Continuous monitoring, or at least quarterly |
| Existing low-risk suppliers | At least yearly |
| Payees and bank account changes | At every change and before every payment |

**Interviews**

| Who | What to ask |
|-|-|
| Export / sales manager | Which countries are products exported to? Is anything transshipped through a third country? Do you know the end users? |
| Customs / logistics | Do the products need export licences? Who does the item classification? |
| Finance | How are payment account changes verified? Is the receiving bank screened? |

### 6.4 Red flags
- A supplier or customer suddenly changes its receiving account, and the new account is in a third country or at an unfamiliar bank.
- The end use or end user of an order is unclear, or the buyer asks for transshipment through a third country.
- Complex ownership with many offshore layers, and the ultimate controller cannot be confirmed.
- Products contain imported chips, software or technology, but no one has done item classification.
- A counterparty's name is similar to a listed party, but there is no record of checking it.

### 6.5 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence the action works |
|-|-|-|-|
| Never done sanctions screening | Thinks it does not apply to them | Name an owner; set up a screening process | Screening records for all customers and suppliers |
| Only registered names checked, no look-through to shareholders | Does not know the 50% rule | Extend screening to UBOs and senior managers | Screening records include ownership look-through results |
| Screened only once at onboarding | No ongoing monitoring | Set re-screening frequency; screen before payments and account changes | Re-screening records; screening field in payment approvals |
| Items not classified | Does not understand export control | Classify exported products; apply for licences where needed | Classification list; licences |
| No end-user statements | Gap in sales process | Require end-user and end-use statements for high-risk products | Signed statements |

### 6.6 Supplier self-check
- Is someone responsible for sanctions and export control? Is there a written process?
- Have customers, suppliers and receiving banks been screened? Does screening look through to shareholders and ultimate controllers?
- Have products been classified? Could any be dual-use items?
- Do you screen again before account changes and payments?
- If foreign sanctions conflict with Chinese law, do you know who to pass it to?

See also the [Due Diligence Guide](/en/dd-guide) and the [Exit Guide](/en/exit-guide).


## 7. Supplier financial health assessment

**Key points**
- Before a supplier stops production, its financial data usually shows signs of decline months or even one or two years earlier. The aim of the assessment is to give you time to prepare alternatives, not to find the problem afterwards.
- Positive profit with negative operating cash flow is the single most important warning sign.
- One indicator on its own can mislead. A real warning is when several indicators move the wrong way at the same time.
- The Altman Z-score is good for quick screening. For non-listed Chinese suppliers, use the Z'' version and combine it with qualitative information.
- China's public credit information (enterprise disclosures, Credit China, court judgments, enforcement information) is free to search. Make it a fixed step in every assessment.

### 7.1 What is required

Financial resilience is not a separate legal duty. It is a buyer requirement for supply continuity. Common practice:

| Source | Expectation |
|-|-|
| Buyer supplier management policy, supply chain resilience requirements | Assess key suppliers' finances regularly; set depth and frequency by risk |
| Human rights and environmental due diligence frameworks (e.g. OECD Due Diligence Guidance) | Watch how purchasing practices affect suppliers: price pressure and longer payment terms add to supplier financial difficulty, which can lead to unpaid wages, excessive overtime and similar problems |
| Buyer finance and credit management | Decisions on prepayments, tooling investment and payment terms should be based on the supplier's financial position |

Note the second row: supplier financial problems often show up first as labour problems (unpaid wages, social insurance arrears). Financial assessment and social compliance audits should inform each other; see the [Social Compliance Audit Guide](/en/csr-guide).

### 7.2 What Chinese law says

| Rule | Relevance to financial assessment | Where to check |
|-|-|-|
| Interim Regulations on Enterprise Information Disclosure (《企业信息公示暂行条例》) | Companies must submit and publish the previous year's annual report between 1 January and 30 June each year. Those who do not file on time, or cannot be reached at their registered address, go on the list of abnormal operations. Serious cases go on the list of serious illegal and dishonest enterprises | National Enterprise Credit Information Publicity System: registration data, annual reports (total assets etc. may be published at the company's choice), shareholders and capital contributions, abnormal operations, administrative penalties, equity pledges, chattel mortgages |
| Social credit system rules | Administrative penalties, targets of joint punishment for dishonesty, Grade A tax credit list, etc. are published in one place | Credit China website |
| Civil Procedure Law (《民事诉讼法》) and related Supreme People's Court rules | Final judgments are public; lists of judgment debtors, dishonest judgment debtors and persons restricted from high consumption are public | China Judgements Online; China Enforcement Information Disclosure website |
| Enterprise Bankruptcy Law (《企业破产法》) | Art. 2: a company that cannot pay debts due, and whose assets are not enough to pay all debts or clearly lacks ability to pay, may have its debts liquidated or be reorganised by law. After a bankruptcy case is accepted, your prepayment can usually only be filed as an ordinary claim, and recovery is usually very low | National Enterprise Bankruptcy and Reorganisation Case Information website; People's Court Announcements website |
| Unified registration of security over movable assets and rights | Pledges of receivables and mortgages of inventory/equipment are registered and public, so you can see whether the supplier has already pledged many assets for financing | People's Bank of China Credit Reference Center movable property financing unified registration and publicity system |
| Accounting Law (《会计法》), Accounting Standards for Business Enterprises (《企业会计准则》) / Accounting Standards for Small Enterprises (《小企业会计准则》) | Companies must keep accounts and prepare financial reports by law. Most non-listed private companies have no legal duty of annual audit, so many suppliers cannot provide an audit report (exact scope (to verify)) | Ask the supplier |
| Tax credit management | Tax authorities rate companies' tax credit (A/B/M/C/D); the Grade A list is public | Credit China, local tax authority; or ask the supplier for a screenshot of its rating |

::: tip Suggested search order
Unified social credit code → Enterprise Credit Information Publicity System (abnormal operations list, pledges, mortgages) → China Enforcement Information Disclosure website (judgment debtor, dishonest judgment debtor) → China Judgements Online (number and trend of sales contract, loan and labour dispute cases where the supplier is defendant) → Bankruptcy and Reorganisation Case Information website. A cluster of labour dispute cases is often an early sign of unpaid wages.
:::

### 7.3 How auditors check

**Documents (ask the supplier)**

| Document | Period | Cross-check |
|-|-|-|
| Financial statements (balance sheet, income statement, cash flow statement), plus audit report if available | Last 3 years + latest monthly/quarterly management accounts | Total assets and headcount in the published annual report; sales in VAT returns |
| VAT returns, tax payment certificates | Last 12 months | Roughly match income statement revenue? |
| List of bank credit lines, loan contracts, guarantee contracts | Currently in force | Movable property financing registrations, equity pledge records |
| Accounts receivable and accounts payable ageing | Latest period | Top 5 customers, top 5 suppliers; are overdue payables concentrated? |
| Payroll records, social insurance payment records | Last 6–12 months | On time? Any arrears? Compare with worker interviews |

**Site observation**
- Warehouse: is inventory clearly piling up or dusty, or is raw material stock unusually low (it may not be able to afford materials)?
- Production lines: utilisation and idle equipment. Do they match the order volume the supplier claims?
- Any signs of debt collectors, suppliers stopping deliveries, or unpaid water and power notices?

**Interviews**
- Finance manager: credit lines and how much is used, any recent difficulty renewing loans, changes in payment terms from the largest customers.
- Purchasing / warehouse staff: do raw material suppliers demand cash on delivery? (This often means its upstream has tightened credit.)
- Front-line workers: are wages paid on time? Any recent delays?

### 7.4 Key financial ratios and thresholds

The thresholds below are general reference values for manufacturing. They vary widely by industry. **The trend matters more than a single point**; compare at least 3 periods.

| Category | Indicator | Formula | Reference range | Warning |
|-|-|-|-|-|
| Liquidity | Current ratio | Current assets / current liabilities | 1.5–2.5 | < 1.0 |
| Liquidity | Quick ratio | (Current assets − inventory) / current liabilities | 1.0–1.5 | < 0.8 |
| Liquidity | Cash ratio | (Cash + short-term investments) / current liabilities | > 0.3 | Persistently very low |
| Solvency | Debt-to-asset ratio | Total liabilities / total assets | < 0.6 | > 0.8 |
| Solvency | Interest coverage | EBIT / interest expense | > 3 | < 1.5; < 1 means new borrowing is paying old debt |
| Solvency | Net debt / EBITDA | (Interest-bearing debt − cash) / EBITDA | < 3 | > 5 |
| Profitability | Gross margin | (Revenue − cost of sales) / revenue | Depends on industry | Continuous decline |
| Profitability | Net margin | Net profit / revenue | > 3% | Negative or close to zero |
| Operations | Days sales outstanding (DSO) | Accounts receivable / revenue × 365 | < 60 days | Clear rise, or receivables growing much faster than revenue |
| Operations | Days inventory outstanding (DIO) | Inventory / cost of sales × 365 | Depends on industry | Sudden rise (slow sales, fewer orders) |
| Operations | Cash conversion cycle (CCC) | DSO + DIO − days payables outstanding (DPO) | < 90 days | Large increase |

### 7.5 Altman Z-score and the Z'' version

The Z-score combines several weighted financial ratios into one score to screen for bankruptcy risk. There are three common versions. **Choose by supplier type**:

| Version | Use for | Formula | Safe zone | Grey zone | Distress zone |
|-|-|-|-|-|-|
| Original Z | Listed manufacturers | 1.2X1 + 1.4X2 + 3.3X3 + 0.6X4 + 1.0X5 | > 2.99 | 1.81–2.99 | < 1.81 |
| Z' | Non-listed manufacturers | 0.717X1 + 0.847X2 + 3.107X3 + 0.420X4' + 0.998X5 | > 2.9 | 1.23–2.9 | < 1.23 |
| **Z''** | Non-listed companies, non-manufacturers, non-US companies (emerging markets) | 6.56X1 + 3.26X2 + 6.72X3 + 1.05X4' | > 2.6 | 1.1–2.6 | < 1.1 |

Variables:
- X1 = working capital / total assets = (current assets − current liabilities) / total assets
- X2 = retained earnings / total assets (for Chinese statements: surplus reserve + undistributed profit)
- X3 = EBIT / total assets (EBIT ≈ total profit + interest expense)
- X4 = market value of equity / total liabilities; X4' = book value of owners' equity / total liabilities
- X5 = revenue / total assets

**Why Chinese suppliers usually use Z''**: most suppliers are not listed and have no market value. Z'' removes X5 (revenue / total assets), which reduces the effect of industry differences. For emerging-market companies, a common practice is to add a constant of 3.25 to Z'' (Z''-EM); the thresholds then become about 5.85 / 4.35 (to verify). For internal use, pick one method and do not mix them.

**Worked example (Z'')**

A non-listed supplier (RMB million): total assets 100; current assets 50; current liabilities 35; surplus reserve + undistributed profit 10; total profit 4, interest expense 2; owners' equity 40; total liabilities 60.

| Variable | Calculation | Value | × Coefficient | Contribution |
|-|-|-|-|-|
| X1 | (50 − 35) / 100 | 0.150 | 6.56 | 0.984 |
| X2 | 10 / 100 | 0.100 | 3.26 | 0.326 |
| X3 | (4 + 2) / 100 | 0.060 | 6.72 | 0.403 |
| X4' | 40 / 60 | 0.667 | 1.05 | 0.700 |
| **Z''** | | | | **2.41** |

The result is in the grey zone (1.1–2.6). If this is a key supplier, escalate to Level 2 due diligence in Chapter 8 and track it quarterly.

::: warning Notes on using the Z-score
- It is a screening tool, not a conclusion. Combine it with customer concentration, management stability and the industry cycle.
- The quality of the input data decides the result. A score from unaudited, inconsistent statements has limited value; do the cash flow checks in 7.6 first.
- Grey zone means "uncertain", not "safe".
- Third-party "Z-scores" found online use unclear methods. Do not use them directly; calculate it yourself from the original statements.
:::

### 7.6 Cash flow checks

Profit is strongly affected by accounting choices; cash flow is harder to dress up. Do at least these four checks in every assessment:

| Check | Normal | Abnormal | Possible cause |
|-|-|-|-|
| Operating cash flow / net profit | 0.8–1.5 | Persistently < 0.3, or positive profit with negative operating cash flow | Aggressive revenue recognition; receivables are really bad debts; inventory build-up |
| Capital expenditure / depreciation | Maintenance phase 0.8–1.2; expansion phase > 1.5 | < 0.5 over a long period | Cutting investment to protect book profit; production capacity slowly declining |
| Free cash flow | Positive, or moving with profit | Negative for several years outside an expansion phase | Relies on outside financing to keep running |
| Receivables growth vs revenue growth | Roughly in step | Receivables growing clearly faster; DSO keeps getting longer | Customer quality getting worse, or fictitious sales |

For small suppliers with no cash flow statement: compare a summary of bank statements (monthly inflows and outflows for the last 12 months) with reported revenue, then check whether wages, social insurance and taxes are paid normally each month.

### 7.7 Red flags

- Positive profit, but operating cash flow negative for several periods in a row.
- DSO and DIO rising together, and capital expenditure falling below depreciation (several indicators getting worse together).
- On the abnormal operations list, or on the judgment debtor or dishonest judgment debtor list.
- A short-term increase in sales contract, loan or labour dispute cases on China Judgements Online where the supplier is defendant.
- Recent cluster of pledge or mortgage registrations on receivables, inventory or equipment; equity pledges.
- Unpaid wages, social insurance arrears; upstream raw material suppliers demand cash on delivery.
- Refuses to provide financial statements, or the statements clearly do not match tax returns or the published annual report.
- Frequent changes of finance manager or ultimate controller.
- Asks for a much higher prepayment ratio or shorter payment terms.

### 7.8 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence the action works |
|-|-|-|-|
| Cannot provide complete financial statements, or statements are inconsistent | Bookkeeping outsourced to an agency; management does not value financial management | Set up monthly management accounts; prepare the three statements at least quarterly | Statements for 2 quarters in a row that match tax returns |
| Revenue in statements does not match tax returns | Two sets of books; some revenue not recorded | Use one set of books; correct the returns (consult a tax adviser if needed) | Corrected returns; external review opinion |
| Current ratio < 1; short-term loans funding long-term investment | Short-term loans used to buy equipment or buildings | Restructure debt maturities, seek medium- and long-term loans; postpone non-essential investment | New loan contracts; current ratio improves in the next two periods |
| DSO keeps getting longer | Largest customer extended payment terms; weak collection | Set customer credit limits; overdue collection process; consider receivables factoring | Lower share of receivables over 90 days in the ageing report |
| High customer concentration (one customer > 40%) | Long reliance on one large customer | Customer development plan; spread order sources | Change in top 5 customers' share |
| On the abnormal operations list | Annual report not filed on time, or cannot be reached at registered address | File the missing annual report, update the registered address, apply for removal | Publicity system shows it has been removed |
| Has judgment debtor records | Did not comply with judgments in contract disputes | Comply with the judgment or settle; apply to close the case | Enforcement website shows the case closed; settlement agreement |

### 7.9 Supplier self-check

- [ ] Can you provide balance sheets, income statements and cash flow statements for the last 3 years and the latest period at any time, and do they match tax returns and the published annual report?
- [ ] Did you file the annual report on the Enterprise Credit Information Publicity System before 30 June each year? Are you on the abnormal operations list?
- [ ] Does your company have any open cases on the China Enforcement Information Disclosure website or China Judgements Online?
- [ ] Are the current ratio, debt-to-asset ratio and interest coverage within the reference ranges in 7.4? Have you tested yourself with the Z'' formula?
- [ ] Does operating cash flow move in the same direction as net profit? Have all wages, social insurance and taxes for the last 12 months been paid on time?
- [ ] What share of revenue comes from your largest customer? If that customer stopped ordering, how many months would your cash last?
- [ ] How much of your bank credit is used, and are renewals arranged for loans that are due?

---

## 8. Financial due diligence depth and early warning

**Key points**
- You cannot do the same depth of financial due diligence on every supplier. Use four levels based on importance and risk signals.
- A supplier's self-completed questionnaire is only a starting point. It must be backed by statement review and public information checks, never used alone.
- Warning signs usually appear in this order: "ratios worsen → cash flow turns negative → credit tightens → crisis". Continuous monitoring works better than a yearly snapshot.
- Set an owner and actions for each warning level in advance. For a red warning, start the response within 48 hours.
- Link the prepayment ratio to risk. After a supplier goes bankrupt, most prepayments are hard to recover.

### 8.1 What is required

Buyers generally expect: financial due diligence on suppliers is tiered by risk; key suppliers are assessed at least yearly; escalation happens promptly when a trigger event occurs; and conclusions are used for payment terms, order allocation and backup supplier plans. Buyers should also avoid passing financial pressure to suppliers through price pressure or one-sided longer payment terms, as this itself creates supply risk.

### 8.2 What Chinese law says

- **Getting information**: for public sources, see 7.2. A company credit report can only be pulled with the company's authorisation. Ask the supplier, in the contract or questionnaire, to authorise it or to provide it themselves.
- **Personal information**: background checks on ultimate controllers and managers that involve personal information must comply with the Personal Information Protection Law (《个人信息保护法》). Get the necessary consent and limit the use.
- **Contract protection**: in the purchase contract, set out the duty to provide financial information, the duty to notify material adverse changes, security for prepayments (such as a bank guarantee) and termination clauses.
- **Bankruptcy risk**: Enterprise Bankruptcy Law Arts. 31 and 32 allow the administrator to cancel certain payments or transactions made within a set period before the bankruptcy application was accepted. When a supplier is in difficulty, money the buyer recovered or goods it took back may be at risk of being cancelled. Consult legal counsel early (exact application (to verify)).

### 8.3 How auditors check: tiered due diligence depth

| Level | Trigger | What to do | Frequency |
|-|-|-|-|
| Level 1: Standard | All new and existing suppliers | Financial questionnaire (8.4); core ratios; Z'' initial screen; public credit information search (7.2); sanctions list screening | Yearly |
| Level 2: Enhanced | Key or single-source suppliers; Z'' in grey zone; spend above internal threshold | Review of last 3 years' statements; cash flow checks (7.6); management interviews; credit line and guarantee checks; customer concentration analysis; site observation | Yearly, half-yearly if needed; track key indicators quarterly |
| Level 3: In-depth | Z'' in distress zone; signs of financial fraud; before a major contract or large prepayment | Commission a third-party financial review; ultimate beneficial owner checks; full check of litigation, enforcement and mortgages; background check on ultimate controller | Event-triggered |
| Level 4: Crisis response | Supplier reports financial difficulty; bank withdraws loans; production stoppage, unpaid wages | Urgent cash and debt snapshot; legal counsel assesses contract and asset protection; suspend or adjust prepayments; activate backup suppliers; assess safety stock | Start within 48 hours |

### 8.4 Financial health questionnaire (for Levels 1 and 2)

The supplier's finance manager fills it in and signs it, with supporting documents attached. It can be sent out together with the [supplier self-assessment questionnaire (SAQ) (Chinese)](/zh/templates/saq).

| Module | Questions | Supporting documents |
|-|-|-|
| Basic financials | Revenue, net profit, total assets, total liabilities for the last 3 years? Is there an audit report, and what type of opinion? | Financial statements, audit report (if any), latest management accounts |
| Liquidity | Any payment delays or bank overdrafts in the last 12 months? | Balance sheet; bank statement summary |
| Debt | Total interest-bearing debt and its make-up (banks, related parties, private lending)? Any mortgages, pledges, guarantees given to others? | Breakdown of interest-bearing debt; list of guarantees |
| Litigation | Any litigation, arbitration or enforcement cases that could have a major financial impact? | List of cases (check against the public searches in 7.2) |
| Customer concentration | Share of largest customer? Top 5 combined? Any major customer stopped ordering or extended payment terms in the last 12 months? | Customer concentration statement (can be anonymised) |
| Financing capacity | Total credit lines, used, unused? Recent loan renewals? | Credit approvals or bank confirmation |
| Subsidy reliance | Government subsidies in the last 3 years and their share of net profit? | Subsidy breakdown |
| Labour and taxes | Are wages, social insurance and taxes paid on time and in full? Any arrears? | Social insurance payment certificates, tax payment certificates |

### 8.5 Warning signs and escalation

| Signal | Level | Action | Owner (example) |
|-|-|-|-|
| Z'' enters grey zone; DSO and gross margin worsen for two periods in a row | Yellow | Escalate to Level 2 due diligence; track quarterly; notify purchasing management | Purchasing + finance |
| Z'' enters distress zone; operating cash flow turns negative; capital expenditure below depreciation | Orange | Escalate to Level 3 due diligence; start qualifying backup suppliers; lower prepayment ratio | Head of purchasing + supply chain risk team |
| New judgment debtor or dishonest judgment debtor records; cluster of asset mortgages; unpaid wages or social insurance arrears | Orange | As above, plus meet supplier management and ask for a written explanation | As above + legal |
| Profit and cash flow seriously out of line; statements clearly contradict tax returns | Red | Stop new prepayments; Level 3 due diligence; legal involvement; assess whether to suspend the relationship | Legal + head of finance |
| Supplier reports financial difficulty; bank withdraws loans; production stoppage | Red | Hold an assessment meeting within 48 hours; Level 4 response; assess inventory and orders in transit; activate emergency supply | Head of supply chain |

**Practical steps when escalating**
- Work on two tracks: work with the supplier on ways to improve (for example, a price discount in exchange for earlier payment), and at the same time qualify a second supplier and reduce reliance step by step.
- Prepayment control: for high-risk suppliers, switch to payment by delivery milestones, or require a bank guarantee.
- Tooling and special materials: confirm ownership terms; if needed, take them back early or label them clearly.
- When exiting, refer to [Responsible Exit Guide](/en/exit-guide) to avoid irresponsible impacts on workers.

### 8.6 How to rate findings

| Rating | Meaning | Examples |
|-|-|-|
| Critical | May cause supply disruption or financial loss in the short term; act immediately | Dishonest judgment debtor; unpaid wages; statements seriously inconsistent with tax returns; Z'' in distress zone with negative cash flow |
| Major | Financial position is getting worse; improve within a deadline and monitor more closely | Z'' in grey zone; DSO keeps getting longer; current ratio < 1; on abnormal operations list |
| Observation | No real risk for now, but should be tracked | Fairly high customer concentration; statements not audited but consistent with tax returns; slight decline in gross margin |

### 8.7 Red flags

- The supplier refuses to fill in the questionnaire, gives only verbal explanations, or refuses to authorise searches.
- Questionnaire answers contradict public search results (for example, it claims no litigation but the enforcement website has records).
- Sudden request for a higher prepayment ratio or shorter payment terms, or to pay for goods into a third-party account.
- Finance staff or the ultimate controller are hard to reach, or change often.
- The buyer only does yearly assessments, with no quarterly tracking of key suppliers; no owner is assigned to warnings.

### 8.8 Common findings and corrective action

The following covers common problems in the buyer's own due diligence system.

| Common finding | Usual root cause | Corrective action | Evidence the action works |
|-|-|-|-|
| All suppliers assessed at the same depth, so key suppliers are not checked enough | No tiering criteria | Set tiering rules based on 8.3 and write them into the supplier management procedure | Tiered supplier list; assessment records for each level |
| Relies only on supplier self-completed questionnaires | Not enough resources; no verification step | Add public credit information searches from Level 1; require supporting documents from Level 2 | Search screenshots, verification records |
| No follow-up after warnings appear | No escalation rules or owners | Set up the escalation matrix in 8.5 with response deadlines | Warning log with handling time and conclusion |
| Large prepayments without security | Purchasing looks only at price and lead time | Link prepayment ratio to risk level; require a guarantee or staged payments for high risk | Contract clauses; payment records |
| Contracts have no clauses on financial information or notice of material changes | Outdated contract template | Update the purchase contract template (see the [policy templates (Chinese)](/zh/templates/policies)) | Newly signed contracts include the clauses |

### 8.9 Supplier self-check

- [ ] Have you named a person to answer customers' financial questionnaires, and can documents be provided within 2 weeks?
- [ ] Do questionnaire answers match the published annual report, tax returns and bank records?
- [ ] Have you set up internal reporting and customer notification for material adverse changes (loss of a major customer, loan withdrawal, litigation)?
- [ ] Do you track key indicators (cash, credit line use, receivables ageing) monthly?
- [ ] When short of funds, do you put wages and social insurance first and talk openly with major customers, rather than hiding it?



## 9. Speak-up and internal investigations

**Key points**
- Many cases of bribery, kickbacks and fraud are found through tips from insiders. Routine audits rarely find them.
- A speak-up channel works only if it has three things: confidentiality, no retaliation, and feedback. A channel that nobody dares to use is the same as no channel.
- Before an investigation, secure the evidence first (emails, system logs, books), then talk to the people involved. If you do it the other way round, evidence may be deleted.
- Cases involving senior management, or that may involve a crime, should be led by external lawyers or an independent team.
- The outcome must lead to corrective action: discipline, process fixes, contract action, and feedback to the person who reported.

### 9.1 What is required

The main frameworks have broadly the same requirements for a speak-up mechanism:

| Element | Requirement |
|-|-|
| Accessible | Open to employees, supplier workers, distributors and other outsiders; several ways to report (phone, email, web, third-party platform) |
| Confidential | Only the few people who need to know learn the reporter's identity; anonymous reports are accepted |
| No retaliation | Retaliation is forbidden in writing, and someone follows up on what happens to the reporter afterwards |
| Independent | Bypasses the reporter's direct manager; larger companies can use a third-party hotline |
| Feedback | The reporter is told the report was received and the general outcome |
| Records | Each report has a number, a handler, a conclusion and a closing date |

ISO 37001 (anti-bribery management systems) and ISO 37002 (whistleblowing management systems) have detailed clauses on these elements. The EU Whistleblower Protection Directive (Directive (EU) 2019/1937) requires companies above a certain size to have internal reporting channels, and sets time limits for acknowledging receipt and giving feedback. The US SOX Act protects whistleblowers at listed companies against retaliation. Buyer codes of conduct usually require suppliers to set up a channel and to allow supplier workers to report directly to the buyer.

### 9.2 What Chinese law says

- China has no single whistleblower protection law for companies. Internal speak-up systems rely mainly on the company's own rules and on employment contracts.
- Ending an employment contract or demoting someone because they reported may be an unlawful termination. The compensation rules for unlawful termination in the Labour Contract Law (《劳动合同法》) Art. 48 and Art. 87 apply.
- Commercial bribery is regulated by the Anti-Unfair Competition Law (《反不正当竞争法》) (for the commercial bribery article, use the article number in the current revised text (to verify)). Criminal Law (《刑法》) Art. 163 (bribe-taking by non-state functionaries) and Art. 164 (bribing non-state functionaries) apply to bribery between company employees.
- Internal investigations process employees' personal information, so they must follow the Personal Information Protection Law (《个人信息保护法》): state the purpose and keep to what is necessary. Before checking an employee's work email or devices, there must be a basis in company rules and prior notice (written in the employee handbook or IT use rules).
- If a crime is suspected, the company can report it to the public security bureau (police). If public officials are involved, it can report to the discipline inspection and supervision authorities.

### 9.3 How auditors check

**Documents**

| Document to review | Period | Cross-check |
|-|-|-|
| Speak-up policy (channels, who receives reports, confidentiality, anti-retaliation clauses) | Current version | Consistent with employee handbook and site notices? |
| Speak-up register | Last 24 months | Does each entry have a conclusion and closing date? Handling time |
| Investigation reports and disciplinary records for closed cases | Sample 2–3 cases from the last 24 months | Does the discipline match personnel files and payroll records? |
| Speak-up channel publicity materials, training records | Last 12 months | Are notices actually posted on workshop notice boards? |

**On site and in systems**
- Actually call the hotline or send a test email. See whether anyone answers and how long a reply takes.
- Check whether the reporting methods are posted on notice boards, in dormitories and in the canteen (including the buyer's hotline, if the buyer requires it).
- Ask who manages the speak-up mailbox and who has access. If only the general manager can see it, it is not independent enough.

**Interviews**
- Compliance or HR head: How many reports in the last two years? How are they graded? Who decides to investigate?
- Ordinary workers (3–5 chosen at random): Do you know how to report? Would you worry about being identified?
- Purchasing and finance staff: Has any supplier ever said they were asked for favours?

### 9.4 Common speak-up cases in supply chains

| Case | Typical signs | How to handle |
|-|-|-|
| Supplier pays kickbacks to purchasing staff | Purchasing staff spend far more than their income; one supplier wins unusually often | Joint investigation by compliance, HR and legal; obtain emails and communication records; refer suspected crimes to the police |
| Purchasing staff ask suppliers for favours | Supplier says "no favours, no orders" | Protect the supplier who reported; keep the purchasing staff concerned out of the investigation team |
| False or duplicate invoices | Prices clearly above market; the same service paid twice; payee differs from contract party | Finance review; purchasing review; external forensic accountants if needed |
| Hidden conflict of interest | Relative of a purchasing decision-maker holds shares in the supplier | Ownership tracing (UBO); review the person's declarations; recusal |
| Falsified shipping or quality records | Shipped quantities do not match contract or customs quantities | Compare customs declarations, logistics documents and warehouse in/out records |
| Sanctions list match | Supplier shareholder or manager appears on a sanctions list | Urgent legal assessment; stop related payments; consult the competent authority under the applicable rules |

### 9.5 Internal investigation steps

1. **Register and first assessment** (within 1–2 working days of receipt): give the report a number, and judge how serious and credible it is. Ordinary issues are handled by the compliance function. Serious cases, or cases that may be criminal, go to step 2.
2. **Secure evidence** (before telling anyone involved): back up emails and chat records, preserve system logs, freeze the relevant account access, and copy paper books.
3. **Decide who investigates**: investigation team members must be independent of the person being investigated. If senior management is involved, external lawyers lead, to protect legal privilege (this has limited effect under Chinese law; follow your lawyers' advice on the arrangement).
4. **Collect and analyse**: bank transactions, contracts, approval records, ownership links.
5. **Interviews**: start at the edges (people who handled the matter, colleagues), then the core (the person reported). Keep a written record of each interview, signed by the interviewee.
6. **Reach a conclusion**: are the facts proven, list of evidence, people involved, amount of loss.
7. **Decide on external reporting**: legal counsel decides whether to self-disclose to regulators, report to the police, or notify customers.
8. **Action and feedback**: disciplinary action, civil recovery or referral to the judicial authorities. After closing the case, tell the reporter the outcome (no need to give details).

::: warning Common mistakes
- "Nobody ever calls the hotline, so there are no problems." It is more likely that workers do not trust the channel. Run an anonymous test from time to time to see whether reports are received and handled.
- "Investigating just means asking the people involved." If you ask first and check later, the evidence will likely be deleted after the conversation.
:::

### 9.6 Corrective action

Closing an investigation does not mean the problem is solved. Every proven case should answer: why did the existing controls not stop it?

| Level | Example actions |
|-|-|
| People | Terminate the employment contract, transfer, recover losses; people concerned sign a commitment letter |
| Process | Add price comparison in purchasing, segregation of duties, dual signatures on payments, supplier rotation |
| Suppliers | Issue a corrective action notice, suspend new orders, terminate the contract, blacklist |
| Policies | Revise the gifts policy and conflict of interest declaration rules; add training |
| Follow-up | Re-check similar transactions after 3–6 months to confirm the problem has not come back |

### 9.7 Red flags

- The speak-up register has been empty for years, or only has complaints about the canteen or dormitories.
- The speak-up mailbox is managed by the department reported most often (such as purchasing).
- A reporter is transferred, has pay cut or leaves soon after reporting.
- Cases are marked only "handled", with no investigation record or conclusion.
- Workers do not know the speak-up channel, or think "reporting is useless".

### 9.8 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that it works |
|-|-|-|-|
| No written speak-up policy | Management sees no need | Write a policy stating channels, who receives reports, confidentiality and anti-retaliation clauses, signed by the general manager | Signed policy document; photos of notices |
| The only channel is the general manager's mailbox | Independence not considered | Add a channel managed by HR or compliance, or bring in a third-party hotline | Records of receipt and reply for a test report |
| No register of reports | Handling is ad hoc, nobody is responsible | Set up a register and set handling time limits | Last 3 months of the register, each entry with a conclusion |
| Workers do not know the channel | Publicity done only once | Post notices, include in induction training, retrain every year | Training sign-in sheets; interviewed workers can name the channel |
| Evidence not secured before investigation | No investigation procedure | Write an investigation procedure with securing evidence as step one | Procedure document; evidence-securing records from later cases |

### 9.9 Supplier self-check

- Is there a written speak-up policy that states no retaliation?
- Is there an independent channel besides the general manager? Is the buyer's hotline posted?
- Is the speak-up register complete, with a conclusion for each entry?
- Ask 3 workers at random: do they know how to report?
- Is there a written investigation procedure that secures evidence before interviews?
- Do proven cases have corrective actions, and were they re-checked later?

## 10. How to run the audit

A business ethics and financial resilience audit is different from a labour social compliance audit. It looks at bribery risk, conflicts of interest, sanctions compliance and financial health. Auditors need a background in compliance, law or finance. It is usually led by the buyer's procurement compliance team, with legal and finance staff taking part.

An audit is a snapshot of one day. Sanctions lists, management and financial position can all change after the audit. So for high-risk suppliers, use the audit result together with continuous monitoring (sanctions screening, financial early warning).

### 10.1 Preparation

**2–3 weeks before the audit**
- Send the supplier the document list (see table below) and ask for electronic copies 1 week before the audit.
- Use Tianyancha, Qichacha or similar to check business registration, ownership structure, litigation, dishonest judgment debtor status and administrative penalties.
- Screen the supplier, its actual controller and key executives against sanctions lists (see Appendix A.2).
- Based on public information and documents received, list the issues to verify closely.
- Confirm the audit team: at least one person who can read financial statements and one who knows anti-bribery compliance.

**Documents to submit in advance**

| Document | Period |
|-|-|
| Business licence, articles of association, ownership chart (traced to natural persons) | Current |
| Audited financial reports (with audit opinion and notes) | Last 3 years |
| Anti-bribery, gifts and hospitality, conflict of interest and speak-up policies | Current |
| Gifts and hospitality register, conflict of interest declarations | Last 12 months |
| Main bank credit lines and list of interest-bearing debt | Latest period |
| Top 5 customers and top 5 suppliers, with shares | Last 1 year |
| List of agents and intermediaries, with contracts | Current |
| Statement of litigation, penalties and guarantees | Last 3 years |

See /zh/templates/audit-checklist (Chinese) and /zh/templates/interview-questions (Chinese).

### 10.2 A one-day audit plan

| Time | Activity | Method | What to get |
|-|-|-|-|
| 08:30–09:00 | Opening meeting: explain purpose and scope, confirm document list, sign NDA | Meeting | Confirmed document list |
| 09:00–10:30 | Policy review: anti-bribery, gifts and hospitality, conflict of interest, speak-up policies; check records of use (registers, declarations, training) | Document review | Do the policies exist and are they used? |
| 10:30–12:00 | Financial review: 3 years of statements, debt list, customer concentration; calculate ratios and Z-Score | Document review, calculation | First view of financial health |
| 12:00–13:00 | Lunch | — | — |
| 13:00–14:30 | Interviews: finance head (liquidity, debt, unusual items), compliance or legal head (policies, past incidents), purchasing head (supplier management, gifts) | One-to-one interviews | Interview notes; consistent with documents? |
| 14:30–15:30 | Transaction sampling: payments in the last 6 months, related party transactions, whether receiving accounts match contract parties; live demo of sanctions screening | Record sampling, system demo | List of unusual transactions |
| 15:30–16:30 | Audit team discussion, grade findings, draft corrective action requirements | Internal meeting | Findings list (with grades) |
| 16:30–17:00 | Closing meeting: present findings, agree corrective action deadlines | Meeting | Findings record signed by both sides |

Three points on order:
- First check that policies exist, then look for evidence they are used, and finally check whether what people say in interviews matches the documents.
- When interviewing the finance head, focus less on the numbers themselves and more on whether their explanation of unusual numbers is reasonable and matches the supporting documents.
- However well a policy is written, if there are no registers, signatures or handling records, treat it as "not implemented".

### 10.3 How to grade findings

Grade each finding at one of three levels. Do not calculate a total score.

| Level | Criteria | Examples | Usual requirement |
|-|-|-|-|
| Critical | Evidence of illegal acts or fraud; or a risk that would cause major loss immediately; or refusal to provide key information | Payments found that are kickbacks to customer staff; supplier or its actual controller is on a sanctions list; financial statements clearly do not match bank statements; refusal to disclose ownership structure; insolvent with large overdue debts | Escalate immediately; suspend new orders; start an investigation or legal assessment if needed; submit a CAP within 30 days |
| Major | A key control is missing or not used, but no actual violation seen | No gifts and hospitality register; key purchasing roles have not made conflict of interest declarations; no sanctions screening; only management accounts, no audited statements; Z-Score in the grey zone and cash flow negative for several periods | Correct within 60–90 days; submit evidence; re-check |
| Observation | Policies exist and are used, but can be improved | Only one speak-up channel; incomplete training records; weak anti-bribery clauses in agent contracts; one customer makes up more than 30% of revenue | Recommend improvement; follow up at the next audit |

When grading:
- If the same issue appears several times or involves several departments, you can raise it one level.
- Items without enough evidence to confirm must not be marked "not applicable". Record them as findings and state what evidence is missing.
- One critical finding can decide the overall result. Good performance in other areas does not cancel it out.

### 10.4 Handling results and following up corrective action

**Overall result**

| Audit result | Action |
|-|-|
| No critical findings, no more than 2 major findings | Business as usual; annual re-assessment |
| No critical findings, but many major findings | 90-day CAP; re-check within 6 months; watch for financial changes |
| 1 or more critical findings | Suspend new orders or strategic cooperation; 30-day CAP; on-site re-check; assess alternative suppliers at the same time |
| Evidence of corruption or fraud, or financial crisis | Start an internal investigation (see Chapter 9); involve legal counsel; assess contract termination and asset risk (see /en/exit-guide) |

**Corrective action follow-up**
1. Send the formal report and findings list within 5 working days after the audit.
2. The supplier submits a CAP by the agreed deadline. For each item: root cause, action, owner, completion date.
3. The auditing party reviews the plan. Plans that only say "strengthen management" or "strengthen training" are sent back to be rewritten.
4. The supplier submits evidence on time (documents, registers, photos, records).
5. Critical findings need an on-site re-check; major findings can be re-checked from documents.
6. Overdue items are escalated under the contract terms.

::: warning Common mistakes
- Sending labour auditors to do business ethics audits. Spotting financial fraud and sanctions risk needs a compliance or finance background.
- Passing because all documents are there. What matters is evidence of use: are gifts recorded in the register, are declarations signed, do reports have a conclusion?
- Stopping attention after the audit is passed. High-risk suppliers need continuous monitoring.
:::



## 11. Questions to ask

### 11.1 Suppliers ask themselves

- What have we given to customers' purchasing staff? Is it recorded? Are the amounts reasonable?
- What services do we get for the money we pay to intermediaries, agents or "consultants"? Do we have evidence?
- Have we screened our customers, suppliers, banks and the final destination of our goods against sanctions lists?
- How many months can our cash last? When do our bank credit lines expire?
- When workers or suppliers find a problem, who can they report it to? Will people who report face retaliation?

### 11.2 Buyers ask suppliers

- Do you have a written anti-bribery and gifts policy? Show me the gifts register for the last year.
- Do any of your shareholders or managers have family or business ties with our employees?
- Can you provide financial statements for the last two years? Are there any open major lawsuits or enforcement records?
- Which agents or intermediaries do you use? How are they paid?

### 11.3 Buyers ask themselves

- Do our purchasing staff declare conflicts of interest every year? Does anyone check the declarations?
- Do we look at the financial position of key suppliers at least once a year?
- If a key supplier stopped production next month, what is our backup plan?
- Do suppliers and their workers know about our speak-up channel?

### 11.4 Auditors ask suppliers

- Show me the general ledger detail for "consulting fees", "service fees", "commissions" and "entertainment", and sample the supporting vouchers.
- Show me the contract terms for rebates and discounts, and the accounts where the money was actually received.
- Show me the sanctions screening records: who was screened, against which lists, and when.
- Show me the speak-up register and the closing record of the most recent investigation.

---

## 12. Red flags at a glance

| Red flag | What it may mean | Next step | Chapter |
|-|-|-|-|
| Asks for payment to a third-country account, a personal account, or in cash | Money moved to a hidden beneficiary; money laundering or tax evasion risk | Refuse payment to accounts other than the contract party's; verify the payee's identity | Chapter 3 |
| Price clearly below market with no reasonable explanation | Low price traded for relationships; kickbacks may cover the gap; or chasing orders because of financial trouble | Ask for a cost breakdown; compare prices; check financial position | Chapters 4 and 7 |
| Newly registered but takes large orders; business address cannot be verified | Shell company or intermediary | Visit the site; check number of insured employees and tax records | Chapter 3 |
| Main strength is "connections", can influence officials or customers' senior managers | Typical vehicle for relationship-based bribery | Enhanced due diligence; add anti-bribery and audit-right clauses to the contract | Chapters 3 and 4 |
| Refuses to provide ownership structure, or refuses anti-bribery or audit-right clauses | Has interests to hide | Treat as a critical finding; no business until clarified | Chapter 5 |
| Relative of purchasing staff holds shares in the supplier | Conflict of interest | Person concerned steps aside; review pricing of past orders | Chapter 5 |
| Supplier, its shareholders or executives are on a sanctions list | Risk of sanctions violation | Stop payments; urgent legal assessment | Chapter 6 |
| Does not provide audited statements, or figures are inconsistent | Financial fraud or serious difficulty | Ask for bank statements and tax returns to cross-check | Chapter 7 |
| Profit is positive but operating cash flow negative for several periods | Poor quality of profit; revenue may be inflated | Check receivables ageing and collections from major customers | Chapter 7 |
| Z-Score below the distress threshold, short-term borrowing rising fast | Heavy debt pressure, supply may stop | Prepare backup suppliers; shorten payment terms or ask for a guarantee | Chapters 7 and 8 |
| Owes wages or social insurance, listed as a dishonest judgment debtor | Tight cash flow | Verify; assess delivery risk | Chapters 7 and 8 |
| Offers unusual hospitality (luxury trips, expensive gifts) | Preparing the ground for a kickback relationship | Refuse and record under the gifts policy; alert the purchasing team | Chapter 4 |
| Local media report corruption or fraud | Reputational risk; possible joint liability | Verify the reports; ask for a written explanation | Chapter 3 |
| Speak-up register empty for years, or reporters transferred or leaving | Workers do not trust the channel; retaliation possible | Test the channel; interview workers | Chapter 9 |



---

## 13. Checklist

Filter by your role. Ticks are saved only in this browser.

<ClientOnly><ExitChecklist lang="en" store-key="scdd-eth-en" :items="ethItems('en')" :phases="ETH_PHASES.en" :roles="ETH_ROLES.en" /></ClientOnly>


---

## Appendix Key resources

For definitions, see the [Glossary](/en/glossary).

### A.1 Altman Z-Score quick calculation table

Take the figures from the financial statements in this order.

| Step | Item | Where to find it | Value |
|-|-|-|-|
| A | Current assets | Balance sheet: total current assets | |
| B | Current liabilities | Balance sheet: total current liabilities | |
| C | Total assets | Balance sheet: total assets | |
| D | Working capital = A − B | Calculation | |
| E | X1 = D ÷ C | Calculation | |
| F | Retained earnings (undistributed profit + surplus reserve) | Balance sheet: owners' equity | |
| G | X2 = F ÷ C | Calculation | |
| H | EBIT = total profit + interest expense | Income statement | |
| I | X3 = H ÷ C | Calculation | |
| J | Shareholders' equity (market value of shares for listed companies) | Balance sheet: total owners' equity | |
| K | Total liabilities | Balance sheet: total liabilities | |
| L | X4 = J ÷ K | Calculation | |
| M | Operating revenue | Income statement: operating revenue | |
| N | X5 = M ÷ C | Calculation | |

**Choose the formula**

| Applies to | Formula | Safe zone | Grey zone | Distress zone |
|-|-|-|-|-|
| Listed manufacturers (X4 uses market value) | Z = 1.2E + 1.4G + 3.3I + 0.6L + 1.0N | > 2.99 | 1.81–2.99 | < 1.81 |
| Non-listed manufacturers (X4 uses book equity) | Z′ = 0.717E + 0.847G + 3.107I + 0.420L + 0.998N | > 2.9 | 1.23–2.9 | < 1.23 |

::: tip How to use it
Most Chinese suppliers are not listed, so use the Z′ formula. The original coefficients and thresholds are based on US company data. For Chinese companies, use them only as a quick screen. They cannot replace analysis of cash flow, debt structure and receivables.
:::

### A.2 Regulators and enforcement information

| Resource | Type | Use | Access |
|-|-|-|-|
| OFAC SDN List | US Treasury sanctions list | Most used sanctions list, updated often | ofac.treas.gov (online search tool) |
| EU Consolidated Sanctions List | Official EU sanctions data | Single EU sanctions list | sanctionsmap.eu |
| UK Financial Sanctions List | UK OFSI list | Does not fully overlap with OFAC | gov.uk (search "financial sanctions consolidated list") |
| National Enterprise Credit Information Publicity System | Chinese official | Business registration, administrative penalties, abnormal operations | gsxt.gov.cn |
| China Enforcement Information Disclosure Website | Chinese official | Dishonest judgment debtors, judgment debtor information | zxgk.court.gov.cn |
| China Judgments Online | Chinese official | Court judgments | wenshu.court.gov.cn |
| Tianyancha, Qichacha, etc. | Chinese commercial databases | Ownership tracing, litigation, affiliated companies | tianyancha.com / qcc.com |
| World-Check and other commercial screening databases | Commercial database (paid) | Combined screening for sanctions, politically exposed persons, adverse media | Commercial subscription |
| Dun & Bradstreet | Commercial database (paid) | Global company credit, ownership links | Commercial subscription |
| Transparency International Corruption Perceptions Index (CPI) | Annual country scores | Country risk by geography | transparency.org |
| FCPA Resource Guide | US DOJ and SEC enforcement guide | Understand how the FCPA is enforced | justice.gov |

### A.3 Abbreviations

| Abbreviation | Full name | Meaning |
|-|-|-|
| ABC | Anti-Bribery and Corruption | Anti-bribery and anti-corruption |
| CCC | Cash Conversion Cycle | Cash conversion cycle |
| COI | Conflict of Interest | Conflict of interest |
| CPI | Corruption Perceptions Index | Corruption Perceptions Index (Transparency International) |
| DIO | Days Inventory Outstanding | Inventory days |
| DPO | Days Payable Outstanding | Payable days |
| DSO | Days Sales Outstanding | Receivable days |
| EAR | Export Administration Regulations (US) | US Export Administration Regulations |
| EBIT | Earnings Before Interest and Tax | Earnings before interest and tax |
| EBITDA | Earnings Before Interest, Taxes, Depreciation and Amortization | Earnings before interest, tax, depreciation and amortisation |
| ECCN | Export Control Classification Number | Export control classification number |
| FCPA | Foreign Corrupt Practices Act (US) | US Foreign Corrupt Practices Act |
| OCF | Operating Cash Flow | Cash flow from operating activities |
| OFAC | Office of Foreign Assets Control (US) | US Treasury Office of Foreign Assets Control |
| OFSI | Office of Financial Sanctions Implementation (UK) | UK Office of Financial Sanctions Implementation |
| PEP | Politically Exposed Person | Politically exposed person |
| SDN | Specially Designated Nationals | Specially Designated Nationals (OFAC list) |
| UBO | Ultimate Beneficial Owner | Ultimate beneficial owner |
| UKBA | UK Bribery Act 2010 | UK Bribery Act 2010 |


---

## Templates for this guide

::: tip Ready-to-use template files
These templates match this guide and can be used directly in day-to-day procurement compliance work:

|Template|Guide chapter|
|-|-|
|[Supplier Code of Conduct (SCoC) §3 business ethics clauses (Chinese)](/zh/templates/supplier-code)|Chapter 2 Anti-corruption system|
|[Supplier self-assessment questionnaire Section D (ethics) / Section G (finance) (Chinese)](/zh/templates/saq)|Chapter 2 / Chapters 5 and 6|
|[Pre-audit document request list, Part 5 (ethics and finance) (Chinese)](/zh/templates/audit-checklist)|Chapter 8 Audit guidance|
|[Interview question bank: finance head / compliance head / purchasing head (Chinese)](/zh/templates/interview-questions)|Chapter 8|
|[Conflict of interest declaration form (Chinese)](/zh/templates/forms#表单一-利益冲突申报表)|Chapter 3 Conflict of interest management|
|[Gifts and hospitality register (Chinese)](/zh/templates/forms#表单二-礼品与招待台账-单笔记录表)|Chapter 3 Gifts and hospitality|
|[Corrective action plan (CAP) (Chinese)](/zh/templates/forms#表单三-整改行动计划-cap)|Chapter 8 Handling audit results|
|[Sanctions screening record form (Chinese)](/zh/templates/forms#表单四-制裁名单筛查记录表)|Chapter 4 Sanctions compliance|
|[Financial early-warning escalation form (Chinese)](/zh/templates/forms#表单七-财务预警升级申请表)|Chapter 6 Financial due diligence|
|[Anti-bribery and anti-corruption policy (template) (Chinese)](/zh/templates/policies#政策一-反贿赂与反腐败政策)|Chapter 2|
|[Gifts and hospitality policy (template) (Chinese)](/zh/templates/policies#政策二-礼品与招待政策)|Chapter 3|
|[Conflict of interest policy (template) (Chinese)](/zh/templates/policies#政策三-利益冲突政策)|Chapter 3|
|[Whistleblower protection policy (template) (Chinese)](/zh/templates/policies#政策四-举报人保护政策)|Chapter 7 Speak-up mechanism|
|:::||

---

## Use AI to create tailored business ethics documents

::: tip 🤖 AI prompt quick start
Paste the prompts below into Claude, ChatGPT or another AI to quickly create first drafts of business ethics compliance documents.

**Create an anti-corruption SAQ:**

```
You are an anti-corruption compliance expert. For a \[industry] company operating in \[country/region] and supplying customers in Europe and the US,
create a business ethics self-assessment questionnaire covering: anti-bribery policy (with reference to the FCPA and the UK Bribery Act),
gifts and hospitality controls, due diligence on third-party intermediaries, conflict of interest declarations,
effectiveness of the speak-up mechanism, and accuracy of financial records (preventing off-book records).
For each question include: the applicable legal provision, high-risk red flags, and scoring criteria.
```

**Create an anti-corruption policy:**

```
Please draft an anti-bribery and anti-corruption (ABAC) policy for a \[industry] company supplying the European and US markets,
covering: the FCPA (US), the UK Bribery Act, and Article 164 of China's Criminal Law.
Include: prohibitions, a gift limit (suggested ¥300 per occasion), third-party due diligence requirements,
procedures for handling violations, and whistleblower protection clauses. Use plain language and avoid piling up legal jargon.
```

**Create a financial health assessment checklist:**

```
Please create an audit checklist (25 questions) for a buyer to assess the financial resilience of key suppliers,
covering: current ratio / quick ratio benchmarks, customer concentration risk, transparency of related party transactions,
auditor independence, and early-warning indicators of debt-paying ability (with reference to the Altman Z-Score).
For each item include: the information source (which line of the financial statements), the warning threshold, and follow-up suggestions.
```

📖 Full prompt library and advanced tips → [Use AI to create tailored compliance documents](/en/ai-prompts)
:::

