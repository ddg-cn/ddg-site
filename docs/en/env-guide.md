---
title: Environmental Compliance Audit Guide
description: "A practical guide to environmental compliance audits: requirements, Chinese law, audit methods, red flags and common corrective actions across nine topics, for factories, buyers and auditors"
outline: [2, 3]
---

<script setup>
import ExitChecklist from '../components/ExitChecklist.vue'
import { ENV_PHASES, ENV_ROLES, envItems } from '../components/env/checklist.js'
</script>

# Environmental Compliance Audit Guide

**What a factory discharges, uses and leaves behind: what audits check, what the law says, and how to fix problems.**

*November 2026 edition. For: factories (owners, EHS, compliance), buyers (sourcing, ESG), and environmental auditors and verifiers (Higg FEM, amfori BEPI, customer audits, etc.). Focus on small and medium-sized manufacturers in China.*

::: tip How to use this guide
- **Short on time?** Read "Key points" and the topic map below, then go to the topics you care about.
- **Factory preparing for an audit?** First check your discharge permit and EIA procedures (Chapters 2 and 11), then read the "Factory self-check" at the end of each chapter.
- **Customer asking for carbon data?** Chapter 3, and the [carbon footprint sheet check](/en/carbon-qc).
- **Buyer who needs to understand an audit or Higg FEM result?** Chapter 2, Chapter 12 and the red flags summary in Chapter 16.
- **Auditor?** The "How auditors check" section in each chapter, plus Chapters 12 and 16.
:::

---

## Key points

1. **The discharge permit is where everything starts.** No permit, discharging above permit limits, or not discharging as the permit says are the most common and most serious problems, and can lead to a production stop.
2. **Hazardous waste and chemicals are the two topics with the most findings.** Ledgers, storage and transfer records that do not match come up in almost every audit.
3. **The data must match.** Checking water use, output, wastewater discharge, hazardous waste generated and monitoring reports against each other is the fastest way to find problems.
4. **Customers increasingly ask for "data", not "certificates".** Greenhouse gases, energy use, water use and chemical inventories all need traceable original records.
5. **Corrective action must fix facilities and management, not just add documents.** If the same finding keeps coming back, the root cause has not been removed.
6. **Illegal discharge is a red line.** Secret discharge, tampering with monitoring data and unlicensed disposal of hazardous waste are not only audit findings; they may be crimes.

### Topic map

| Topic | Chapter | Most common findings | Severity |
|-|-|-|-|
| Greenhouse gases and climate | 3 | No emissions inventory, data not traceable | Medium (customer demands growing) |
| Energy management | 4 | No energy statistics or saving targets | Medium |
| Water and wastewater | 5 | Discharge above limits, no separation of rainwater and wastewater, missing monitoring | High; secret discharge is a red line |
| Air emissions | 6 | Treatment facilities not running, missing monitoring | High |
| Solid waste and hazardous waste | 7 | Hazardous waste ledger does not match transfer manifests, poor storage | High; unlicensed disposal is a red line |
| Chemicals and restricted substances | 8 | No SDS, no secondary containment, RSL/MRSL non-compliance | High |
| Biodiversity, land and deforestation | 9 | Raw material origin not traceable | Depends on industry |
| Circular economy and product responsibility | 10 | No evidence for recycled content claims | Medium |
| Environmental management system and discharge permit | 11 | No permit or not discharging as permitted, missing permit execution reports | High |

---

---

## 1. What an environmental compliance audit is, and why it is done

**Key points**
- An environmental compliance audit checks: whether the factory has its legal approvals, whether emissions and waste disposal meet the standards, whether records are genuine, and whether management is actually working.
- It is not an ISO 14001 certification audit, and not an enforcement inspection by the environmental authorities, but it uses the results of both.
- Audits are driven mainly by buyers, buyers' own disclosure obligations (CDP, SBTi, CSRD) and EU product regulations.
- For a factory, the cost of non-compliance comes first from domestic enforcement (fines, daily penalties, production stops), and second from lost orders.
- An audit is a sample check at one point in time. It cannot prove that a factory has "no problems".

### 1.1 What it is

An environmental compliance audit is a process in which a buyer, a third party or the factory itself checks a factory's environmental management against the law and customer requirements. It usually answers four questions:

1. **Are the approvals complete?** Are the EIA approval, completion environmental acceptance, and discharge permit (or discharge registration) all in place, and do they cover the current actual capacity, processes and site?
2. **Do emissions meet the standards?** Do wastewater, air emission and noise monitoring reports meet the permit and emission standards, and is monitoring frequent enough?
3. **Where does the waste go?** Is hazardous waste handed to licensed contractors, and do the transfer manifests, ledgers and stock match?
4. **Is management really working?** Is someone responsible, are there records, are facilities running normally, and are problems corrected?

The audit method is to cross-check three things: **review documents, walk the site, interview people**. Details are in each topic chapter and in Part 4 of this guide.

**What it is not:**

| Often confused with | Difference |
|-|-|
| ISO 14001 certification audit | A 14001 audit checks whether the management system meets the clauses of the standard. The certification body does not judge whether the factory breaks the law. A factory with a 14001 certificate can still discharge without a permit. An environmental compliance audit looks directly at legal compliance and whether limits are met. |
| Enforcement inspection by environmental authorities | Enforcement inspections are done by the government, which has the power to penalise. Auditors have no enforcement power; they can only record findings and require corrective action, and the results go to the client. |
| One-off testing or monitoring | A monitoring report is only one piece of evidence the audit looks at. |
| Carbon verification / carbon footprint certification | Only covers greenhouse gas data, not compliance issues such as wastewater or hazardous waste. |

Environmental audits are part of supply chain due diligence. The full process (risk identification, assessment, corrective action, follow-up, communication) is in the [Supply Chain Due Diligence Guide](/en/dd-guide).

### 1.2 Who asks for it

**Buyers.** Brands and retailers write environmental clauses into supplier codes of conduct, then check them with audits, self-assessment questionnaires (such as Higg FEM, amfori BEPI) or appointed third parties. Onboarding audits and annual audits are the most common forms.

**Buyers' disclosure chain.** Many buyers must report their own emissions and targets, and most of their emissions are in the supply chain (Scope 3). So:
- Buyers in the **CDP Supply Chain programme** send questionnaires to suppliers through CDP, asking them to report energy use and emissions.
- Buyers with **SBTi** science-based targets often include "a certain share of suppliers set science-based targets by a given year", and pass this requirement on to major suppliers.
- EU companies covered by **CSRD** must disclose value chain information and will ask suppliers for data. In 2025–2026 the EU "Omnibus" simplification package greatly reduced CSRD scope and limited large companies from asking small suppliers for data beyond the voluntary standard (VSME) (thresholds in 2.2; latest text to verify).

**EU product regulations.** Some EU regulations directly govern "products placed on the EU market". The obligations fall on the EU importer, but the data can only come from the factory: CBAM needs embedded emissions of products, the Batteries Regulation needs carbon footprint and due diligence, EUDR needs plot coordinates of raw materials, and REACH needs SVHC content information. If the factory cannot provide the data, the importer cannot comply. Details in 2.2.

**Domestic regulation.** This is the most basic layer: EIA, discharge permits, hazardous waste management, online monitoring and mandatory environmental information disclosure are all legal duties, whether or not the factory has foreign customers.

### 1.3 What it means for a factory

**First, legal risk.** Environmental enforcement in China is strict, and penalties directly affect production:

| Violation | Possible consequences | Legal basis |
|-|-|-|
| Illegal discharge, and refusing to correct after being ordered to | **Daily continuous penalties** at the original penalty amount | Environmental Protection Law (《环境保护法》) Art. 59 |
| Discharge above limits or above total-load quota | Production restricted, stop for rectification; in serious cases closure or shutdown with government approval | Environmental Protection Law Art. 60 |
| Building before approval (starting construction without a lawful EIA) | Order to stop construction, fine, restore the site | Environmental Protection Law Art. 61; Environmental Impact Assessment Law (《环境影响评价法》) Art. 31 |
| Discharging without a permit, secret discharge through hidden pipes or seepage wells, tampering with or faking monitoring data, not running pollution control facilities normally, etc. | Case may be transferred to the police; **administrative detention** of the responsible persons | Environmental Protection Law Art. 63 |
| Serious pollution, such as illegal disposal of hazardous waste above certain quantities | **Crime of polluting the environment**, criminal liability | Criminal Law (《刑法》) Art. 338 and related judicial interpretations |
| Where serious pollution may be caused | Sealing up and seizure of facilities and equipment | Environmental Protection Law Art. 25 |

In addition, environmental violations enter the company's credit record and environmental credit rating, affecting bank loans, government subsidies and tenders. Key pollutant-discharging units and similar entities must also disclose environmental information under the Measures for the Administration of Legal Disclosure of Enterprise Environmental Information (《企业环境信息依法披露管理办法》). Exact fine amounts follow each specific law and the local discretion benchmarks; check the discretion standards published by the local Ecology and Environment Bureau.

**Second, orders.** Buyers usually suspend or end the relationship straight away for "zero tolerance" issues (discharge without a permit, secret discharge, faked data, illegal disposal of hazardous waste), and give a corrective action period for ordinary issues. Audit results also affect new order allocation and supplier ratings.

**Third, more and more data requests.** Energy use, water use, emissions, chemical inventories and product carbon footprints, each buyer with a different format and frequency. Factories without basic records have to piece data together each time, which leads to errors, and inconsistencies will be questioned.

**If you do nothing:**
- When a domestic inspection comes, problems turn straight into penalties, with no buffer time.
- Adding documents in a hurry during a buyer audit makes things worse: the "new" documents are themselves a red flag.
- If you cannot provide carbon data and chemical data, you will gradually lose competitiveness on EU-related orders, or even be dropped from supplier lists.
- The good news: most findings are basic management issues (ledgers, labels, frequency, manifests). They do not cost much, and fixing them early is much cheaper than fixing them after a penalty. For corrective action costs see the [Cost Guide](/en/cost-guide).

### 1.4 What an audit can and cannot do

**It can:**
- Confirm whether legal approvals are complete and match actual production.
- Find obvious violations and data contradictions by cross-checking documents, the site and interviews.
- Identify weak points in management and set practical corrective actions.
- Give buyers a basis for risk rating and follow-up.

**It cannot:**
- **Prove that the factory complies with the law.** An audit is a one- or two-day sample, showing the audit day and a limited set of past records. Night-time secret discharge, over-production in peak season and temporarily subcontracted processes may well not be seen.
- **Replace testing.** Auditors normally do not take samples on site; even if they do, a single result only represents that moment.
- **Detect all fraud.** A well-made set of fake records can pass a document review. That is why you need cross-checks from several sources (electricity bills vs output, water intake vs discharge, purchased quantities vs hazardous waste generated, public platform data vs factory documents) and indirect questions in interviews.
- **Replace the factory's own management.** The audit finds problems; the factory still has to carry out the corrective actions and keep them in place long term.

::: tip How to get the most from audits
Treat an audit as an "external health check", not an "exam". Factories should use self-checks (section N.6 in each chapter) to keep the basics in order day to day. Buyers should read audit results together with public information (the discharge permit platform, published penalties, public online monitoring data) and focus on whether corrective actions are real and effective.
:::

## 2. Applicable rules and schemes

**Key points**
- The baseline is Chinese law: EIA, discharge permits, emission standards and hazardous waste management apply to every factory.
- EU regulations pass data requirements to Chinese factories through importers, mainly carbon data, chemical information and raw material traceability.
- Buyers' requirements are broadly similar: greenhouse gas data and targets, renewable energy, wastewater, chemical inventories, Higg FEM or BEPI.
- There are many voluntary schemes, but they differ in nature: some are certifications, some are self-assessment platforms, some are only disclosure frameworks. Do not treat them as "proof of compliance".
- When requirements conflict, obey the law first, then apply the "stricter one" rule.

### 2.1 China's environmental legal system

China's basic law is the Environmental Protection Law (revised 2014, in force 2015). It is supported by specific laws on air, water, soil, solid waste, noise, EIA and others, and implemented through administrative regulations, ministerial rules, emission standards and local rules. For factories, the core is the chain "**EIA + acceptance + discharge permit + discharging as permitted, self-monitoring, ledgers, permit execution reports**".

| Law / system | What it covers | Evidence the factory should have |
|-|-|-|
| Environmental Protection Law | General rules: polluter responsibility, "three simultaneities", daily penalties, sealing and seizure, information disclosure | Environmental responsibility system, appointment of the environmental manager, facility operation records |
| Environmental Impact Assessment Law + Classified Management Catalogue for EIA of Construction Projects | New, rebuilt and expanded projects must complete the EIA before construction | EIA report / report form approval, or registration form filing receipt; supplementary EIA for rebuilt or expanded projects |
| Completion environmental acceptance of construction projects (Regulations on the Administration of Environmental Protection of Construction Projects (《建设项目环境保护管理条例》)) | Environmental facilities designed, built and put into use at the same time as the main works ("three simultaneities"); self-acceptance before operation | Acceptance monitoring report, acceptance opinion, public notice records |
| Regulations on the Administration of Pollutant Discharge Permits (《排污许可管理条例》) (in force 2021) + Classified Management Catalogue of Discharge Permits for Fixed Pollution Sources | Classified into key management, simplified management and registration management; no discharge without a permit | Discharge permit (original and copy) or discharge registration receipt; can be checked on the National Pollutant Discharge Permit Management Information Platform |
| Self-monitoring, environmental management ledgers, permit execution reports | Monitoring items and frequency set in the discharge permit, plus ledgers and regular execution reports | Monitoring plan, monitoring reports, ledgers, annual/quarterly execution reports submitted on the platform |
| Water Pollution Prevention and Control Law (《水污染防治法》) | Wastewater discharge, outfall setup, discharge to sewer, separation of rainwater and wastewater | Sewer connection agreement or drainage permit, wastewater monitoring reports, outfall signs |
| Air Pollution Prevention and Control Law (《大气污染防治法》) | Stack/fugitive emissions, VOCs, boilers | Air emission monitoring reports, records of treatment facility operation and consumable replacement |
| Solid Waste Pollution Prevention and Control Law (《固体废物污染环境防治法》) (revised 2020) | Storage, transfer and disposal of general solid waste and hazardous waste; management plans and ledgers | Hazardous waste management plan, hazardous waste ledger, (electronic) transfer manifests, disposal contractor's business licence and contract |
| Soil Pollution Prevention and Control Law (《土壤污染防治法》) | Hidden-hazard checks and self-monitoring for key soil pollution supervision units; pollution prevention when demolishing facilities | Hidden-hazard check report, soil and groundwater monitoring reports (if listed) |
| Noise Pollution Prevention and Control Law (《噪声污染防治法》) (in force 2022) | Industrial noise emissions, included in discharge permit management | Boundary noise monitoring reports |
| Measures for the Administration of Environmental Emergencies (《突发环境事件应急管理办法》), etc. | Environmental risk assessment, emergency plan filing, drills | Emergency plan and filing form, drill records, list of emergency supplies |
| Measures for the Administration of Legal Disclosure of Enterprise Environmental Information (in force 2022) | Annual mandatory environmental information disclosure by key pollutant-discharging units and similar entities | Annual report on the local disclosure system |
| National carbon emissions trading market | Emissions accounting, verification and allowance surrender by key emitting units (annual emissions above about 26,000 t CO₂e); expanded from power to steel, cement and aluminium smelting (latest covered sectors to verify) | Emissions report, verification report, allowance surrender records |
| Emission standards (national and local) | Industry emission standards take priority over general emission standards; where a local standard is stricter than the national one, the local standard applies | The applicable standard stated in the permit; the standard numbers used in monitoring reports |
| Criminal Law Art. 338 | Crime of polluting the environment | — (if the audit finds related clues, report to the client immediately) |

::: warning Check the current version of emission standards
General emission standards (such as GB 8978, GB 16297) and industry standards are being revised one by one, and local standards are often stricter than national ones. In audits, use **the applicable standard stated in the discharge permit**. Full texts of standards can be found on the National Public Service Platform for Standards Information or the Ministry of Ecology and Environment website.
:::

Work on an "Ecological Environment Code" is under way. Once in force it will merge several of the laws above (date of entry into force and changes to article numbers to verify).

### 2.2 Overseas regulations passed down to suppliers

The legal obligations in these regulations mostly fall on EU importers or brands, but the data they need comes from factories. What the factory really needs to do is **be able to provide verifiable data and documents on request**.

**European Union**

