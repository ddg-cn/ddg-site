---
title: Supply Chain Security, Cyber and Data Compliance Audit Guide
description: "A practical guide to supply chain security audits: requirements, Chinese law, audit methods, red flags and common corrective actions for the three pillars of physical and cargo security, information and cyber security, and data compliance"
outline: [2, 3]
---

<script setup>
import ExitChecklist from '../components/ExitChecklist.vue'
import { SEC_PHASES, SEC_ROLES, secItems } from '../components/sec/checklist.js'
</script>

# Supply Chain Security, Cyber and Data Compliance Audit Guide

**Cargo that is not tampered with, systems that are not breached, data that does not leave the country illegally: what audits check, what the law says, and how to fix problems.**

*November 2026 edition. For: security, logistics, IT and compliance staff at export factories and logistics providers; buyer security and sourcing staff; C-TPAT / AEO validators and security auditors.*

::: tip How to use this guide
- **Short on time?** Read "Key points" and the topic map below, then go to the topics you care about.
- **Factory preparing for C-TPAT or a customer security audit?** Read Chapter 2 for the requirements and the "Factory self-check" at the end of Chapters 3–6, then walk through the site yourself following the route in Section 12.4.
- **Customer sent a cyber security questionnaire?** Chapters 7–9.
- **Employee or customer data going abroad?** Chapters 10–11.
- **Auditor?** "How auditors check" in each chapter, plus Chapters 12 and 15.
:::

---

## Key points

1. **Security audits look at three things: cargo, systems and data.** Since 2020, the C-TPAT Minimum Security Criteria have made cyber security a required item.
2. **Cargo security centres on "the moment of loading".** Container inspection, seal application and records, and loading supervision: if any link is missing, contraband can be added to the cargo.
3. **People are the most common weak point.** Access cards and system accounts of employees who have left are not cancelled in time. Auditors find this almost every time.
4. **For small and medium factories, cyber security starts with the basics.** Backups, patches, multi-factor login, USB control and isolating industrial control networks matter more than expensive systems.
5. **Data compliance has hard limits under Chinese law.** Collecting, storing and transferring abroad the personal information of employees and customers must comply with the Personal Information Protection Law (《个人信息保护法》) and other rules.
6. **Documents must match the site and the video.** Cross-checking seal records, shipping documents and CCTV footage is the fastest way to find problems.

### Topic map

| Topic | Chapter | Most common findings | Severity |
|-|-|-|-|
| Site physical security | 3 | Damaged perimeter, CCTV blind spots, visitors without escort | Medium |
| Cargo security and logistics | 4 | Incomplete container inspection, missing seal records | High |
| Personnel security | 5 | Access cards of leavers not returned, no background checks | Medium–High |
| Procedures and business partners | 6 | Carrier security not assessed, documents do not match actual goods | Medium–High |
| Information security management | 7 | No asset inventory, no incident response procedure | Medium |
| Networks, endpoints and OT | 8 | Shared accounts, late patches, OT network not isolated | High |
| Software and third parties | 9 | No control over supplier remote access | High |
| Chinese data compliance | 10 | Employee data collected without notice or beyond scope | Medium–High |
| Cross-border data | 11 | No compliant route for cross-border data transfer | High |

---

## 1. What a supply chain security audit is and why it matters

**Key points**
- A supply chain security audit looks at three things: whether anyone has tampered with cargo or the site, whether anyone has found a way into information systems, and whether data is processed lawfully.
- The requirements come from many sides: US CBP's C-TPAT, AEO programmes of customs authorities, buyers' supplier security requirements, insurers, and data laws in China and abroad.
- Doing it well pays off directly with faster customs clearance and easier access to and retention of orders. Not doing it costs inspections, detained cargo, lost customers and even administrative penalties.
- An audit is a sample check. It only shows the situation "at that time, within what was seen". It cannot guarantee that nothing will go wrong.

### 1.1 The three pillars

**Physical and cargo security.** This is the most traditional part. It is about whether cargo reaches the consignee intact from the factory, without being swapped or having anything added. Typical risks: smuggled items (drugs, weapons) hidden in normal cargo; unauthorised people entering the warehouse or loading area; containers opened in the yard, a transit warehouse or on the road; insiders working with outsiders to forge documents. The audit looks at walls and access control, visitor management, CCTV, container inspection, seal control, personnel background checks and document processes.

**Information and cyber security.** Threats no longer hide only in containers. They can also hide in software updates, email attachments or a supplier's remote connection. In 2017 NotPetya spread through an update of an accounting software package and stopped ports, factories and logistics systems at several multinationals (see the [NotPetya case (Chinese)](/zh/cases/security/notpetya)). The entry point for the 2013 Target data breach was the network account of an HVAC contractor (see the [Target HVAC case (Chinese)](/zh/cases/security/target-hvac)). SolarWinds in 2020 and the Log4j vulnerability in 2021 also showed that when widely used software has a problem, the whole supply chain is exposed. Factories should also note that production equipment and industrial control systems (OT) are increasingly connected to networks; an intrusion can stop the line directly. The audit looks at accounts and permissions, passwords and multi-factor authentication, patches, backups, network segmentation, incident response and staff training.

**Data compliance.** Factories process data every day: employee personal information, customer drawings and technical specifications, orders and prices, and sometimes user data collected by products. Risks include personal information leaks, loss of trade secrets, and sending data abroad without meeting Chinese legal requirements. This part of the audit looks at whether data is classified, who can access it, which compliant route is used for cross-border transfer, and whether records exist.

The three pillars cannot be separated. Some attackers break in physically to plug in a malicious USB drive; others use phishing emails to obtain visitor access and then enter the factory. So physical security auditors need to understand some cyber, and cyber security auditors also need to look at access control.

### 1.2 Who requires it

| Requester | Typical requirements | Notes |
|---|---|---|
| US CBP (C-TPAT) | US importers require foreign factories to meet the C-TPAT Minimum Security Criteria (MSC) and to accept audits or complete self-assessments | Factories cannot join C-TPAT directly; they usually enter the system through the requirements of US customers |
| Customs authorities (AEO) | China Customs AEO Advanced Certification, EU AEO, UK AEO, etc. | AEO programmes recognise each other, and AEO and C-TPAT recognise each other, through "mutual recognition arrangements" |
| Buyers | Security clauses in supplier codes of conduct, security questionnaires, third-party audits (such as GSV), requests for ISO 27001 or TISAX results | Automotive, electronics, pharmaceutical and high-value consumer goods sectors are the strictest |
| Insurers | Require security measures such as TAPA when insuring high-value cargo; check security records after an incident | Missing security measures may affect claims |
| Data laws | China's Cybersecurity Law, Data Security Law, Personal Information Protection Law; EU GDPR, NIS2, etc. | These are legal obligations, not voluntary programmes |

On mutual recognition: C-TPAT has mutual recognition arrangements with many countries and regions, including the EU, UK, Japan, South Korea, Canada and Singapore (see the CBP website for the full list). **There is currently no AEO mutual recognition arrangement between China and the US**, so China AEO Advanced Certification cannot replace C-TPAT requirements, and US customers usually still require a separate security audit. China AEO has mutual recognition with the EU, Singapore, South Korea and others, which gives real customs clearance value for exports to these markets (see the list published by the General Administration of Customs).

### 1.3 What it means for factories

- **Faster clearance, fewer inspections.** AEO Advanced Certified enterprises enjoy lower inspection rates and priority clearance in China and in mutual recognition countries. When a US importer is a C-TPAT member, its cargo also has a lower inspection risk in the US, provided the upstream factory does not let it down.
- **Access to orders.** Many buyers use security audit results as a condition for approving new suppliers and for annual ratings. Tier 1 automotive suppliers handling OEM design data usually must complete a TISAX assessment first.
- **Avoiding penalties and losses.** If contraband is found in a container, the importer faces detained cargo and fines, and the factory will be held responsible or even dropped. Data violations can lead to penalties from cyberspace and public security authorities.
- **What if you do nothing?** In the short term nobody may notice. But once something happens (contraband in a container, ransomware encrypting the ERP, employee data leaked), the factory usually has neither records proving it took reasonable measures nor a way to recover. When customers find problems in annual audits, they usually give a corrective action period first; if problems are repeatedly not fixed, they reduce orders or end the relationship.

### 1.4 What audits can and cannot do

**Audits can:**
- Find clear gaps in procedures and failures in practice, such as seals not logged, accounts of leavers not cancelled, and visitors not registered.
- Cross-check documents, site observation and interviews to judge whether procedures are really followed.
- Give the factory a list of improvements and give the buyer a basis for ranking risk.

**Audits cannot:**
- Guarantee that every shipment after the audit is secure.
- Replace penetration testing or a professional cyber security assessment. Auditors usually do not attack systems; they only look at management measures and evidence.
- Detect carefully forged records or deliberate insider collusion, unless there are leads from cross-checking.
- Give legal opinions. Whether a cross-border data transfer is compliant must in the end be judged against laws, regulations and the requirements of the competent authorities.

::: tip
An audit report is a record of "what was seen on those days". What the factory really needs is security procedures that run every day. The audit only checks whether they are running.
:::

## 2. Applicable rules and programmes

**Key points**
- For physical security, look at C-TPAT, AEO, ISO 28000 and TAPA; for cyber security, ISO 27001, NIST CSF, TISAX and IEC 62443; for data compliance, Chinese law is the baseline.
- The C-TPAT Minimum Security Criteria were substantially revised in 2020, adding cyber security, security vision and responsibility, and other content. The CBP website has an official Chinese (Traditional) version; factories should download it and compare directly.
- Chinese law is mandatory; most international programmes and buyer requirements are voluntary or contractual. When the two conflict, follow Chinese law first, then find a lawful way to meet the buyer's needs.

### 2.1 International programmes and standards compared

![CBP (US Customs and Border Protection) seal](/images/security/cbp-seal.jpeg) ![Official C-TPAT logo](/images/security/ctpat.png)

*Figure: The C-TPAT programme is led by US Customs and Border Protection (CBP)*

| Programme | Nature | Applies to | What it means for factories | Form of evidence |
|---|---|---|---|---|
| C-TPAT (incl. 2020 MSC) | Voluntary partnership programme led by US CBP | US importers, carriers, etc.; foreign factories apply indirectly through customer requirements | Set up written security procedures according to the MSC; accept audits or self-assessments arranged by customers. The 2020 version adds requirements on cyber security, security vision and management responsibility, risk assessment, training, agricultural security, etc., and separates "must" from "should" | Security policy and risk assessment, access control and visitor records, container inspection and seal log, background check records, cyber security policy, training records, third-party audit reports |
| AEO / China AEO Advanced Certification | Customs certification based on the WCO SAFE Framework | Importers and exporters, customs brokers, logistics companies | China Customs AEO Advanced Certification can bring lower inspection rates and priority clearance, plus easier clearance in mutual recognition countries/regions. No mutual recognition with the US | Customs certificate, internal control procedures, trade security procedures, financial and compliance records |
| ISO 28000:2022 | International certification standard (management system) | Any organisation in the supply chain | Manages security risk through a management system; same structure as ISO 9001/14001/45001, so certifications can be integrated | Certificate, risk assessment, internal audit and management review records |
| TAPA FSR / TSR | Industry association standard, certifiable | FSR: warehouses and facilities; TSR: road transport carriers | Often required by customers or insurers for high-value cargo (electronics, pharmaceuticals, etc.); has different levels | Certificate, perimeter/CCTV/alarm configuration, vehicle tracking and driver screening records |
| ISO/IEC 27001:2022 | International certification standard (information security management system) | Any organisation | More and more buyers use it as an entry requirement for suppliers; the 2022 version reorganised controls into 93, adding threat intelligence, cloud service security, data leakage prevention, etc. | Certificate and certification scope, Statement of Applicability (SoA), risk assessment, internal audit records |
| NIST CSF 2.0 | Voluntary framework published by US NIST (February 2024) | Any organisation | No certificate; often used by buyers as a questionnaire framework; adds a "GOVERN" function and stresses supply chain risk management | Self-assessment results, policies and records for each function |
| TISAX | Industry assessment and result-sharing mechanism of the German Association of the Automotive Industry (VDA) | Companies in the automotive supply chain that handle OEM sensitive information or prototypes | Often required by European automotive OEMs; one assessment result can be shared with several customers on the platform | Assessment result (labels and validity), VDA ISA self-assessment questionnaire |
| IEC 62443 | International standard series (industrial control system security) | Operators of factory OT systems, control system integrators, equipment/component manufacturers | Factories with networked production lines, or companies supplying OT equipment or components to customers, will be asked about it; 62443-4-1 covers the secure product development process | OT asset inventory, network zoning diagram, remote access controls, secure product development records |
| SOC 2 | Assurance report under the American Institute of CPAs (AICPA) framework | Mainly IT, cloud or outsourcing service providers | Ordinary manufacturing plants rarely need it; may be required when providing IT/data services to overseas customers | SOC 2 report issued by an independent auditor |

::: tip CBP official Chinese version of the MSC
CBP has published a Traditional Chinese version of the Minimum Security Criteria for Foreign Manufacturers (March 2020) (Chinese Traditional CTPAT Foreign Manufacturers MSC March 2020). Search for this title on cbp.gov to download it. It is the authoritative source on "what" C-TPAT requires; this guide focuses on "how to prepare, how to check, and how to fix common problems". Use the two together.
:::

![Sample China AEO (Advanced Certified Enterprise) certificate](/images/security/china-aeo-class-a-certificate.jpeg)

*Figure: Sample China Customs AEO Advanced Certified Enterprise certificate*

Some points that are easy to get wrong:

- EU AEO has AEOC (customs simplifications), AEOS (security and safety) and the combined AEOC+S. The UK's post-Brexit "AEOF" is the UK's own full authorisation, not an EU type.
- An audit report is not a certification. C-TPAT does not issue "certificates" to factories; GSV, SGS, BV, Intertek and similar bodies issue audit or validation reports.
- For ISO 27001 certificates, check the **certification scope**: a certificate that covers only the group headquarters IT department does not prove that this factory's systems are in scope.

### 2.2 Chinese law

| Law / system | What it covers | Evidence the factory should have |
|---|---|---|
| Counter-Terrorism Law (《反恐怖主义法》) (adopted 2015, amended 2018) | Counter-terrorism prevention duties; relevant units must run counter-terrorism training and prepare emergency plans; leads on terrorist activity must be reported to the public security authorities (around Art. 29; check the current text for the exact article); transport, logistics and similar sectors must cooperate with security checks | Security management procedures, emergency plans, training records; for units designated as key targets, records of prevention measures taken as required by the public security authorities |
| Regulations on the Administration of Security Services (《保安服务管理条例》) | Security companies must hold a public security licence; security guards must be certified | Security company licence, security service contract, guard certificates |
| Cybersecurity Law (《网络安全法》) (in force 2017) | Security protection duties of network operators, network log retention of at least six months (Art. 21), basic personal information protection rules, critical information infrastructure | Cyber security management procedures, appointment of a responsible person, log retention settings, security incident emergency plan. Note: the law was amended in 2025 with heavier penalties (to verify the exact effective date and articles) |
| Data Security Law (《数据安全法》) (in force September 2021) | Data classification and grading, protection of important data, data security management systems, cross-border data transfer | Data classification list, data security management procedures, conclusion on identifying important data (most ordinary manufacturers have no important data, but should have a record of that judgement) |
| Personal Information Protection Law (in force November 2021) | Legal basis for processing personal information, notice and consent, sensitive personal information, conditions for providing personal information abroad (Art. 38 onwards) | Personal information notices for employees and visitors, inventory of processing activities, personal information protection impact assessment (for cross-border transfer and processing sensitive information), cross-border compliance materials |
| MLPS 2.0 (GB/T 22239-2019, etc.) | Information systems are graded at levels 1 to 5 for protection; level 2 and above must be filed with the public security authorities; level 3 and above need an annual grading assessment | Grading and filing certificate, assessment report, corrective action records. An ordinary factory's ERP and OA systems should also be graded; whether filing and assessment are needed depends on the requirements of the local public security cyber security department |
| Cross-border data transfer rules | Measures for Security Assessment of Outbound Data Transfers (《数据出境安全评估办法》) (2022), Measures on the Standard Contract for Outbound Transfer of Personal Information (《个人信息出境标准合同办法》) (2023), Provisions on Promoting and Regulating Cross-Border Data Flows (《促进和规范数据跨境流动规定》) (March 2024) | List of data transferred abroad and records of the route decision; where needed, security assessment approval, standard contract filing or certification; where an exemption applies, keep the basis for the exemption |
| Critical information infrastructure (CII) | Regulations on the Security Protection of Critical Information Infrastructure (《关键信息基础设施安全保护条例》) (2021), Cybersecurity Review Measures (《网络安全审查办法》) (2022): operators designated as CII have extra duties, and buying network products and services may trigger a cybersecurity review | Ordinary factories are not CII operators; but those supplying CII operators may be asked to cooperate with security reviews and provide product security information |

**Cross-border data rules were relaxed in 2024.** The Provisions on Promoting and Regulating Cross-Border Data Flows greatly narrowed the scope that must be declared. Under these Provisions, the following situations are generally exempt from security assessment, standard contract and certification: necessary to conclude or perform a contract with the individual (such as cross-border shopping or ticket booking); necessary for cross-border human resources management under lawfully made labour rules and collective contracts; necessary to protect life and property in an emergency; providing personal information of fewer than 100,000 people abroad within one year (excluding sensitive personal information); data not identified as important data. Only above certain volumes is the standard contract/certification route needed (for example, non-sensitive personal information of 100,000 or more but fewer than 1 million people) or a security assessment (for example, personal information of 1 million or more people, or sensitive personal information of 10,000 or more people) (to verify; follow the original text of the Provisions). Each pilot free trade zone may also issue a "negative list" for cross-border data transfer.

::: tip
For most export factories, sending orders, customs declarations and product technical information to overseas customers generally does not involve personal information or important data. Before reporting employee information to an overseas headquarters, first judge whether exemptions such as "necessary for human resources management" apply. What the audit should check is whether the company has made this judgement and recorded it, not mechanically require a security assessment.
:::

### 2.3 Overseas regulations

| Regulation | What it covers | Impact on Chinese factories |
|---|---|---|
| EU NIS2 Directive (EU 2022/2555, member state transposition deadline 17 October 2024) | Cyber security duties of essential and important entities in energy, transport, digital infrastructure, some manufacturing, etc.; explicitly requires managing supply chain security risks; early warning of major incidents within 24 hours and notification within 72 hours | Does not bind Chinese factories directly, but EU customers will write the requirements into contracts and supplier questionnaires and may ask for ISO 27001, SOC 2 or cyber security assessment results |
| EU GDPR | Processing of EU personal data | Applies when the factory processes personal data of an EU customer's employees or consumers (such as running membership data for an EU brand); usually appears in data processing agreement clauses |
| EU Cyber Resilience Act (CRA, in force 2024, main duties apply in phases) | Products with digital elements sold in the EU must meet secure design requirements, provide security updates, report actively exploited vulnerabilities and prepare an SBOM | Factories making smart home appliances, connected devices and OT products will be asked by customers for an SBOM, a vulnerability handling process and a commitment to update support |
| US Executive Order 14028 (2021) and related SBOM requirements | Software supply chain security in federal procurement; promotes SBOMs | Suppliers whose software or firmware goes directly or indirectly to the US government may be asked for an SBOM |

### 2.4 When requirements conflict

Some common conflicts and how to handle them:

| Conflict | How to handle it |
|---|---|
| The buyer asks for the employee roster, ID card copies or background check results to be sent abroad, or for an overseas auditor to view them remotely | First judge whether this is a cross-border transfer of personal information and whether an exemption applies. Where sampling, on-site viewing without copying, or de-identification (removing ID numbers, addresses, etc.) can meet the audit purpose, use those first. Where a transfer abroad is truly needed, give notice, obtain consent and follow the relevant compliant route |
| The buyer or audit body asks for remote access to factory systems (ERP, CCTV) to view data | Remote access is itself a cyber security risk. Provide temporary, read-only, time-limited accounts with logging turned on, or switch to on-site demonstrations or screenshots. Do not give long-term administrator rights |
| The background checks the buyer requires go beyond what Chinese law allows (such as checking criminal records) | Chinese companies usually cannot check other people's criminal records themselves. Alternatives: a certificate the employee applies for personally, verification of education and work history, a declaration at hiring. During the audit, explain the legal limit and show the alternative measures |
| C-TPAT requires CCTV footage to be kept for a certain period, versus the "minimum necessary" principle for personal information | These do not conflict: state the retention period and purpose in the procedure, limit who can view footage, delete it when the period ends, and post CCTV notices on site |
| Data the customer asks for is, or may be, important data (such as large volumes of geographic or production data in certain sectors) | Stop first and judge under the Data Security Law and the catalogues of the sector regulator. Transferring important data abroad requires a security assessment declaration; it cannot be bypassed because a customer contract requires it |

::: warning
Chinese law is mandatory and a customer contract cannot change it. When there is a conflict, giving the customer a written explanation of the legal basis, your risk judgement and alternatives usually protects the factory better than a private "workaround", and auditors are more likely to accept it.
:::

Related: processing employee personal information also falls under social compliance audits, see the [Social compliance audit guide](/en/csr-guide); for protecting technical drawings and trade secrets, see the [Intellectual property guide](/en/ip-guide).

---

## 3. Site physical security

**Key points**
- The audit looks at "whether unauthorised people, vehicles and items can be kept out", not how many metres high the wall is or how many cameras there are.
- Entrances and exits, cargo storage areas and loading areas are the focus. Separate pedestrian gates from cargo gates; drivers do not enter production and storage areas.
- The C-TPAT 2020 Minimum Security Criteria (MSC) do not require installing CCTV and alarms, but once installed, they must be checked regularly, someone must watch them, and footage must be retrievable.
- Incomplete visitor registration, visitors without escort and falsified patrol records are the most common findings.

::: tip Read the official Chinese version first
CBP has published a Traditional Chinese version of the C-TPAT Minimum Security Criteria for Foreign Manufacturers (March 2020): https://www.cbp.gov/document/guidance/chinese-traditional-ctpat-foreign-manufacturers-msc-march-2020 . It sets out "what to check"; this chapter covers "how to do it and how to check". Criteria are at two levels, "must" and "should". When preparing for an audit, complete all the "must" items first.
:::

### 3.1 What the requirements are

What all programmes agree on: a perimeter around cargo handling and storage areas; as few entrances and exits as possible, all controlled; lighting in key areas; identity checks and records for people, vehicles and visitors; regular inspection and maintenance of security equipment.

| Element | C-TPAT MSC 2020 | TAPA FSR | China AEO (Advanced Certification) |
|-|-|-|-|
| Perimeter | Cargo handling/storage areas must have a perimeter, checked regularly for integrity | Height and alarms specified by level (e.g. stricter for level A) | Site must be enclosed, entrances and exits controlled |
| CCTV | If used: covers key areas, footage spot-checked regularly, retained long enough to support investigations | Specifies camera positions and retention days | Key areas must be monitored |
| Alarms | If used: tested regularly | Required by level | — |
| Lighting | Entrances/exits, cargo areas, perimeter and parking areas must have enough lighting | Has lighting level requirements | Has general requirements |

The exact TAPA FSR heights and days change between versions; follow the version the buyer specifies (to verify the exact values).

### 3.2 What Chinese law says

| Regulation | Duties relevant to this chapter |
|-|-|
| Regulations on Internal Security of Enterprises and Public Institutions (《企业事业单位内部治安保卫条例》) | Units must set up gate guard, duty and patrol systems and strengthen protection of key areas |
| Regulations on the Administration of Security Services | Outsourced security must use a licensed security service company; in-house guards must be filed, and guards must be certified |
| Counter-Terrorism Law | Units listed by the public security authorities as "key targets for preventing terrorist attacks" must install CCTV and keep footage (retention period per this law and local rules, commonly at least 90 days, to verify) |
| Personal Information Protection Law | Face and fingerprint data for access control and visitor ID numbers are personal information, some of it sensitive: give notice, limit use, control access; cameras in public places must have notice signs (Art. 26) |
| Fire Protection Law (《消防法》) | Security measures must not lock or block safety exits and evacuation routes. "Locking the back door to prevent theft" is a typical conflict |

There is no national rule on CCTV retention for ordinary factories. Buyers often require 30–45 days; for export cargo, retention should cover at least some time after the cargo arrives at the port.

### 3.3 How auditors check

**Documents**
- Site plan (showing perimeter, gates, cameras, alarm points, restricted areas);
- Last 3 months of perimeter/facility inspection records, patrol records, alarm test records, CCTV spot-check records;
- Access authorisation list and the most recent permission review; key register and handover records;
- Last 3 months of visitor registration; pick 10–20 entries and compare with CCTV or access control logs;
- Security contract and guard certificates (when outsourced).

**On site**
- Walk the full perimeter: gaps, climbing routes created by connected rain shelters or vehicle sheds, items piled next to the perimeter;
- Main gate: is it staffed; are pedestrian and cargo gates separate; is the driver waiting area separated from the warehouse;
- Is the list of authorised people posted at restricted area doors; are the doors really locked;
- Ask the guard to retrieve footage of the loading area from a given time 30 days ago on the spot. It only counts if it can be retrieved and the image is clear;
- Night lighting cannot be seen during the day; check night footage to see if the image is readable;
- Where are the alarm panel and video recorder kept, are they locked, who has the keys;
- For leased buildings: can the landlord or other tenants enter freely.

**Interviews**
- Guard: "How many patrols at night? Which points need a check-in? When the alarm goes off, what do you do first and who do you call?"
- Warehouse keeper: "Who can enter the finished goods warehouse? Did any outsider come in last week? How was it recorded?"
- Reception: "What happens if a visitor badge is not returned?"

Indirect questions: asking the guard "what did you find on last night's patrol" shows the real situation better than asking "is there a patrol procedure". Take the times on the patrol records and check CCTV to see whether someone really walked past.

### 3.4 Zoning, visitor and patrol requirements

| Zone level | Examples | Entry conditions |
|-|-|-|
| Open area | Reception, showroom, canteen | Enter after registration |
| Controlled area | Offices, general production area | Employee badge or visitor badge |
| Restricted area | Finished goods warehouse, packing area, loading area, server room | Authorised list; visitors escorted at all times |
| High-security area | Seal cabinet, archive room, core R&D | Two-factor authentication or two people present |

| Person | Verification | Records |
|-|-|-|
| Employees | Badge worn visibly | Access control log or sign-in |
| Visitors/buyers | Valid ID, exchanged for visitor badge, escorted by an employee | Name, company, purpose, person visited, time in and out, badge returned |
| On-site contractors (cleaning, maintenance) | Same as visitors, limited areas | Separate entry and exit records |
| Truck drivers | Driving licence, waybill, plate number | Vehicle entry and exit log |

Patrols: about every 2 hours during working hours, about every hour in key areas outside working hours (companies may adjust based on risk). Use NFC/QR code electronic patrol systems to avoid "the guard at the desk, the record on paper". Patrols cover the perimeter, lighting, door locks, CCTV status, seals on parked containers and suspicious people or items; exceptions must be recorded and closed out.

Alarms: arm areas such as the finished goods warehouse outside working hours; local sound and light plus remote alerts; backup power; test monthly and keep records; control false alarms so guards do not become "desensitised" to alarms.

Most mainstream IP camera systems already include intrusion zones, loitering detection, licence plate recognition and similar features. Turning them on and setting rules costs little and is a low-cost improvement for small and medium factories.

![Modern warehousing and logistics facility](/images/security/warehouse-facility-photo.png)

![Factory CCTV camera (with infrared night vision)](/images/security/cctv-camera-photo.png)

### 3.5 Red flags
- Footage is kept only a few days, or cannot be retrieved because "the hard drive broke"; cameras face a wall or are blocked.
- Patrol records have identical handwriting and perfectly regular times that do not match CCTV.
- The visitor book has only names and no exit times; the number of visitor badges issued does not match the number returned.
- Restricted area doors are often open, or propped open with objects.
- The landlord or staff from the factory next door can walk freely through the site.
- Safety exits are locked "to prevent theft".