| Regulation | Scope | Practical impact on suppliers |
|-|-|-|
| CBAM Carbon Border Adjustment Mechanism ((EU) 2023/956) | Steel, aluminium, cement, fertilisers, hydrogen, electricity and some downstream products imported into the EU. Definitive period from 2026; importers must buy CBAM certificates; the simplification amendment set an annual import threshold (about 50 tonnes, to verify) | Asked to provide **embedded emissions of products** calculated by the EU method (direct and indirect emissions, production route), ideally verified. Without actual data, the importer must use default values, which cost more, so orders move to factories that can provide data. |
| Batteries Regulation ((EU) 2023/1542) | All batteries placed on the EU market, including EV, industrial and portable batteries | Carbon footprint declaration, recycled content, battery passport and supply chain due diligence (cobalt, lithium, nickel, natural graphite, etc.) come into force in phases; some dates have been postponed (to verify). See the [EU Batteries Regulation Due Diligence Guide (Chinese)](/zh/eubr-dd-guide). |
| EUDR EU Deforestation Regulation ((EU) 2023/1115) | Cattle, cocoa, coffee, oil palm, rubber, soy, wood and derived products (including leather, paper, furniture, some rubber products) | Must provide **geographic coordinates of plots** for raw materials and proof of legality, showing they do not come from land deforested after 31 December 2020. Application date postponed several times, most recently to the end of 2026 (later for SMEs); latest status to verify. |
| REACH ((EC) 1907/2006) / CLP ((EC) 1272/2008) | Chemicals, mixtures and articles entering the EU | If SVHC content in an article exceeds 0.1% (by weight), information must be passed downstream; Annex XVII restricted substances (such as some PFAS, azo dyes, phthalates) must not exceed limits. Factories need a chemical inventory, SDS, supplier declarations and test reports. |
| ESPR Ecodesign for Sustainable Products Regulation ((EU) 2024/1781) and Digital Product Passport (DPP) | Phased in by product category through delegated acts, with textiles, steel etc. first; large companies banned from destroying unsold apparel and footwear (from 2026) | In future, material composition, recycled content, hazardous substances and traceability information will need to travel with the product as a digital passport. Start managing material and chemical data now. |
| PPWR Packaging and Packaging Waste Regulation ((EU) 2025/40) | All packaging placed on the EU market; applies from August 2026, with obligations in phases | Design for recycling, recycled content, limits on heavy metals and on PFAS in food-contact packaging, declarations of conformity. Packaging suppliers for export goods will be asked for material declarations and tests. |
| CSRD / ESRS ((EU) 2022/2464) | Large EU companies and non-EU groups with large EU turnover. Scope greatly reduced by the Omnibus amendment (about 1,000+ employees and turnover above EUR 450 million, final text to verify) | Customers will ask for data on energy, emissions, water, pollutants, waste, etc.; requests to small suppliers should in principle be limited to the voluntary standard (VSME). |
| CSDDD Corporate Sustainability Due Diligence Directive ((EU) 2024/1760) | After the Omnibus amendment, applies only to very large companies (about 5,000+ employees and turnover above EUR 1.5 billion, to verify); transposition and application dates postponed | Buyers will write due diligence requirements into contracts and codes of conduct, asking suppliers to support risk assessment, audits and corrective action; the environmental part mainly covers pollution and hazardous substance issues listed in conventions. |

**United States and others** (brief)

- **United States**: At federal level, TSCA (chemicals, including PFAS reporting) is the main relevant law; state PFAS restrictions (such as Maine, Minnesota) and California Proposition 65 affect product chemical compliance. California SB 253/SB 261 require large companies to disclose emissions and climate risks, which may bring Scope 3 data requests (implementation progress to verify). UFLPA is a forced labour law, but the supply chain traceability documents it requires (raw material origin, production records) overlap heavily with environmental traceability.
- **UK, Japan, Australia, Singapore, Hong Kong (China), etc.**: Mainly climate disclosure by listed companies (most aligned with ISSB). For factories, the effect is more requests for energy and emissions data.

### 2.3 What buyers have in common

Each buyer's requirements change every year; there is no need to memorise them one by one. Below are the requirements most brands share, and the evidence they ask for. For a specific buyer, follow its latest supplier code of conduct and manual.

| Requirement area | Common buyer practice | What the factory usually provides |
|-|-|-|
| Legal compliance baseline | Written into the code of conduct; discharge without a permit, secret discharge, faked data and illegal hazardous waste disposal are zero tolerance | EIA, acceptance, discharge permit, monitoring reports, hazardous waste contracts and manifests |
| Greenhouse gas data and targets | Scope 1 and 2 reported under the GHG Protocol, some also Scope 3; collected through CDP supply chain questionnaires or own platforms; major suppliers asked to set reduction targets or SBTi targets | Monthly energy bills (electricity, gas, coal, oil, steam), emissions calculation sheet, verification report (if any), reduction plan |
| Renewable energy | Require or encourage a higher share of green electricity; some set deadlines for 100% green electricity | Green electricity trading certificates, green certificates, rooftop solar generation records |
| Water and wastewater | Wet-processing mills in textiles, leather etc. test to the ZDHC Wastewater Guidelines; water-saving plans required in high water-risk areas | Water intake and discharge records, ZDHC wastewater test reports (uploaded to ZDHC Gateway), wastewater treatment operation records |
| Chemicals | RSL (Restricted Substances List) for products, MRSL (such as ZDHC MRSL) for production; phasing out PFAS, APEO, etc. | Chemical inventory, SDS, MRSL conformance evidence (such as the ZDHC Gateway chemical module), test reports |
| Environmental performance assessment | Apparel and footwear widely use Higg FEM self-assessment + third-party verification; European retailers often use amfori BEPI; electronics uses RBA audits | FEM self-assessment and verification report, BEPI self-assessment, audit report and CAP |
| Waste | Compliant hazardous waste disposal; some require reduction or zero-landfill targets | Waste ledger, disposal contracts and licences, recycling receipts |
| Raw materials and forests | Legal origin or certification for wood, paper, leather, cotton, etc. (FSC, PEFC, LWG, etc.) | Certificates, chain-of-custody documents, purchase records |
| Supplier engagement | Suppliers asked to pass the same requirements to their own upstream (tier-2 suppliers, subcontractors) | Subcontractor management list, audit records |

::: tip Prepare once, use many times
Most of the evidence above overlaps. A factory that keeps one set of monthly ledgers for energy, water, waste and chemicals can handle Higg FEM, BEPI, CDP, customer questionnaires and domestic execution reports at the same time. For a questionnaire template see the [Self-Assessment Questionnaire Template (Chinese)](/zh/templates/saq); for a carbon data self-check use the [carbon data quality check tool](/en/carbon-qc).
:::

### 2.4 Main schemes and platforms compared

These schemes differ greatly in nature: some are third-party certifications, some are self-assessment platforms, some are only accounting or disclosure methods. Auditors and factories both need to be clear about "what exactly this certificate or score proves".

| Scheme | Nature | What it means for the factory | Form of evidence / result |
|-|-|-|-|
| ISO 14001 | International standard for environmental management systems, third-party certified | Proves a management system is running, **does not prove legal compliance**; many buyers treat it as a basic entry requirement | Certificate (check certification body, validity, covered address and scope), internal audit and management review records |
| EMAS | EU Eco-Management and Audit Scheme; adds legal compliance verification and a public environmental statement compared with 14001 | Mainly used by EU companies; rarely relevant to Chinese factories | EMAS registration number, validated environmental statement |
| GHG Protocol | Greenhouse gas accounting method (Scopes 1, 2, 3), not a certification | Emissions data buyers ask for is almost always calculated this way | Emissions inventory; ISO 14064-1 verification statement attached where needed |
| CDP Supply Chain | Disclosure platform through which buyers send questionnaires to suppliers | If invited, you must report energy, emissions and targets; scored (A to D-, F for no response) | CDP questionnaire response and score |
| SBTi | Body that reviews and validates emission reduction targets | When asked to "set a science-based target", SMEs can use a simplified route | Commitment or approved target on the SBTi website |
| ISSB (IFRS S1/S2) / TCFD | Climate and sustainability disclosure standards for listed companies; TCFD has been folded into ISSB | Indirect effect on factories: listed customers need supply chain data and climate risk information | Customer data requests; factories usually do not need their own TCFD report |
| Higg FEM | Facility environmental self-assessment tool developed by Cascale and run on the Worldly platform; can be third-party verified | Routine requirement for apparel and footwear suppliers; annual self-assessment, some customers require verification | Self-assessment score and verified score on the platform, verification report |
| amfori BEPI | Supplier environmental performance tool for amfori members | Common for suppliers to European retailers; self-assessment plus improvement plan, third-party audit when needed | Self-assessment and audit report on the amfori platform |
| ZDHC | Chemical management programme for textiles and leather, including MRSL, Wastewater Guidelines and the Gateway platform | Wet-processing mills must test wastewater at ZDHC frequency, and chemicals must meet the MRSL | Wastewater test reports, chemical conformance levels and InCheck reports on ZDHC Gateway |
| bluesign | System certification for chemical and resource management in the textile supply chain | When a brand requires it, the factory and its chemical inputs must be assessed against the bluesign standard | bluesign system partner status, list of approved chemicals/products |
| OEKO-TEX (STANDARD 100, STeP, ECO PASSPORT, etc.) | Product testing certification and production facility certification | STANDARD 100 tests products for harmful substances and does not cover factory environmental management; only STeP covers the factory | Certificate number (checkable on the official website), test reports |
| Carbon neutral / zero waste certification (ISO 14068-1, PAS 2060, UL 2799, etc.) | Third-party certification or verification of specific claims | Before publicly claiming "carbon neutral" or "zero landfill" you must have a basis, or risk "greenwashing" | Certificate, verification statement, offset credit retirement records, waste diversion rate calculation |
| TNFD / SBTN | Nature-related risk disclosure framework and nature target method | Little effect on factories for now; mainly relevant to agricultural, forestry and mining raw materials | Customer questionnaires or traceability requests |

For the latest versions and comparisons of voluntary schemes, use ITC's StandardsMap (standardsmap.org) and each scheme's official website. More international frameworks are in [International Environmental Standards (Chinese)](/zh/international/env); terms are in the [Glossary](/en/glossary).

::: warning Certificates and scores are not compliance
A 14001 certificate, a Higg score or an OEKO-TEX product certificate **cannot replace** a discharge permit, monitoring reports and hazardous waste manifests. In audits, look at the legal evidence first, then the results of voluntary schemes.
:::

### 2.5 Hierarchy of standards and what to do when they conflict

This guide applies sources in this order:

1. **Laws and regulations where the factory is located**, including national laws, administrative regulations, ministerial rules, national and local emission standards, and the specific requirements of the discharge permit and EIA approval. This is the baseline that must be met.
2. **International conventions and intergovernmental standards** (such as UN, ISO and IFC documents), and mandatory regulations in the market where the product is sold (such as EU REACH).
3. **Buyer requirements**: codes of conduct, RSL/MRSL, contract terms.
4. **Industry initiatives and voluntary standards**: Higg FEM, BEPI, ZDHC, bluesign, etc.

**Rules for handling conflicts:**

| Situation | What to do |
|-|-|
| Buyer standard is stricter than Chinese law (e.g. lower wastewater limits, MRSL bans a chemical the law allows) | Meet both, i.e. **apply the stricter one**. Legal compliance is mandatory; buyer requirements apply as agreed in the contract. |
| Chinese law is stricter than the buyer standard (e.g. a local emission standard stricter than ZDHC foundational limits) | Follow the law. A buyer standard cannot be used as a reason to lower requirements. |
| EIA approval, discharge permit and national standard set different limits | Apply the limits stated in the permit; where the permit and the EIA approval differ, apply the stricter one and remind the factory to confirm with the Ecology and Environment Bureau. |
| Different buyers' requirements are inconsistent (e.g. different data scope, testing frequency) | Build internal practice on the strictest set, and report externally in each buyer's format. State differences in scope clearly when reporting. |
| Buyer requirement directly conflicts with the law (rare, e.g. asking for a disposal method the law forbids) | Follow the law, inform the buyer in writing and keep a record. |
| Regulation under revision, in transition or postponed | Follow the current officially published text, and prepare for the new requirements at the same time; when unsure, ask the local Ecology and Environment Bureau or the buyer's compliance department. |

::: tip The auditor's order of judgement
First "is it illegal?", then "does it meet buyer requirements?", and last "does it reach good practice?". Write these three types of finding separately in the report; their severity also differs. For grading methods see Part 4 and the [Audit Checklist Template (Chinese)](/zh/templates/audit-checklist).
:::

---

## 3. Greenhouse gases and climate

**Key points**
- Under the GHG Protocol, greenhouse gas accounting has three scopes: Scope 1 (direct combustion, processes, refrigerant leaks), Scope 2 (purchased electricity, heat, steam), Scope 3 (upstream and downstream value chain).
- What buyers most often ask for is the factory's Scope 1 and 2 data and product carbon footprints, driven by the buyer's own CSRD, CDP and SBTi commitments.
- Companies covered by the national carbon market have legal duties to report, be verified and surrender allowances; for other factories it is currently mainly a customer requirement.
- Everything starts with the energy ledger: if monthly use of electricity, gas, oil and coal is not recorded clearly, all later calculations are unreliable.
- Product carbon footprint sheets can be checked with the [carbon footprint quality check tool](/en/carbon-qc).

### 3.1 What is required

Common ground across schemes: calculate Scopes 1 and 2 under the GHG Protocol or ISO 14064-1; data must be traceable to bills and ledgers; set reduction targets and track them; get third-party verification where possible.

| Scheme / source | Main requirements |
|-|-|
| GHG Protocol Corporate Standard / Scope 3 Standard | The basic accounting method; Scope 3 has 15 categories, of which the most relevant to factories are purchased raw materials (Category 1) and transport (Categories 4 and 9) |
| ISO 14064-1 / 14064-3 / 14067 | Organisation-level quantification, verification, product carbon footprint |
| Higg FEM, BEPI, etc. | Energy and GHG data, reduction targets and plans; a high FEM score needs targets and actual reductions |
| Buyers (CDP Supply Chain, SBTi commitments) | Fill in questionnaires, provide emissions allocated to the buyer's orders, set targets |
| EU CSRD/ESRS E1 | Large EU companies disclose Scopes 1, 2 and 3 and collect data from suppliers |
| EU CBAM | Exports of steel, aluminium, cement, fertilisers, electricity, hydrogen etc. need embedded emissions data; definitive phase from 2026 |

Methods for product carbon footprints and Scope 3 allocation vary widely. Before replying to a buyer, ask what boundary and method they want. More international background in [International Environmental Requirements (Chinese)](/zh/international/env).

### 3.2 What Chinese law says

- **Interim Regulations on the Administration of Carbon Emissions Trading (《碳排放权交易管理暂行条例》)** (State Council, in force 2024) and **Measures for the Administration of Carbon Emissions Trading (Trial) (《碳排放权交易管理办法（试行）》)** (Ministry of Ecology and Environment, 2021): key emitting units must prepare an annual emissions report, be verified and surrender allowances on time; faked data and failure to surrender lead to fines and may lead to allowance deductions.
- **Coverage of the national carbon market**: started with power generation in 2021, later expanded to steel, cement, aluminium smelting and other sectors (follow the latest MEE announcements for the exact list and thresholds). Some provinces and cities also have local pilot carbon markets.
- **Accounting guidelines**: sector-specific accounting and reporting guidelines issued by the Ministry of Ecology and Environment (earlier by the National Development and Reform Commission); check for the latest version before use.
- **Refrigerants**: the Regulations on the Administration of Ozone-Depleting Substances (《消耗臭氧层物质管理条例》) govern the use and servicing of HCFCs (such as R22); China has accepted the Kigali Amendment, and HFCs are being phased down.

Factories not on the carbon market list currently have no general mandatory accounting duty, but local energy "dual control" and energy-use statistics still require energy data to be reported (see Chapter 4).

### 3.3 How auditors check

**Documents (usually the last 12 months, compared with the previous year)**

| Document | What to look at | Cross-check |
|-|-|-|
| Electricity bills | Monthly electricity use | Consistent with the energy ledger and output trend? |
| Natural gas / fuel oil / coal / LPG invoices and ledgers | Fuel types and amounts | Match the number of boilers, generators and forklifts? |
| GHG accounting report (if any) | Boundary, method, emission factors, data sources | Generators, forklifts or refrigerants left out? |
| Third-party verification statement (if any) | Verification body, conclusion, material misstatements | Matches the report version and year |
| Carbon market emissions report and surrender records (covered companies) | Report submission, verification and surrender status | Consistent with internal energy data |
| Refrigerant charging, servicing and leak-check records | Refrigerant type, charge, top-up amounts | Top-up amount equals leakage, and should be counted in Scope 1 |
| Diesel generator operating records | Running hours, fuel use | Power outage records, fuel purchases |
| Buyer questionnaires, CDP responses, green electricity certificates | Reported figures | Match internal reports? |

**Site**
- Meters: do main workshops have sub-meters, and are readings being taken?
- Boiler room: fuel type, stock, operating records.
- Air-conditioning units, cold stores: refrigerant type on the nameplate (R22, R410A, R134a, etc.) and charge; maintenance logs.
- Diesel generators: capacity, fuel tank, whether used often (frequent use means unstable power supply or avoiding power restrictions).
- Rooftop solar, green electricity certificates: installed capacity, generation records, the period and quantity covered by certificates.

**Interviews (factory manager, energy/EHS lead, maintenance technicians)**
- How much electricity and gas did you use last year? What are the main energy-using machines?
- Who calculates emissions? Which method and emission factors are used?
- How many times was refrigerant added to the air conditioners last year? How much each time? (Ask the technician; it is more reliable than asking management.)
- How many times a month does the generator run? When was the last power cut?
- Have customers asked for carbon data? How did you fill it in? Do you have a reduction target?

::: tip Ask indirectly
Do not ask directly "do you have refrigerant leaks?". Ask the maintenance technician "what do you usually do when the air conditioning stops cooling in summer?". If the answer is "add some freon", top-ups are happening; then look for the records.
:::

### 3.4 Red flags

- No energy ledger or GHG accounting at all; cannot even say what monthly electricity use is.
- A covered company has not submitted its emissions report or completed allowance surrender on time.
- Energy bills do not follow the output trend, or data for some months is missing.
- Diesel generators, oil-fired boilers and forklift fuel are not included in the accounting.
- Air conditioners and cold stores exist, but there are no refrigerant top-up or leak-check records.
- The factory claims to have "done carbon accounting" but cannot explain the method, boundary or source of emission factors.
- Emissions figures reported to different buyers contradict each other.

### 3.5 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that it worked |
|-|-|-|-|
| No energy consumption ledger | Nobody responsible; bills only go to finance | Appoint a responsible person; set up monthly ledgers for electricity, gas, oil and coal | 3+ consecutive months of ledgers matching bills |
| No GHG accounting, or non-standard method | Standard not understood; relying on estimates | Prepare a first report under the GHG Protocol or the national sector guideline, stating boundary and emission factors | Accounting report and calculation sheet, data traceable to bills |
| Generators, forklifts and refrigerants left out | Only electricity bills and boilers were considered | List emission sources and include each one | Updated emission source list and report |
| No refrigerant records | Maintenance outsourced; records kept by the contractor | Set up a refrigerant ledger; require the contractor to provide a charging slip every time | Ledger and maintenance slips |
| Covered company has not reported/surrendered on time | Nobody internally tracks deadlines | Contact the verification body immediately to complete the report and verification, make up allowances, submit a corrective action plan to the authority | Verification report, surrender proof, authority receipt |
| No reduction target | Management has not given it priority | Set annual targets based on base-year data and list measures | Approved target document and progress records |
| Inconsistent external data | Several people reporting separately | One person consolidates all data; write a note on data scope | Single data source; questionnaires and reports match |

### 3.6 Factory self-check

- Do you have monthly ledgers for electricity, gas, oil and coal that match the bills?
- Does your emission source list include boilers, generators, vehicles, forklifts, refrigerants and process emissions?
- Do you know whether your factory is covered by the national or a local carbon market?
- Do you have records of refrigerant type, charge and top-ups?
- Have you written down your accounting method, boundary and source of emission factors?
- Do you have reduction targets with annual tracking?
- Does all externally reported data come from the same set of ledgers?

## 4. Energy management

**Key points**
- Energy data is the basis of greenhouse gas accounting, and also the indicator buyers find easiest to compare across suppliers.
- Order of priority for saving energy: first cut waste, then improve equipment efficiency, then use renewable energy, and carbon offsets last.
- Key energy-using units have legal duties for energy audits, energy reporting and energy management posts.
- On site, looking at sub-metering, compressed air leaks and phased-out equipment finds problems faster than reading documents.

### 4.1 What is required

Common ground: sub-metering; an energy baseline and energy intensity indicators (such as energy per unit of product); energy saving targets with tracking; identifying and replacing high-energy equipment; gradually raising the share of renewable energy.

| Scheme / source | Main requirements |
|-|-|
| ISO 50001:2018 | Energy management system: energy review, baseline, energy performance indicators (EnPI), targets, PDCA |
| Higg FEM, BEPI | Record use by energy type, set baselines and targets, carry out energy saving projects |
| Buyer renewable energy requirements (brands with RE100 commitments, etc.) | Key suppliers asked to raise the share of green electricity and provide proof such as green certificates or solar generation |
| Common buyer practice | Energy intensity data; some ask for energy audits or energy saving assessments |

### 4.2 What Chinese law says

- **Energy Conservation Law (《节约能源法》)** (amended 2018): key energy-using units must set up energy management posts, appoint an energy manager and submit an annual energy use status report; the state has a phase-out system for outdated high-energy products and equipment. Key energy-using units generally means units with annual total energy use of 10,000 tonnes of standard coal equivalent or more, and units designated by the relevant authorities with annual use of 5,000 tonnes of standard coal equivalent or more.
- **Measures for Energy Conservation Management of Key Energy-Using Units (《重点用能单位节能管理办法》)**: specific requirements for energy audits, energy saving plans, etc.; the audit cycle follows the local energy conservation authority (to verify).
- **GB 17167 General principles for equipping and managing measuring instruments of energy in organisations of energy using (《用能单位能源计量器具配备和管理通则》)**: sets the required coverage and accuracy of meters for energy entering the unit, sub-units and main energy-using equipment.
- **Phase-out catalogues**: MIIT's Catalogue of Outdated High-Energy-Consuming Electromechanical Equipment (Products) to Be Phased Out (《高耗能落后机电设备（产品）淘汰目录》) (several batches), and mandatory national energy efficiency standards for motors, transformers, etc.
- **Local requirements**: energy "dual control", orderly power use, and energy-saving review of fixed-asset investment projects, as set by the local development and reform commission or industry and information technology department.

### 4.3 How auditors check

**Documents (last 12–36 months)**

| Document | What to look at | Cross-check |
|-|-|-|
| Monthly/annual energy statistics by type | Use trends, energy intensity | Bills, output records |
| List of energy meters and calibration certificates | Do meters cover main equipment; is calibration still valid? | Meters seen on site |
| List of main energy-using equipment (with efficiency grades) | Any phased-out models? | Nameplates on site |
| Energy audit report, energy use status report (key energy-using units) | Submitted on time? Recommendations implemented? | Energy saving project records |
| Energy saving targets and project records | Targets, investment, actual savings | Energy data before and after |
| Green certificate / I-REC contracts, solar grid connection agreement and generation records | Quantity, period covered, self-use share | Total electricity use |

**Site**
- Transformer room: nameplate model and efficiency grade; is the load factor too low?
- Air compressor station: machine efficiency grade; listen for leaks in the pipework when it is quiet; is there heat recovery?
- Chillers / central air conditioning: operating records, condenser cleaning records.
- Lighting: LED or not; are lights on in empty areas?
- Meters: are workshops, dormitories and offices metered separately, and are readings recorded regularly?
- Boilers, stenters and other heat equipment: is insulation damaged; is condensate recovered?

**Interviews (equipment supervisor, electricians, energy lead)**
- Is this factory a key energy-using unit? Who do you report energy use to each year?
- How has energy per unit of product changed over the past three years? What energy saving projects have you done, and how much did they save?
- How often are compressed air lines checked for leaks?
- Is electricity for dormitories and offices metered separately?

::: tip Ask indirectly
Walk through the workshop at lunch break or shift change: machines idling, all lights on and air compressors loaded all the time show that energy management exists only on paper.
:::

### 4.4 Red flags

- A key energy-using unit has not reported energy use or done an energy audit.
- Main energy-using equipment has no separate metering; the whole factory has one main meter.
- Electricity for production, dormitories and offices is mixed, so energy data cannot be explained.
- Motors, transformers or other equipment on the phase-out catalogue are still in use.
- No energy targets, or targets never tracked.
- Claims to use green electricity, but certificate quantities and periods do not match electricity use.

### 4.5 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that it worked |
|-|-|-|-|
| No sub-metering | Not planned when the factory was built; seen as too costly | Install sub-meters on main workshops and large equipment first, then complete coverage per GB 17167 | Meter list, installation records, sub-meter readings |
| Meters not calibrated | Nobody manages calibration cycles | Set up a calibration plan and send meters for calibration | Valid calibration certificates |
| No energy ledger or energy intensity | Only the electricity bill amount is looked at | Set up a monthly ledger; calculate energy per unit of product as a baseline | Base-year data and monthly tracking sheet |
| Phased-out high-energy equipment in use | Catalogue not known; fear of stopping production | List equipment against the catalogue; make a phased replacement plan | Replacement plan, purchase and acceptance records |
| No energy saving targets or plan | Not part of management's performance review | Set annual targets with projects, responsible persons and budget | Approved plan and completion status |
| Key energy-using unit has not audited/reported | Did not know it was listed | Confirm with the local energy conservation authority; commission an agency to complete the audit and submit the missing report | Audit report, submission receipt |
| Incomplete proof of green electricity | Certificates do not match the electricity use period | Buy or check certificates against annual electricity use and period; keep retirement records | Certificate retirement proof and comparison with electricity use |

### 4.6 Factory self-check

- Do you know whether your factory is a key energy-using unit?
- Do main workshops and high-power equipment have their own meters, read regularly?
- Are meters within their calibration validity?
- Do you have a baseline and annual target for energy per unit of product?
- Have you checked your equipment against the phase-out catalogue?
- Are compressed air leaks, lighting and air conditioning checked regularly?
- Are green electricity or solar data backed by proof?

## 5. Water and wastewater

**Key points**
- Wastewater is the highest-risk environmental issue in dyeing and printing, electroplating, electronics cleaning, food and similar industries. Illegal discharge and exceeding limits can be criminal offences.
- Discharging with a permit is the baseline: the factory must meet the outlets, parameters, limits and self-monitoring requirements stated in its discharge permit.
- The core of the audit is the "water balance": water intake, water use, treated volume and discharged volume must match.
- Sludge is often hazardous waste and must be managed and transferred as hazardous waste.
- Buyers also look at water stress in the region and at water-saving measures.

### 5.1 What is required

Common ground: a valid permit and compliant discharge; self-monitoring; wastewater treatment facilities that run steadily and have records; separation of rainwater and wastewater; knowing water use and the water balance; water-saving targets in water-scarce areas.

| Framework / source | Main requirements |
|-|-|
| Higg FEM, BEPI | Water metering, water-saving targets, wastewater testing that meets the law or stricter buyer standards |
| ZDHC Wastewater Guidelines (textiles, leather) | Testing of conventional parameters and hazardous chemicals, with foundational / progressive / aspirational limits; results uploaded to the ZDHC platform |
| IFC EHS General Guidelines | Use the stricter of host-country standards and the guideline limits |
| AWS International Water Stewardship Standard | Site-level water stewardship: water balance, water quality, governance, WASH (drinking water and sanitation) |
| Buyer water risk assessment | Tools such as WRI Aqueduct to identify water-scarce areas; CDP water security questionnaire |

### 5.2 What Chinese law says

- **Water Pollution Prevention and Control Law (《水污染防治法》)** (amended 2017): discharge only with a permit; discharging through hidden pipes, seepage wells, seepage pits or injection, or by tampering with or faking monitoring data, or by not running treatment facilities normally, to avoid supervision is prohibited; key pollutant-discharging units must install automatic monitoring equipment connected to the authorities' network.
- **Regulations on the Administration of Pollutant Discharge Permits (《排污许可管理条例》)** (in force 2021): discharging without a permit, discharging beyond the permit, and not doing self-monitoring or keeping ledgers as required are all penalised; discharging without a permit can be fined 200,000 to 1,000,000 yuan, and in serious cases the factory is ordered to stop business or close.
- **Environmental Protection Law (《环境保护法》)**: discharge above standards or total-volume limits can be penalised daily on a continuing basis; discharging to avoid supervision can be referred to the police for administrative detention.
- **Criminal Law (《刑法》) Art. 338** (crime of polluting the environment): serious pollution of the environment leads to criminal liability; the judicial interpretation of the Supreme People's Court and Supreme People's Procuratorate lists, among others, discharging heavy metals at several times the standard, discharging toxic substances through hidden pipes, and tampering with monitoring data as "serious pollution of the environment".
- **Discharge standards**: industry standards take priority, e.g. GB 4287 (textile dyeing and finishing), GB 21900 (electroplating); where there is no industry standard, use GB 8978 Integrated Wastewater Discharge Standard (《污水综合排放标准》); discharge into the municipal sewer must also meet GB/T 31962 and the local wastewater plant's intake requirements. The factory's discharge permit gives the specific limits.
- **Water abstraction**: taking groundwater or surface water needs a water abstraction permit (Regulations on the Administration of Water Abstraction Permits and the Collection of Water Resource Fees (《取水许可和水资源费征收管理条例》)); some regions have switched to a water resource tax.
- **Sludge**: determine its nature under the Law on the Prevention and Control of Environmental Pollution by Solid Waste (《固体废物污染环境防治法》); if it is hazardous waste, apply hazardous waste management and the transfer manifest system.

Permit information can be checked on the National Pollutant Discharge Permit Management Information Platform. Check it before the audit.

### 5.3 How auditors check

**Documents (last 12 months; for monitoring reports, last 1–3 years)**

| Document | What to look at | Cross-check |
|-|-|-|
| Discharge permit (original and copy), permit execution reports | Validity, outlets, parameters, limits, monitoring frequency | Public information on the platform; outlets on site |
| Self-monitoring reports (CMA laboratory) | Do parameters and frequency cover the permit; any exceedances | Online monitoring data |
| Online monitoring data and comparison monitoring | Anomalies, disconnections, flat-line data | Treatment facility operating records |
| Wastewater treatment operating ledger | Treated volume, chemical dosing, power use, equipment status | Chemical purchase volumes, electricity meters |
| Water use records, water abstraction permit | Tap water and groundwater use | Discharge volume, production output (water balance) |
| Sludge generation, storage and transfer ledger and manifests | Classification, licence of the disposal company | Chemical dosing, treated volume |
| Rainwater and wastewater pipe network drawing | Locations of rainwater and wastewater outlets | Actual pipes on site |
| ZDHC or buyer wastewater test reports (if applicable) | Whether results comply | Sampling time compared with production |

::: tip What to cross-check
Treated volume, chemical dosing, power use and sludge generation should move together. If output rises but chemicals and sludge stay the same, or the treatment plant's electricity bill is very low, the facility may not be running normally.
:::

**On site**
- Wastewater plant: are the equalisation tank, physico-chemical treatment, biological treatment and outlet all running; are there signs that chemicals are in use; is the sludge filter press producing sludge.
- Outlets: signboard, sampling port, online monitoring probe; any suspicious bypass pipes, hoses or valves around them.
- Rainwater outlets: any colour, smell or foam; are there bunds and impermeable floors around the chemical store and hazardous waste room.
- Workshops: are wastewater collection channels closed; any signs of leaks on the floor.
- Where cooling water, boiler blowdown water and domestic sewage go.

**Interviews (wastewater plant operator, EHS manager, factory manager)**
- How many tonnes do you treat per day? Where does it go: municipal sewer or river?
- Please show the discharge permit. How do the latest monitoring results compare with the limits?
- When was the online monitoring last compared? Have there been any anomalies?
- How often is sludge taken away? Who takes it? Is there a manifest?
- What happens to the wastewater during a power cut or equipment failure? Is there an emergency pool?

::: tip Indirect questions
- Ask the operator: "Is anyone on duty here at night and at weekends?" If no one is on duty but production continues, where does the wastewater go?
- "I saw a ditch on the west side of the site. Where does that water end up?"
- Look at rainwater outlets at night or after rain. You will see more of the real situation than during a scheduled daytime visit.
:::

### 5.4 Red flags

- No discharge permit, an expired permit, or permit outlets that do not match the site.
- Hidden pipes, hoses, bypass valves, or colour or smell at rainwater outlets.
- Chemical use, power use or sludge volume at the treatment plant that does not match the treated volume.
- Online monitoring data that is flat for long periods, often disconnected, or very different from manual monitoring.
- Heavy metals (hexavalent chromium, cadmium, lead, mercury, arsenic, etc.) above the limits in tests.
- Operating records in the same handwriting that look written all at once.
- Electroplating or dyeing sludge sold or dumped as general solid waste.
- An unexplained gap between water use and discharge volume.

### 5.5 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|-|-|-|-|
| No discharge permit or permit expired | Does not understand obligations; no one follows up renewal | Apply or renew at the local Ecology and Environment Bureau immediately; stop discharging as required until the permit is issued | Permit or acceptance receipt, platform information |
| Discharge above limits | Not enough treatment capacity, not enough chemicals, poor operation | Stop discharging above limits, find the cause, adjust the process or expand capacity | Continuous monitoring reports after correction that meet limits |
| Illegal discharge, bypass | Pressure on treatment costs | Remove the bypass, seal hidden pipes, report honestly to the authorities, management takes responsibility | Photos of removal, updated pipe drawing, normal online data |
| Treatment facility not run normally | Run on and off to save power and chemicals | Set operating procedures, arrange shifts, record electricity and chemicals separately | Continuous operating records that match power and chemical use |
| Rainwater and wastewater not separated | Mixed connections in old site pipe network | Survey the pipe network, fix mixed connections, install shut-off valves on rainwater outlets | Pipe drawing, modification records, rainwater outlet testing |
| Online monitoring anomalies or fraud | Poor equipment maintenance or human interference | Contract a qualified company for maintenance and comparison, record causes of anomalies | Comparison reports, anomaly explanation records |
| No water balance | Only one main water meter | Install sub-meters, build a monthly water balance sheet | Water balance sheet with error in a reasonable range |
| Sludge not managed as hazardous waste | Classification not done | Do the classification; hand hazardous waste to a licensed company with manifests | Classification report, disposal contract, electronic manifests |
| Incomplete self-monitoring | Only some parameters tested | Add missing parameters and frequency to match the permit | Complete monitoring reports |