### 3.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the correction works |
|-|-|-|-|
| Damaged perimeter or climbing routes | No regular inspection, unclear responsibility | Repair; require inspection and records every shift | Repair photos; 1 month of continuous inspection records |
| CCTV footage kept less than 30 days | Not enough hard drive capacity | Add capacity or lower the bitrate of non-key cameras; set a retention period | Retrieve footage from 30/45 days ago on site |
| Nobody spot-checks CCTV | Installed but not used | Assign a person to spot-check key cameras weekly and record it | Spot-check records and records of how findings were handled |
| Visitors enter the warehouse without escort | Escort requirement not assigned to the person visited | Revise the procedure; colour-code visitor badges; train reception and hosts | Visitor log matches CCTV samples |
| Leavers' access cards still active | HR and security not linked | See the leaver checklist in Chapter 5 | Permission export from the access control system |
| Falsified patrol records | Paper records, no checks | Electronic patrol system; supervisor spot-checks | Patrol system logs |
| Alarms never tested | No plan | Monthly test plan | Test logs |

### 3.7 Factory self-check
- [ ] The site plan shows perimeter, gates, cameras, alarms and restricted areas, and matches the site
- [ ] Every gate is staffed or electronically controlled; locked outside working hours, with keys logged
- [ ] Restricted area doors have an authorised list posted and are actually locked
- [ ] Loading area footage from 30 days ago, picked at random, can be retrieved and is clear
- [ ] Visitor registration is complete, and 100% of visitor badges are returned
- [ ] Patrols, alarm tests and CCTV spot-checks all have records for the last 3 months
- [ ] Security measures do not block fire exits or routes

## 4. Cargo security and logistics

**Key points**
- Before loading, inspect the conveyance according to MSC 2020: 7 points for containers; also the refrigeration unit for reefers; 17 points for tractor plus trailer.
- Containers exported to the US must have seals that meet ISO 17712 high security (H class), verified with the VVTT method.
- Seals must be kept locked, issued by an assigned person and logged number by number. Drivers must not apply seals themselves.
- Loading is supervised throughout; seal immediately after loading and write the seal number on the packing list and bill of lading.
- Carriers must pass a security assessment, and contracts must include security clauses.

### 4.1 What the requirements are

The "Conveyance and Instruments of International Traffic Security" and "Seal Security" sections of C-TPAT MSC 2020 require: inspecting conveyances before loading; a written inspection procedure and records; using ISO 17712 high-security seals; a written seal control procedure; VVTT verification of seals; stopping loading and reporting when anything abnormal is found. The 2020 version also stresses the 17-point inspection for truck transport and recommends tracking transport with GPS or similar tools.

**Conveyance inspection points (MSC 2020)**

| Type | Inspection points |
|-|-|
| Container, 7 points | ① Front wall ② Left side ③ Right side ④ Floor ⑤ Ceiling/roof ⑥ Doors inside and outside (incl. locking bars, hinges, door seals) ⑦ Outside/undercarriage |
| Reefer, 8 points | 7 points + ⑧ refrigeration unit |
| Tractor + trailer, 17 points | Bumper; engine; tyres; cab floor; fuel tanks; cab/storage compartments/sleeper; air tanks; drive shafts; fifth wheel; outside/undercarriage; trailer doors inside and outside and locks; trailer floor; trailer side walls; trailer front wall; trailer ceiling/roof; refrigeration unit; exhaust |

Follow CBP's official MSC and inspection checklist for the exact items.

| Inspection point | What to look for | Typical risk |
|-|-|-|
| Front wall, side walls | Is the corrugation continuous; new welds, new paint, mismatched rivets; do inside and outside length measurements match | False wall compartment |
| Floor | Bulges, new boards, mismatched screws; height difference inside vs outside | Hiding under the floor |
| Roof | Dents, cuts, repair welds; inside vs outside height | Roof cavity |
| Doors | Hinges, locking bars, door seals; rivets replaced with bolts (doors can be removed and opened without breaking the seal) | Opening doors without breaking the seal |
| Undercarriage/outside | Modified cross members, attached objects | Contraband or trackers attached |

![Enclosed box semi-trailer](/images/security/closed-box-trailer.jpeg)

![Container truck (box truck)](/images/security/cargo-truck-sinotruk.jpeg)

**Seal standards**

| Standard/requirement | Content |
|-|-|
| ISO 17712 (current version 2013) | Divides mechanical seals into I (indicative), S (security) and H (high security) classes; sets physical strength, unique numbering and tamper evidence; seal manufacturers must be certified |
| C-TPAT MSC 2020 | Containers/trailers exported to the US must use ISO 17712 high-security seals; written seal procedure; VVTT verification |
| Electronic seals | Optional; can report door opening and location; suitable for high-value or sensitive cargo; do not replace ISO 17712 mechanical seals |

Ask the seal supplier for an ISO 17712 H-class test report or certificate and confirm it is valid. The exact test forces for each class are not listed here; follow the original standard.

**VVTT**: View (look for damage to the seal and locking hardware), Verify (check that the seal number matches the documents), Tug (pull to confirm it is locked), Twist and Turn (twist to confirm it does not come loose).

Common high-security seals:

Bolt seal, the most common H-class seal for containers:

![Bolt seal](/images/security/bolt-seal.jpeg)

Cable seals; check whether they are H class:

![Cable seals in two sizes](/images/security/cable-security-seal.jpeg)

![Cable seals in two sizes](/images/security/cable-seal-c1-specs.jpeg)

Padlock seals and twist seals are mostly used for doors and cabinets inside the factory or low-risk uses; they generally do not reach the H class needed for containers exported to the US (to verify against the product certificate):

![Padlock seal](/images/security/padlock-access-control.jpeg)

![Twist seal](/images/security/twist-lock-seal.jpeg)

### 4.2 What Chinese law says

| Regulation | Related duties |
|-|-|
| Customs Law (《海关法》) and declaration rules | Declarations must match the actual goods; false description or quantity can amount to smuggling or a violation |
| Regulations on the Safe Management of Hazardous Chemicals (《危险化学品安全管理条例》) | Dedicated hazardous chemical warehouses, assigned managers, two people to receive and issue and two people to keep (for highly toxic chemicals, etc.), in/out records |
| Provisions on the Administration of Road Transport of Dangerous Goods (《道路危险货物运输管理规定》) | Dangerous goods must be carried by qualified carriers; drivers and escorts must be certified |
| International Maritime Dangerous Goods Code (IMDG) | Packaging, marking and declaration for exporting dangerous goods such as lithium batteries |

Chinese law does not set a single rule on which type of seal export containers must use; ISO 17712 comes from buyer and C-TPAT requirements. Shipping lines have their own seals, which can be used alongside the factory's seal.

### 4.3 How auditors check

**Documents**
- Conveyance inspection procedure and checklist (should be 7-point/17-point, not an old version or just "inspected");
- Pick 10–20 containers shipped in the last 3 months and check container and seal numbers across: inspection checklist, seal issue ledger, packing list, bill of lading/customs declaration;
- Seal purchase orders, supplier ISO 17712 certificate, quantity received vs quantity in stock (physical count);
- Carrier list, security assessment questionnaires, security clauses in contracts.

**Columns the seal ledger should have**

| Column | Notes |
|-|-|
| Seal number | Received in number ranges, logged one by one |
| Date received/batch | Matches the purchase order |
| Date issued, issued to | Person on the authorised list |
| Container/plate number, order number | One seal per container |
| Signatures of person sealing and loading supervisor | Must not be the driver |
| Time sealed | Compare with CCTV and gate-out time |
| Voided/damaged | Keep voided seals or photos of them, with the reason |

**On site**
- Ask the warehouse to demonstrate a 7-point inspection: do they knock on walls, measure inside and outside dimensions, check door rivets;
- Seal cabinet: is it locked, who holds the key, do the number ranges in the cabinet match the ledger; check 5 numbers;
- Loading area: is it separated from production; where do drivers wait; is there a loading supervisor; is the seal applied immediately after loading;
- Are domestic and export goods kept in separate zones; are dangerous goods stored separately with spill prevention.

**Interviews**
- Loader: "What would you do if you found a new weld on a container? Who would you tell?"
- Driver (if present): "Who applied the seal? Have you ever handled seals?"
- Warehouse keeper: "What happens to leftover or damaged seals?"

Indirect questions: asking the driver "do you usually bring your own seals" often reveals that seals are handed to the trucking company to apply.

### 4.4 Loading supervision, storage and carriers

**Loading supervision**
- Loading area physically separated from production/storage areas; outside vehicles do not enter production areas;
- An assigned person supervises the whole loading and checks product names and quantities; seal immediately after loading and write the seal number on the packing list and bill of lading;
- After sealing, take a photo (container number and seal number in the same frame) and keep it on file;
- The loading area has enough lighting and CCTV coverage.

**Finished goods warehouse and dangerous goods**

| Category | Separation | Access control | Other |
|-|-|-|-|
| Export finished goods | Separate locked area, apart from work in progress | Authorised list posted | CCTV coverage |
| Domestic goods | Zoned apart from export goods, clearly labelled | Managed separately | Prevent mixing |
| High-value goods | Separate locked cage | Two-person sign-out | Can refer to TAPA FSR |
| Dangerous goods (lithium batteries, chemicals) | Dedicated warehouse meeting hazardous chemical rules | Certified keeper | Spill response, explosion protection |

**Carriers**
- Prefer certified C-TPAT members or AEO mutual recognition members (ask for their SVI number or proof of certification, verified by the buyer);
- Other carriers must fill in a security questionnaire; if needed, visit and see their fleet;
- Contracts state: security requirements, no unauthorised change of vehicle or consolidation, rules for stops en route, reporting of seal anomalies, right to audit;
- New carriers are used only after assessment; long-term carriers are reassessed every year; keep assessment records for at least 2 years (a common buyer requirement);
- You can ask for GPS tracks and spot-check for unusual stops between the factory and the port.

### 4.5 Red flags
- Checklists all ticked with no findings at all, signed by the same person in the same handwriting.
- Gaps in seal number ranges with no explanation of where they went; seals kept in the driver rest area or on an open desk.
- Seals brought and applied by the trucking company or freight forwarder.
- Seal time is later than the vehicle's gate-out time.
- Container door hinge rivets replaced with bolts.
- The carrier is only a WeChat contact, with no contract.

### 4.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the correction works |
|-|-|-|-|
| Old checklist still used, trucks not given the 17-point inspection | MSC 2020 not followed up | Switch to 7-point/8-point/17-point checklists; train loaders | New forms and last 1 month of records; training sign-in sheet |
| Inspections are a formality | Staff don't know how to inspect, no one reviews | Hands-on training on site; supervisor spot-checks and signs | Checklists record real findings; spot-check records |
| Seals not H class or no certificate | Purchasing looks only at price | Switch to a qualified supplier | ISO 17712 certificate; purchase orders |
| Missing numbers in seal ledger | No one-by-one logging, no stock counts | One-by-one ledger; monthly count; keep voided seals | Count records; ledger matches physical stock |
| Drivers apply seals themselves | Habit | Procedure requires an authorised employee to apply the seal and take a photo | Sealing photos; consistent interviews |
| Domestic and export goods mixed | Not enough storage space | Mark zones with lines and labels | Site photos |
| Carriers not assessed | Chosen by the freight forwarder, factory not involved | Questionnaire assessment; add security clauses to contracts | Assessment records, contracts |

### 4.7 Factory self-check
- [ ] Checklists meet MSC 2020 (7 points for containers, 8 for reefers, 17 for tractor and trailer)
- [ ] For 5 sample containers, container and seal numbers match across checklist, ledger, packing list and bill of lading
- [ ] Seals have an ISO 17712 H-class certificate; kept locked; physical number ranges match the ledger
- [ ] Seals are applied by authorised employees and photographed; VVTT is done
- [ ] A loading supervisor is present throughout
- [ ] All carriers have assessment records and contracts with security clauses

## 5. Personnel security

**Key points**
- Collusion by insiders is the hardest risk to prevent. Controls include pre-employment checks, periodic review of sensitive positions, least-privilege access and immediate removal of access when people leave.
- Background checks in China must follow the Personal Information Protection Law (《个人信息保护法》): inform the person, get consent, and do not go beyond what is needed.
- MSC 2020 makes "Education, Training and Awareness" a separate section. Training must be recorded, and there must be a channel for employees to report suspicious activity.
- Access cards and system accounts left active after people leave is a very common finding.

### 5.1 What is required

C-TPAT MSC 2020: verify applicant information and background as far as the law allows; do background checks for sensitive positions and review them periodically; have an employee code of conduct; set up a security training programme and keep records, covering conveyance inspection, seals, recognising suspicious behaviour, cybersecurity and similar topics; employees must be able to report security concerns. AEO and ISO 28000 have similar requirements, and both stress personnel reliability and training.

### 5.2 What Chinese law says

| Law | Key points |
|-|-|
| Personal Information Protection Law (《个人信息保护法》) Art. 13, 28, 29 | Processing personal information needs a legal basis. What is necessary for human resources management can be a basis, but criminal records, ID numbers, biometrics and similar data are sensitive personal information and need separate consent |
| Labour Contract Law (《劳动合同法》) Art. 8 | The employer may ask about basic information directly related to the labour contract |
| Employment Promotion Law (《就业促进法》) | No discrimination based on ethnicity, gender, household registration (hukou), carrying of pathogens, etc. |
| Certificate of no criminal record | Issued by the public security authority on the individual's own application. A company cannot check another person's record directly; it can only ask the person to provide it (local rules differ, to verify) |

Education can be verified on CHSI (学信网). Tell the person before checking with a former employer.

### 5.3 How auditors check

**Documents**
- Recruitment and background check procedure; list of sensitive positions;
- Sample 10 personnel files: ID copy, check records, consent form for processing personal information;
- List of people who left in the last 6 months, compared with the access control system and IT account list;
- Training plan, materials, attendance sheets, test records;
- Reporting channel and records from the past year.

**On site and interviews**
- Ask a container loader at random "what do you check in the 7-point inspection?" and ask reception "what do you do if you find a suspicious package?";
- Ask new employees "what security rules did you learn in your first week?";
- Ask guards "has any former employee swiped in?";
- Look at badges: can contract and temporary workers be told apart?