### 5.6 Factory self-check

- Is the discharge permit valid? Do outlets, parameters and limits match the site?
- Does self-monitoring cover all parameters and frequencies? Any exceedances?
- Do treated volume, chemicals, power use and sludge confirm each other?
- Are rainwater outlets clean? Does the pipe drawing match the site?
- Is there an emergency pool and a wastewater emergency plan?
- Has the sludge been classified and transferred as required?
- Is there a monthly water balance and a water-saving target?

## 6. Air emissions

**Key points**
- Air emissions are either point-source (stacks) or fugitive (spread from workshops and across the site boundary).
- The most common problem in export factories is VOCs: spraying, printing, gluing, heat-setting and similar processes.
- End-of-pipe equipment such as activated carbon that is "installed but never changed" is the most common form of paper compliance.
- Odour and dust directly affect nearby communities. Complaint records are an important lead.

### 6.1 What is required

Common ground: all emission sources included in the permit and compliant; point-source outlets set up properly; VOCs controlled by substitution at source, enclosed processes and end-of-pipe treatment; fugitive emissions controlled; self-monitoring as required.

| Framework / source | Main requirements |
|-|-|
| Higg FEM, BEPI | Emission source inventory, monitoring, compliance, maintenance of treatment equipment |
| IFC EHS General Guidelines | Use the stricter of host-country standards and the guideline limits |
| ISO 14001 | Identify air emission environmental aspects, set operational controls |
| WHO Air Quality Guidelines (2021) | Reference for ambient air quality, not emission limits for companies |

### 6.2 What Chinese law says

- **Air Pollution Prevention and Control Law (《大气污染防治法》)** (amended 2018): discharge with a permit and within standards; production that generates VOCs should take place in enclosed spaces or equipment, or use measures to reduce emissions; key regions apply special emission limits; during heavy pollution weather, cut production according to the emergency plan.
- **Regulations on the Administration of Pollutant Discharge Permits**: outlets, permitted concentrations and volumes are as stated in the permit; no permit, exceedances and not monitoring as required are all penalised.
- **Emission standards**: industry standards take priority, e.g. GB 37824 (paint, ink and adhesive industry), GB 13271 (boilers); general ones are GB 16297 Integrated Emission Standard of Air Pollutants (《大气污染物综合排放标准》), GB 37822 Standard for Fugitive Emission of Volatile Organic Compounds (《挥发性有机物无组织排放控制标准》), GB 14554 Emission Standards for Odor Pollutants (《恶臭污染物排放标准》). Many provinces and cities have stricter local standards; the permit is what counts.
- **Criminal Law Art. 338**: serious pollution of the environment, and tampering with or faking automatic monitoring data, can lead to criminal liability.

### 6.3 How auditors check

**Documents (last 12 months)**

| Document | What to look at | Cross-check |
|-|-|-|
| Discharge permit (air section) | Outlet numbers, parameters, limits, monitoring frequency | Number of stacks on site |
| Air self-monitoring reports (CMA) | Do they cover all outlets and parameters; any exceedances | Production records on the monitoring day |
| Purchase and use ledger for organic solvents, inks and glues | Volumes, VOC content | Treatment equipment load, amount of activated carbon replaced |
| Treatment equipment operating records | Activated carbon replacement, catalytic combustion temperature, fan running time | Purchase invoices, hazardous waste transfer manifests (spent activated carbon) |
| Boiler flue gas testing (if any) | SO2, NOx, particulate matter | Fuel type, permit limits |
| Heavy pollution weather emergency plan and implementation records | Is it filed; was it applied during alerts | Production records during alerts |
| Records of complaints from neighbours | Content of complaints and how they were handled | Local government information, environmental reports |

::: tip What to cross-check
Spent activated carbon is hazardous waste. Estimate how much carbon should be replaced from solvent use, then compare with activated carbon purchase invoices and hazardous waste transfer manifests for spent carbon. If the three do not match, the claim of "replaced on schedule" does not stand.
:::

**On site**
- Spraying, printing and gluing workshops: are they enclosed; are extraction hoods close to the emission points; are doors and windows open during work.
- Treatment equipment: is the fan running; catalytic combustion temperature reading; activated carbon box inspection window and replacement label.
- Stacks: height, signage, sampling holes and sampling platform; any visible plume.
- Solvent store: are drum lids closed tightly; are safety data sheets (SDS) available.
- Site boundary: walk the downwind side, smell for odour, look for dust deposits.
- Worker respiratory protection (overlaps with the occupational health audit).

**Interviews (workshop supervisor, equipment operator, EHS manager)**
- What air emission points does the factory have? What are the main pollutants?
- How often is the activated carbon changed? Who changes it? Where does the used carbon go?
- Were there any exceedances in last year's monitoring? Why?
- What does the factory do during a heavy pollution weather alert?
- Has anyone nearby complained about odour?

::: tip Indirect questions
Ask the operator "When was the activated carbon box last opened?" instead of "Is it changed regularly?" You can also ask "Who pays the fan's electricity and how long does it run?" Running treatment equipment only during inspections is a common practice.
:::

### 6.4 Red flags

- VOC processes such as spraying and printing with no collection or end-of-pipe treatment at all.
- More stacks than the outlets listed in the permit, or stacks without sampling holes.
- Activated carbon replacement records that do not match purchases and hazardous waste transfer manifests.
- Treatment equipment fans not running, catalytic combustion temperature too low.
- Strong odour in workshops or at the site boundary; open solvent drums.
- Large differences between online and manual monitoring results.
- Repeated complaints from nearby residents with no handling records at the factory.

### 6.5 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|-|-|-|-|
| VOC process without end-of-pipe treatment | No EIA, or processes added after the EIA without approval | Stop untreated operations, complete the EIA and permit change, install suitable treatment equipment | EIA approval, permit change, acceptance monitoring report |
| Outlet not in the permit or not set up properly | New equipment not declared | Apply for a permit change; set up sampling holes, platforms and signboards to standard | New permit, site photos |
| Activated carbon not changed or not disposed of as hazardous waste | Saving costs; not knowing spent carbon is hazardous waste | Calculate the replacement cycle from solvent use, keep a replacement ledger, send spent carbon to a licensed company | Replacement ledger, purchase invoices, hazardous waste transfer manifests |
| Treatment equipment run on and off | Saving power; no one responsible | Interlock treatment equipment with production equipment, record running time and temperature | Operating records, separate electricity meter readings |
| Serious fugitive emissions | Workshop not enclosed, open solvent drums | Enclose work areas, improve extraction hoods, put lids on solvent drums, move to low-VOC materials | Boundary fugitive monitoring that meets limits, site photos, material substitution records |
| Incomplete monitoring or exceedances | Only some outlets tested; low equipment efficiency | Complete monitoring to match the permit; for exceedances, find the cause, correct and retest | Complete monitoring reports, compliant retest |
| Heavy pollution weather plan missing or not applied | Not aware of local requirements | Write a plan and file it as local rules require; record production cuts during alerts | Filing receipt, implementation records |
| Workers without suitable respiratory protection | No job hazard assessment | Assess jobs, issue suitable protective equipment and train workers | Issue records, training records, use observed on site |
| Neighbour complaints not handled | No complaint channel | Set up complaint logging and response, correct the causes of complaints | Complaint ledger and outcomes |

### 6.6 Factory self-check

- Does the number of stacks on site match the permit? Does each have signage and a sampling hole?
- Does every VOC process have collection and treatment?
- Do activated carbon purchase, replacement and hazardous waste transfer records match?
- Does treatment equipment run whenever production runs, with operating records?
- Does monitoring cover all outlets and parameters required by the permit?
- Is there a noticeable odour downwind at the site boundary?
- Is there a heavy pollution weather emergency plan, and has it been filed?

---

## 7. Solid and hazardous waste

**Key points**
- Hazardous waste management is the area with the most problems and the heaviest legal consequences in factory environmental audits. Serious illegal disposal can lead to criminal liability.
- Look at three things: is classification correct (identified against the National Catalogue of Hazardous Wastes), is the destination legal (licensed company + electronic transfer manifest), and do records match reality (declaration, ledger, manifests and contracts all agree).
- Used packaging drums, wastewater plant sludge, waste engine oil and waste solvents are the hazardous wastes most often "missed".
- Management follows the waste hierarchy: reduce → reuse → recycle → energy recovery → safe disposal.

### 7.1 What is required

Common ground across standards and buyers:
- Identify and classify all waste; collect and store hazardous waste separately from general solid waste.
- Hand waste only to companies with the right licence; keep traceable transfer records.
- Keep ledgers, have storage facilities and emergency preparedness, and set waste reduction targets.

| Source | Focus |
|---|---|
| Higg FEM (waste module) | Waste classification inventory, quantity tracking, disposal destination, reduction targets and progress |
| amfori BEPI | Legal disposal, storage conditions, complete records |
| IFC EHS General Guidelines | Waste management hierarchy; identification and management of hazardous waste |
| Basel Convention | Control of transboundary movements of hazardous waste (indirect effect on exported goods containing hazardous waste components) |

### 7.2 What Chinese law says

| Law / standard | Key content |
|---|---|
| Law on the Prevention and Control of Environmental Pollution by Solid Waste (《固体废物污染环境防治法》) (revised 2020) | Full-chain hazardous waste management: identification labels, management plan, declaration, storage, transfer, use of licensed companies |
| National Catalogue of Hazardous Wastes (《国家危险废物名录》) (check the latest version published by the Ministry of Ecology and Environment; includes the exemption list) | The main basis for deciding whether something is hazardous waste; suspected hazardous waste not in the catalogue can be tested for hazardous characteristics |
| Standard for Pollution Control on Hazardous Waste Storage (《危险废物贮存污染控制标准》) (GB 18597-2023) | Requirements for storage facilities: impermeable surfaces, zoning, labelling, records |
| Technical Specifications for Setting Identification Signs of Hazardous Waste (《危险废物识别标志设置技术规范》) (HJ 1276-2022) | Labels and signs for storage facilities and containers |
| Measures for the Administration of Hazardous Waste Transfer (《危险废物转移管理办法》) (in force from 2021) | Transfers must use electronic transfer manifests |
| Criminal Law Art. 338 and related judicial interpretations of the Supreme People's Court and Supreme People's Procuratorate | Illegal discharge, dumping or disposal of hazardous waste above certain quantities can be the crime of polluting the environment |

Key obligations:
- Prepare an annual hazardous waste management plan and declare types, quantities generated, destinations, storage and disposal through the National Solid Waste Management Information System.
- Storage should generally not exceed one year (Solid Waste Law Art. 79); longer storage needs approval.
- Before handing over waste, check the receiving company's hazardous waste business licence and confirm that the licensed categories cover the waste codes handed over.
- Fines depend on the violation and can reach hundreds of thousands to one million yuan, and the factory can be ordered to stop business; see Solid Waste Law Art. 112 and other articles, and local enforcement practice.

### 7.3 How auditors check

**Documents (usually the last 12 months; for declarations, the previous year)**

| Document | What to look at | Cross-check |
|---|---|---|
| Hazardous waste management plan and annual declaration | Are types and quantities complete | Compare with ledger and manifest totals |
| Hazardous waste ledger (monthly) | The four figures: generated, stored, transferred, disposed | Does it match production volume and chemical use |
| Electronic transfer manifests | Is there a manifest for each batch; receiving company | Compare with disposal contract, invoices, weighbridge tickets |
| Disposal contract + business licence | Licensed categories, validity, disposal capacity | Licences can be checked on the provincial ecology and environment department website |
| General solid waste / recycling contracts | Is the receiver a legal business | Scrap recycling invoices |
| Storage room inspection records, emergency plan and drill records | Frequency, findings and corrective action | Actual conditions on site |

**On site**
- Hazardous waste storage room: signage, impermeable floor (no cracks), bunds / drainage channels, zoned storage, ventilation, signs of leaks, storage beyond the time limit.
- Containers: do labels show waste name, hazardous waste code, date generated and weight; are containers sealed.
- Workshop collection points: are waste oil and waste solvent drums closed; are oily rags and gloves mixed with household rubbish.
- Corners of the site, open ground, outside the boundary wall: random dumping, discoloured soil, dead vegetation.
- Wastewater plant sludge: has it been classified (hazardous or general solid waste); does the way it is stored match the classification.

**Interviews**
- EHS manager: what hazardous waste is generated, how many tonnes a year, who receives it, how is their licence checked.
- Storekeeper: what did these empty drums contain? How will they be handled?
- Maintenance workers, cleaners: where do waste engine oil and dirty mop water go?
- Management: have waste reduction targets been set?

### 7.4 Red flags
- Hazardous waste quantities clearly too low for the scale of production and chemical use.
- Only a general solid waste contract and no hazardous waste disposal contract; or the disposal company's licensed categories do not cover the actual waste.
- Waste engine oil or waste solvents sold to "recyclers" for cash with no manifests.
- Empty chemical drums sold as scrap or returned to unidentified recyclers.
- Storage room full for long periods, or the ledger shows no transfer for more than a year.
- Declared quantities, ledger and manifests do not match.

### 7.5 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Hazardous waste disposed of as general solid waste (e.g. empty drums, sludge, oily rags) | Not checked item by item against the catalogue | List waste by process, classify against the catalogue, test hazardous characteristics where needed | Updated waste identification list; new hazardous waste contract; first manifests |
| Handed to an unlicensed company | Low price or income from selling scrap | End the arrangement, contract a licensed company and check licensed categories | Contract, copy of licence, electronic manifests |
| Transfers without manifests or manifests that do not match reality | Not familiar with the electronic manifest system | Train a named person to operate it; weigh each batch and check against the manifest | Several months of manifests matching weighbridge tickets |
| Non-compliant storage room (no impermeable floor, no signage, no bund) | Not designed to standard when built | Upgrade to GB 18597 and HJ 1276 | Before-and-after photos, acceptance records |
| Incomplete ledger; large gap between declaration and reality | No one responsible; figures estimated | Name a responsible person, record by batch, reconcile monthly | Three-way reconciliation of ledger, declaration and manifests |
| Storage beyond time limit | Disposal company fully booked; cost control | Sign contracts early, transfer quarterly | Transfer records showing storage under one year |
| Industrial solid waste piled up for long periods | No disposal plan | Make a clean-up plan, use a legal recycling or disposal company | Removal records, follow-up site photos |
| Workers do not know the waste types at their job | Training only for management | Post sorting guides at collection points, job-level training | Training sign-in sheets, results of on-site questions |

### 7.6 Factory self-check
- Is there a waste list covering all processes, with each waste classified and coded?
- Does each hazardous waste have a matching licensed receiver whose licence is valid and covers the category?
- Have this year's management plan and last year's declaration been completed in the system?
- Do the quantities in ledgers, manifests, declarations, contracts and invoices match?
- Does the storage room have an impermeable floor, bunds, signage and zones; is anything stored beyond the time limit?
- Is it clear where empty chemical drums, wastewater plant sludge and oily waste go?

## 8. Chemicals and restricted substances

**Key points**
- Chemical management has two layers: safety and environmental management inside the factory (inventory, SDS, storage, waste chemicals), and restricted substances in products (REACH, RoHS, buyer RSL/MRSL).
- Every chemical in use should have a current, GHS-format SDS and a compliance review before purchase.
- Product testing should be done by a CMA/CNAS-accredited laboratory using the methods the buyer specifies.
- PFAS is the substance group where regulation is tightening fastest. Pay close attention to water- and stain-repellent finishing and coating processes.

### 8.1 What is required

Common ground: a complete chemical inventory and SDS; compliance screening before purchase; compatible storage; worker training; regular product testing; waste chemicals managed as hazardous waste.

| Source | Focus |
|---|---|
| Higg FEM (chemicals module) | Chemical inventory, MRSL conformance, supplier screening, wastewater testing |
| ZDHC MRSL / Wastewater Guidelines | Textiles, footwear and apparel: list of banned and restricted chemicals in production inputs; compliance check via ZDHC Gateway |
| Buyer RSL | Restricted substances and limits in finished products (differs by brand; the contract annex is what counts) |
| EU REACH (EC 1907/2006) | SVHC Candidate List: information must be passed on when content in an article exceeds 0.1% (w/w); Annex XVII restrictions |
| EU RoHS (2011/65/EU and amendments) | 10 restricted substances in electrical and electronic equipment |
| International conventions | Stockholm Convention (POPs), Rotterdam Convention (PIC), Minamata Convention (mercury) |

### 8.2 What Chinese law says

| Regulation | Key content |
|---|---|
| Regulations on the Safe Management of Hazardous Chemicals (《危险化学品安全管理条例》) (State Council Decree No. 591, revised 2013) | Full-chain management of production, storage, use, trade and transport of hazardous chemicals; some substances need a licence or filing |
| Measures for the Environmental Management Registration of New Chemical Substances (《新化学物质环境管理登记办法》) (Ministry of Ecology and Environment Order No. 12, in force from 2021) | First-time production or import of a new chemical substance must be registered |
| List of New Pollutants Under Key Control (《重点管控新污染物清单》) (2023 edition) | Includes PFOS, PFOA, PFHxS and others, subject to bans, restrictions or emission reduction |
| Action Plan for New Pollutant Control (《新污染物治理行动方案》) (2022) | Overall arrangements for screening, assessing and controlling new pollutants |
| GB 30000 series / GB/T 16483 | Requirements for GHS classification, labelling and SDS preparation |

Precursor chemicals and chemicals that can be used to make explosives have separate filing and management requirements from the police. Fines, production stops and other consequences depend on the specific articles of the regulations and local enforcement.

### 8.3 How auditors check

**Documents**

| Document | What to look at | Cross-check |
|---|---|---|
| Chemical inventory + SDS | Does it cover all chemicals in use; are SDS current, GHS format, in Chinese | Pick chemicals at random on site and trace them back to the inventory |
| Purchase and use ledger | Purchased, used, in stock | Balance against waste chemicals and used drums generated |
| New chemical approval records | Was it checked against RSL/MRSL before purchase | ZDHC Gateway search results |
| Product RSL test reports (last 12 months) | Laboratory accreditation, method, substances covered, representative samples | Compare with the buyer's required list |
| REACH/RoHS declarations of conformity | Data sources, update frequency | Latest update of the SVHC Candidate List |
| Storage area inspection records, training records | Frequency, coverage | Ask workers questions on site |

**On site**
- Warehouse: separate zones for flammables, corrosives and oxidisers; are incompatible substances (oxidisers and organics, strong acids and strong bases) kept apart; fire protection, ventilation, secondary containment; are SDS available nearby.
- Workshops: are decanted containers labelled; are waste liquid drums closed; does PPE match SDS requirements.
- Laboratory: management of reference standards and toxic samples.
- Waste chemicals: are they managed in the hazardous waste storage room.

**Interviews**
- Purchasing: before a new chemical comes into the factory, how do you confirm it meets the customer's RSL?
- Storekeepers and operators: what are the hazards of this chemical? What protection do you wear when using it?
- Technical / compliance staff: how do you track updates to the SVHC Candidate List? When was the last product test, and which laboratory?

### 8.4 Focus: PFAS

PFAS (per- and polyfluoroalkyl substances) are a group of thousands of chemicals. The carbon-fluorine bond is extremely stable, so they hardly break down in the environment and are known as "forever chemicals". They are common in durable water-repellent (DWR) finishing of textiles, food-contact packaging, non-stick coatings, firefighting foam, semiconductors and more.

**Regulatory status**

| Region | Main situation |
|---|---|
| China | PFOS, PFOA and PFHxS are on the List of New Pollutants Under Key Control, implementing Stockholm Convention obligations |
| EU | PFOS, PFOA, PFHxS and others are controlled under the POPs Regulation; REACH restricts PFHxA and related substances in some uses; a universal restriction proposal covering the whole PFAS group was put forward in 2023 and is still being assessed (to verify latest progress); the Packaging and Packaging Waste Regulation (PPWR) restricts PFAS in food-contact packaging |
| United States | Federal measures include drinking water standards; many states ban sales of, or require reporting for, consumer products containing PFAS (rules differ by state; follow the rules of the destination state) |

**Industry practice**: textile, footwear and apparel buyers generally require fluorine-free DWR (replaced by C0 technologies such as wax-based or silicone-based finishes), and standards such as ZDHC MRSL and bluesign restrict fluorinated finishing agents. Fluorine-free alternatives may be less durable than fluorinated products; confirm performance requirements with the customer.

**Audit focus**
- Water-, stain- and oil-repellent finishing and coating processes: ask chemical suppliers for fluorine-free declarations or composition information, and check the SDS.
- Product testing: provide third-party PFAS test reports as the buyer requires (total fluorine or specific PFAS can be tested).
- Wastewater: conventional biological treatment hardly removes PFAS; find out whether the buyer or ZDHC requires testing.
- Is there a substitution roadmap with clear deadlines?

### 8.5 Red flags
- Chemicals on site that are not on the inventory, or SDS that are ten-year-old English versions.
- Large chemical use but almost no records of waste chemicals and empty drums.
- Product test reports from unaccredited laboratories, or tested substances that do not match the buyer's list.
- Water-repellent finishing described as "fluorine-free" with no supplier declaration or test data.
- Acids, alkalis, oxidisers and solvents stored together in the warehouse.
- Workers cannot describe the hazards of the chemicals they use.

### 8.6 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Incomplete chemical inventory; SDS missing or out of date | No control at entry; SDS kept informally by purchasing | Full stocktake, get current Chinese SDS from suppliers, set up an annual review | Inventory matches the site 100%; record of SDS dates |
| New chemicals used without review | No compliance step in purchasing | Add a pre-purchase RSL/MRSL review and EHS sign-off | Approval forms; ZDHC Gateway search screenshots |
| Incompatible substances stored together | Warehouse arranged by material, not by hazard | Zone by GHS class, add segregation and secondary containment | Storage layout plan, site photos, inspection records |
| Product test failures or unaccredited laboratory | Poor control of raw material suppliers; saving costs | Trace raw material sources, change suppliers; switch to CMA/CNAS laboratories | Passing retest reports; supplier declarations |
| Ledger does not match stock | Issues not recorded | Record every issue and do monthly stocktakes | Stocktake differences in a reasonable range over several months |
| Workers do not know hazards and protection | Training is a formality | Job-specific chemical training, post GHS label explanations on site | Training records, results of questions, PPE use |
| Fluorinated finishing agents not identified | Not aware of PFAS requirements | Screen finishing agent compositions, make a substitution plan | Supplier fluorine-free declarations, PFAS test reports |

### 8.7 Factory self-check
- Does every chemical on the inventory have a current Chinese SDS? Are all chemicals on site on the inventory?
- Are new chemical purchases reviewed for compliance?
- Is storage zoned by hazard, with secondary containment?
- Do the laboratory accreditation, methods and substances covered in the latest product test meet buyer requirements?
- Can you say which processes may use PFAS, and how far substitution has progressed?
- Do chemical use, number of empty drums and quantity of waste chemicals roughly balance?

## 9. Biodiversity, land and deforestation

**Key points**
- For manufacturing factories, this issue mainly shows up in two ways: the land origin of raw materials (wood, paper, leather, rubber, palm oil, etc.), and whether the site is near ecologically sensitive areas.
- The EU Deforestation Regulation (EUDR) requires relevant commodities to be shown to come from plots with no deforestation after 31 December 2020, with plot coordinates.
- Documents that prove origin are key: FSC/PEFC certificates and transaction certificates, RSPO certificates, and the geolocation information EUDR requires.
- Nature-related disclosures by large companies (TNFD, CSRD) pass data requests on to suppliers.

### 9.1 What is required

Common ground: know where raw materials come from; use certified or traceable sources for high-risk materials; do not cause damage in protected areas or critical habitats; cooperate with buyers' data requests.

| Source | Focus |
|---|---|
| EUDR (EU 2023/1115) | Cattle (including leather), cocoa, coffee, oil palm, soy, wood, rubber and derived products: zero deforestation, legal production, plot coordinates, due diligence statement (DDS). The application date has been postponed; check the latest timeline (to verify) |
| FSC / PEFC | Forest management and chain of custody (CoC) certification for wood and paper products |
| RSPO | Supply chain certification for palm oil and derivatives (identity preserved, segregated, mass balance and other models) |
| IFC Performance Standard 6 | No net loss of critical habitat; applies to projects financed by IFC and similar institutions |
| TNFD (LEAP approach) | Companies assess and disclose their dependencies and impacts on nature |
| Convention on Biological Diversity and the Kunming-Montreal Framework | National-level targets, passed on indirectly through corporate disclosure |

For detailed EUDR due diligence practice, see the [EU Batteries Regulation guide (Chinese)](/zh/eubr-dd-guide).

### 9.2 What Chinese law says
- Environmental Impact Assessment Law (《环境影响评价法》): construction projects must carry out an EIA that assesses impacts on the ecological environment.
- The ecological protection red line system, the Regulations on Nature Reserves (《自然保护区条例》) and the Wetlands Protection Law (《湿地保护法》): restrict development within red lines, nature reserves and important wetlands.
- Forest Law (《森林法》) (revised 2019): logging permits, legality of timber sources.
- Wildlife Protection Law (《野生动物保护法》) and Regulations on Wild Plant Protection (《野生植物保护条例》): permits for using and trading wild animal and plant materials.

At factory level, the most direct compliance documents are the EIA approval and acceptance, and proof of legal origin of raw materials.

### 9.3 How auditors check

**Documents**

| Document | What to look at | Cross-check |
|---|---|---|
| FSC/PEFC CoC certificate and transaction certificates (TC) | Validity, product categories, claims | Check certificate status in the official FSC/PEFC database |
| RSPO supply chain certificate | Supply chain model, validity | Check on the RSPO website |
| EUDR information (plot coordinates, DDS reference numbers, supplier declarations) | Complete coordinates, all batches covered | Purchase records and export records |
| EIA report and approval | Does it involve ecological red lines or protected areas; required ecological measures | Are they implemented on site |
| Identification of ecologically sensitive areas (if there is international financing) | Method, buffer distances, monitoring plan | Public map data |

**On site**
- Around the site: is it next to rivers, wetlands or woodland; location of drainage outlets; has expansion taken over green space or woodland.
- Raw material warehouse: do wood, cartons, leather, etc. have batch labels; can they be traced to suppliers and certificates.

**Interviews**
- Purchasing: where do wood, paper packaging, leather and rubber come from? Can suppliers provide certificates and coordinates?
- Management: do you know about the EUDR? Do products exported to the EU involve any of the seven commodities?
- Environmental manager: is there a protected area or ecological red line near the site? What did the EIA conclude before the factory was built?

### 9.4 Red flags
- Products claimed to be "FSC certified" but no TC can be shown, or the certificate scope does not include that product category.
- Leather, rubber or wood products exported to the EU with no knowledge of the EUDR and no way to trace upstream.
- Suppliers give only a trader's name and cannot provide origin or plot information.
- Ecological measures required by the EIA (e.g. green space, buffer zones, outlet location) not implemented.
- Site expansion without an EIA or beyond the approved scope.

### 9.5 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Certification claims without evidence (no TC or expired certificate) | Sales made the claim on their own; not aware of CoC rules | Stop false claims; get TCs from suppliers or buy from certified suppliers | Valid TC, screenshot of official database check |
| Origin of EUDR commodities cannot be traced | Bought through traders without asking for upstream information | Set up supplier questionnaires and coordinate collection; replace suppliers from high-risk sources | Supplier declarations, plot coordinates, risk assessment records |
| Raw material batches cannot be linked to certificates | Mixed storage in the warehouse; no batch management | Store and label certified and non-certified materials separately | Batch ledger, photos of labels on site |
| EIA ecological measures not implemented | No one followed up after acceptance | Correct item by item against the approval | Corrective action photos, monitoring records |
| Expansion without an EIA | Not aware of the procedure | Stop non-compliant construction, complete EIA procedures | EIA approval documents |

### 9.6 Factory self-check
- Is there a list of high-risk raw materials (wood, paper, leather, rubber, palm oil derivatives, etc.)?
- Does each such material have certification or evidence tracing it to its origin?
- Is every external "sustainable" or "certified" claim backed by a certificate?
- If an EU customer asks for EUDR information, can you provide it within a reasonable time?
- Have all ecological requirements in the EIA approval been implemented?

## 10. Circular economy and product responsibility

**Key points**
- The direct impact on factories comes from four areas: reuse of production waste, packaging reduction and recyclability, product take-back (extended producer responsibility), and the credibility of recycled-material claims.
- The EU packaging regulation (PPWR) and ecodesign regulation (ESPR, including the Digital Product Passport) are turning these requirements into conditions for market access.
- Recycled-material claims need a chain of evidence: certification (such as GRS, RCS), transaction certificates, and mass balance.
- Buyers increasingly ask for product carbon footprint (PCF) or life cycle assessment (LCA) data.

### 10.1 What is required

Common ground: reduce production waste and packaging; make materials identifiable and recyclable; make external claims true and provable; support buyers' requests for product data.

| Source | Focus |
|---|---|
| EU ESPR (EU 2024/1781) | Ecodesign requirements set by product category (durability, repairability, recyclability, recycled content), and introduction of the Digital Product Passport (DPP); specific rules for textiles and other categories are still being developed (timeline to verify) |
| EU Batteries Regulation (EU 2023/1542) | Battery passport, recycled-material content, take-back responsibility |
| EU PPWR (EU 2025/40) | Packaging recyclability, recycled content in plastic packaging, reducing excess packaging, reuse targets; applies in phases (dates of each provision to verify) |
| EU WEEE, battery and packaging EPR | Registration, reporting and fees in each member state |
| EU rules on green claims | Ban on unsupported generic environmental claims |
| GRS / RCS and other recycled-material standards | Traceability of recycled content, transaction certificates, mass balance |
| ISO 14040/14044, ISO 14067 | LCA methods; product carbon footprint |

### 10.2 What Chinese law says
- Circular Economy Promotion Law (《循环经济促进法》) (2008, amended 2018): principles and duties of reduction, reuse and recycling.
- Law on the Prevention and Control of Environmental Pollution by Solid Waste (《固体废物污染环境防治法》): extended producer responsibility, limits on excessive packaging, management of single-use plastic products.
- Requirements of Restricting Excessive Package—Foods and Cosmetics (《限制商品过度包装要求 食品和化妆品》) (GB 23350-2021): limits on packaging layers, void ratio and cost ratio for food and cosmetics.
- The extended producer responsibility system for electrical and electronic products and the Regulations on the Administration of the Recovery and Disposal of Waste Electrical and Electronic Products (《废弃电器电子产品回收处理管理条例》): mainly apply to brand owners and recycling/treatment companies.
- Policies on plastic pollution control (banning or restricting single-use plastic products): for specific product types and regions, follow the requirements of the local development and reform and ecology and environment authorities.

### 10.3 How auditors check

**Documents**

| Document | What to look at | Cross-check against |
|---|---|---|
| Production waste records (offcuts, rejects) | Amount generated, amount reused, sold or disposal route | General solid waste ledger, sales invoices |
| Packaging specifications and bill of materials | Material, number of layers, recyclable or not, material marked or not | Buyer packaging requirements, PPWR requirements |
| Recycled-material certificates (GRS/RCS etc.) and transaction certificates | Validity, scope, claimed percentage | Mass balance of purchase volume against product sales volume |
| EPR registration proof (if the factory itself is an EU importer or producer) | Registration number, reporting records | Export destination countries |
| PCF/LCA reports | Method, boundary, data sources | Energy and production data, see the [Carbon Footprint Form Check](/en/carbon-qc) |
| DPP data preparation (if the customer has asked) | Material composition, origin, traceability data | Bill of materials, supplier data |

**On site**
- Where offcuts and rejects go: reused, sold to a qualified recycler, or mixed into household waste.
- Packing workshop: number of packaging layers, fillers, whether materials are marked.
- Whether recycled and virgin raw materials are stored and labelled separately.

**Interviews**
- Production supervisor: How are offcuts handled? Is there any internal reuse?
- Purchasing: Which supplier provides the recycled material? Is the supplier certified?
- Sales/compliance: Has the customer raised packaging, DPP or PCF requirements? What is the basis for "eco-friendly" or "recyclable" labels on the product?

### 10.4 Red flags
- Claims of "contains X% recycled material", but recycled raw material purchases are not enough to support shipment volumes.
- Transaction certificates are missing, or the products and quantities on them do not match the orders.
- Product or packaging is printed with words like "degradable", "eco-friendly" or "recyclable", but nobody can explain the basis.
- All offcuts are treated as rubbish, with no record of any reuse or recovery.
- Exports to the EU but has no preparation for customers' packaging and DPP data requests.

### 10.5 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Recycled-content claim not supported by mass balance | Does not understand traceability requirements; mixes in virgin material | Set up recycled-material in/out and mass balance ledgers; get certified under the standard | Mass balance sheet, transaction certificates, certification certificate |
| Environmental label wording has no basis | Copied customer or marketing language | Remove generic claims; keep only specific claims backed by evidence and standards | Revised label proofs and evidence file |
| Excessive packaging or non-recyclable materials | Only transport protection and cost considered | Review packaging with the customer, reduce layers, switch to single material | Comparison of old and new packaging specifications, packaging weight per unit of product |
| No reuse or recovery of production waste | Nobody tracks it, no channel | Track each type of waste; set up internal reuse or external recovery channels | Waste ledger, recycling contract, reuse rate trend |
| Cannot provide data needed for PCF/DPP | Energy and material data not allocated by product | Keep energy and material records by product or production line | Data sheets, third-party or customer verification records |
| EPR obligations not met (where applicable) | Unclear who is the legal producer | Confirm the responsible party with the importer or customer and complete registration | Registration number, reporting records |