### 5.4 Training and reporting

| Training | Who | Content | Frequency |
|-|-|-|-|
| Induction security training | All new employees | Security policy, factory rules, reporting anomalies, badges | In the first week, signed acknowledgement |
| Annual security awareness | All employees | Smuggling methods, suspicious behaviour, insider threats, reporting channels | Every year |
| Job-specific | Guards, warehouse, loading, packing | 7/17-point inspection, seal VVTT, recognising suspicious people and items | Before starting the job + every year |
| Cybersecurity | Employees who use computers | Passwords, phishing emails, USB drive use | Every year + phishing simulation |
| Agricultural security (where applicable) | Warehouse, loading | Recognising pests, soil, plant residue | Before starting the job + every year |

Reporting: set up anonymous channels (phone, email, suggestion box); give a written commitment of no retaliation; handle reports confidentially and give feedback; review every year.

**Sensitive positions**: security supervisor, IT administrator, warehouse and loading supervisors, seal controller, finance, customs. Review every 2–3 years is recommended; high-risk positions can rotate; employee hardship can be addressed through employee care, not surveillance.

### 5.5 Red flags
- All guards come from the same labour agency and there are no files on them.
- Access cards or email accounts of people who left are still active months later.
- Signatures on training attendance sheets are in the same handwriting, and employees cannot say what was covered.
- Background checks collected information unrelated to the job (such as marriage, children, religion) and there is no consent form.

### 5.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the fix works |
|-|-|-|-|
| Access not removed after people leave | HR, IT and security each handle only one part | Exit checklist signed by all three; badges collected and accounts closed on the same day | Checklist; access control and account exports |
| Sensitive positions not defined or reviewed | No risk identification done | Make a list of sensitive positions and a review cycle | List; review records |
| No consent form for background checks | Not aware of the PIPL | Add a notice and consent form to onboarding documents, with separate consent for sensitive information | Signed consent forms |
| Training is only a signature on a sheet | Done for show | Add practical exercises and short quizzes | Quiz results; employees can answer in interviews |
| No reporting channel | Management does not see it as important | Set up a channel and post it publicly | Photos of notices; channel records |

### 5.7 Factory self-check
- [ ] There is a list of sensitive positions with background check and review records
- [ ] Background checks have a notice and consent form and do not collect more than needed
- [ ] Access cards and accounts of everyone who left in the last 6 months are closed
- [ ] The training plan covers the content MSC 2020 requires, with records and tests
- [ ] Employees know how to report suspicious activity

## 6. Procedural and business partner security

**Key points**
- Documents must match the physical goods: description, quantity, weight, container number, seal number.
- When an anomaly is found (suspicious items, seal mismatch, quantity difference, forged documents), stop work, keep the evidence and report according to the procedure.
- MSC 2020 requires a written risk assessment, reviewed at least every year, as the basis for screening and managing business partners.
- MSC 2020 adds agricultural security: stop pests, soil and plant residue from spreading with goods, packaging and conveyances; wood packaging must meet ISPM 15.

### 6.1 What is required

**Risk assessment (MSC 2020)**: map the flow of goods and information from the factory to the US, identify the parties and risks at each step (terrorism, smuggling, human trafficking, money laundering, pests, cyber, etc.) and decide on controls. Review at least once a year and update promptly after major changes. There should also be business continuity and incident recovery arrangements.

**Business partners**: screen suppliers, carriers, freight forwarders, customs brokers and others in writing based on risk (questionnaires, certificates, on-site audits). Partners certified under C-TPAT or a mutually recognised AEO programme can provide proof instead of a full questionnaire. Contracts include security requirements and the right to audit. Watch for social compliance issues (such as forced labour) and financial anomalies (such as signs of money laundering or terrorist financing).

**Agricultural security (MSC 2020)**: check for pests and contamination during loading, storage and conveyance inspection. Wood packaging materials (pallets, crates, dunnage) must be treated and carry the IPPC/ISPM 15 mark.

**Documents**: declared data must be accurate, timely and complete; prevent unauthorised changes to documents.

### 6.2 What Chinese law says

| Law | Key points |
|-|-|
| Customs Law (《海关法》) and Regulations on the Implementation of Customs Administrative Penalties (《海关行政处罚实施条例》) | False declarations can be penalised; smuggling can lead to criminal liability |
| Regulations on Customs Inspection (《海关稽查条例》) | Import and export companies must keep documents, account books and other records (period as set by these regulations, commonly 3 years, to verify) |
| Law on Entry and Exit Animal and Plant Quarantine (《进出境动植物检疫法》) and its implementing regulations | Wood packaging of outbound goods must be quarantine-treated and marked as required |
| Administrative Measures for Quarantine Treatment of Wood Packaging of Exit Goods (《出境货物木质包装检疫处理管理办法》) | Wood packaging must be treated to ISPM 15 by a registered company and carry the IPPC mark |
| Anti-Money Laundering Law (《反洗钱法》) | Mainly applies to financial institutions; at factory level, watching for unusual payments and receipts is enough |

### 6.3 How auditors check

**Documents**
- Risk assessment report and flow map: does it cover all export routes, and was it reviewed in the last 12 months?
- Partner list, screening questionnaires, certificates, security clauses in contracts, re-assessment records;
- Sample 10 shipments: order – production/material issue – packing list – weighing slip – customs declaration – bill of lading; compare description, number of pieces, weight, container number and seal number;
- Customs declaration system account list and permissions; approval records for changes to shipping data;
- Anomaly and incident report records;
- Treatment qualification of wood packaging suppliers, IPPC marks; pest inspection records before loading.

**On site**
- Are IPPC marks on pallets and crates clear? Are there pests or soil in the warehouse?
- Are customs staff computers screen-locked? Are accounts shared?

**Interviews**
- Customs staff: "What do you do when the packing list quantity differs from what is actually loaded? Who can change it?"
- Logistics supervisor: "When was the last risk assessment? What did it find? What changed?"
- Purchasing: "How was the new carrier chosen? What documents did you look at?"

Indirect question: ask "how do you usually adjust short or over shipments?" If the answer is "change the documents first" rather than "report in writing to the buyer and customs broker to correct", the document procedure has a problem.

### 6.4 Handling and reporting anomalies

| Anomaly | Immediate action | Report to | Records |
|-|-|-|-|
| Unknown item found in container | Stop work, isolate the area, do not touch | Police (110), security lead, buyer | Incident report, photos |
| Seal missing or number does not match | Stop, take photos, leave as is | Security lead, buyer, carrier; customs if needed | Discrepancy report |
| Weight/piece count difference | Hold release, re-weigh and re-count | Logistics supervisor, buyer, customs broker | Discrepancy record, original documents |
| Signs of forged documents | Suspend the business, keep evidence | Management, police; customs as appropriate | Full evidence |
| Pests or soil found | Stop loading, clean or replace container/pallets | Security lead, buyer | Photos, treatment records |