### 10.6 Factory self-check points
- Does the factory track production waste, and does it have a reuse or recovery route?
- Is every recycled-material or environmental claim backed by certificates, transaction certificates and mass balance?
- Is packaging marked with its material, and has reduction and recyclability been assessed?
- Can the factory provide material composition, energy and origin data by product, to respond to PCF and DPP requests?
- Is it clear who carries the EPR obligations in the export destination countries?

## 11. Environmental management system and discharge permit

**Key points**
- The discharge permit is the legal compliance baseline for fixed pollution sources in China. No private standard or certificate can replace it.
- The three pillars of discharge permit compliance are: self-monitoring, environmental management ledgers, and permit execution reports. The data in the three should support each other.
- An ISO 14001 certificate only shows that the system has been certified. The audit must verify whether the system really works, not whether the documents are complete.
- Cross-checking and talking to front-line workers are the easiest ways to find the gap between a "paper system" and reality.

### 11.1 What is required

Common ground: identify environmental aspects and compliance obligations; set measurable targets; run operational controls and emergency preparedness; close the loop with monitoring, internal audit, management review and corrective action.

| Source | Focus |
|---|---|
| ISO 14001:2015 | Environmental management system based on PDCA; life-cycle perspective, interested parties, risks and opportunities; certification bodies should be accredited by CNAS |
| EMAS (EU) | Requires a public environmental statement on top of ISO 14001; voluntary for Chinese factories |
| Higg FEM (EMS module) | Environmental lead, permit management, compliance obligations, targets and tracking |
| amfori BEPI, RBA Code of Conduct | Environmental management system as the management framework; RBA recommends ISO 14001 |
| IFC Performance Standard 1 | Environmental and Social Management System (ESMS) |

**ISO 14001 core elements and audit focus**

| Clause | What auditors look at | Common box-ticking problems |
|---|---|---|
| 4 Context of the organization | Internal and external issues, needs of interested parties, whether the system scope covers all sites and activities | Copied from a template, not linked to actual processes |
| 5 Leadership | Whether top management really takes part; whether the environmental policy is communicated to workers | Policy only posted in the meeting room; managers cannot describe the state of the system |
| 6 Planning | Whether identification of environmental aspects is complete and updated regularly; whether the compliance obligations list includes discharge permit, hazardous waste, chemicals, etc.; whether targets are measurable | Identification list not updated for years; targets only say "continual improvement" |
| 7 Support | Competence, training, awareness, communication, documented information | Only managers trained; front-line workers do not know their environmental duties |
| 8 Operation | Whether operational controls are followed; whether emergency plans are drilled | Procedures complete but not followed on site; plans never drilled |
| 9 Performance evaluation | Monitoring and measurement, compliance evaluation, internal audit, management review | Internal audit done by the audited department itself; management review records contain no decisions |
| 10 Improvement | Root cause analysis of nonconformities and verification of effectiveness | Corrective action stays on the surface; the same problems keep coming back |

### 11.2 What Chinese law says

| Regulation | Key content |
|---|---|
| Environmental Protection Law (《环境保护法》) (revised 2014) | Establishes the discharge permit management system; no discharge without a discharge permit (Art. 45) |
| Regulations on the Administration of Pollutant Discharge Permits (《排污许可管理条例》) (State Council Decree No. 736, in force from 1 March 2021) | Permits issued under key management or simplified management; registration-management units file a discharge registration form; sets duties and penalties for self-monitoring, ledgers, permit execution reports, information disclosure, etc. |
| Classified Management Catalogue of Pollutant Discharge Permits for Fixed Pollution Sources (《固定污染源排污许可分类管理名录》) (current version) | Decides whether a factory falls under key management, simplified management or registration management |
| Industry technical specifications for application and issuance of discharge permits, self-monitoring technical guidelines (HJ series), Technical Specification for Environmental Management Ledgers and Permit Execution Reports of Pollutant Discharge Units (《排污单位环境管理台账及排污许可证执行报告技术规范》) | Monitoring points, parameters and frequency; ledger content and execution report format |
| Environmental Impact Assessment Law (《环境影响评价法》), rules on environmental acceptance of completed construction projects | EIA approval and acceptance are preconditions for getting and changing a permit |

**Discharge permit compliance checking framework**

| Item | What to check | Where to verify |
|---|---|---|
| The permit itself | Whether it is valid; correct management category; production facilities, products, capacity and discharge outlets match reality; whether a change or new application was made after expansion or process change | Public information on the National Pollutant Discharge Permit Management Information Platform |
| Self-monitoring | Whether all points, parameters and frequencies required by the permit are carried out; whether the contracted monitoring body has CMA qualification; where there is online monitoring, whether it runs normally and data is connected to the network | Monitoring reports; national or provincial pollution source monitoring information disclosure platforms |
| Environmental management ledgers | Whether records of production and treatment facility operation, raw material and fuel use, monitoring data and abnormal conditions are complete; whether recording frequency and retention period meet the technical specification | Original ledgers; compare with energy bills, chemical ledger, hazardous waste ledger |
| Permit execution reports | Whether the annual report and any quarterly or monthly reports required by the permit were submitted on time; whether emission amounts and monitoring compliance in the reports match the ledgers and monitoring reports | National Pollutant Discharge Permit Management Information Platform |
| Exceedances and abnormal conditions | Whether there were discharges above permitted concentrations or total amounts; whether shutdowns or faults of treatment facilities were reported and recorded as required | Online monitoring data, reporting records, public penalty information |
| Information disclosure | Whether key-management units disclose emission information as required | Public side of the platform, company notices |

Penalty note: discharging without a permit, not discharging according to the permit, not monitoring as required, and missing or falsified ledgers or execution reports all carry fines under the Regulations on the Administration of Pollutant Discharge Permits. Serious cases can lead to orders to stop production for rectification or revocation of the permit; data falsification can also lead to criminal liability. For exact amounts, follow the articles of the regulations and local enforcement.

### 11.3 How auditors check

**Documents**

| Document | What to look at | Cross-check against |
|---|---|---|
| Discharge permit (original and copy) or discharge registration receipt | Validity, management category, list of facilities and outlets | Facilities on site, EIA approval |
| Self-monitoring plan and monitoring reports for the last 12 months | Whether points, parameters and frequencies are complete; whether results comply | Platform upload records, execution reports |
| Environmental management ledgers | Completeness, frequency, signatures | Electricity, fuel and chemical use, and production volume |
| Permit execution reports (last year and each period this year) | Submitted on time or not; whether content is true | Ledgers and monitoring reports |
| ISO 14001 certificate and certification body qualification | Validity, scope covers the audited site | Certification bodies and certificates can be checked on the CNCA website |
| List of environmental aspects, list of compliance obligations | Whether they cover actual processes and the latest regulations | Processes on site, regulations listed in this and earlier chapters |
| Environmental targets and tracking | Measurable or not; progress data or not | Energy, water and waste data |
| Internal audit reports, management review records (last year) | Problems found, decisions and resource allocation | Nonconformity corrective action records |
| Emergency plan and drill records | Drill frequency, participants, improvement actions | Emergency supplies on site |

**On site**
- Whether actual production facilities and outlets match the permit; any unregistered equipment or outlets.
- Whether treatment facilities (wastewater station, waste gas treatment) are running, and whether operating records are filled in on site in real time.
- Whether online monitoring equipment works normally, and whether sampling lines show unusual changes.

**Interviews**
- Management representative: What are the significant environmental aspects? What are this year's targets and progress? What did the last internal audit find, and was it fixed?
- Environmental officer: Who fills in the execution report, and where does the data come from? When was the last monitoring, and by which body?
- Front-line worker: What do you do if the wastewater equipment breaks down? Who do you contact?

**Indirect questioning techniques**

Factories usually prepare specially for certification or customer audits, and the day-to-day state may be quite different from the documents. These methods help judge whether the system really works:
- **Random checks**: without notice, go straight to the hazardous waste storage, wastewater station or chemical warehouse, and see the daily state, not the prepared state.
- **Cross-verification**: compare data across energy bills, wastewater monitoring reports, hazardous waste ledgers and discharge permit execution reports, and look for logical contradictions. For example, production goes up while water use and hazardous waste go down.
- **Ask non-management staff**: How do cleaners dispose of dirty mop water? Where does the used oil changed by maintenance workers go? The answers often differ from what management says.
- **Look at the "untidy" places**: corners of the site, basements, behind warehouses, and drains outside the boundary wall are where violations happen most often.
- **Look at time series**: whether data at the same monitoring point is unusually stable across seasons (may suggest falsified data); whether energy use and discharge during holiday shutdowns make sense.

For more interview questions see the [interview question bank (Chinese)](/zh/templates/interview-questions); for the audit checklist see the [pre-audit document checklist (Chinese)](/zh/templates/audit-checklist).

### 11.4 Red flags
- No discharge permit or registration, or the permit has expired, or the listed facilities clearly differ from reality.
- Execution reports not submitted, or the data in them does not match the ledgers and monitoring reports.
- Monitoring reports cover fewer parameters or a lower frequency than the permit requires; monitoring data hardly changes over a long period.
- Ledgers filled in all at once before the audit (same handwriting and ink, no corrections).
- The ISO 14001 certificate scope does not include the audited site, or the certification body's qualification is doubtful.
- Management review and internal audit records are nearly identical over years; front-line workers do not know the emergency contact.

### 11.5 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|---|---|---|---|
| Discharging without a permit or wrong management category | Does not understand the classified management catalogue | Determine the category using the catalogue; apply for a permit or complete registration | Permit or registration receipt, public information on the platform |
| Permit not changed after expansion or process change | EIA, permitting and production departments not connected | Complete the EIA or change procedures; set up a compliance review procedure before changes | Changed permit; change management procedure |
| Self-monitoring parameters or frequency incomplete | Only some parameters tested to save cost | Draw up a monitoring plan according to the permit; contract a CMA body | Monitoring plan, full-year monitoring reports, platform upload records |
| Ledgers missing or filled in afterwards | No one responsible; technical specification unknown | Appoint a responsible person; design forms per the technical specification and record in real time | Continuous ledgers, spot-check records |
| Execution reports late or data untrue | Relies on an outsourced provider without checking | Set reminders for submission dates; check against ledgers and monitoring reports before submitting | Platform submission records, check sheet |
| Exceedances not reported | Fear of penalties | Set up a reporting procedure for exceedances and abnormal conditions; find the cause and correct it | Reporting records, compliant monitoring data after correction |
| Lists of environmental aspects and compliance obligations out of date | System built only to get the certificate | Re-identify based on actual processes; update compliance obligations at least once a year | Updated lists, compliance evaluation records |
| Targets not measurable | Baseline data unknown | Set measurable targets using energy, water, waste and other data | Target sheet and monthly tracking data |
| Internal audit and management review are a formality | Internal auditors not independent; management not involved | Cross-department internal audits; management review produces decisions with resources and deadlines | Internal audit reports, management review decisions and implementation records |
| Emergency plan not drilled | Written only for filing | Drill according to plan and evaluate improvements | Drill records, photos, improvement actions |
| Same type of nonconformity keeps coming back | No root cause analysis in corrective action | Use root cause analysis; verify effectiveness of corrective action | Corrective action records, no repeats in later audits |

### 11.6 Factory self-check points
- Does the factory know its discharge permit management category? Is the permit valid and does it match the actual facilities?
- Is every point, parameter and frequency required by the permit monitored and uploaded?
- Are ledgers recorded in real time according to the specification, and does the data match energy, material and hazardous waste records?
- Are the annual and periodic execution reports submitted on time, and does the data match the ledgers and monitoring reports?
- Has the compliance obligations list been updated in the past year?
- Do environmental targets have numbers and progress tracking?
- Do internal audits and management reviews find real problems and drive improvement?
- Do front-line workers know what to do and whom to contact if there is a leak or equipment failure?

---

## 12. How to carry out the audit

**Key points**
- Half of a good audit happens before entering the site: check public violation records and permits first, and enter the factory with hypotheses.
- On site, follow the flows of "water, air, waste, chemicals and energy", starting at the site boundary and outlets, not in the meeting room.
- Do not look at documents alone; cross-check them against the site and against other documents. Where the numbers do not match, there is a finding.
- Interview management and operators separately. Ask more "how do you do it" and fewer "do you have it" questions.
- The report and the corrective action plan (ECAP) must clearly state the evidence, the basis, and verifiable evidence of correction, otherwise follow-up is impossible.

### 12.1 Audit types and scope

| Type | Common form | Features |
|-|-|-|
| Second-party (customer) audit | The brand's or buyer's own auditors, or a contracted audit firm | Based on the customer code of conduct; scope and scoring set by the customer |
| Platform/standard verification | Higg FEM verification, amfori BEPI, ZDHC wastewater testing, etc. | Fixed question list and evidence requirements; results uploaded to the platform |
| Certification audit | ISO 14001, etc. | Focuses on whether the management system works; not the same as legal compliance |
| Internal self-check | Factory EHS or group internal audit | Best way to find problems before a customer audit |

Before the audit, define the scope and write it into the audit plan:

- Site: whether the business licence address matches the actual production address; any branch factories, rented warehouses, or subcontracted processes (such as outsourced printing or electroplating).
- Processes: which processes are in scope, and whether subcontracted processes are assessed separately.
- Basis: the specific versions of applicable laws and regulations, the discharge permit, and the customer code or standard.
- Time period: documents usually cover the last 12 months; violation records cover the last 3 years.

For high-risk factories (dyeing, electroplating, tanning, PCB, chemicals), an audit team of at least two people is recommended, with at least one who understands wastewater treatment or chemical management.

### 12.2 Desk review

**Documents to request from the factory in advance**

- Business licence, site plan (marking rainwater and wastewater networks and outlets), production process flow chart, list of main equipment.
- EIA approval and environmental acceptance documents for project completion, discharge permit or discharge registration receipt (original and copy).
- Self-monitoring reports, hazardous waste management ledgers and transfer manifests, and water, electricity and gas bills for the last 12 months.
- Emergency plan for sudden environmental incidents and its filing receipt.

**Public information to check yourself before the visit**

| Source | What to check |
|-|-|
| National Pollutant Discharge Permit Management Information Platform | Whether the permit is valid, permitted outlets and limits, whether execution reports are submitted on time |
| Institute of Public and Environmental Affairs (IPE) Blue Map | Historical violation records, penalties, online monitoring data |
| Local Ecology and Environment Bureau website | Published administrative penalties, "double random" inspection results, list of key pollutant discharge units |
| Enterprise environmental information disclosure system (provincial) | Annual reports of companies on the disclosure list |
| Maps and satellite images | Whether there are rivers, residential areas or protected areas nearby; whether the site has buildings or outlets not in the permit |

**Risk pre-assessment: spend site time where problems are most likely**

| Situation | Site focus |
|-|-|
| Dyeing, tanning, electroplating, PCB | Wastewater treatment process and operation, sludge properties, heavy metals |
| Spraying, printing, coating | VOCs capture and treatment, activated carbon replacement, solvent ledger |
| Large chemical use | Chemical warehouse, compatibility, SDS, emergency response |
| Water-stressed areas | Water metering, groundwater abstraction permit, reuse |
| Near drinking water sources, protected areas or residential areas | EIA requirements, risk prevention and control, complaint records |
| Record of violations or penalties | Whether the penalised issues were really corrected, and whether they recurred |

### 12.3 Opening meeting

15–30 minutes. The factory manager or the responsible senior manager and the EHS lead should attend.

1. Introduce the audit team, the standard versions used, and the audit schedule.
2. Confirm the scope: site, processes, applicable permits.
3. Ask the factory to assign someone who knows the processes and environmental facilities to accompany the team throughout.
4. Confirm documents are ready; for those not ready, note the list and the latest time they will be provided.
5. Explain the audit method: workers may be interviewed alone, photos may be taken (in non-confidential areas), original records will be reviewed.
6. Confirm areas where photos are restricted and safety requirements (PPE, no-entry areas).

::: warning Note
If the factory refuses to accompany the team, limits access to the wastewater station or hazardous waste room, or refuses to provide original records, write this truthfully in the report. Most buyers treat "obstructing the audit" as a serious issue. Do not skip an area just because "the factory says today is not convenient".
:::

### 12.4 Site walk-through

Walk the site boundary and outlets first, then enter the workshops. The reason: the state of outlets and the boundary is the hardest to cover up at short notice, and seeing them first gives you a basis for checking the documents later. Below is a general route; adjust it to the factory layout.

**① Site boundary and outlets**

- Whether the number and location of rainwater and wastewater outlets match the discharge permit and site plan; any outlets or hidden pipes not on the plan.
- Whether rainwater outlets have flow, unusual colour or smell on dry days; any oil, foam or dye traces in the rainwater drains.
- Whether wastewater outlets have proper signboards, sampling ports and flow meters; whether the online monitoring room is running.
- Any odours or obvious noise sources at the boundary; any ditches or seepage pits outside the wall.

**② Wastewater treatment station**

- Whether the actual process matches the EIA and permit (equalisation tank, biological tank, sedimentation tank, advanced treatment).
- Whether facilities are running: whether the aeration tank is aerating, sludge colour is normal, dosing pumps are turning, and chemical stock matches use.
- Any bypass pipes, bypass valves, temporary hoses, or submersible pumps connected directly to the outlet or rainwater drain.
- Whether the operating ledger (water volume, dosing amount, pH, shutdown records) is filled in on the day, and whether the writing and handwriting look too neat and uniform.
- Where the sludge goes: where pressed sludge is piled, and whether it is managed as hazardous waste or general solid waste.
- Online monitoring: meter readings, calibration records, whether the sampling pipe really reaches into the discharge water.

**③ Waste gas treatment facilities**

- Whether hoods are switched on and positioned to capture fumes; whether workshop doors and windows are open, causing fugitive emissions.
- Activated carbon boxes: ask the last replacement date, check purchase and hazardous waste transfer records; look at the pressure gauge and the carbon bed.
- Spray towers: liquid level, pH, whether circulation pumps run; catalytic combustion or RTO: temperature records.
- Stacks: whether height, number signs, sampling holes and platforms are proper, and whether they match the outlet numbers in the permit.

**④ Hazardous waste storage room**

- Impermeable floor, bund or drainage channel, rain protection, locked; hazardous waste sign at the door, separate zones inside with labels.
- Whether the amount and storage time go beyond the permit or common sense (long-term build-up often means a problem with the disposal channel).
- Whether used activated carbon, used oil, empty chemical drums, sludge, dirty rags, etc. are all stored here, not scattered in workshops or the general solid waste area.
- Whether the in/out ledger is kept on site and updated promptly.

**⑤ Chemical warehouse and chemicals in workshops**

- Stored by zone; incompatible substances (acids and alkalis, oxidisers and flammables) separated; secondary containment and absorbent materials in place.
- Containers have Chinese labels and GHS pictograms; SDS available on site.
- Whether decanted containers in workshops are labelled; any spill traces on the floor, and where floor drains lead.

**⑥ Energy facilities**

- Boiler room, air compressor room, power distribution room: whether fuel type matches the permit and energy ledger; whether main energy-using equipment has sub-meters.
- Whether diesel generators and standby boilers are included in the ledger and emission calculations.
- Refrigerant types in cold stores and air conditioning, and maintenance and leak-check records.

**⑦ Canteen, dormitories and other corners**

- Whether the canteen has a grease trap and where its wastewater goes; whether dormitory domestic wastewater goes to a septic tank or municipal sewer, or into the rainwater drain.
- Any signs of open burning, buried or dumped waste in corners of the site, behind the wall, or on open ground.
- Whether the general solid waste yard is sorted, and whether hazardous waste is mixed in.

**Photo requirements**

- Photos should have timestamps; record the location and the related finding; photograph meter readings, signboards, key ledger pages and problem spots.
- When you find a problem, ask the accompanying person to confirm it on the spot.
- Get consent before photographing workers' faces; do not photograph confidential areas, as agreed in the opening meeting.

### 12.5 Document review and cross-checking

"Compliant" documents do not mean the site is compliant. Treat each document as one data source and compare it with other sources.

| Cross-check | How to do it | If it does not match, it may mean |
|-|-|-|
| Water use vs production vs wastewater discharge | Take 12 months of tap water and groundwater bills, production volume and wastewater discharge (online or ledger); calculate water use per unit of product and the discharge/use ratio | Discharge clearly too low: possible illegal discharge or unmetered outlet; water use too low: possible undeclared private well |
| Wastewater treatment ledger vs chemical purchases vs electricity bill | Whether treated volume and dosing amounts match chemical purchase invoices and wastewater station electricity meter readings | Facilities not running normally; ledger filled in afterwards |
| Self-monitoring reports vs permit | Whether monitoring parameters, frequency and points cover the permit requirements; whether results are within limits | Insufficient monitoring; exceedances not dealt with |
| Online monitoring data vs manual monitoring vs internal lab tests | Whether data trends for the same period agree; any long-term "flat line" or drops to zero on rainy days | Abnormal or tampered data |
| Hazardous waste generated vs transfer manifests vs annual declaration | Ledger amounts generated, stored and transferred should balance; number of manifests should match amounts received by the disposal company | Some hazardous waste unaccounted for, or handed to unqualified companies |
| Raw material use vs hazardous waste generated | For example solvent use vs waste solvent, activated carbon use vs used activated carbon, plating solution use vs plating sludge | Hazardous waste too low: possibly mixed into general solid waste or disposed of privately |
| Disposal company qualification vs waste types contracted | Check waste category codes, validity and disposal capacity on the hazardous waste business licence | Waste contracted outside the licence scope |
| Energy bills vs energy ledger vs GHG report | Compare monthly data for electricity, gas and oil line by line | Calculation data unreliable |
| EIA/acceptance vs site | Whether capacity, processes, facilities and outlets match the approval | Unauthorised expansion or change; new EIA or permit change needed |
| Emergency plan vs drill records vs supplies on site | Whether the plan is filed, drills held, supplies in place | Plan exists only on paper |

When reviewing documents, also watch for:

- Signatures, dates, handwriting: whether a whole year of ledger entries was written in one go with the same pen and handwriting.
- Monitoring reports: whether the testing body has CMA qualification, whether the report number can be verified with the body, whether the sampling date was a shutdown day.
- Permit: validity, outlets and limits on the copy, whether execution reports are submitted on time.

### 12.6 Interviews

**Who to interview**

| Interviewee | Focus |
|-|-|
| Factory manager / environmental lead | Permit requirements, exceedances and penalties, how disposal companies are chosen, budget and responsibilities |
| Wastewater station operator | Daily operation, handling abnormal conditions, operating hours, what happens during shutdowns |
| Hazardous waste and chemical keeper | Sorting, in/out records, transfer process, spill handling |
| Workshop workers | How waste liquids and waste materials are handled, where drums and rags are thrown, whether facilities run during overtime |
| Security guards, cleaners, drivers | Vehicles coming and going at night, what is taken away, when drains smell |

**Indirect questioning: ask "how" instead of "do you"**

| Direct question (likely to get "no") | Ask it another way |
|-|-|
| Is any wastewater discharged directly without treatment? | How many hours a day does the wastewater station run? Who is on duty at night and at weekends? What do you change during heavy rain or rush orders? |
| Have the facilities ever stopped? | When did the equipment last break down? How many days did the repair take? How was wastewater handled in those days? |
| Is the activated carbon replaced on time? | What day was the carbon last changed? Where is the used carbon kept? Who took it away? |
| Is hazardous waste sold to anyone? | What do you normally do with used oil and empty drums? Does anyone come to collect them? Do they pay? |
| Has the environment bureau ever inspected you? | When did someone last come to inspect? What did they check? What did you change afterwards? |

Tips:

- Interview operators alone, with no managers present.
- Use workers' own words, not terms like "discharge permit" or "hazardous waste".
- When answers differ from documents, do not challenge on the spot; note it and look for other evidence to verify.
- For more questions see the [interview question bank (Chinese)](/zh/templates/interview-questions).

### 12.7 Closing meeting and report

**Closing meeting**

1. Explain each finding, stating the facts, evidence and basis (article of law or clause of standard).
2. Grade findings by severity (see 12.8).
3. Allow the factory to clarify facts, but verbal promises or documents to be "provided tomorrow" do not change the conclusions of the day; these can be noted in the report.
4. Explain the ECAP submission deadline and how it will be verified.
5. Both sides sign to confirm the list of findings.

**Report structure**

1. Summary: basic factory information, audit date, audit team, scope, overall conclusion, number of findings at each grade.
2. Summary table of findings: No. / topic / description / evidence / basis / grade.
3. Explanation by topic: energy and greenhouse gases, water and wastewater, waste gas, waste, chemicals, biodiversity, management system.
4. Good practices.
5. Audit limitations: areas that could not be seen, documents not provided, time limits.

How to write findings: write only the facts and evidence seen ("In March 2026 the hazardous waste ledger shows 1.2 tonnes generated, and there is no transfer manifest for that month"), not guesses or judgements ("The factory does not care about the environment").

### 12.8 Environmental corrective action plan (ECAP) and follow-up

| Grade | Typical situations | Common deadline | Verification method |
|-|-|-|-|
| Critical | Discharging without a permit, illegal discharge, hazardous waste handed to unqualified companies, data falsification, obstructing the audit | Stop the illegal activity immediately, submit a plan within a short time, complete or show clear progress within 30 days | Site re-visit, government documents |
| Major | Insufficient monitoring, missing ledgers, facilities not running properly, inadequate labelling or impermeable flooring | Submit ECAP within 30 days, complete within 60–90 days | New records, repair reports, photos, document review |
| Minor | Record format, a few labels, incomplete training records | Within 90 days | Photos or updated documents |

Deadlines differ by buyer and standard; follow the applicable customer requirements.

**Each item in a usable ECAP should include at least**

- Finding description and number;
- Root cause (not "worker carelessness"; keep asking "why was there carelessness": no procedure, no one responsible, no budget, no training);
- Correction (dealing with the immediate problem) and preventive action (stopping it happening again);
- Responsible person and completion date;
- Type of evidence to be submitted on completion.

**Follow-up points**

- Critical items need a site re-visit; photos alone are not enough.
- Evidence must show the fix is "lasting", for example 3 consecutive months of operating ledgers, not one-off photos of the fix.
- If the same problem appears again at the next audit, escalate (closer follow-up, suspension of new orders, etc., according to buyer policy).
- For templates see the [operating forms (Chinese)](/zh/templates/forms).

### 12.9 Limits of the audit

- An audit is a sample of one or two days; conditions at night, at weekends and on rainy days cannot be seen. Conclusions should say "not found during the audit", not "does not exist".
- Factories may prepare in advance: switching equipment on temporarily, filling in ledgers, cleaning up the site. Use cross-checking and interviews to make up for this, and state the limitations in the report.
- Auditors are not testing laboratories. Judgements on whether emissions comply depend on data from qualified laboratories; when in doubt, recommend sampling by a CMA body rather than drawing conclusions by eye.
- Local standards and requirements vary widely; the standards that apply are those in the permit and required by the local Ecology and Environment Bureau.
- Satellite images, public online monitoring data and AI-assisted ledger comparison can help find leads, but every lead must be verified by a person before it goes into the report. The auditor is responsible for the conclusions.
- A factory's environmental data, site plans and processes are commercially sensitive. Before processing them with third-party tools, confirm the factory's consent and data security requirements.
## 13. Special sites

On farms, mines and aquaculture sites, environmental risk comes from wide areas and from the land itself. Sites are large and documents are few, so the audit method is different from a factory.

### 13.1 Farms

**How it differs from a factory**

| Aspect | Factory | Farm |
|-|-|-|
| Site | Fixed buildings | Scattered plots, greenhouses, orchards |
| Main risks | Point-source discharges | Pesticide and fertiliser runoff, land clearing, water abstraction |
| Evidence | Permits, monitoring reports, manifests | Plot records, spraying records, satellite images |
| Common standards | ISO 14001, discharge permit | GLOBALG.A.P., Rainforest Alliance, organic certification, RSPO, etc. |

**Key risks**: banned or highly toxic pesticides; over-fertilisation causing eutrophication of water bodies; over-abstraction of groundwater; deforestation or use of wetlands and protected areas; burning of straw and plastic mulch film; direct discharge of livestock and poultry manure.

**What to check**

- Land: land contract management rights or land transfer contracts, plot boundaries and GPS coordinates.
- Pesticides: purchase records (check the pesticide registration number), spraying records (date, plot, product name, dose, person who sprayed), pre-harvest intervals; compare with the Ministry of Agriculture and Rural Affairs list of banned and restricted pesticides; collection of empty pesticide bottles and packaging.
- Fertiliser: application records, and whether soil testing is used to set the formula.
- Water: water abstraction permit (groundwater, surface water, as local rules require), irrigation metering.
- Waste: collection of plastic mulch film, straw handling, manure treatment facilities for livestock.
- Land change: compare plots with historical satellite images (for commodities covered by the EU Deforestation Regulation, check for deforestation after 31 December 2020). Tools: Global Forest Watch, Google Earth historical imagery.
- For carbon emission estimates use [Farm Produce Carbon Calculator](/en/farm-carbon); for the EU Deforestation Regulation see the [EU Batteries Regulation guide (Chinese)](/zh/eubr-dd-guide).

### 13.2 Mines

**How it differs from a factory**: risks are large and long-lasting (they remain after closure) and highly technical, so you usually need an auditor with a mining or geology background. Artisanal and small-scale mining (ASM) often has no formal documents.

**Key risks**

- Acid mine drainage: sulphide ores oxidise and release heavy metals; pollution lasts for many years.
- Tailings storage facilities: dam failure and seepage.
- Heavy metal pollution (arsenic, lead, cadmium, mercury) of soil and water.
- Mercury use in artisanal gold mining (the Minamata Convention on Mercury requires it to be reduced and eliminated).
- Dust (containing free silica), noise and blasting vibration affecting workers and communities.
- No land rehabilitation after mine closure.

**What to check**

| Document | What to look for |
|-|-|
| Mining licence | Valid? Does the licensed area match actual mining? |
| EIA / environmental and social impact assessment | Does it cover the current scale? Internationally financed projects are often checked against the IFC Performance Standards |
| Drainage and water quality monitoring records | Treatment of acid drainage, water quality at outfalls |
| Tailings facility safety assessment and emergency plan | Annual stability assessment, monitoring, downstream early warning |
| Land rehabilitation plan and bond | Is there a plan? Is the funding in place? |
| Community engagement and complaint records | Informed consent where land rights and Indigenous Peoples are involved |

On site, look at: the colour of drainage (orange-red often points to acid drainage), the tailings dam body and seepage, dust control, surrounding vegetation. Common frameworks: IRMA, RJC, ASI; for ASM, see the CRAFT Code.

### 13.3 Aquaculture

**How it differs from a factory**: production takes place directly in water, so it is hard to separate discharges from the water body itself. The main risks are in site selection, drugs and feed.

**Key risks**: eutrophication from farm effluent; use of mangroves and coastal wetlands; antibiotics and banned drugs (such as malachite green); escape of non-native species; poor handling of dead fish; unsustainable fishmeal in feed.

**What to check**

- Site: aquaculture certificate, sea area or water area use permit, EIA; compare satellite images for clearing of mangroves or wetlands.
- Water quality: inflow and outflow monitoring records (ammonia nitrogen, dissolved oxygen, pH, etc.); whether there is effluent treatment, and whether the local aquaculture effluent discharge standard is met (standards differ by province; confirm with the local ecology and environment or agriculture and rural affairs authority).
- Inputs: purchase and use records for veterinary and fishery drugs, withdrawal periods; feed sources and fishmeal certificates.
- Escapes: anti-escape nets in good condition, emergency plan for non-native species.
- Records of safe disposal of dead fish.
- Common certifications: ASC, BAP, GLOBALG.A.P. Aquaculture.

## 14. Changes under way

This section lists only changes that are already changing what factories "must do and must prove". Regulatory timelines often change; follow the latest official announcements.

### 14.1 Digital Product Passport (DPP)

**What it is**: the EU Ecodesign for Sustainable Products Regulation (ESPR, (EU) 2024/1781) will require digital product passports, product category by category. They record material composition, substances of concern, recyclability, carbon footprint and similar information. Batteries come first: the Batteries Regulation ((EU) 2023/1542) requires a battery passport for EV batteries, industrial batteries (over 2 kWh) and light means of transport batteries from February 2027. Textiles are one of the first priority categories under ESPR; detailed requirements and timing depend on the delegated acts (to verify).

**What it means for factories**

- Customers will ask for material composition, chemical compliance declarations, origin and process information by style or batch, traceable to original records.
- Chemical inventories, SDS, test reports and raw material purchase records must be searchable by product, not only summarised by year.
- What you can do now: use consistent material codes, keep raw material and chemical use records by order, link test reports to style numbers.

### 14.2 Buyers want Scope 1/2 data and product carbon footprints

**What it is**: to meet their own Scope 3 targets (SBTi etc.), large brands ask suppliers for factory-level Scope 1/2 emissions and energy data, and some ask for product carbon footprints (PCF) and reduction targets. The scope of the EU CSRD was narrowed after the 2025 simplification package (to verify latest status), but voluntary brand targets and the CDP supply chain questionnaire still drive data requests.

**What it means for factories**

- Calculate Scope 1/2 at least once a year using the GHG Protocol or the national accounting guidelines. Data should come from electricity bills, fuel invoices and refrigerant records, and must be checkable.
- Install sub-meters on main energy-using equipment, record monthly, and be able to allocate energy use to products or orders.
- Buyers often ask about renewable electricity: keep green power purchase and green certificate records, and the amounts must match electricity use.
- When asked for a PCF, first confirm which method the buyer wants (ISO 14067, a sector PCR or the PACT data exchange format). Do not apply emission factors of unknown origin on your own.
- Self-check tool: [Carbon Footprint Form Check](/en/carbon-qc).

### 14.3 Nature-related requirements: siting and biodiversity

**What it is**: the TNFD framework, the EU Deforestation Regulation and similar rules make buyers look at whether supplier sites are in or near protected areas, Key Biodiversity Areas (KBA) or ecological protection red lines, and whether water use is in high water-stress areas.