The procedure should list the contact person and phone number for each type of anomaly, and be posted in the loading area and guard room. C-TPAT members (importers) usually require suppliers to notify them within a set time (follow the buyer's requirements).

### 6.5 Red flags
- The risk assessment is a template from years ago, without the factory's own routes and partners.
- Partners have never been screened: "they are all old friends".
- Several people share a customs declaration account, or the password is stuck on the monitor.
- Documents are changed afterwards with no approval trail.
- Pallets have no IPPC mark, or the mark is handwritten or blurry spray paint.

### 6.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the fix works |
|-|-|-|-|
| No risk assessment, or not updated for years | Not aware of MSC 2020 requirements | Assess based on the flow map; review every year | Assessment report signed and dated within 12 months |
| Partners not screened | Only price is considered | Tiered questionnaires, certificate checks, contract clauses | Questionnaires, certificates, contracts |
| Documents do not match goods | Documents made before loading and not corrected afterwards | Issue documents from actual loading data; report differences in writing | Samples match; discrepancy reports |
| Documents can be changed freely | Shared accounts, no approval | Individual accounts, least privilege, approval for changes; review permissions every six months | Account list; approval records |
| No anomaly handling procedure | Never considered | Write a procedure and run drills | Procedure, drill records |
| Wood packaging has no mark or has pests | Purchasing did not require it | Switch to a registered supplier; inspect before loading | Photos of marks, inspection records |

### 6.7 Factory self-check
- [ ] Risk assessment covers all export routes and was reviewed within 12 months
- [ ] Each partner has a screening record and a contract with security clauses
- [ ] In a sample of 5 shipments, documents, goods and seal numbers all match
- [ ] Customs and shipping systems have no shared accounts, and changes need approval
- [ ] The anomaly procedure is posted on site and employees know who to contact
- [ ] Wood packaging has the IPPC mark; pest inspection is done before loading

More forms: /zh/templates/audit-checklist (Chinese) and /zh/templates/forms (Chinese); interview questions: /zh/templates/interview-questions (Chinese).

---

## 7. Information security management

**Key points**
- Information security management is not about buying equipment. The core is: know which important information and systems you have, who can access them, what to do when something goes wrong, and whether data can be restored.
- The C-TPAT 2020 Minimum Security Criteria (MSC) make cybersecurity a required area. Validation looks at the written policy, account and password management, backups and incident reporting.
- The five things small and medium factories should do first: one account per person, closed promptly when people leave; multi-factor authentication (MFA) on key systems; offline/off-site backups with restore tests; patches applied on time; an incident response process written down and practised.
- ISO 27001 certification is a plus, not a precondition. Factories without certification can still pass buyer audits with checklists, records and drill evidence.

### 7.1 What is required

What the standards agree on can be summed up as a cycle: identify information assets and risks → set policies and put controls in place → record and check → improve after problems.

- **C-TPAT MSC (2020 revision)**: adds a "Cybersecurity" category. Requires a written cybersecurity policy; protections such as firewalls, anti-virus and patches; individual accounts (no sharing) and password rules; remote access control; an IT asset inventory; data backup; secure disposal of media/devices; reporting cybersecurity incidents to relevant parties; regular testing and review of the policy. CBP has published an official Chinese version of the MSC guidance; factories are advised to self-check directly against the Chinese text to avoid errors from second-hand translations.
- **AEO (China Customs advanced certified enterprise standard)**: for information system security, requires data backup, access rights management, and anti-virus and anti-tampering measures (follow the current customs certification standard text).
- **ISO/IEC 27001:2022**: Annex A has 93 controls in four groups: organisational, people, physical, technological. Key supply-chain-related controls include: information security in supplier relationships (5.19–5.22), cloud services (5.23), incident management (5.24–5.28), awareness training (6.3), access control (8.2–8.5), vulnerability management (8.8), backup (8.13), logging (8.15).
- **NIST CSF 2.0**: six functions: Govern, Identify, Protect, Detect, Respond, Recover. Often used by US buyers as a questionnaire framework.
- **TISAX**: specific to the automotive industry. Results are shared on the ENX platform, so one assessment can be viewed by several carmakers.

| Framework | Nature | How small and medium factories usually meet it |
|-|-|-|
| C-TPAT MSC | US customs partnership programme requirement | US importer asks for a security questionnaire or validation |
| AEO advanced certification | China Customs certification | Customs on-site verification when applying for or renewing AEO |
| ISO 27001 | Certifiable management system | Preferred by large customers, or as evidence in place of an on-site audit |
| NIST CSF | Framework, no certification | US buyers' cybersecurity questionnaires |
| TISAX | Automotive industry assessment | Supplying German/European carmakers |

### 7.2 What Chinese law says

- **Cybersecurity Law (《网络安全法》)**: Art. 21 requires network operators to implement the Multi-Level Protection Scheme (MLPS 2.0), set internal security rules, take anti-virus and anti-attack measures, and keep network logs for at least six months; Art. 25 requires a cybersecurity incident emergency plan. The law was amended in 2025, effective 1 January 2026, raising maximum fines (check the amended text for exact amounts).
- **Data Security Law (《数据安全法》)**: Art. 27 requires a data security management system covering the whole data life cycle, training and technical measures; Art. 29 requires immediate handling and reporting as required when a data security incident occurs.
- **Personal Information Protection Law**: Art. 51 requires internal management rules, classified management, encryption/de-identification, access control, training and emergency plans.
- **Cybersecurity incident reporting**: the Cyberspace Administration of China's Administrative Measures for National Cybersecurity Incident Reporting (《国家网络安全事件报告管理办法》) set short reporting deadlines for relatively major and more serious incidents (in force from November 2025; exact deadlines to verify).
- **Regulations on Network Data Security Management (《网络数据安全管理条例》)** (in force from 1 January 2025): set out in more detail the security obligations of data processors and requirements for processing personal information and important data.

### 7.3 How auditors check

**Documents (last 12 months)**
- Information security/cybersecurity policy: is there an owner, an issue date, annual review records?
- IT asset inventory: servers, computers, network devices, networked production equipment, cloud service accounts. Compare with devices sampled on site.
- Account list and permission approval records: sample 3–5 recent leavers and check whether system account deactivation dates match their leaving dates.
- Backup records and restore test records: ask "when did you last restore from backup?" and ask to see records or screenshots.
- Incident records and emergency plan: are there drill records? Having no incident records at all is also worth asking about.
- Training records: awareness training on phishing emails, passwords, USB drive use, etc.

**On site**
- Server room: is it locked, are there access records, is it free of unrelated clutter, is the UPS working?
- Office area: are screens locked, are passwords stuck on monitors, are customer documents piled next to printers?
- Disposed devices: how are old hard drives and computers handled; are there records of data wiping or physical destruction?

**Interviews**
- IT lead: "When an employee leaves, who closes the accounts on which systems? How does HR tell you?"
- Ordinary employee: "Does anyone else know your ERP password? Who would you go to if you got a suspicious email?"
- Management: "If ransomware encrypted all computers tomorrow, what is the first step? How long until you can ship again?"

::: tip Indirect questions
Ask finance or merchandisers "how do you check orders when travelling?" This often uncovers unapproved remote software, personal cloud drives or shared accounts, and works better than asking directly "do you have shadow IT?"
:::

### 7.4 Red flags
- Several people share one administrator account, or passwords have not changed for years.
- Accounts of former employees can still log in to email or ERP.
- Backups are on the same server or network as production systems, and no restore test has ever been done.
- Policy documents are copied from a template; system names and owners do not match reality.
- Nobody can say "who to report to first when something happens".

### 7.5 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the fix works |
|-|-|-|-|
| Leavers' accounts not deactivated | No handover process between HR and IT | Add an "IT account deactivated" signature box to the exit form; review accounts every quarter | Sample exit forms, quarterly review records |
| Shared accounts | Convenience, not enough licences | One account per person; for device accounts that must be shared, record who uses them | Account list, system login logs |
| Backups cannot be restored | Backed up but never tested | 3-2-1 backup (3 copies, 2 media types, 1 off-site or offline); restore test every quarter | Restore test records and screenshots |
| No incident response plan | Belief that "small factories won't be attacked" | Write a one-page plan: contacts, steps to disconnect, who to report to, restore order; one tabletop exercise per year | Plan, exercise attendance and summary |
| Disposed hard drives not handled | No disposal process | Wipe or physically destroy before disposal, log serial numbers | Destruction records, photos |

### 7.6 Factory self-check
- [ ] There is a written cybersecurity policy with a named owner, reviewed once a year.
- [ ] The IT asset and cloud service inventory is up to date.
- [ ] One account per person; accounts closed on the leaving day; permissions reviewed every quarter.
- [ ] MFA is on for email, remote access and administrator accounts.
- [ ] Key data (ERP, finance, drawings) has offline or off-site backup, with a restore test in the last 3 months.
- [ ] There is an incident response contact list and plan, practised within the past year.
- [ ] Employees get security awareness training once a year (including spotting phishing emails).

## 8. Network, endpoint and OT security

**Key points**
- Network segmentation is the most cost-effective control: separate the office network, the production network (OT) and guest Wi-Fi, and an attacker will find it hard to spread from one computer to the whole factory.
- The most common ransomware entry points are phishing emails, remote desktop exposed to the internet, and unpatched systems.
- Remote maintenance of PLCs/equipment by equipment suppliers is a high-risk channel specific to factories. It should be "opened only when needed, supervised, and closed after use".
- Where old industrial PCs (such as Windows XP/7) cannot be patched, compensate with isolation, disabling USB drives and whitelisting.

### 8.1 What is required

- **C-TPAT MSC**: requires firewalls and anti-virus/malware protection, timely patching, authorised control of remote access, and regular vulnerability testing or scanning.
- **ISO 27001**: network security (8.20–8.22, including network segregation), protection against malware (8.7), management of technical vulnerabilities (8.8), storage media (7.10).
- **IEC 62443**: security standard for industrial automation and control systems. The core idea is "zones and conduits": group equipment into zones by risk, and allow only necessary traffic between zones.
- **Cloud services**: the common view is "shared responsibility": the cloud provider is responsible for data centre and platform security; the company is responsible for accounts, permissions, data and configuration.

| Control | Practical approach for small and medium factories | Approach in large companies |
|-|-|-|
| Network segmentation | VLANs on switches + firewall rules; separate guest Wi-Fi | Multi-zone architecture, network access control (NAC) |
| Endpoint protection | Licensed anti-virus, centrally managed, auto-updated | EDR (endpoint detection and response, records and blocks suspicious behaviour) |
| Patching | Automatic system updates + monthly check | Central patch platform, deadlines by risk level |
| Finding vulnerabilities | One external scan or penetration test per year | Weekly/monthly scans, continuous monitoring |
| OT monitoring | Asset inventory + isolation + approval of remote access | Dedicated industrial traffic monitoring platform |

### 8.2 What Chinese law says

- **Cybersecurity Law Art. 21**: take technical measures to prevent computer viruses and network attacks; monitor and record network operation status, and keep logs for at least six months.
- **MLPS 2.0** (GB/T 22239-2019): requirements such as secure area boundary and secure computing environment mean network segmentation, access control, malicious code prevention and intrusion prevention (see Chapter 10).
- **Industrial control**: the Ministry of Industry and Information Technology's Guidelines for Cybersecurity Protection of Industrial Control Systems (《工业控制系统网络安全防护指南》) (2024 edition, to verify) set requirements such as security zoning, remote access control and removable media control. For critical information infrastructure, the Regulations on Security Protection of Critical Information Infrastructure (《关键信息基础设施安全保护条例》) also apply.
- **Remote control software**: using foreign or unapproved remote software may raise cross-border data transfer issues; see Chapter 10.

### 8.3 How auditors check

**Documents**
- Network topology diagram: does it separate office network, production network, server zone and guest network? Compare with switches/firewalls on site: is the diagram out of date?
- Firewall rules or configuration screenshots: is it "default deny"? Is remote desktop (port 3389) open to the outside?
- Patch records: sample 3 computers and 1 server and check the date of the latest update.
- Anti-virus management console: coverage, virus definition update time, handling of recent alerts.
- Supplier remote access records: who, when, which device, who approved, who supervised.
- Vulnerability scan or penetration test report and remediation records (check whether high-risk items are closed).
- Cloud service account list: who are the administrators, is MFA on, have leavers been removed?

**On site**
- Industrial PCs on the production line: operating system version; is a USB drive or 4G dongle plugged in; is remote software installed (Sunlogin, TeamViewer, etc.)?
- USB control: is USB storage disabled on computers, or are only registered USB drives allowed?
- Guest Wi-Fi: after connecting with a phone, can you reach internal printers or shared folders? (Test only with the factory's agreement.)
- Network cabinets: are they locked; are there any unauthorised routers plugged in?

**Interviews**
- Equipment engineer: "How did the equipment maker connect the last time they did remote debugging? Who turned it off afterwards?"
- Workshop supervisor: "What do you use to copy programs or recipes? Where do the USB drives come from?"
- IT: "After a critical patch is released, how long until it is installed on all computers?"

::: tip Indirect questions
In the workshop, ask "when a machine breaks down, can the maker take a look remotely?" If the answer is "they can look any time", there is usually an always-on remote channel that needs further checking.
:::

### 8.4 Red flags
- Remote desktop is directly exposed to the internet, or uses weak passwords.
- Production and office networks are on the same segment; industrial PCs can access the internet directly.
- Always-on remote control software is installed on industrial PCs, with the account and password held by the equipment maker.
- Anti-virus has expired or been turned off by employees; patches are a year old.
- Employees can freely use personal USB drives to copy data.

### 8.5 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the fix works |
|-|-|-|-|
| Office and production networks not separated | Early cabling not planned | Create VLANs; firewall allows only necessary traffic (e.g. MES to specific servers) | New topology diagram, firewall rules, test screenshot showing PLCs cannot be reached from office computers |
| Equipment maker has always-on remote channel | Convenience for after-sales service | Remote software off by default; when needed, submit a request, factory staff turn it on and supervise, turn it off after use; switch to one-time passwords and MFA | Remote access approval records, session logs |
| Patches behind | Nobody responsible, fear of affecting production | Automatic updates on office computers; monthly maintenance window for servers; industrial PCs that cannot be patched are listed and isolated | Patch records, exception list |
| No USB control | Production needs to copy programs | Disable USB storage; provide dedicated registered USB drives and scan on a transfer computer first | Endpoint policy screenshots, USB drive register |
| No MFA on cloud accounts | Default settings not changed | Turn on MFA for email, cloud drive and ERP SaaS administrators | Admin console screenshots |

### 8.6 Factory self-check
- [ ] There is a current network topology diagram; office, production and guest networks are separated.
- [ ] No remote desktop is directly open to the internet; remote work goes through VPN + MFA.
- [ ] Anti-virus is running on all computers with up-to-date definitions.
- [ ] Office computers and servers are patched within 1 month; industrial PCs that cannot be patched are on an exception list with isolation measures.
- [ ] USB storage is controlled.
- [ ] Equipment supplier remote access needs approval, is supervised, is recorded and is closed after use.
- [ ] At least one external vulnerability scan per year, with high-risk items fixed.

## 9. Software and third-party supply chain security

**Key points**
- Attackers often do not attack the target directly. They first break into its software supplier, equipment maintainer or service provider, then use that party's legitimate channel to get in.
- Every third party that can connect to your systems (equipment makers, IT outsourcers, software suppliers, logistics platforms) must be registered, rated by risk and have its access controlled.
- An SBOM (software bill of materials) lists all components and versions in a piece of software. With it, you can quickly tell whether you are affected when a new vulnerability appears.
- For your own suppliers: use questionnaires or audits based on risk level; you do not have to treat all suppliers the same.

### 9.1 What is required

- **C-TPAT MSC**: requires assessing business partners' security, including cybersecurity, and controlling partners that can access the company's systems.
- **ISO 27001**: 5.19–5.22 information security in supplier relationships, ICT supply chain management, monitoring and change management of supplier services.
- **NIST CSF 2.0**: adds a "Govern" function and puts cybersecurity supply chain risk management under governance.
- **SBOM requirements**: US federal procurement (Executive Order 14028) and the EU Cyber Resilience Act (CRA, applies to products with digital elements; main obligations phase in around 2027) push software and connected product suppliers to provide SBOMs. Factories exporting connected products should watch the CRA.

**Typical supply chain attacks**

| Incident | Entry point | Lesson |
|-|-|-|
| NotPetya (2017) | An update of the Ukrainian tax software M.E.Doc was poisoned, then spread inside networks through an SMB vulnerability | Network segmentation, offline backups and timely patching are the last line of defence; Maersk's global systems stopped. Details: [NotPetya case (Chinese)](/zh/cases/security/notpetya) |
| Target (2013) | A heating, ventilation and air conditioning (HVAC) contractor was phished, and its login credentials were used to enter the retailer's network | Non-IT suppliers are also entry points; supplier access must be limited in scope and segmented. Details: [Target data breach case (Chinese)](/zh/cases/security/target-hvac) |
| SolarWinds (2020) | The build environment of network management software was breached; a backdoor was distributed through official, digitally signed updates | A signed update is not necessarily safe; monitor key software for unusual behaviour |
| Log4Shell (2021) | A widely used open-source logging component had a remote code execution vulnerability | Companies without SBOMs spent weeks checking whether they were affected |
| XZ Utils (2024) | A contributor using a false identity spent two years gaining the trust of an open-source project, then planted a backdoor | The maintenance and origin of open-source components are also risks |

### 9.2 What Chinese law says

- **Cybersecurity Law**: Art. 22 says providers of network products and services must not install malicious programs, and must promptly fix security defects and vulnerabilities and inform users; Art. 35 says critical information infrastructure operators buying network products and services that may affect national security must pass a cybersecurity review (Cybersecurity Review Measures (《网络安全审查办法》)).
- **Regulations on the Management of Security Vulnerabilities in Network Products (《网络产品安全漏洞管理规定》)** (in force from September 2021): network product providers must report a vulnerability to the MIIT cybersecurity threat and vulnerability information sharing platform within 2 days of finding it, and must not publish vulnerability details before a patch is released.
- **Entrusted processing of personal information**: PIPL Art. 21 requires agreeing with the entrusted party on the purpose, method and protection measures of processing, and supervising it. This is the legal basis for assessing IT outsourcers and SaaS suppliers.
- **Data Security Law Art. 40**: when entrusting others to process data, the data security protection obligations must be fulfilled.

### 9.3 How auditors check

**Documents**
- Third-party list: which outside parties can access the factory's systems or data (equipment makers, IT outsourcers, ERP/SaaS, logistics platforms, customs brokers), and each one's access method and permissions.
- Security clauses in contracts: confidentiality, incident notification deadline (e.g. within 24 hours), cooperation with investigations, entrusted processing of personal information, right to audit.
- Supplier assessment records: questionnaires, ISO 27001/MLPS certificates (check validity and scope), SOC 2 reports (check the report period and exceptions).
- Software list: is all of it licensed, obtained from official sources, and still supported by the vendor?
- In-house software or connected products: is there an SBOM and a vulnerability handling process?

**On site**
- Check sampled computers for cracked software, plug-ins of unknown origin or "portable" (green) tools.
- Check whether supplier access accounts are still active in the systems and whether they have expired.

**Interviews**
- Purchasing/IT: "When choosing an ERP or cloud provider, did you look at their security evidence? When the contract ends, how is data returned and deleted?"
- R&D (if any): "When a critical vulnerability is announced in an open-source component, how do you know whether your products use it?"

### 9.4 Red flags
- Nobody can say which third parties can connect to the factory's systems.
- Supplier accounts are valid indefinitely, have administrator rights and are never reviewed.
- Contracts have no confidentiality or incident notification clauses.
- Heavy use of cracked software, or software downloaded from unofficial websites.
- The factory makes connected products but cannot provide a component list or vulnerability handling process.

### 9.5 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the fix works |
|-|-|-|-|
| No third-party access list | Different departments deal with suppliers separately | IT registers all external access centrally, rated high/medium/low risk | Third-party list with ratings |
| Supplier accounts always on, too many rights | Convenience for after-sales service | Opened on demand, time-limited, least privilege, reviewed every quarter | Account approval and review records |
| Contracts lack security clauses | Old templates used | Add clauses on confidentiality, incident notification, entrusted processing of personal information, data return and deletion, right to audit | Revised contract template and signed samples |
| Pirated or unknown-source software in use | Cost | Make a software list, uninstall pirated software, download only from official sources | Software list, endpoint scan results |
| No supplier security assessment | Do not know how | Tier by risk: low risk gets a short questionnaire; medium risk gets questionnaire + certificate check; high risk gets an on-site audit or third-party report | Questionnaire replies, assessment conclusions |

More questionnaire templates: [supplier self-assessment questionnaire (SAQ) (Chinese)](/zh/templates/saq) and [Supplier Code of Conduct template (Chinese)](/zh/templates/supplier-code).

### 9.6 Factory self-check
- [ ] There is a list of third parties that can access the factory's systems or data, with risk ratings.
- [ ] Third-party remote access is time-limited, least-privilege and recorded.
- [ ] Contracts with key suppliers include confidentiality, incident notification and data processing clauses.
- [ ] No pirated or unknown-source software.
- [ ] Key IT/cloud suppliers are assessed once a year (questionnaire or certificate).
- [ ] Factories making connected products or in-house software can provide an SBOM and have a vulnerability handling process.

## 10. Data compliance in China

**Key points**
- Most export factories mainly handle "general data". Focus on two things: compliance for the personal information of employees and customers, and compliance for cross-border data transfer.
- The 2024 Provisions on Promoting and Regulating Cross-Border Data Flows (《促进和规范数据跨境流动规定》) relaxed the transfer rules. Many common cases (for example, transfers necessary to perform a contract or for cross-border HR management) are exempt from filing, but you still need notice, separate consent and records.
- The Multi-Level Protection Scheme (MLPS 2.0, 等保) is a legal duty of network operators. If a factory runs its own ERP, MES or similar systems, in principle it should grade them and file them with the public security authority.
- The most common audit findings are: no personal information notice or consent; poor handling of sensitive information such as employee ID cards and fingerprints; and use of overseas SaaS without checking cross-border transfer compliance.

### 10.1 What is required

Buyers usually want to know: does the factory follow the data laws of its country, is employee personal information protected, and can the factory exchange order and staff data with the buyer safely. ISO 27001 and ISO/IEC 27701 (privacy information management) can serve as management system references. Social compliance audits (see the [Social Compliance Audit Guide](/en/csr-guide)) also check employee files, CCTV and the use of biometric information.

### 10.2 What Chinese law says

**Main laws and regulations**

| Regulation | In force | Core duties relevant to factories |
|-|-|-|
| Cybersecurity Law (《网络安全法》) | 2017.6 (amended 2025, in force from 2026.1.1) | MLPS, log retention, incident response |
| Data Security Law (《数据安全法》) | 2021.9 | Data classification and grading (Art. 21), security management system (Art. 27), risk assessment for important data (Art. 30) |
| Personal Information Protection Law (PIPL, 《个人信息保护法》) | 2021.11 | Notice and consent, sensitive personal information, cross-border transfer, individual rights, security duties |
| Regulations on Network Data Security Management (《网络数据安全管理条例》) | 2025.1 | More detailed duties for personal information, important data and cross-border transfer |
| Provisions on Promoting and Regulating Cross-Border Data Flows | 2024.3 | Cases exempt from filing and thresholds |
| Measures for Personal Information Protection Compliance Audits (《个人信息保护合规审计管理办法》) | 2025.5 | Regular compliance audits |

**Data classification and grading**
- Three levels: core data, important data and general data. Important data is defined by catalogues or notices issued by the competent industry authorities. If data has not been notified or published as important data, you generally do not need to file its cross-border transfer as important data.
- Ordinary manufacturers mostly hold general data. But defence supply, large-scale industrial production and operation data, and surveying and geographic information may involve important data. Watch the catalogues of the Ministry of Industry and Information Technology (MIIT) and local authorities.

**Key points of the PIPL**

| Duty | Article | Factory situation |
|-|-|-|
| Notice | Art. 17 | At hiring, tell workers in writing what information is collected, why, how long it is kept, and how to use their rights |
| Legal basis | Art. 13 | No separate consent needed where processing is necessary to sign and perform the labour contract, or for HR management under lawful internal rules |
| Sensitive personal information | Art. 28–29 | ID numbers, fingerprints/face, health information, bank accounts etc. need a specific purpose, real necessity and separate consent |
| Minimum necessary | Art. 6 | Do not collect information unrelated to work, such as religion or marriage and childbirth plans |
| Individual rights | Art. 44–50 | Access, copy, correction, deletion; there must be a channel to receive requests |
| Security measures | Art. 51 | Policies, grading, encryption, access rights, training, emergency plan |
| Impact assessment | Art. 55–56 | Assess before processing sensitive personal information, entrusting processing, or providing data overseas; keep records at least three years |
| Breach handling | Art. 57 | Remedy at once; notify the responsible authorities and the individuals |
| Compliance audit | Art. 54 | Regular audits; at least every two years for processors handling over 10 million people |
| Penalties | Art. 66 | In serious cases, fines up to 50 million yuan or 5% of the previous year's turnover |

**Cross-border transfer: first check whether you are exempt from filing**

Under the Provisions on Promoting and Regulating Cross-Border Data Flows, decide in this order (check exact thresholds against the latest CAC documents, to verify):

| Situation | Route |
|-|-|
| Necessary to sign or perform a contract to which the individual is a party (e.g. cross-border delivery, hotel booking); necessary for cross-border HR management under internal rules and collective contracts; protecting life and health in an emergency | Exempt from filing |
| Data processors that are not critical information infrastructure operators (CIIOs), providing personal information (not sensitive) of fewer than 100,000 people overseas in total since 1 January of the year | Exempt from filing |
| 100,000 or more but fewer than 1 million people's personal information (not sensitive) in total, or sensitive personal information of fewer than 10,000 people | Sign the standard contract and file it, or obtain personal information protection certification |
| 1 million or more people's personal information, sensitive personal information of 10,000 or more people, any important data, or a CIIO | Data export security assessment (result valid 3 years) |
| Data not on the negative list of a pilot free trade zone | May be exempt from filing (check the list of your free trade zone) |

::: warning
Exempt from filing does not mean no duties. When you provide personal information overseas, you still must tell individuals the overseas recipient's name, contact details, purpose and method, and get separate consent (Art. 39; cases based on contract or HR-management necessity are excepted from consent, but notice cannot be skipped). You must also do a personal information protection impact assessment (Art. 55).
:::

**Common cross-border situations**: sending employee information to an overseas parent company; sending audit documents with worker names or ID numbers to overseas buyers; using overseas email or SaaS (CRM, cloud storage); overseas equipment makers logging in remotely to factory systems and reading data.

**MLPS 2.0**
- Basis: Cybersecurity Law Art. 21; national standard GB/T 22239-2019.
- Steps: grading → filing with the cybersecurity department of the local public security authority → building and corrective action → level assessment → supervision and inspection.
- Level 2 systems are generally advised to be assessed regularly; Level 3 and above must be assessed at least once a year. In most factories, ERP and OA are commonly graded Level 2; the grading review decides.
- Level 3 requirements cover physical environment, communication network, area boundary, computing environment, security management centre, management policies, organisation, personnel, and construction and operations management.

### 10.3 How auditors check

**Documents**
- Data inventory: what personal information is collected (employees, visitors, drivers, customer contacts), where it is stored, who can see it, how long it is kept.
- Employee notice at hiring / personal information processing rules; separate consent forms for fingerprint or face attendance or health information.
- Records of personal information protection impact assessments (entrusted processing, cross-border transfer, sensitive information).
- Statement on cross-border transfer: what data is provided overseas, to whom, under which route; if a standard contract is needed, check the filing receipt.
- MLPS filing certificate and assessment report (if applicable).
- Records of data breaches and of individual rights requests.

**On site**
- Are HR file cabinets locked? Are ID card copies left lying around?
- Does the gate visitor log show other people's ID numbers and phone numbers?
- Do CCTV cameras cover private areas such as dormitories, changing rooms and toilets?
- Do computers use overseas cloud storage, translation plug-ins or AI tools to process customer or employee data?

**Interviews**
- HR: "How long do you keep files after an employee leaves? How do you destroy them when the period ends?"
- Workers: "When you joined, did anyone tell you the company would collect your fingerprint? Can you clock in if you do not agree?"
- Sales staff: "Have you ever sent employee lists or ID information to overseas customers? How did you send it?"

For more interview questions see the [interview question bank (Chinese)](/zh/templates/interview-questions).

### 10.4 Red flags
- Compulsory face/fingerprint attendance with no alternative or separate consent.
- Employee ID cards and medical reports stored in shared folders that everyone can read.
- Cannot say what data goes overseas.
- Cameras covering private areas.
- In-house business systems not graded or filed for years.

### 10.5 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that it works |
|-|-|-|-|
| No personal information notice | Not aware of the legal requirement | Write employee personal information processing rules; workers sign on hiring | Rules text, signature records |
| No separate consent for biometrics | Vendor's default setup | Separate consent form + alternative such as swipe cards | Consent forms, records of alternative use |
| Access to sensitive information too broad | Shared drive without grading | Grant access by job role, encrypt storage, clean up regularly | Access-rights screenshots, clean-up records |
| No assessment for cross-border transfer | Unclear what counts as a transfer | Map transfers, decide the route, add notice, consent and impact assessment; sign and file the standard contract where needed | Transfer inventory, assessment report, filing receipt |
| No MLPS | Believed it applies only to government | Contact an assessment body to grade and file; fix gaps | Filing certificate, assessment report |

### 10.6 Factory self-check
- [ ] There is a personal information inventory (what is collected, where it is stored, who can see it, how long it is kept).
- [ ] Employees sign the personal information processing rules; sensitive information such as biometrics has separate consent and an alternative.
- [ ] HR files and ID card copies are locked or encrypted and destroyed on schedule.
- [ ] Cross-border transfers are mapped, the route is decided, and impact assessment records are kept.
- [ ] Business systems are graded and filed (if applicable).
- [ ] There is an emergency plan for personal information breaches and a channel for rights requests.

## 11. Cross-border data and overseas regulations

**Key points**
- The GDPR applies outside the EU: a Chinese factory that processes personal data for a European buyer, or sells directly to EU consumers, may fall within the GDPR.
- The DPA (data processing agreement) that European buyers ask you to sign is a list of your duties as a "processor". Pay attention to the incident notification deadline, sub-processors and audit rights clauses.
- You can meet the Chinese and EU rules at the same time: data leaving China follows the Chinese cross-border route; once in the EU, it follows the GDPR. The contracts both sides sign must cover both sets of requirements.
- Using an ISO 27001 certificate or a third-party audit report instead of frequent on-site buyer audits is a common and accepted practice.

### 11.1 What is required

**When the GDPR applies (Art. 3(2))**: offering goods or services to individuals in the EU, or monitoring their behaviour. Common cases for Chinese factories:
- Cross-border e-commerce selling directly to EU consumers;
- Making customised products for European brands and processing end consumers' names and addresses;
- Managing membership, after-sales or warranty data for the buyer.

Simply exporting goods to European buyers (companies) and exchanging only business contact information usually has limited scope, but the buyer may still require compliance by contract.

**GDPR core duties at a glance**

| Duty | Article | What the factory needs to do |
|-|-|-|
| Legal basis | Art. 6 | State the basis for processing each type of data |
| EU representative | Art. 27 | If Art. 3(2) applies and you have no EU establishment, you generally need to appoint an EU representative (with exceptions) |
| Processor duties | Art. 28 | Process only on the controller's written instructions; sign a DPA |
| Security | Art. 32 | Take technical and organisational measures that fit the risk |
| Breach notification | Art. 33 | The controller reports to the supervisory authority within 72 hours; the processor must notify the controller "without undue delay" |
| Cross-border transfer | Art. 44–49 | China has no EU adequacy decision; EU Standard Contractual Clauses (SCC, 2021 version) are usually used |
| Fines | Art. 83 | Up to 20 million euros or 4% of global annual turnover (whichever is higher) |

**Other common regulations**

| Region | Rule | Impact on export factories |
|-|-|-|
| EU | NIS2 Directive | Applies to important entities in the EU; their suppliers will be asked to meet security clauses and incident notification (early warning within 24 hours, notification within 72 hours for significant incidents) |
| EU | Cyber Resilience Act (CRA) | Exported products with digital elements must meet secure design, vulnerability handling, SBOM and other requirements |
| US | No single federal privacy law; state laws (e.g. California CCPA) and sector rules | Buyers mostly set requirements through contracts and questionnaires |
| Russia | Citizens' personal data must be stored in Russia | Take care when selling to Russia and processing consumer data |
| India | Digital Personal Data Protection Act (DPDP, 2023) | Implementing rules take effect in phases (to verify) |

### 11.2 What Chinese law says

- When you provide personal information to overseas buyers, platforms or a parent company, the Chinese cross-border rules in Chapter 10 apply first (notice, separate consent, impact assessment, and the exempt / standard contract / certification / security assessment route as applicable).
- **Data Security Law Art. 36 and PIPL Art. 41**: without approval from the competent Chinese authority, you must not provide data or personal information stored in China to foreign judicial or law enforcement bodies. If a buyer forwards a foreign law enforcement or litigation evidence request, consult a lawyer first.
- When overseas buyers or audit firms review employee files at the factory, this is in principle processing inside China. Taking copies abroad or uploading them to overseas systems is a cross-border transfer. To reduce transfers, review on site, de-identify data, or take only summary data.

### 11.3 How auditors check

**Documents**
- DPA and SCC signed with European buyers: the factory's role (controller or processor), purposes of processing, sub-processor list, incident notification deadline, audit clauses, data deletion/return.
- Do transfer records and the Chinese compliance route (Chapter 10) match the DPA?
- Sub-processor list: has the buyer been told about the cloud services, logistics and outsourced customer service the factory uses?
- Incident notification process: can the factory notify the buyer within the contract deadline (e.g. 24–48 hours)?

**Interviews**
- Management: "If the buyer wants to audit your data processing, how will you cooperate?"
- IT: "On which server is the European customers' consumer data stored? Who can access it?"

### 11.4 Aligning Chinese and EU rules

| Point of conflict | Practical approach |
|-|-|
| Chinese transfer requirements vs. EU data inflow | Complete the Chinese transfer route first, then sign the SCC; keep the purposes and scope of processing the same in both contracts |
| Data storage location | Store Chinese data in China and European data in Europe; transfer only the minimum data needed |
| Buyer audit rights vs. control of data in China | In the DPA, agree to use third-party audit reports, ISO 27001 certificates or remote viewing instead of copying data directly |
| Foreign law enforcement requests | Under Data Security Law Art. 36 and PIPL Art. 41, approval from the competent Chinese authority is required; write a notification and consultation mechanism for such cases into the contract |

### 11.5 Red flags
- Signed a DPA but does not know what duties it took on (e.g. 24-hour notification, allowing on-site audits).
- Uses sub-processors the buyer was not told about (e.g. personal cloud drives, outsourced customer service).
- Chinese-side transfer procedures and the EU-side SCC were made without knowledge of each other and contradict each other.
- Processes EU consumer data without any privacy notice or data deletion mechanism.

### 11.6 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that it works |
|-|-|-|-|
| DPA signed but not implemented | Sales signed it without IT/legal | Build a DPA duty list and assign owners | Duty list, implementation records |
| Sub-processors not disclosed | Not aware of the requirement | List all sub-processors, notify the buyer and get consent | Sub-processor list, buyer confirmation emails |
| Cannot notify incidents on time | No internal escalation process | Put buyer contacts and deadlines into the incident response plan | Plan, drill records |
| Chinese and EU procedures do not match | Each side handled separately | Use one transfer inventory checked against both the Chinese route and the SCC | Comparison table, revised contracts |

### 11.7 Factory self-check
- [ ] Have decided whether the factory falls within the GDPR, and whether it is controller or processor in each contract.
- [ ] DPA duties (notification deadline, sub-processors, audit, deletion) have a list and owners.
- [ ] The sub-processor list has been given to the buyer.
- [ ] The Chinese transfer route matches the EU SCC.
- [ ] There is a process for foreign law enforcement/judicial requests (report to legal first).
- [ ] There is an ISO 27001 certificate, MLPS assessment report or third-party audit report that buyers can use instead of an on-site audit.

For related templates see the [policy templates (Chinese)](/zh/templates/policies) and [pre-audit document checklist (Chinese)](/zh/templates/audit-checklist); for terms see the [glossary](/en/glossary).

---

## 12. How to run the audit

**Key points**
- Whether it is C-TPAT validation, a China Customs AEO validation or a buyer security audit, the logic is the same: rely on evidence and check that what people say, what is written and what is done match.
- Do a desk review before the audit and arrive with questions, so you have enough time on site.
- The most valuable checks are cross-checks: seal records against shipping documents against CCTV footage, the visitor log against access control records, the leavers list against active accounts.
- Interview security guards, warehouse staff and IT on their own, without management present.
- The report states only facts backed by evidence, ratings have a basis, and corrective action requirements say exactly "what to do and what evidence to provide".

### 12.1 Audit types and scope

| Type | Who starts it | Basis | Features |
|-|-|-|-|
| C-TPAT validation | US CBP (for US importer members), or a buyer commissioning a third party to audit its overseas suppliers | C-TPAT Minimum Security Criteria (MSC, revised 2020) | CBP does not certify Chinese factories directly; factories usually accept a third-party audit named by the buyer (e.g. GSV/ELEVATE, Intertek, SGS, BV) |
| China Customs AEO validation | General Administration of Customs (GACC) and directly subordinate customs offices | Standards for Customs Advanced Certified Enterprises (《海关高级认证企业标准》) and others (exact version to verify) | On-site validation when applying for or renewing advanced certification; result affects customs clearance facilitation |
| Buyer security audit | Brand or importer | Buyer code of conduct, mostly based on C-TPAT MSC, often with added cybersecurity and data requirements | Scope and scoring differ by buyer; get the buyer's checklist in advance |
| Combined audit | Buyer or certification body | C-TPAT + AEO + ISO 28000/27001 etc. | One visit covers several standards; agree in advance which standard each finding maps to |

::: tip Read the official Chinese standard first
CBP has published an official Chinese (Traditional) version of the MSC for foreign manufacturers: <https://www.cbp.gov/document/guidance/chinese-traditional-ctpat-foreign-manufacturers-msc-march-2020>. Auditors and factories should both treat it as the reference; this guide only explains "how to do it and how to check it".
:::

Note: China and the US have no AEO mutual recognition. Holding China Customs advanced certification does not replace the C-TPAT audit a buyer asks for.

When setting the scope, state clearly: which sites and warehouses are covered (including rented warehouses and outsourced loading), which pillars (physical security, information security, data compliance), and the sampling period (usually the past 3–12 months).

### 12.2 Desk review

**Public information checks**

| What to check | Where |
|-|-|
| Business licence, business scope, administrative penalties (customs, cyberspace, public security) | National Enterprise Credit Information Publicity System; Qichacha/Tianyancha as a supplement |
| Customs credit rating and AEO status | China Customs "Internet + Customs" platform |
| Authenticity and validity of ISO 27001/28000 certificates | Certification body website; Certification and Accreditation Information Public Service Platform (CNCA) |
| TISAX label | ENX platform (enx.com) |
| Security incident and breach history | Search "company name + data breach/ransomware/cyberattack"; records of the email domain in breach databases |

**Documents to request from the factory before the audit**
- Site plan (marking perimeter, entrances and exits, loading area, warehouses, CCTV positions, server room)
- Security policies and procedures (including container inspection, seal control, visitor management, reporting anomalies, information security, incident response)
- Last audit report and corrective action records
- Organisation chart, names of the security lead and IT lead
- List of business partners such as carriers, freight forwarders and outsourced security, with their security assessments
- Certificates (ISO 27001, MLPS filing certificate, etc.)
- Statement on cross-border data transfer (what personal information is sent to overseas buyers or the parent company, and which compliance route was used)

**Questionnaire**: send a short questionnaire in advance covering: current certifications and validity; security incidents in the past two years and how they were handled; whether there is a security lead and written policy; whether personal information is transferred overseas; whether overseas cloud services are used. Verify each answer on site.

### 12.3 Opening meeting

Keep it within 30 minutes:
1. Explain the purpose, standard, scope and schedule.
2. Confirm who will accompany you; explain that you will interview workers on their own and that interviews are confidential.
3. Check the business licence, site boundaries, headcount, shipment volume and main export countries.
4. Confirm whether there is container loading today. If you can see a real loading, change the route to see it; if not, ask for a demonstration.
5. Give the list of records you want (see 12.5) so the factory can prepare them during the tour, leaving no time to "fill in records on the spot".

### 12.4 Site route

Follow the flow of goods and data. The table below is a suggested order for a one-day audit:

| Stop | What to look at | What to ask on site |
|-|-|-|
| Perimeter | Is the wall/fence intact, with no gaps, climbing points or items stacked against it; does lighting cover it; patrol records | Guard: What was the last anomaly you found? How was it handled? |
| Main gate | Are people and goods separated; do guards check ID, log visitors and issue visitor badges; are vehicles checked; can the guard room see CCTV | Guard: How many outside vehicles came in yesterday? Where is that recorded? |
| Loading area | Are drivers kept in a set area; is loading supervised; does CCTV cover the container doors and inside | Warehouse keeper: How many points do you inspect before loading? Who signs? |
| Container inspection demonstration | Ask staff to demonstrate the seven-point inspection (front wall, left and right side walls, floor, ceiling/roof, inside/outside doors, outside/undercarriage); trailers/trucks checked by the points in the MSC; check for pest contamination | Worker: What do you do if you find a false wall or unusual screws? Who do you report to? |
| Seals | Do seals meet ISO 17712 high security (H class); are they stored locked; is issue logged; are they applied by authorised factory staff with VVTT (view, verify, tug, twist) | Who has the key? What do you do with damaged seals? |
| Warehouse and packing area | Is access to the finished goods area restricted; are there strangers in the packing area; do outsiders wear badges | Who is on duty on night shift? Where do temporary workers come from? |
| CCTV control room | Does the number of cameras match the list; how many days are recordings kept; retrieve footage for a chosen date on the spot; access rights and logs | Who can delete footage? What was footage last retrieved for? |
| IT / server room | Access control and entry records; racks locked; UPS and backups; does the network diagram match reality | IT: Show me the account deactivation record for the most recent leaver. |
| OT / production network | Are production equipment, PLCs and networked cameras separated from the office network; how is remote maintenance access opened; have default passwords been changed | How does the equipment maker connect remotely? Who approves it? |

![A bolt seal](/images/security/bolt-seal.jpeg)

Ask permission before taking photos during the tour; photos showing personal information must be masked or used only as report evidence.

### 12.5 Document review and cross-checks

It is hard to find problems by looking at one record on its own; compare several records together. These three are mandatory:

| Cross-check | How | Typical signs of a problem |
|-|-|-|
| Seal records ↔ shipping documents ↔ CCTV | Sample 3–5 recent shipped containers: compare the seal issue/sealing log with the seal number, container number and time on the packing list and bill of lading; then pull the loading footage for the same period | Seal numbers do not match; sealing time is before loading ended; footage missing or cut off exactly during loading; gaps in seal number sequence with no void record |
| Visitor log ↔ access control records | Sample one week: compare the number of people and entry/exit times in the visitor book with the access control system, visitor card issue records and vehicle log | Access control shows entry but the log has no one; visitor cards issued do not match log entries; visitor exit times all filled in later in the same handwriting |
| Leavers list ↔ active accounts | Take HR's leavers list for the last 6 months and compare with active lists for ERP, email, VPN, domain accounts and access cards | Leavers' accounts can still log in; access cards not cancelled; shared accounts cannot be traced to a person |

Other key documents (sampling period usually the past 3–12 months):

| Area | What to check |
|-|-|
| Physical security | Patrol records; lighting and alarm test records; key control; incident reports |
| Cargo | Seven-point inspection records (one per container, signed); seal inventory ledger; carrier security agreements; procedure for handling irregular cargo |
| Personnel | Background check procedure and consent forms (must follow the PIPL, with written consent); sign-in sheets for onboarding and annual security training; records of collecting badges and keys on the last working day |
| Information security | Account lists and access review records; whether multi-factor authentication is on for core systems; patch and antivirus status; backups and restore tests; incident response procedure and incident history; MLPS grading and filing certificate (if applicable) |
| Data compliance | Employee personal information notices and consent records; data classification inventory; proof of cross-border transfer route (standard contract filing, security assessment or basis for exemption); data processing terms signed with overseas parties; breach emergency plan |

::: tip
For the full tick-box checklist see the [pre-audit document checklist (Chinese)](/zh/templates/audit-checklist).
:::

### 12.6 Interviews

**Who to interview**: 1–3 each of security guards/gatekeepers, warehouse staff and container loaders, drivers (if present), IT administrators, HR, and ordinary office staff. Interview guards, warehouse staff and loaders on their own, without management present.

**Ask indirectly**: do not ask "Do you do the seven-point inspection?"; ask "What did you check the last time you loaded a container?" or "If you found an extra panel inside a container, who would you go to first?". Only when workers can describe actual actions, names and times is the procedure really working.

| Person | You can ask | Listen for |
|-|-|-|
| Gatekeeper | Who came yesterday? What do you do with someone without ID? Who patrols at night? | Do answers match the log; is there "let people we know straight in" |
| Container loader | Demonstrate the inspection; where do you get seals, who seals, where is it recorded after sealing? | Do they know seal numbers must be checked; do drivers seal containers themselves |
| IT administrator | When was the last security incident and how was it found? Who has admin rights? | "We have never had an incident" usually means there is no monitoring, not that there were no incidents |
| Ordinary staff | What do you do with a suspicious email? What did the last training cover? | Can they name the reporting channel |
| HR | What does the background check cover? Who do you notify on an employee's last day? | Does the leaving process notify IT and security |

For more questions see the [interview question bank (Chinese)](/zh/templates/interview-questions).

### 12.7 Report and rating

Report requirements: every finding has evidence (record numbers, photos, job title of interviewee); state which standard clause is breached; corrective actions are practical; no judgements beyond the scope. At the closing meeting, only report facts, and ask the factory to confirm the facts are correct and sign.

**Finding grades**

| Grade | Meaning | Corrective action deadline (reference) | Examples |
|-|-|-|-|
| Critical | Current risk of smuggling, major breach or breaking the law | Immediately, start within 7 days | Unknown items found in a container; former IT administrator still has admin rights; core data unencrypted and accessible anonymously |
| High | Clear gap, no loss yet | 30 days | No seal control procedure; CCTV does not cover the loading area; no multi-factor authentication on core systems; no incident response procedure |
| Medium | Gap in controls | 60–90 days | Incomplete visitor log; no background checks for temporary workers; missing training records; late patching |
| Low | Minor non-conformity | 90–180 days or before the next audit | A few lights not working; practice in place but not written down |
| Observation | Suggestion for improvement, not a non-conformity | None | Suggest using electronic seals, working towards ISO 27001 |

**Overall score (optional)**: some buyers want a total score. The table below is one way to split points; adjust to the buyer's requirements:

| Pillar | Sub-items (points) | Total |
|-|-|-|
| Physical security | Perimeter and lighting (5), entry/exit control (8), CCTV and alarms (7), cargo security (10), personnel security (5) | 35 |
| Information security | Management system (5), access control (8), technical protection (7), incident response (7), supplier management (8) | 35 |
| Data compliance | Chinese law compliance (15), cross-border compliance (10), governance (5) | 30 |

90 or above: excellent; 75–89: good; 60–74: basically acceptable, needs improvement; below 60: fail, re-audit needed. The total score must not hide critical items: if there is even one critical finding, whatever the total, show it separately and require immediate action.

### 12.8 Corrective action and follow-up

- The factory submits a corrective action plan within the agreed time: root cause, actions, owner, completion date.
- Critical and high findings must be closed with evidence: photos, revised procedures, training sign-in sheets, system screenshots, several weeks of new records. Submitting a new policy alone is not enough; you need to see that the policy is working.
- Critical findings usually need an on-site follow-up visit; others can be closed by document review.
- If the same problem comes back, the root cause was not found correctly; escalate.

### 12.9 Limits of the audit

- An audit is a sample of one or a few days; the factory can prepare in advance, and it cannot prove the same practice at other times.
- Records may have been filled in afterwards. Watch for the same handwriting, the same pen, and records that are unnaturally neat.
- Auditors usually cannot test cybersecurity in depth and can only check configurations and records; where needed, recommend a professional penetration test or vulnerability scan.
- Outsourced steps (transport, freight forwarding, rented warehouses) are often outside the on-site scope; you can only check agreements and assessment records.
- So combine audit results with day-to-day data (incident reports, shipment discrepancies, incident records) and do unannounced spot checks.

## 13. What is changing

This section lists only changes that will alter what factories actually do in the next 1–3 years.

| Change | What it is | What it means for the factory |
|-|-|-|
| C-TPAT 2020 MSC fully in force | The 2020 revision added requirements on security vision and responsibility, cybersecurity, agricultural security (pest contamination), risk assessment and training, and separates "must" from "should" | Audit checklists already cover cybersecurity and management responsibility. Self-check against the official Chinese-language MSC; stop using the old six-category checklist |
| Cybersecurity is now always checked | Validations check password policy, access control, network monitoring and incident response | At minimum: one account per person, accounts disabled on the day a person leaves, multi-factor authentication on core systems, backups with restore tests, a written incident response procedure |
| Forced labour enforcement (UFLPA) | CBP detains imports linked to Xinjiang supply chains by default; C-TPAT members are not exempt | Buyers will ask for raw material traceability documents. Keep purchase records down to raw material level. See the [Due Diligence Practical Guide](/en/dd-guide) |
| 3PL pilot (from December 2025) | Third-party logistics companies can apply to join C-TPAT | Buyers will assess forwarders, warehouses and carriers in more detail; the factory must be able to show its business partner assessment records |
| Digital traceability | CBP best practices mention digital tracking tools | Record seal numbers, container numbers, loading times and photos electronically, so buyers can check them easily |
| More connected devices in factories | Networked cameras, access control, sensors and remote maintenance devices are all entry points; default passwords are a common way in | Keep a list of connected devices; change default passwords before deployment; separate the production network from the office network; isolate old devices that cannot be updated. See the [Target data breach case (Chinese)](/zh/cases/security/target-hvac) |
| AI-related risks | Staff upload customer data and drawings to foreign AI tools; AI quality inspection systems can be misled; products with AI functions exported to the EU must comply with the EU AI Act | Write rules for AI use (which data must not be entered into external AI); treat uploads to foreign AI services as cross-border data transfer and assess them under those rules; companies exporting products with AI functions should confirm which risk category applies |
| EU Cyber Resilience Act (CRA) | Sets security requirements for connected products sold in the EU, applied in stages (exact dates to verify) | Factories exporting connected products should prepare a vulnerability handling process and a software bill of materials (SBOM) |

Post-quantum cryptography: most manufacturers do not need to act yet. Just follow the upgrade plans of your VPN and cloud service providers.

---

## 14. Questions to ask

### 14.1 Factory asks itself

- Who inspected the container loaded today? Which parts were checked? Where is the seal number recorded, and does it match the documents?
- For staff who left last month, have their access cards and system accounts been cancelled?
- How often do we back up our data? Can the backups be restored? When did we last try?
- How do equipment suppliers connect remotely to our production line? Who approves it, and who records it?
- What personal information do we collect about workers? Did we give notice and get consent? Where is it stored?
- Is any data (including email and cloud storage) sent outside China? What compliance route do we use?

### 14.2 Buyer asks the factory

- Do you take part in C-TPAT or AEO? When was your last validation?
- Which carriers do you use? How do you assess their security?
- Have you had any cargo incidents, cyberattacks or data breaches? How did you handle them?
- Where are the drawings and data we share with you stored, and who can access them?

### 14.3 Buyer asks itself

- Do we remove the system access we gave a supplier promptly when the relationship ends?
- Are we asking suppliers to meet security requirements that we do not meet ourselves?
- Do the audits and data access we require conflict with data laws where the supplier is located?

### 14.4 Auditor asks the factory

- Show me a container inspection and sealing, live.
- Show me the seal records, documents and CCTV footage for the last three shipments.
- Show me the list of staff who have left, and the status of their accounts in the access control system and IT systems.
- Take me to the server room and the access points to the industrial control (OT) network.

---

## 15. Red flags summary

| Red flag | What it may mean | Next step |
|-|-|-|
| **Physical and cargo** | | |
| Seal stock not locked, no ledger, or seal numbers not consecutive with no record of voided seals | Seals may be misused or swapped | Count seal stock; sample containers and check seal numbers against documents |
| Driver applies the seal, or the seal number is not on the packing list | The factory cannot prove the container's condition when it left | Require sealing by authorised factory staff, with records; review recent shipments |
| Seven-point inspection records all ticked, unsigned, or in the same handwriting | Inspections were not really done; records were filled in later | Ask staff to demonstrate on site; compare with loading footage |
| CCTV footage for loading times missing or "just happened to be broken" | Possible deliberate avoidance of monitoring | Check the recording equipment log and repair records; expand the sample |
| Container weight or quantity does not match the documents | Hidden goods, short shipment or false documents | Check weighbridge records and packing lists; report to the buyer if needed |
| Gaps in the perimeter wall; outside vehicles can drive straight to the loading area | Outsiders can reach the cargo | Confirm on site; require repair by a deadline and more patrols |
| Visitors walk around the warehouse or packing area unescorted | Visitor control stops at the gate | Check the visitor log and escort rules |
| **People** | | |
| Workers cannot say who to report problems to | Training is a formality | Check training content and sign-in sheets; interview more workers privately |
| Guards' and loaders' answers match management's word for word, as if memorised | They may have been coached for the audit | Rephrase questions; ask for specific times and names; compare with records |
| No background checks at all for temporary or labour dispatch workers | Insider risk in sensitive roles | Check the dispatch agreement and the dispatch agency's screening duties |
| Leavers' badges, keys and access cards not collected | Former staff can enter the site | Compare the leavers list with the access control system |
| **Network and data** | | |
| Leavers' accounts can still log in, especially admin accounts | The exit process does not notify IT; the account may already have been misused | Disable at once; check logins on the account since the person left |
| Several people share one account and password | Actions cannot be traced to a person | Require one account per person; check access review records |
| No multi-factor authentication on core systems or remote access | One stolen password is enough to get in | Rate as high risk; require it by a deadline |
| IT says "we have never had a security incident" | Usually means no monitoring, not no incidents | Check logs, antivirus alerts and incident records |
| Antivirus out of date; systems not patched for a long time | Exposed to ransomware | Check the patch and antivirus consoles; see the [NotPetya case (Chinese)](/zh/cases/security/notpetya) |
| Production and office networks not separated; devices still use factory default passwords | One infection can stop production | Draw the real network topology; require separation and password changes |
| Backups on the same network as production systems; restore never tested | Recovery may be impossible after ransomware | Require offline or isolated backups and a restore drill |
| Worker or customer personal information sent to foreign buyers or the parent company, but no one can name the compliance route | Breach of cross-border data transfer rules | Check standard contract filing, security assessment or the exemption relied on |
| Staff upload customer drawings and data to foreign cloud storage or AI tools | Data leakage and illegal cross-border data transfer | Check the usage rules and network egress records |
| **Documents** | | |
| Records in the same handwriting, same pen, unnaturally neat | Filled in all at once before the audit | Compare with system records or footage from the same period |
| Policy documents all dated a few days before the audit | Policies written for the audit | Ask for evidence they are in use (several weeks of continuous records) |
| Certificate cannot be found, or the issuing body is not on the accredited list | Certificate invalid or fake | Verify with the issuing body and on the CNCA platform |
| Unwilling to show originals or system screens; only copies or screenshots | Possible concealment | Ask for a live demonstration in the system |
| Corrective action report only provides new policies, with no evidence of use | Corrective action not carried out | Do not close; schedule a follow-up check |

---

## 16. Checklist

Filter by your role. Ticks are saved only in this browser.

<ClientOnly><ExitChecklist lang="en" store-key="scdd-sec-en" :items="secItems('en')" :phases="SEC_PHASES.en" :roles="SEC_ROLES.en" /></ClientOnly>

---

## Appendix Programmes and regulations quick reference

### Main certifications and programmes

| Programme | Owner or issuer | Who it applies to | Purpose | How to verify |
|-|-|-|-|-|
| C-TPAT | US CBP | US importers and their foreign supply chains | Buyers require suppliers to meet the MSC; faster customs clearance | Foreign factories are not certified directly; look at third-party audit reports |
| China AEO Advanced Certification | General Administration of Customs of China (GACC) | Importers, exporters and logistics companies | Faster customs clearance; mutual recognition with many economies (not the US) | "Internet + Customs" platform |
| EU AEO | EU member state customs | EU companies | Faster EU customs clearance; mutual recognition with C-TPAT | EU AEO database |
| ISO 28000:2022 | Third-party certification bodies | Any part of the supply chain | Supply chain security management system | Issuing body, CNCA platform |
| TAPA FSR/TSR | TAPA | Warehouses, carriers | Security for storing and transporting high-value goods | TAPA website |
| ISO/IEC 27001:2022 | Third-party certification bodies | Any organisation | Information security management system; supplier approval | Issuing body, CNCA platform |
| TISAX | ENX Association | Automotive suppliers | Automotive information security assessment; results shared with several parties | ENX platform |
| Multi-Level Protection Scheme (MLPS 2.0) assessment | Filed with public security authorities; report issued by an assessment body | Information systems in China | Legal requirement in China; Level 2 and above must be filed (to verify) | Filing certificate, assessment report |
| SOC 2 Type II | Issued by a US CPA firm | Cloud and SaaS providers | Proof of cloud service security | Ask the provider for the report |

### Main regulations compared

| Topic | China | EU | US |
|-|-|-|-|
| Physical and cargo security | No specific mandatory standard; customs AEO standards; buyer requirements | EU AEO (security) | C-TPAT MSC (voluntary programme, required in buyer contracts) |
| Information security system | Cybersecurity Law (《网络安全法》); MLPS 2.0 (GB/T 22239-2019) | NIS2 Directive (for certain sectors) | NIST CSF 2.0 (recommended) |
| Personal information | Personal Information Protection Law (《个人信息保护法》): notice and consent, etc. | GDPR | No single federal law; state laws |
| Cross-border data transfer | Three routes: security assessment, standard contract, certification. The 2024 Provisions on Promoting and Regulating Cross-Border Data Flows (《促进和规范数据跨境流动规定》) relaxed the rules and set exemptions (thresholds to verify) | Standard contractual clauses, adequacy decisions, etc. | No general restriction |
| Security incident notification | Personal Information Protection Law Art. 57: after a leak, take remedial action at once and notify the regulator and the individuals; separate rules apply to reporting cybersecurity incidents (exact deadlines to verify) | GDPR: notify the regulator within 72 hours; NIS2: early warning within 24 hours | Mainly sector rules |
| Maximum fines (examples) | Personal Information Protection Law Art. 66: in serious cases up to 50 million yuan or 5% of the previous year's turnover; Cybersecurity Law fines raised by the 2025 amendment (to verify) | GDPR up to 20 million euros or 4% of global turnover | Depends on the law |

### Official resources

- C-TPAT programme page: <https://www.cbp.gov/border-security/ports-entry/cargo-security/CTPAT>
- C-TPAT foreign manufacturer MSC, Chinese (Traditional) version: <https://www.cbp.gov/document/guidance/chinese-traditional-ctpat-foreign-manufacturers-msc-march-2020>
- C-TPAT security criteria by category: <https://www.cbp.gov/border-security/ports-entry/cargo-security/ctpat-customs-trade-partnership-against-terrorism/apply/security-criteria>
- C-TPAT mutual recognition: <https://www.cbp.gov/border-security/ports-entry/cargo-security/c-tpat-customs-trade-partnership-against-terrorism/mutual-recognition>
- UFLPA: <https://www.cbp.gov/trade/forced-labor/UFLPA>
- WCO AEO Compendium: <https://aeo.wcoomd.org/>
- EU AEO: <https://taxation-customs.ec.europa.eu/customs/authorised-economic-operator/programme_en>
- General Administration of Customs of China: <http://www.customs.gov.cn>
- Cyberspace Administration of China (cross-border data transfer): <https://www.cac.gov.cn>
- NIST Cybersecurity Framework: <https://www.nist.gov/cyberframework>
- China National Vulnerability Database of Information Security (CNNVD): <https://www.cnnvd.org.cn>
- US National Vulnerability Database (NVD): <https://nvd.nist.gov>
- ISO 28000 / ISO 27001: <https://www.iso.org> (paid; the equivalent national standard GB/T 22080 can be read on the national standards full-text public system)

For terms and abbreviations, see the [glossary](/en/glossary).

---

## Templates for this guide

::: tip Ready-to-use template files
These templates match this guide and can be used directly in supply chain security and data compliance work:

|Template|Use in this guide|
|-|-|
|[Supplier Code of Conduct (SCoC) §4 information security clause (Chinese)](/zh/templates/supplier-code)|Supplier approval; contract annex|
|[Supplier self-assessment questionnaire, Section E (information security) (Chinese)](/zh/templates/saq)|Annual security assessment|
|[Pre-audit document request list, Part 3 (security and data compliance) (Chinese)](/zh/templates/audit-checklist)|Send 30 days before the on-site audit|
|[Interview question bank: IT security interview (Chinese)](/zh/templates/interview-questions)|On the audit day|
|[Corrective action plan (CAP) (Chinese)](/zh/templates/forms#表单三-整改行动计划-cap)|Corrective action on findings after the audit|
|:::||

---

## Use AI to draft tailored supply chain security documents

::: tip 🤖 AI prompt quick start
Paste these prompts into Claude, ChatGPT or another AI to get a quick first draft of security compliance documents.

**Generate a security SAQ:**

```
You are a supply chain security and anti-terrorism compliance expert. Generate a security self-assessment questionnaire for a \\\[industry] manufacturer,
covering: personnel security (background checks, access control), cargo security (container seals / ISO 17712 H class),
physical security (CCTV, perimeter, lighting), cybersecurity (CMMC/NIS2 requirements), and C-TPAT/AEO compliance.
For each question give: the applicable standard (C-TPAT MSC v5.0 / ISO 28000), the evidence needed, and the scoring criteria.
```

**Generate a supply chain security policy:**

```
Draft a supply chain security policy for a \\\[industry] manufacturer exporting to the US and the EU,
based on the C-TPAT Minimum Security Criteria v5.0 and EU AEO-S requirements,
covering: risk assessment process, personnel security, cargo security, IT system access control, and incident response.
```

**Generate a seal management procedure:**

```
Draft a standard operating procedure (SOP) for seal management for export container shipments,
meeting the ISO 17712 H class high-security seal standard and C-TPAT requirements,
including: seal issue records, sealing steps, exception reporting process, and record keeping requirements.
Output: step-by-step SOP, in English.
```

📖 Full prompt library and advanced tips → [Use AI to draft tailored compliance documents](/en/ai-prompts)
:::