**What it means for factories**

- Have latitude and longitude coordinates ready for each production site; buyers use them for geographic screening.
- If you are near a protected area or a drinking water source: have the ecology chapter of the EIA, siting approvals, records of communication with authorities and mitigation measures ready.
- China's ecological protection red lines and similar boundaries are not always shown in international databases. When needed, confirm with the local natural resources or ecology and environment authority.
- In high water-stress areas, buyers will pay more attention to water abstraction permits, metering and reuse.
- Free screening tools buyers often use: KBA map (keybiodiversityareas.org), Protected Planet (protectedplanet.net), WRI Aqueduct.
- Buyers are increasingly cautious about "no impact" claims based on buying offsets; they look first at measures to avoid and reduce impact.

### 14.4 Satellite and public data in audits

**What it is**: satellite images (Sentinel, Landsat, Google Earth historical imagery), Global Forest Watch, IPE's Blue Map and public online monitoring data are already used by buyers and audit firms for pre-audit screening and remote verification.

**What it means for factories**

- Site extensions, new storage yards and suspicious outfalls may be seen before the audit. You must be able to explain them and have the matching EIA or permit.
- Land changes on farms, aquaculture sites and mines can be traced back many years; land compliance must hold up against historical images.
- Public penalty and exceedance records will be found. After a penalty, keep evidence that corrective action is complete, and where needed apply for removal or add an explanation under the platform's rules (IPE has a process for this).
- Ledger data will be checked in bulk for anomalies (for example water use and discharge not balancing, data unchanged for long periods). Records must be genuine.

### 14.5 Common points in buyer requirements you can act on

Buyer requirements differ a lot in detail and change every year, but these directions are shared:

- Textiles: ZDHC Wastewater Guidelines testing and MRSL-compliant chemical inventories are becoming the default requirement; Higg FEM verified results are shared and used by many brands.
- Electronics and automotive: share of renewable electricity, product carbon footprint, supply chain due diligence on batteries and critical minerals (cobalt, lithium, nickel, graphite).
- Food and agricultural products: traceability to the plot, deforestation and pesticide use records.

For a specific customer, follow its latest supplier code of conduct and manual. See the [Supplier Code of Conduct template (Chinese)](/zh/templates/supplier-code), [international environmental practice reference (Chinese)](/zh/international/env).

---

## 15. Questions to ask

### 15.1 Factories ask themselves

- Does our discharge permit (or registration) cover all current production lines, outfalls and pollutants? Did we submit permit execution reports on time?
- Did any self-monitoring report in the last year show exceedances? What did we do after an exceedance?
- Do the amounts of hazardous waste generated, stored and transferred match the ledger and transfer manifests? Are the disposal contractors' licences valid?
- Does the chemical store have SDS, labels, secondary containment and spill response materials?
- Can we calculate the electricity, water, gas and greenhouse gas data customers ask for from original bills?
- For findings from the last audit, have we really removed the root cause?

### 15.2 Buyers ask factories

- Can you show me your discharge permit and EIA approval? Any recent environmental penalties?
- Do you treat wastewater yourselves or send it to an industrial park wastewater plant? Do you have online monitoring?
- Who disposes of your hazardous waste? When was the last transfer record?
- Can you provide energy and water data for the past 12 months?
- Do you use the customer's restricted substances list (RSL/MRSL) to manage chemicals?

### 15.3 Buyers ask themselves

- Can suppliers actually provide the data we ask for? Have we given them methods and support?
- Do we look only at Higg FEM or audit scores, and not at specific findings and corrective actions?
- Do our prices and lead times leave suppliers room to invest in treatment facilities?

### 15.4 Auditors ask factories

- Show me water bills, electricity bills, production records and wastewater monitoring reports for the last 12 months.
- How much waste is in the hazardous waste store now? What is the matching ledger record?
- Where are the operating records for the waste gas treatment system and the purchase records for consumables (activated carbon, chemicals)?
- Take me to see the rainwater outfall and the wastewater outfall.

---

## 16. Red flags summary

This table brings together the red flags from the whole guide. One flag does not equal a violation, but each one must be followed up to the end.

### 16.1 Documents

| Flag | What it may mean | Next step |
|-|-|-|
| No discharge permit or discharge registration, or it has expired | Discharging without a permit; a serious violation | Verify on the National Pollutant Discharge Permit Management Information Platform; record as a serious finding |
| Outfalls, capacity or processes on the permit do not match the site | Unauthorised expansion or change | Compare EIA, completion acceptance and permit copy; ask for an explanation and change procedures |
| EIA or completion acceptance missing, or covers only some lines | Built before approval, operated before acceptance | Check approval document numbers; list the lines and facilities not covered |
| Self-monitoring reports too infrequent or missing parameters | Monitoring not done as the permit requires | Check item by item against the permit's self-monitoring requirements |
| Sampling date in a monitoring report was a non-production day, or the lab has no CMA | Report does not represent normal discharge | Check production records and lab accreditation; ask for new monitoring if needed |
| Hazardous waste transfer manifests missing or not matching the ledger | Destination of hazardous waste unknown | Check manifests in the solid waste information system; ask where the difference went |
| Disposal contractor's licence does not cover the waste categories sent | Out-of-scope contract, same as giving waste to an unlicensed party | Check the category codes and validity on the hazardous waste business licence |
| Annual hazardous waste declared is clearly lower than peers of the same industry and size | Hazardous waste disposed of as general solid waste | Estimate expected generation from raw material use; check on site |
| Ledgers in the same handwriting, no corrections, data neat all year | Filled in all at once afterwards | Sample original documents (weighbridge tickets, meters, chemical issue records) |
| Emergency plan not filed or no drill records | Weak emergency capability | Check the filing receipt; inspect emergency supplies on site |
| Key energy-using unit has no energy audit, or measuring instruments not calibrated | Non-compliant energy management | Check the energy audit report and measuring instrument register |
| Company covered by the carbon market did not report or surrender allowances on time | Breach of carbon market rules | Check records in the national carbon market registry |
| Chemicals without SDS, or SDS out of date or not in Chinese | Chemical hazard information missing | Check item by item against the chemical inventory |
| RSL or product test reports from a lab without CNAS/CMA accreditation | Test results not reliable | Check lab accreditation and test methods |

### 16.2 Site

| Flag | What it may mean | Next step |
|-|-|-|
| Outfalls, hidden pipes, hoses or submersible pumps not on the site plan | Illegal or bypass discharge | Take photos; trace the pipe route; ask operators and security guards |
| Flow, colour or odour at rainwater drains on a dry day | Process wastewater or domestic sewage entering the rainwater system | Take photos, commission sampling if needed; check separation of rainwater and wastewater |
| Wastewater plant stopped, aeration tank not aerating, chemicals untouched for a long time | Treatment system not running normally | Compare with operating records, electricity meters, chemical purchases |
| Online monitoring sampling pipe not in the water, or readings unchanged for long periods | Online data distorted or tampered with | Check calibration and maintenance records; compare with manual monitoring |
| No waste gas treatment for spraying or printing, or extraction hoods closed | Fugitive VOC emissions | Check permit and EIA requirements; record site conditions |
| No replacement records for activated carbon boxes, or carbon clearly saturated | Treatment system exists only on paper | Check activated carbon purchases and transfer manifests for spent carbon |
| Stacks without sampling ports, or ports not to standard | Avoiding monitoring | Check against the permit's outfall requirements |
| Hazardous waste store without impermeable floor, bund or signs, or hazardous waste scattered in workshops | Non-compliant hazardous waste storage | Take photos; check ledger and transfer records |
| Empty chemical drums, used rags or sludge mixed with general waste | Hazardous waste not correctly classified | Confirm the category against the National Catalogue of Hazardous Wastes (《国家危险废物名录》) |
| Chemicals stored together (acids with bases, oxidisers with flammables) | Risk of fire, reaction and spills | Require separation by SDS, with secondary containment |
| Signs of burning, burying or long-term piles in corners of the site | Illegal disposal | Take photos; ask where it came from and where it goes |
| Canteen or dormitory sewage connected to rainwater ditches | Direct discharge of domestic sewage | Trace the pipe network; check septic tanks and grease traps |
| Diesel generators or backup boilers not in the ledger | Incomplete energy and emissions data | Check use and fuel records |
| Strong odour or noise in workshops or at the site boundary | Fugitive emissions, noise exceedance or risk of complaints | Check boundary monitoring and complaint records |

### 16.3 Interviews

| Flag | What it may mean | Next step |
|-|-|-|
| Operators say running hours are shorter than production hours (e.g. "we don't run it at night") | Wastewater or waste gas not treated at night or during overtime | Compare with production shifts and meter data |
| Workers say empty drums and waste oil are "collected by someone who pays us" | Hazardous waste sold to unlicensed individuals | Ask who and how often; check manifests |
| Operators do not know what to do in an abnormal situation, or say "we just discharge it" | No operating procedure, or procedure not followed | Check SOPs and training records |
| Management says "never exceeded, never inspected", but public records show penalties | Concealment or lack of awareness | Show the public records; ask for an explanation and corrective action |
| Different people give different dates for operation, carbon changes or transfers | Records not genuine | Verify against original documents |
| Escorts answer for workers or restrict private interviews | Hiding problems | Record as an audit limitation or obstruction; interview privately at another time |
| Workers do not know the hazards of the chemicals in their job or how to protect themselves | Not enough training | Check training records and PPE on site |

### 16.4 Data

| Flag | What it may mean | Next step |
|-|-|-|
| Wastewater discharged clearly below a reasonable share of water used | Unmetered outfalls or illegal discharge | Do a water balance; check all outfalls and private wells |
| Water use low but production normal | Undeclared groundwater wells | Check water abstraction permit and well locations; ask security and maintenance staff |
| Online monitoring a flat line for long periods, or zero on rainy days or at night | Abnormal or falsified data | Check maintenance records and shutdown notifications |
| Big gaps between online, manual monitoring and in-house lab results | One data source is unreliable | Commission independent sampling by a CMA-accredited body |
| Raw material use out of proportion to hazardous waste generated | Not all hazardous waste recorded | Estimate by mass balance; check on site |
| Energy bills do not match ledgers or GHG report data | Accounting not reliable | Check month by month; ask for corrections |
| Green power or green certificates do not match electricity use | Renewable electricity claim not true | Check certificates, time periods and amounts |
| Sudden large change in energy or water use per unit of product with no explanation | Metering problem, line change or falsified data | Ask why; check metering and production records |
| Large cold stores and air conditioning, but no refrigerant leak checks or top-up records | Refrigerant leaks not counted | Check maintenance contracts and charging records |

For the audit checklist see the [pre-audit document checklist (Chinese)](/zh/templates/audit-checklist).

---

## 17. Checklist

Filter by your role. Ticks are saved only in this browser.

<ClientOnly><ExitChecklist lang="en" store-key="scdd-env-en" :items="envItems('en')" :phases="ENV_PHASES.en" :roles="ENV_ROLES.en" /></ClientOnly>

---

## Appendix Key resources

Core authoritative sources, grouped by topic. All are free and public unless noted.

### A.1 Laws and regulators

|Body|Website|Use|
|-|-|-|
|China Ministry of Ecology and Environment (MEE)|mee.gov.cn|Policies, laws, standards, discharge permit platform|
|National Pollutant Discharge Permit Platform|permit.mee.gov.cn|Look up company discharge permits|
|National carbon market|ets.mee.gov.cn|Carbon emission allowance management|
|EU EUR-Lex|eur-lex.europa.eu|Full text of EU law|
|ECHA (European Chemicals Agency)|echa.europa.eu|REACH SVHC, RoHS substance lists|
|US EPA|epa.gov|US federal environmental regulations|
|California OEHHA|p65warnings.ca.gov|Prop 65 substance list|

### A.2 Standards and certification frameworks

|Framework/standard|Website|Use|
|-|-|-|
|StandardsMap (ITC)|standardsmap.org|Database comparing 300+ sustainability standards (recommended first stop)|
|ISO|iso.org|Full texts of ISO 14001, ISO 14064, ISO 14067, **ISO 14068** (carbon neutrality), etc.|
|GHG Protocol|ghgprotocol.org|Scope 1/2/3 accounting standards and tools (free)|
|SBTi|sciencebasedtargets.org|Database of approved company targets|
|CDP|cdp.net|Company CDP scores and disclosures|
|EFRAG|efrag.org|ESRS European Sustainability Reporting Standards|
|TNFD|tnfd.global|Taskforce on Nature-related Financial Disclosures framework|
|Worldly (formerly Higg Co)|worldly.io|Higg FEM and apparel industry tools|
|amfori BEPI|amfori.org|Retail supply chain environmental performance initiative|
|RSPO|rspo.org|Sustainable palm oil certification|
|FSC|fsc.org|Forest Stewardship Council CoC certification|
|MSC/ASC|msc.org / asc-aqua.org|Sustainable fisheries / aquaculture certification|
|IRMA|responsiblemining.net|Initiative for Responsible Mining Assurance|
|GlobalG.A.P.|globalgap.org|Good agricultural practice certification|
|ZDHC|roadmaptozero.com|Textile chemical management|
|**SCS Global Services**|scsglobalservices.com|Third-party certifier for recycled content, zero waste (UL 2799), carbon neutrality, responsibly sourced wood (UL 2809), etc.|
|**UL Solutions**|ul.com/environment|Sustainability certifications such as UL 2799 (zero waste to landfill), UL 2809 (responsible wood and paper sourcing)|

### A.3 Data and monitoring tools

|Tool|Website|Use|
|-|-|-|
|WRI Aqueduct|wri.org/aqueduct|Global water risk maps|
|Global Forest Watch|globalforestwatch.org|Near real-time forest monitoring|
|Google Earth Engine|earthengine.google.com|Satellite image analysis platform|
|IBAT|ibat-alliance.org|Biodiversity data (paid)|
|Key Biodiversity Areas|keybiodiversityareas.org|Global KBA database|
|ESA Copernicus|copernicus.eu|Free satellite data (Sentinel series)|
|UNEP-WCMC Protected Planet|protectedplanet.net|Global protected areas database|
|OpenSanctions|opensanctions.org|Sanctions list data (open API)|
|IPE Blue Map (Institute of Public and Environmental Affairs)|ipe.org.cn / Blue Map app|Environmental violation records of Chinese factories, discharge permit compliance, real-time air and water quality data; an essential tool for supplier desk reviews|

### A.4 Industry bodies and initiatives

|Organisation|Website|Use|
|-|-|-|
|RBA (Responsible Business Alliance)|responsiblebusiness.org|Electronics/technology supply chain audit standard|
|RMI (Responsible Minerals Initiative)|responsiblemineralsinitiative.org|CMRT/RMAP smelter database|
|Rainforest Alliance|rainforest-alliance.org|Sustainable agriculture and forestry certification|
|Better Cotton Initiative|bettercotton.org|BCI cotton standard|
|Textile Exchange|textileexchange.org|GRS/OCS/RCS and other fibre certifications|
|Cascale (formerly Sustainable Apparel Coalition, SAC)|cascale.org|Developer of the Higg Index|
|WBCSD|wbcsd.org|Co-founder of the GHG Protocol; corporate sustainability guidance|
|UN Global Compact|unglobalcompact.org|Ten Principles; business action on the SDGs|
|CRAFT Code|craftmines.org|Compliance framework for artisanal mining|
|Artisanal Gold Council|artisanalgold.org|ASM gold supply chains|



— End of guide —

This guide is based on public information available up to early 2026 and was updated in 2026. Legal texts, certification standards and database links may change at any time; always check the latest version on each organisation's official website.

---

## Use AI to generate tailored environmental compliance documents

::: tip 🤖 AI prompt quick start
Paste the prompts below into Claude, ChatGPT or another AI to get a quick first draft of environmental compliance documents.

**Generate an environmental compliance SAQ:**

```
You are an environmental compliance audit expert. Please create an environmental self-assessment questionnaire for a \[industry] factory,
covering: energy and greenhouse gases (Scope 1/2), water management, wastewater discharge (with reference to Chinese discharge standards and the ZDHC MRSL),
solid / hazardous waste disposal, chemical management (REACH/SVHC), EUDR (if applicable).
For each question include: applicable law/standard, required evidence, 0-1-2 scoring criteria. Output: Markdown table, in English.
```

**Generate an environmental policy:**

```
Please draft an environmental and climate policy for a \[industry] company, including:
GHG reduction commitments (citing the ISO 14068-1 carbon neutrality standard), water targets, zero-waste direction (with reference to UL 2799),
responsible raw material sourcing (FSC/PEFC/EUDR), and clauses passing requirements on to suppliers.
The policy must have measurable targets, with a base year and target year. Output: structured policy document, in English.
```

**Generate a pre-audit document list (environment):**

```
Please create a pre-audit document request list for an ISO 14001 environmental management system audit,
organised by these categories: system documents, energy records, emissions data, wastewater test reports, hazardous waste transfer manifests,
emergency plans. For each item state: period covered, acceptable formats, importance level (required/recommended).
```

📖 Full prompt library and advanced tips → [Use AI to generate tailored compliance documents](/en/ai-prompts)
:::
