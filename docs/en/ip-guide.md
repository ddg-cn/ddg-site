---
title: IP Protection and Anti-Counterfeiting Audit Guide
description: "Practical guide to intellectual property protection in supply chains: requirements, Chinese law, audit methods, red flags and common corrective actions for trademarks and licensing, patents and trade secrets, contracts, anti-counterfeiting, customs recordal, online channels and supplier assessment"
outline: [2, 3]
---

<script setup>
import ExitChecklist from '../components/ExitChecklist.vue'
import { IP_PHASES, IP_ROLES, ipItems } from '../components/ip/checklist.js'
</script>

# IP Protection and Anti-Counterfeiting Audit Guide

**Keep designs from leaking, keep moulds from being misused, keep fakes off the market: what the requirements are, what the law says, what audits check, and how to fix problems.**

*November 2026 edition. For: legal, IP, sourcing and compliance staff at brands and buyers; managers at contract manufacturers and suppliers; and IP auditors.*

::: tip How to use this guide
- **Short on time?** Read "Key points" and the topic map below, then go to the topics you care about.
- **A brand protecting itself?** Chapters 3, 5, 7 and 8: registration, contracts, customs recordal, online monitoring.
- **Handing drawings, moulds or formulas to a supplier?** Chapters 4–5.
- **A factory facing a customer IP audit?** The "Factory self-check" at the end of each chapter, then Chapter 10.
- **An auditor?** "How auditors check" in each chapter, plus Chapters 9, 10 and 12.
:::

---

## Key points

1. **IP is territorial.** Trademarks and patents are protected only where they are registered. If you have not registered in China, it is hard to stop squatting and counterfeiting in China.
2. **Most leaks happen inside the supply chain.** Overruns, leftover materials and rejects leaking out, misused moulds, and staff taking drawings are more common than outside copying.
3. **The contract decides ownership.** In OEM/ODM work, if the contract does not say who owns designs, moulds and improvements, disputes follow easily.
4. **Customs recordal is one of the cheapest protections.** Trademarks recorded with China Customs can be stopped at export.
5. **Online monitoring needs a fixed process.** Detect, collect evidence, file complaints, follow up, and keep records at every step.
6. **The numbers must match.** Checking order quantity, material use, label issue and shipments against each other is the fastest way to find overruns.

### Topic map

| Topic | Chapter | Most common finding | Severity |
|-|-|-|-|
| Trademarks, licensing and grey market | 3 | Not registered in the country of production; brand label issue not recorded | High |
| Patents, trade secrets and technical documents | 4 | Drawings not classified; staff have not signed NDAs; moulds not registered | High |
| Contract protection | 5 | Ownership clauses missing; subcontracting not prohibited | Medium–High |
| Anti-counterfeiting technology and traceability | 6 | Supply of anti-counterfeiting labels out of control | Medium |
| Customs recordal and cross-border enforcement | 7 | Not recorded with customs | Medium |
| Online channels and e-commerce platforms | 8 | No monitoring; complaints not recorded | Medium |
| Supplier risk assessment | 9 | Overruns; rejects not destroyed | High |

---

## 1. IP and anti-counterfeiting: what and why

**Key points**
- IP risk in the supply chain has two sides: your own IP being leaked or copied, and you (or your supplier) infringing someone else's IP.
- The most common entry points for counterfeits are overruns at authorised factories, unauthorised channels and e-commerce platforms, not only "underground factories".
- Counterfeit auto parts, medicines, medical devices, battery chargers, aircraft parts, food and farm inputs directly cause physical harm.
- If nothing is done, brands lose revenue and reputation; factories can lose orders and face administrative penalties, civil damages and even criminal liability.

This guide covers how, in sourcing and supplier management, to establish IP ownership, prevent leaks, detect counterfeits, and deal with problems lawfully when they happen.

### 1.1 Types of IP assets and supply chain risks

Brands can usually control the finished product, but find it hard to control how drawings, moulds, formulas and trademarks are used at the stages in between. The table below matches common IP types with their typical supply chain risks.

| IP type | What it protects | How you get it | Typical supply chain risk |
|-|-|-|-|
| Trademark | Signs of origin (logos, names, packaging and trade dress) | China uses a registration system; protected after registration | Contract factory applies the brand without authorisation or makes overruns; distributors divert goods, grey market; copycat e-commerce shops |
| Invention patent / utility model | Technical solutions, product structure | Apply and be granted; invention 20 years, utility model 10 years | Tier-2 suppliers use infringing processes; contract factory leaks patented designs to third parties |
| Design patent | Product shape, pattern, colour combination | Apply and be granted; 15 years (applications after 1 June 2021) | Copies use a "similar look" to get around it; ODM open-tooling designs infringe others' design patents |
| Copyright | Artwork, packaging design, manuals, software, CAD drawings | Arises when the work is created; voluntary registration available | Factory copies design files; unclear ownership of ODM designs |
| Trade secret | Formulas, process parameters, customer lists, cost data | Not public + commercial value + confidentiality measures taken | Staff take materials when changing jobs; the same factory makes products for competing brands |
| Geographical indication | Link between origin and quality (tea, wine and spirits, food, etc.) | Registered as a collective/certification mark or under product protection | Fake origin, ingredient substitution |

::: tip
A trade secret is protected by law only if "corresponding confidentiality measures" were taken. Without NDAs, tiered access and document control, it is often hard to assert your rights once something goes wrong.
:::

### 1.2 How counterfeit supply chains work

Counterfeits reach the market mainly by four routes:

| Route | How it works | Common categories | How hard to detect |
|-|-|-|-|
| Overrun | An authorised factory makes more than ordered, with the same materials and moulds | Apparel, footwear, consumer electronics | Very high: looks the same as genuine |
| Grey market / diversion | Genuine goods sold through unauthorised channels or across regions | Luxury goods, auto parts, medicines, cosmetics | Medium: goods are genuine, the channel breaks the rules |
| Knockoff | Copies the look, packaging and font; name differs by "one letter" | Fast-moving consumer goods, cosmetics, household goods | Fairly low: careful comparison reveals it |
| Counterfeit | Fully copies the trademark, packaging and anti-counterfeiting marks, and is mixed into genuine channels | Medicines, auto parts, aviation materials, food | Highest: may pass routine sampling |

Auditors should also watch for two variants inside the supply chain:

- **Returns/scrap flowing back**: rejects, returns and branded packaging that should have been destroyed are sold.
- **Label leakage**: extra trademark labels printed by printers, hang-tag makers and packaging makers go to counterfeiters.

These factors make a category easier to counterfeit: a high brand premium; marks that are easy to recognise and copy; supply chains with many tiers spread across areas with weak enforcement; a high share of e-commerce sales and low listing costs.

### 1.3 Why it matters

| For whom | Impact |
|-|-|
| Consumers | Counterfeit brake pads, airbags, medicines, chargers, aircraft fasteners and food can injure or kill |
| Brands/buyers | Lost revenue and damaged pricing; quality complaints and recall costs; product liability and regulatory investigations; failed audits by customers or downstream brands |
| Factories/suppliers | Business terminated and claims by the brand; administrative penalties and civil damages for trademark infringement; criminal liability for managers in serious cases; goods detained by customs |
| Platforms/distributors | Joint liability if infringing listings are not handled in time; damage to platform reputation |

Research by international bodies (OECD and EUIPO) has for years estimated trade in counterfeit and pirated goods at around 2.5% of world trade (check the latest report for data year and method). For a company, what matters more is whether its category is high risk, and whether its chain of evidence will stand up in enforcement and litigation.

### 1.4 If nothing is done

- **Brands**: drawings and moulds are scattered across many factories and ownership cannot be proved; without customs recordal, nobody stops infringing goods at export; copycat listings online keep growing; when a safety incident happens it is hard to tell genuine from fake, and the brand carries liability it should not.
- **Factories**: they take orders bearing someone else's trademark or patented design (including "customer-supplied labels"), and if caught, the factory as producer is usually first in line; staff leave with customer materials, and the former customer pursues the factory for breach of contract or trade secret infringement.
- **Both sides**: without written agreement on who owns moulds, designs and improvements, disputes arise easily when the relationship ends, affecting exit and production transfer (see the [Responsible Exit Guide](/en/exit-guide)).

## 2. Laws and rules

**Key points**
- Core Chinese laws: Trademark Law (《商标法》), Patent Law (《专利法》), Copyright Law (《著作权法》), Anti-Unfair Competition Law (《反不正当竞争法》) (trade secrets), Criminal Law (《刑法》), E-Commerce Law (《电子商务法》), and Regulations on Customs Protection of Intellectual Property Rights (《知识产权海关保护条例》).
- Punitive damages now apply to trademark, patent and trade secret infringement (for wilful infringement in serious cases, 1 to 5 times the base amount).
- Producers, sellers, those who help, and platforms can all be liable. "We made it as the customer asked" is not automatically a defence.
- Goods exported to the US and EU must also meet local rules; both EU and US customs can detain infringing goods.

### 2.1 Chinese laws at a glance

| Law/regulation | What it covers | Key rules | What it means for the supply chain |
|-|-|-|-|
| Trademark Law (2019 amendment) | Use and infringement of registered trademarks | Art. 57 lists infringing acts, including using an identical/similar mark on identical/similar goods without permission, selling infringing goods, forging or making without authorisation another's registered trademark labels, and facilitating infringement; Art. 63: malicious infringement in serious cases 1–5 times damages, statutory damages up to 5 million yuan where hard to determine; Art. 60: administrative penalties | Contract labelling, packaging printing, warehousing and logistics can all fall under infringing acts |
| Patent Law (2020 amendment, in force 1 June 2021) | Inventions, utility models, designs | Art. 71: wilful infringement in serious cases 1–5 times damages, statutory damages 30,000–5 million yuan; design patent term 15 years | Check before sourcing whether the product infringes others' patents; ODM open-tooling risk |
| Copyright Law (2020 amendment) | Artwork, manuals, software, drawings | Works protected automatically; punitive damages and statutory damages up to 5 million yuan introduced | Copying of packaging, prints and manuals; ownership of design files |
| Anti-Unfair Competition Law | Trade secrets, confusion | 2019 amendment Art. 9 defines trade secret infringement (acquiring, disclosing, using, allowing others to use); Art. 17 sets 1–5 times damages for malicious infringement and statutory damages up to 5 million yuan; revised again in 2025, article numbers may have changed (to verify) | Protection of formulas, processes and customer lists depends on confidentiality measures being in place |
| Criminal Law Arts. 213–220 (amended by Criminal Law Amendment (XI) (《刑法修正案（十一）》), in force 1 March 2021) | IP crimes | Crimes of counterfeiting registered trademarks, selling goods bearing counterfeit registered trademarks, illegally making/selling illegally made registered trademark labels, counterfeiting patents, copyright infringement, trade secret infringement, etc.; counterfeiting registered trademarks punishable by up to 10 years' imprisonment; for crimes by an entity, the entity and the responsible persons are both punished | Factory managers, sellers and label printers can all face criminal liability |
| E-Commerce Law (in force 1 January 2019) | E-commerce platforms and merchants on them | Arts. 41–45: notice-and-takedown rules; a platform that knows or should know of infringement and does not take necessary measures is jointly liable with the infringer | Legal basis for online complaints and takedowns |
| Regulations on Customs Protection of IPR | Border protection at import and export | Right holders can record with the General Administration of Customs (valid 10 years, renewable); customs can detain suspected infringing goods on its own initiative or on application; detention on application requires a security | China also inspects exports; a key tool for stopping counterfeit exports |

::: warning
Fines, damages caps and article numbers change when laws are amended. Check the current text before citing; items marked (to verify) in this table especially need confirming.
:::

### 2.2 International and major market rules

| Rule | Scope | Core content | What suppliers need to know |
|-|-|-|-|
| TRIPS Agreement (WTO) | All WTO members | Sets minimum standards for IP protection, border measures, and criminal procedures for commercial-scale counterfeiting | Common basis for customs and criminal enforcement in every country |
| US Lanham Act (federal trademark law) | US market | Statutory damages for counterfeit marks up to USD 2 million per mark per type of goods (wilful); injunctions and seizure available | Branded products exported to the US need a confirmed chain of authorisation |
| US DTSA (Defend Trade Secrets Act 2016) | US federal | Injunctions, damages, and in certain cases ex parte civil seizure | Risk point when moving processes or people between China and the US |
| US Section 337 (ITC investigation) | Products imported into the US | Exclusion orders can bar infringing products from entry | One patent dispute can keep a whole product category out of the US |
| EU Trade Mark Regulation (EUTMR) and customs regulation (Regulation (EU) No 608/2013) | 27 EU countries | One registration covers the whole EU; customs can detain on right holder application; measures can also apply to goods in transit | Goods transhipped via the EU can also be detained |
| EU Trade Secrets Directive (2016/943) | EU | Harmonised trade secret definition and civil remedies | Like Chinese law, requires reasonable confidentiality measures |

What all jurisdictions share: the right holder must first obtain and record its rights; wilful infringement is treated more harshly; customs is the main gate for stopping counterfeits. Differences are mainly in how damages are calculated and in procedure. For actual enforcement, consult a local lawyer.

### 2.3 Who is liable

| Party | Possible liability | Common situations | Main basis |
|-|-|-|-|
| Brand / trademark owner | Enforces as right holder; if its own product infringes others' rights, it is also liable | Launching without a patent search; not controlling the chain of authorisation | Trademark Law, Patent Law |
| Contract factory / producer | Stop infringing, pay damages, administrative penalties; criminal liability in serious cases | Overruns, labelling without authorisation, producing with "customer-supplied labels", using others' patented designs | Trademark Law Art. 57, Criminal Law Art. 213 |
| Label/packaging supplier | Infringement or criminal liability | Printing or over-printing trademark labels, hang tags or packaging without authorisation | Trademark Law Art. 57, Criminal Law Art. 215 |
| Distributor/seller | Stop selling, pay damages; exempt from damages if it can prove a lawful source and did not know | Buying from unauthorised channels | Trademark Law Art. 64, Criminal Law Art. 214 |
| Logistics, warehousing and other helpers | Infringement if they knowingly facilitate it | Storing or transporting goods while knowing they are fake | Trademark Law Art. 57 item (6) |
| E-commerce platform | Jointly liable for the additional harm if it does not take necessary measures promptly after notice; jointly liable if it knows or should know and does nothing | Not taking down after a complaint | E-Commerce Law Arts. 42, 45 |
| Buyer/importer | Infringing imports can be detained by customs; buying and reselling for profit is also infringement | Buying cheap "original order" goods and leftover stock | Regulations on Customs Protection of IPR; law of the importing country |

::: tip A reminder for factories
When you receive a branded order, first ask the customer for the trademark registration certificate and chain-of-authorisation documents, and keep them on file. "We didn't know it was fake" can reduce civil liability only at the selling stage and only with proof of a lawful source; it usually does not work for producers.
:::

For more audit practice see the later chapters of this guide; for terms see the [glossary](/en/glossary).


## 3. Trademarks, licensing and grey market

**Key points**
- Register first, then work with suppliers: complete trademark registration in the factory country and the sales countries before giving orders and artwork to suppliers.
- A supplier applying the brand's trademark must have written authorisation that states scope, bans sub-licensing, requires quantity reconciliation and requires destruction after termination.
- Overruns are one of the main sources of fakes and grey market goods. The audit focus is that "raw materials – finished goods – shipments" all match.
- Grey market goods are genuine. Manage them through channel contracts and product differentiation; do not simply treat them as fakes.
- Online brand monitoring is covered in Chapter 8; this chapter covers controls inside the supply chain only.

### 3.1 What the requirements are

What buyers and brands commonly expect from suppliers:

- Use the trademark only within the authorised scope: no overruns, no passing to subcontractors, no selling branded products on your own.
- Brand-specific moulds, labels and packaging are managed separately and traceable; rejects and leftover stock are handled as the brand instructs.
- Cooperate with the brand's quantity reconciliation and audits.

Registration rules differ by jurisdiction, which affects the order of registration:

| Jurisdiction | Registration route | Points to note |
|-|-|-|
| China | Apply directly to the China National Intellectual Property Administration (CNIPA), or designate China via the Madrid System | First to file; high squatting risk; register before looking for suppliers; company names and trademarks are two separate systems, protect both |
| EU | One EUIPO application covers all member states | A prior right in one country can block the whole application; for high-risk countries, file separately as well |
| US | USPTO; based on use in commerce | Evidence of use must be filed |
| Southeast Asia (Vietnam, Thailand, Indonesia, Malaysia, etc.) | Separate application in each country | Key countries for production shifts; give priority to registering in the countries of tier-1 suppliers |
| Madrid System | One application via WIPO designating several countries | If the base application is cancelled within 5 years, the international registration is affected too ("central attack"); for important markets, also file national applications |

Class coverage: core product classes must be registered; related classes and Class 35 (online retail and other services) are recommended as defensive registrations; also register the main domain names matching the trademark.

### 3.2 What Chinese law says

| Matter | Legal basis | Key points |
|-|-|-|
| Rights by registration, first to file | Trademark Law | Unregistered marks get very weak protection in China; registering first is the first line of defence |
| Squatting by agents or partners | Trademark Law Art. 15 | Opposition or invalidation is possible against squatting by an agent, representative, or a party that knew the mark through a contract or business dealings; keep evidence of the business relationship |
| Trademark licensing | Trademark Law Art. 43 | The licensor should supervise the quality of the licensee's goods; licences should be recorded with the Trademark Office, and an unrecorded licence cannot be asserted against a bona fide third party |
| Infringing acts | Trademark Law Art. 57 | Includes using an identical or similar mark on identical or similar goods without permission, forging or making without authorisation another's registered trademark labels, etc. |
| Customs protection | Regulations on Customs Protection of IPR | Trademarks can be recorded with the General Administration of Customs; infringing goods can also be seized at export |
| OEM manufacturing for export | Court cases | Whether OEM production that is fully exported and not sold in China is infringement is decided case by case; in recent years courts tend to look at actual use and likelihood of confusion together (to verify) |

::: warning Note
When a factory takes an OEM order from an overseas customer, it should ask for the customer's trademark registration certificate or chain of authorisation in the destination country. If the mark belongs to someone else in China, OEM exports may still be seized or sued.
:::

### 3.3 How auditors check

**Documents**

| Document | Period | Cross-check |
|-|-|-|
| Trademark licence agreement or trademark clauses in the purchase contract | Current valid version | Does the licensed scope cover the products actually made and how the mark is used? |
| Customer trademark registration certificate or chain of authorisation (when the factory accepts orders) | Once per brand | Do the registered classes and territory cover the product and destination country? |
| Orders, raw material purchase records, daily production reports, shipping documents | 2–3 orders sampled from the last 6–12 months | Calculate theoretical output = material input ÷ unit consumption × (1 − reasonable loss rate), and compare with order and shipment quantities |
| Issue and stock ledgers for brand labels, hang tags and packaging | Same as above | Quantity issued ≈ quantity shipped + recorded scrap |
| Records of handling and destroying rejects and leftover stock | Last 12 months | Are there destruction photos or videos, witnessed by a third party or the customer? |
| List of brand-specific moulds | Current | Do mould numbers, locations and usage records match orders? |
| Subcontractor list | Current | Are there undisclosed subcontractors handling branded products? |

**On site**
- Finished goods and reject warehouses: are there more branded finished goods than open orders need? Are there branded products with no order number?
- Label and printed-material store: is it locked and managed by named staff? Are leftovers recorded?
- Mould room: are brand moulds marked and stored separately? Are there records of use outside order periods?
- Scrap area: are branded rejects de-labelled or destroyed before disposal?

**Interviews**
- Warehouse keeper: how are issue, return and scrap of labels and packaging recorded?
- Production supervisor: where do surplus products go after an order is completed? Who decides?
- Sales lead: have other customers or traders asked about the same style?
- Brand's sourcing staff (buyer side): has the licence agreement been signed and recorded? When was the last quantity reconciliation?

### 3.4 Grey market: sources and controls

The grey market (parallel imports) is genuine goods moving through unauthorised channels. It is not counterfeiting, but it damages regional pricing and after-sales systems and gives cover to fakes.

| Source | Mechanism | Controls |
|-|-|-|
| Regional price arbitrage | Traders buy in low-price markets and resell in high-price markets | Region-specific packaging or models; distribution contracts state authorised sales territories |
| Distributor over-buying | After getting volume discounts, surplus stock is dumped cheaply | Distribution agreements set purchase minimums and maximums and clear consequences for breach |
| Factory overruns | Production beyond the order flows into unauthorised channels | Quantity reconciliation, label and mould control, raw material management (see 3.3) |
| Resale of returns | Returned goods repackaged and sold as new | Marking of returns; authorised rework process |
| Near-expiry goods | Products close to expiry flow cheaply into unauthorised channels (food, cosmetics, medicines) | Tracking serial numbers and expiry dates; regular channel checks |

When you find suspicious products on the market, first trace the batch or serial number to the specific factory and order, then decide whether it is an overrun, distributor diversion or a fake. The online detection and takedown process is in Chapter 8.

### 3.5 Red flags

- The factory refuses to provide reconciliation data on raw material purchases and shipments, or can only "explain verbally".
- Stock of branded labels and packaging far exceeds what open orders need, with no issue records.
- The finished goods warehouse holds products with brand marks but no order number.
- Rejects and leftover stock "were already sold to a recycler", with no evidence of de-labelling or destruction.
- The factory or its related parties have applied in China or elsewhere for trademarks or domain names similar to the customer's.
- Products appear on the market with the same batch numbers as genuine goods at clearly lower prices.

### 3.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the fix works |
|-|-|-|-|
| No written trademark authorisation, only purchase orders | No legal involvement at the start of the relationship | Sign a trademark licence agreement or add trademark clauses to the framework contract | Signed agreement; where needed, Trademark Office licence recordal receipt |
| No ledger for issuing labels and packaging | Warehouse manages only raw materials and does not treat printed items as controlled materials | Set up a controlled-materials ledger, named custodian, issue and return by order | 3 consecutive months of ledgers; spot-count results match the ledger |
| Branded rejects sold directly to recyclers | No disposal rule; convenience | Set a de-labelling and destruction procedure, witnessed by the customer or photographed | Destruction records, photos/videos, customer confirmation |
| Quantity reconciliation gap beyond reasonable loss | Loss rate not defined; overruns possible | Agree a standard loss rate with the customer; do a material balance per order; explain gaps in writing | Material balance sheets for later orders, gaps within the agreed range |
| Undisclosed subcontractor handling branded products | Ad hoc outsourcing when capacity is short | Subcontracting needs prior written approval, and subcontractors are brought into the authorisation and audit scope | Customer approval records; subcontractor audit reports |
| Brand moulds mixed with general moulds | Mould management does not separate customers | Number moulds, mark them with the customer, store separately, log use | Mould list, photos, usage records |

### 3.7 Factory self-check

- [ ] Every OEM customer has given written authorisation whose scope covers the actual products and uses.
- [ ] Before accepting orders, the customer's trademark registration or chain of authorisation in the destination country has been checked.
- [ ] Labels, hang tags and packaging are controlled materials, with issue, return and scrap all recorded.
- [ ] A material balance of raw materials – finished goods – shipments can be done for every order.
- [ ] Branded rejects and leftover stock have de-labelling or destruction records, confirmed by the customer.
- [ ] Brand moulds are marked separately, stored separately and their use is logged.
- [ ] Subcontracting has the customer's prior written consent.
- [ ] Neither the company nor its related parties have applied for trademarks or domain names similar to the customer's.

## 4. Patents, trade secrets and technical documents

**Key points**
- Patents are protected because they are disclosed; trade secrets are protected because they are kept secret. They are managed differently in the supply chain.
- Whether a trade secret is protected depends on whether the right holder took "corresponding confidentiality measures". The audit checks whether those measures are actually in place.
- Classify technical documents by confidentiality level and disclose as little as possible on a "need to know" basis.
- Leaks most often happen when staff leave, through subcontracting, shared systems and visitor tours.
- Access logs and document transfer records are both a control and key evidence in a dispute.

### 4.1 What the requirements are

The international consensus on trade secrets (e.g. TRIPS Art. 39): the information is not publicly known, has commercial value because it is secret, and the right holder has taken reasonable confidentiality measures. Buyers usually expect suppliers to:

- Sign an NDA, and make each employee who has access to the information personally bound by confidentiality.
- Give technical documents only to those who need them; do not forward, subcontract or share them across customers.
- Return or destroy materials when the relationship ends, and confirm in writing.
- Not apply for patents on their own for technology provided by the buyer or results created during the relationship.

How patent types are used in the supply chain:

| Type | Term in China | Use in the supply chain |
|-|-|-|
| Invention patent | 20 years | Core technology, manufacturing methods; a method patent can bind a supplier's process even if the method cannot be seen in the final product |
| Utility model | 10 years | Improvements to structure and parts; faster examination, good for quick coverage |
| Design patent | 15 years | The most direct tool against close copies; apply early in the main manufacturing countries, covering several views |

### 4.2 What Chinese law says

| Matter | Legal basis | Key points |
|-|-|-|
| Definition of trade secret and infringing acts | Anti-Unfair Competition Law (Art. 9 in the 2019 amendment; article numbers may have changed after the 2025 revision, to verify) | Not publicly known, has commercial value, and the right holder has taken corresponding confidentiality measures; infringement includes acquiring by improper means, disclosing or using in breach of agreement, etc. |
| Burden of proof in civil trade secret cases | Anti-Unfair Competition Law 2019 amendment Art. 32 (current article number to verify) | Once the right holder gives prima facie evidence of confidentiality measures and reasonably shows infringement, part of the burden of proof shifts to the defendant |
| Criminal liability | Criminal Law Art. 219 | Trade secret infringement in serious cases is a crime |
| Service inventions | Patent Law Art. 6 | For inventions made in performing the employer's tasks or mainly using the employer's materials and technical resources, the right to apply belongs to the employer |
| Joint and commissioned inventions | Patent Law Art. 8 | For inventions made jointly or on commission, unless otherwise agreed, the right to apply belongs to the entity or person that made or jointly made it — without an agreement it may belong to the supplier |
| Technology contracts | Civil Code (《民法典》) Book of Contracts, Chapter 20 (Technology Contracts) | Commissioned development, joint development, transfer and licensing of technical secrets, etc.; ownership of results and later improvements can be agreed |
| Non-compete | Labour Contract Law (《劳动合同法》) Arts. 23, 24 | Limited to senior managers, senior technical staff and others with confidentiality duties; no more than two years; financial compensation must be paid |

### 4.3 How auditors check

**Documents**

| Document | Period | Cross-check |
|-|-|-|
| NDA with the buyer, confidentiality section of the framework contract | Current | Are definitions, term, and return/destruction clauses complete? |
| Employee NDAs and non-compete agreements | Sample roles with access to customer technical materials | Does the list match the people who actually access materials? Is non-compete compensation paid? |
| Records of receiving, sending and borrowing technical documents | Last 12 months | Is the confidentiality level recorded on receipt? Are borrowers on the authorised list? |
| System access rights list and access logs | Current rights; logs for the last 3–6 months | Are leavers' accounts closed promptly? Any unusual bulk downloads? |
| Handover records for leavers | Technical staff who left in the last 12 months | Did they return materials and equipment? Were they reminded of confidentiality duties? |
| Visitor log and photography rules | Last 3 months | Did visitors sign confidentiality undertakings? Are there escort records? |
| List of patent applications | During the relationship | Any patents related to the customer's products applied for in the name of the factory or related parties? |

**On site and in systems**
- R&D, engineering and sample rooms: are drawings and samples locked? Do they carry customer and confidentiality marks?
- Computers and shared drives: are different customers' project folders separated by access rights? Are USB drives, personal cloud storage and instant-messaging transfers controlled?
- Printing and copying: is printing of classified documents restricted? Is waste paper shredded?
- Workshop: are no-photography signs posted? When different customers' products run on the same line, are samples and drawings mixed up?

**Interviews**
- Engineers: which customers' drawings can you see? Is your access removed when you leave a project?
- IT lead: what happens to an account on the day an employee leaves? Are there download volume alerts?
- HR: which roles have signed non-competes? Is compensation paid monthly?
- Sales lead: have customer drawings been passed to subcontractors? How are they sent?

### 4.4 Classifying and disclosing technical documents

| Level | Typical content | Principle for disclosure to suppliers | Transfer and storage |
|-|-|-|-|
| Top secret | Core formulas, key algorithms, core process parameters | In principle not disclosed; if disclosure is truly needed, only to a few approved partners | Encrypted transfer; no printing or copying; watermarks; access logs kept long term |
| Confidential | Design drawings with tolerances, detailed process flows, test methods | Only to the supplier making that order and the specific team | Virtual data room or controlled platform; downloads need approval; no screenshots |
| Secret | Product specifications, bills of materials, packaging specifications | Tier-1 suppliers; tier-2 suppliers get only the parts related to their materials | PDF with confidentiality marking; no forwarding |
| Internal | General business information, quality standards, certification requirements | Any relevant supplier, told that it is confidential | Normal email or ERP; marked "Internal – do not share" |

When a factory receives customer materials, it should keep the customer's level, or re-register them under its own classification. Do not treat everything as ordinary documents.

### 4.5 Main leak routes and controls

| Leak route | Typical scenario | Controls |
|-|-|-|
| Staff leaving | Technical staff join a competitor with files or with processes in their heads | NDAs, non-competes for key roles; monitoring of access before departure; handover and exit interview |
| Shared systems | A supplier stores several competing customers' materials in one system | Separate project spaces by customer; regular access reviews |
| Subcontracting | A subcontractor gets drawings it should not see | Contract bans subcontracting without approval; give subcontractors the minimum materials needed |
| Reverse engineering | Parameters worked out by taking the product apart | Keep key processes out of the product; split work across suppliers so no one holds everything |
| Cyber intrusion | Supplier systems are attacked and materials leak | Encrypted transfer; controlled platforms; access logs (for cybersecurity requirements see the [Supply Chain Security, Cyber and Data Compliance Audit Guide](/en/security-guide)) |
| Visitors and audits | Photos and notes taken during visits | Visitors sign confidentiality undertakings in advance; escort at all times; mark no-photo areas |

::: tip Logs are evidence
Heavy access to and downloads of core files shortly before leaving is the most common leak signal. Set automatic alerts, and keep logs long enough to prove "confidentiality measures were taken" and to trace actions if a dispute arises.
:::

### 4.6 Red flags

- Different customers' drawings are on the same shared drive and every engineer can access them.
- Leavers' accounts can still log in weeks later.
- Employee NDAs exist only as templates without signatures; or non-competes were signed but compensation was never paid.
- The factory or a related company applied during the relationship for patents closely related to the customer's products.
- Customer drawings are sent to subcontractors by personal email or personal WeChat.
- The factory volunteers to show the buyer "new styles other brands are working on".

### 4.7 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the fix works |
|-|-|-|-|
| Staff with access to customer materials have not signed personal NDAs | Only a company-level NDA was signed with the customer | Have staff sign by role; new staff sign on joining | List of signatories matches the authorised list |
| Shared drive not separated by customer | IT sets rights by department, not by project | Create folders and permission groups by customer and project; review quarterly | Screenshots of access lists; review records |
| Leavers' accounts not closed in time | No process link between HR and IT | Add an IT account-closing step to the leaving process, done the same day | Account closing times for leavers in the last 3 months |
| No register of technical materials received and sent | Materials sent straight to personal email | Set up a single receiving channel and register, marking confidentiality levels | Register; sampled files match the register |
| Materials not returned or destroyed after the relationship ended | Not in the contract or nobody followed up | Create a close-out checklist; return and destroy item by item and confirm in writing | Destruction confirmation; system deletion records |
| Non-compete compensation not paid | Unaware of the legal requirement | Pay under the Labour Contract Law or lawfully release the non-compete | Compensation payment records |

### 4.8 Factory self-check

- [ ] Each customer's NDA is in force, and personal employee NDAs cover everyone with access.
- [ ] Customer technical materials have receipt/sending records and confidentiality marks.
- [ ] Electronic files are separated by customer access rights, reviewed at least quarterly.
- [ ] On the day someone leaves, accounts are closed, materials and equipment are collected, and they are reminded of confidentiality duties.
- [ ] Subcontractors get only necessary materials, with the customer's consent.
- [ ] Visitors sign confidentiality undertakings, are escorted at all times, and photography is banned in sensitive areas.
- [ ] No patents on customer-related technology have been applied for in the name of the company or related parties during the relationship.
- [ ] After the relationship ends, materials have been returned or destroyed, with written confirmation.


## 5. Contract protection (including IP ownership in OEM/ODM)

**Key points**
- The contract is the basis for on-site audits and for holding the supplier liable later. Without an audit-rights clause, there is no clear basis for on-site checks.
- The contract set usually has three layers: the IP section of the master agreement, a non-disclosure agreement, and an IP or trademark licence agreement.
- The most common problem is "who owns results created during the cooperation". This must be written clearly in the contract. Otherwise, under the default legal rules, ownership may go to the supplier.
- In the ODM model, separate the supplier's "common platform" from the brand's "custom layer".
- Liability for breach must be enforceable: the agreed liquidated damages, jurisdiction and dispute resolution method must be realistic.

### 5.1 What is required

A supply chain IP contract set usually has three parts. They have different functions and should not be merged into one document:

| Layer | Document | Main purpose |
|-|-|-|
| 1 | IP section of the master supply agreement (MSA) | Ownership, audit rights, liability for breach, dispute resolution |
| 2 | Non-disclosure agreement (NDA) | Scope of confidential information, term, return and destruction |
| 3 | Trademark licence agreement (TLA) or technology licence agreement | Scope of use of the trademark or technology, oversight, and post-termination obligations |

Core clauses in the master agreement:

| Clause | Core content | Why it matters |
|-|-|-|
| IP ownership | Inventions, improvements, custom designs and other results created while performing orders belong to the buyer, or are shared in agreed proportions | Stops the supplier claiming rights in custom development; especially important for OEM/ODM |
| Background and foreground IP | Each party keeps what it had before the cooperation (background); results created during the cooperation (foreground) are owned as agreed; the buyer gets a licence to the background IP it needs to use the custom product | Avoids being unable to keep producing or to change factory after the cooperation ends |
| Confidentiality | Stays in force during the contract and after termination; for trade secrets, the duty lasts until the information enters the public domain | The contractual basis for trade secret protection |
| No assignment, sub-licensing or subcontracting | No assignment or sub-licensing (including to affiliates) and no subcontracting without written consent | Stops the supplier getting around the restrictions through affiliates or subcontractors |
| No filing, no challenge | The supplier must not file patents or trademarks on the buyer's products, designs or technology, and must not seek invalidation of the buyer's rights | Prevents bad-faith filings and reverse claims based on "similar designs" |
| Audit rights | The buyer may carry out announced or unannounced audits of production records, material balance and confidentiality measures | The basis for on-site IP audits |
| Post-termination obligations | Stop using the trademark, return or destroy materials and branded stock, return moulds, and confirm in writing | Prevents production continuing after the cooperation ends |
| Liability for breach | Agree how liquidated damages are calculated, while keeping the right to claim actual losses and seek an injunction | Deterrence depends on the cost of breach |
| Jurisdiction and dispute resolution | Cross-border deals usually choose arbitration (e.g. CIETAC, HKIAC, ICC); consider enforcement of the award where the other party's assets are | Whether a judgment or award can be enforced matters more than which country's law is chosen |

### 5.2 What Chinese law says

| Matter | Legal basis | Key points |
|-|-|-|
| Commissioned and jointly completed inventions | Patent Law (《专利法》) Art. 8 | Without an agreement, the right to apply belongs to the party or parties that completed the invention |
| Service inventions | Patent Law Art. 6 | An invention by a supplier's employee first belongs to the supplier; for the buyer to get the rights, the supplier must then assign them |
| Commissioned and cooperative development | Civil Code (《民法典》), chapter on technology contracts | Parties can agree ownership of results, use, and sharing of later improvements |
| Invalid technology contracts | Civil Code Art. 850 | A technology contract that illegally monopolises technology or infringes others' technical results is invalid. Be careful with clauses that restrict the other party's later improvements (specific application to verify) |
| Adjustment of liquidated damages | Civil Code Art. 585 | Where agreed liquidated damages are excessively higher than the actual loss, a court or arbitral body may reduce them appropriately |
| Trademark licensing | Trademark Law (《商标法》) Art. 43 | The licensor supervises quality; the licence is recorded |
| Enforcement of foreign arbitral awards | New York Convention (《纽约公约》) | China is a member; foreign arbitral awards can be recognised and enforced in China |

::: warning High-multiple liquidated damages are not always useful
If liquidated damages are clearly too high, they may be reduced. A more practical approach is to state the calculation method clearly (for example, overrun quantity × unit price), and keep the right to claim actual losses and to seek an injunction (conduct preservation).
:::

### 5.3 How auditors check

**Documents**
- Master agreements, NDAs and licence agreements relevant to the audited party. Confirm they are current, signed and sealed, and that the signing party is the same as the actual producing entity.
- Check item by item against the core clauses in 5.1; record any missing clauses.
- For ODM or co-development projects: the development agreement, design review records and sample approval records. Check who proposed the design and who paid for it.
- Lists of both parties' patent and trademark applications (searchable in the CNIPA public database). Check for applications related to the cooperation products and who the applicant is.
- Subcontracting approval records; mould ownership list (who paid the mould fee, whose name is on the invoice).

**Interviews**
- Buyer's legal or purchasing team: Who drafted the contract? Did the supplier change the IP clauses?
- Supplier's technical lead: In this project, which designs were already yours and which were developed for the customer? Is this separated in writing?
- Supplier's sales lead: Which other brands use the same platform? Is there any exclusivity agreement?

### 5.4 IP ownership in OEM and ODM

| Model | Who designs | Typical ownership | Main risks |
|-|-|-|-|
| OEM (manufacturing to the customer's design) | Buyer | Designs, drawings and moulds belong to the buyer; the factory only has the right to use them to perform orders | Overruns, data leaks, factory filing the buyer's IP in bad faith |
| ODM (factory provides the design) | Factory (based on its platform) | The common platform belongs to the factory; the brand's custom part belongs to the buyer as agreed | Buyer cannot take the design when the cooperation ends; same product sold under several brands |
| Co-development | Both parties | Agreed in writing by contribution, or one party files and licenses the other | Without agreement, both can claim; whoever files first has the advantage |

**Common ownership traps**

| Trap | Typical scenario | Consequence | Prevention |
|-|-|-|-|
| Service invention | A supplier employee proposes an improvement in a custom project and the supplier files a patent | The buyer ends up paying for an improvement it funded | Agree that custom results belong to the buyer; the supplier makes sure employee results first belong to the supplier and are then assigned |
| Joint invention | Engineers from both sides solve a production problem together | Both can claim; if the supplier files first, the buyer needs a licence | Agree ownership and the filing party in writing before co-development; file promptly |
| Similar design | The supplier files a design patent similar to the buyer's product | The buyer faces reverse claims or interference | File design patents early in the main manufacturing countries; contract includes no-filing and no-challenge clauses |
| Process "absorption" | After years of cooperation, the supplier treats the buyer's process as its own technology | Hard to prove without contractual restrictions | List protected information categories in the NDA; take stock at the end and confirm destruction; agree a non-compete period if needed |
| ODM platform lock-in | The buyer only has the right to use the platform | Must redevelop when changing factory | Separate the "common platform" from the "brand custom layer"; agree a post-termination platform licence or buy-out price |
| Same product, several brands | The ODM sells the same product to competing brands | The "exclusive product" is actually the same as others | Agree the exclusivity period and scope |

### 5.5 Red flags

- Only standard terms on the back of the purchase order, with no IP, confidentiality or audit clauses.
- The contracting party is a trading company or affiliate, not the actual producing factory.
- The supplier refuses the audit-rights clause or asks to delete the "ownership of cooperation results" clause.
- The buyer paid the mould fee, but the mould list and invoices show the factory as owner.
- The supplier filed patents or design patents related to the buyer's products during the cooperation.
- The ODM supplier's product catalogue shows styles almost identical to the buyer's custom products.

### 5.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|-|-|-|-|
| No IP ownership clause in the contract | Supplier's template used, or only orders signed | Sign a supplementary agreement setting out foreground ownership and background licence | Signed supplementary agreement |
| No audit-rights clause | Not considered when drafting | Add audit rights in the master agreement or a supplementary agreement | Signed clause; record of first audit |
| Contracting entity differs from producing entity | Orders placed through a trader or affiliate | Bring the actual factory into the contract or sign a tripartite agreement | Tripartite agreement or amended contract |
| Mould ownership unclear | Mould fee payment and ownership not agreed in writing | Set up a mould ownership list signed by both parties | Signed mould list; ownership marking on moulds |
| No ownership agreed for co-developed results | Project moved fast, legal not involved | Sign a confirmation of development results; where needed, assign or license the right to apply for the patent | Confirmation; CNIPA record of change in bibliographic data |
| Liquidated damages cannot be calculated or are clearly excessive | Template copied | Change to a calculable method; keep actual-loss and injunction remedies | Revised contract clause |

### 5.7 Factory self-check points

- [ ] Every customer has a written contract with complete IP, confidentiality, audit and post-termination clauses.
- [ ] The contracting entity is the actual producing entity, or a tripartite agreement is signed.
- [ ] The company's existing technology (background) is clearly separated from results developed for customers (foreground), with written records.
- [ ] Co-development projects agreed ownership of results and the filing party before starting.
- [ ] Mould ownership is shown in a list signed by both parties.
- [ ] ODM projects define the boundary between the common platform and the customer's custom part, and whether it is exclusive.
- [ ] The factory has not filed patents, trademarks or design patents on customer products on its own.
- [ ] For contract templates, see the [policy templates (Chinese)](/zh/templates/policies) and [Supplier Code of Conduct template (Chinese)](/zh/templates/supplier-code).


## 6. Anti-counterfeiting technology and traceability

**Key points**
- Any single anti-counterfeiting technology can be copied. Combine overt features, covert features and digital verification, with at least two layers that complement each other.
- Serialisation (one unique code per item) is the basis of digital anti-counterfeiting. Serial numbers must be generated and managed centrally by the brand, not handed to the supplier.
- The biggest risk is often inside the factory: surplus anti-counterfeiting labels, unmonitored labelling steps, and serial number databases the supplier can change.
- Blockchain only guarantees that data cannot be altered after it is recorded. It does not guarantee the recorded data is true.
- The audit focus is the "quantity balance" of anti-counterfeiting materials: issued = used + scrapped and destroyed + in stock.

### 6.1 What is required

There is no single mandatory international standard for anti-counterfeiting. Brand requirements are usually in the quality agreement or supplier code of conduct. They come down to three things: anti-counterfeiting materials are controlled, labelling/coding is traceable, and the brand controls the data.

Anti-counterfeiting technology usually has three layers:

| Layer | Common technologies | How to identify | Difficulty to copy | Typical use |
|-|-|-|-|-|
| Overt (consumers can identify) | Hologram labels, colour-shifting ink, microprinting, fluorescent fibres | Naked eye, magnifier, UV lamp | Medium (industrial holograms can be copied) | Consumer goods packaging, medicines, food labels |
| Covert (special tools needed) | Chemical markers (taggants), microdots | Handheld spectrometer, microscope | High (formula not public) | Auto parts, industrial goods, high-value consumer goods |
| Digital (system verification) | Serialised QR codes, NFC chips, blockchain records | Phone scan/tap, back-end check | QR codes themselves are easy to copy and need back-end duplicate checks; NFC is harder to clone | Consumer goods, luxury goods, electronics, medicines |

Selection principle: the higher the product value and the greater the safety risk, the more layers. A QR code only works against counterfeiting when combined with back-end verification (alerts on repeat scans).

### 6.2 What Chinese law says

China has no rule requiring anti-counterfeiting technology for general goods. Whether to use it, and which kind, is up to the company. But the following rules are directly relevant to audits:

| Rule | Relevant content | What it means for suppliers |
|-|-|-|
| Trademark Law Art. 57 | Forging or making without authorisation another's registered trademark labels, or selling forged or unauthorised labels, infringes the exclusive right to use a trademark | A factory that over-prints, keeps or sells labels/anti-counterfeiting labels bearing a brand trademark is breaking the law in itself |
| Criminal Law (《刑法》) Art. 215 | Crime of illegally making, or selling illegally made, registered trademark labels | Serious cases can lead to criminal liability |
| Drug Administration Law (《药品管理法》) (2019 revision) Art. 12 | The state establishes and improves a drug traceability system | Medicines must be traceable (coded) as required |
| Regulations on the Supervision and Administration of Medical Devices (《医疗器械监督管理条例》) and rules on Unique Device Identification (UDI) | UDI is being introduced for medical devices in stages | Devices in covered categories must carry a UDI (scope of implementation to verify) |
| Food Safety Law (《食品安全法》) Art. 42 | Food producers and traders must set up a food safety traceability system | Traceability is an obligation, but no specific anti-counterfeiting technology is required |

The former AQSIQ's Measures for the Supervision and Administration of Product Anti-counterfeiting (《产品防伪监督管理办法》) once regulated anti-counterfeiting technology products. Whether they are still in force is to be verified; do not use them as an audit basis.

### 6.3 How auditors check

**Documents (last 12 months)**
- List of anti-counterfeiting material suppliers and the brand's approval records; purchase contracts and invoices.
- Ledger of anti-counterfeiting labels/chips received, issued, used, scrapped and in stock, checked by order.
- Destruction records for scrapped labels (with supervisor signature, photos or video).
- Serial number allocation records: who generates them, how they are issued, who has permission to change them.
- How shipping records match serial number activation records.

**Cross-checks**
- Quantity issued − finished goods shipped − quantity scrapped = stock. Ask about any difference above the agreed loss rate.
- Does the quantity of anti-counterfeiting materials purchased match the brand's order quantity? Were similar materials bought from non-approved suppliers?
- Serial number system logs: are there changes made from supplier accounts?

**On site**
- Storage of anti-counterfeiting materials: locked separately, a named custodian, in/out log?
- Labelling/coding stations: CCTV coverage, how long recordings are kept, is a brand supervisor present?
- Defective goods and scrap label area: any branded packaging that has not been destroyed?
- Spot-check that anti-counterfeiting labels on finished goods match system records.

**Interviews**
- Warehouse keeper: Who can draw anti-counterfeiting labels, how many, and what happens to surplus labels?
- Labelling line leader: Where do mislabelled or damaged labels go?
- IT/system administrator: Who can change the serial number database?
- Purchasing: Who supplies the anti-counterfeiting materials? Do other customers use the same supplier?

### 6.4 Key points for serialisation and system design

- **Generation**: generated centrally by the brand or a neutral platform it authorises; use random numbers, not sequential numbers; a check digit can be added.
- **Coding**: done at the end of the packaging line, under brand supervision or with video records.
- **Activation**: activate at dispatch and link to the delivery note; distributors confirm receipt; a consumer scan triggers verification.
- **Alerts**: if the same serial number is scanned in several places within a short time, the system should raise an automatic alarm.
- **Permissions**: the supplier can only view, not change.
- **Blockchain**: suits chains with many parties who do not trust each other (e.g. farm → processing → distribution → retail). For a single-supplier chain, ERP is usually enough. Data before it goes on-chain must be guaranteed by physical anti-counterfeiting and on-site checks.

### 6.5 Red flags

- No anti-counterfeiting label ledger, or it records only purchases and not issues or scrap.
- The factory buys from anti-counterfeiting material suppliers on its own, or uses purchase channels the brand does not know about.
- Scrap labels are "handled internally" with no destruction records.
- No CCTV in the labelling area, or the recordings are often "broken".
- The supplier can generate or change serial numbers.
- Counterfeits with genuine anti-counterfeiting labels appear on the market, or the same serial number is scanned repeatedly in several places.

### 6.6 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|-|-|-|-|
| Anti-counterfeiting label quantities do not reconcile | Labels not issued by order; losses not recorded | Set up issue-by-order rules and reconcile each batch | 3 consecutive months of ledgers, with differences within the agreed rate |
| Scrap labels destroyed without supervision | No procedure, no one responsible | Define a destruction procedure, witnessed by the brand or a third party | Destruction records, photos/video |
| No CCTV in the labelling area | Cost concerns; risk not recognised | Install cameras; keep recordings for at least the agreed period | On-site check, spot-check of recordings |
| Anti-counterfeiting materials bought by the factory itself | Not covered in the contract | Contract states only brand-designated suppliers may be used, with the brand placing orders directly | Revised contract, purchase records |
| Supplier accounts can change serial numbers | Loose system permission design | Remove change permissions; turn on operation logs | Permission screenshots, system logs |

### 6.7 Factory self-check points

- Are anti-counterfeiting materials obtained only through channels the brand designates?
- For each order, do the issued, used, scrapped and in-stock quantities of anti-counterfeiting labels balance?
- Are scrap and mislabelled labels destroyed under witness, with records kept?
- Is the labelling/coding area monitored, with recordings available for review?
- Do employees know that taking out or selling trademark labels without permission may be illegal or even a crime?

## 7. Customs recordal and cross-border enforcement

**Key points**
- Customs IP recordal is a tool for proactively stopping counterfeits. After recordal, customs can detain suspected infringing goods on its own initiative.
- Chinese customs recordal is valid for 10 years and can be renewed. The EU, US and others need separate recordals.
- When customs finds suspicious goods, the right holder has very little time to confirm. Prepare identification materials and contacts in advance.
- The EU and some other places may detain goods in transit. Exporters should watch the risk at transhipment ports.
- Cross-border small parcels, bonded zones, sample shipments and returns are weak points in customs control.

### 7.1 What is required

Articles 51–60 of the WTO Agreement on Trade-Related Aspects of Intellectual Property Rights (TRIPS) (《与贸易有关的知识产权协定》) require members to provide border measures, mainly against imports of counterfeit trademark goods and pirated goods. Jurisdictions build on this:

| Jurisdiction | Recordal body | Validity | Main materials | Features |
|-|-|-|-|-|
| China | General Administration of Customs (GACC) | 10 years, renewable | Proof of trademark/copyright/patent rights, lawful use, photos or description of genuine goods | Protects both imports and exports; most seizures are at export |
| EU | Customs of any member state (an application can cover the whole EU) | 1 year, renewable | Proof of EU or member state rights | One application can cover several countries; includes detention of goods in transit |
| US | Customs and Border Protection (CBP) | Linked to the validity of the registered trademark/copyright | Trademarks registered with the USPTO, registered copyrights | Strong proactive enforcement |
| UK | HMRC | 1 year, renewable (to verify) | Proof of UK rights | Separate application needed after Brexit |
| Southeast Asia | Each country's customs | Varies | Rights registered locally | Usually needs a local agent; enforcement strength varies widely |

Buyer expectations: suppliers with their own brands, or brands, complete recordals in the main export and destination countries and can respond to customs confirmation requests quickly.

### 7.2 What Chinese law says

- **Customs Law (《海关法》)** and **Regulations on Customs Protection of Intellectual Property Rights (《知识产权海关保护条例》)**: customs protects trademark rights, copyright and patent rights relating to imported and exported goods.
- **Two modes**:
  - Ex officio protection: the right holder has recorded with GACC. When customs finds suspicious goods, it notifies the right holder to confirm. The right holder applies for detention and provides a guarantee.
  - Protection on application: without recordal, a right holder who finds infringing goods about to be imported or exported can apply to the port customs for detention and must provide a guarantee.
- **Time limit**: after customs notification, the right holder must reply within 3 working days on whether it applies for detention (Regulations on Customs Protection of IPR Art. 16, article number to verify). If there is no reply in time, customs may release the goods.
- **Exporter's responsibility**: consignees and consignors must truthfully declare the IP status of goods and, when customs asks, submit documents proving lawful use.
- OEM manufacturing for export: the factory must be able to show the foreign customer's trademark rights and authorisation; otherwise there is a risk of detention.

### 7.3 How auditors check

**Documents**
- Customs IP recordal certificate and its validity; recordal status in destination countries.
- Trademark registration certificates, authorisation letters, OEM contracts (including proof of foreign trademark registration).
- Customs declarations for the last 12 months: do the declared product name and brand match reality?
- Correspondence on customs seizures, notifications and confirmations, and the outcomes.
- Customs emergency response procedure and contact list.

**Cross-checks**
- Does the brand on the customs declaration match the order and the physical packaging?
- Is there proof of rights or authorisation for every exported brand? Does the scope of authorisation (territory, products, term) cover this export?
- Do the destination countries or transhipment ports carry a risk of detention in transit?

**On site**
- Finished goods warehouse: spot-check that trademarks and packaging of goods waiting to ship match the customs documents.
- Sample room: are samples sent with proper declarations? Do samples carry other parties' trademarks?

**Interviews**
- Customs/declaration staff: Where are brand authorisation documents kept? Who is responsible when customs calls for confirmation?
- Legal/IP lead: How was the most recent customs notification handled, and how long did it take?
- Logistics: How are transhipment ports chosen? Are you aware of EU detention of goods in transit?

### 7.4 Steps for customs recordal and emergency response

1. **Prepare materials**: proof of rights, details of the right holder, lawful users and authorisations, description and photos of genuine product features, information on known infringers (if any).
2. **Submit the recordal**: submit online to GACC; the recordal is granted after review.
3. **Maintain and update**: update the recordal promptly when authorisations change, trademarks are renewed or new products are added; renew before expiry.
4. **Set up a response mechanism**:
   - Name a customs contact and a backup, so that replies can be made within 24 hours on working days.
   - Prepare an identification pack: genuine samples, a genuine-vs-fake comparison, copies of registration certificates.
   - Set the approval process and budget for detention guarantees.
5. **Destination countries**: complete recordals in the main destination countries (EU, US, etc.), with local agents responsible for responses.
6. **Cross-border coordination**: in cases involving goods made in China and imported abroad, Chinese and foreign agents act together.

### 7.5 Risks in special trade forms

| Trade form | Risk features | Response |
|-|-|-|
| Cross-border e-commerce small parcels | Low value per item, high volume; customs cannot inspect everything | Rely on platform governance (see Chapter 8); monitor high-risk senders |
| Bonded zones / free trade zones | Relabelling and repackaging may happen inside the zone | Watch processing steps inside the zone; look out for "origin laundering" |
| Trade fairs / sample shipments | Goods enter as samples, with fewer checks | Before the fair, file a protection application with customs where the fair is held |
| Returns flowing back | Returned goods resold through unauthorised channels | Returns must go back to the brand's authorised channels; track with serial numbers |

### 7.6 Red flags

- Exports under the company's own brand but no customs recordal at all.
- OEM exports with no proof of foreign trademark rights or authorisation letter, or an expired authorisation.
- Declared product name or brand does not match the goods, or frequent declarations as "no brand".
- Records of customs seizures, but no clear explanation of the outcome.
- Large volumes shipped through ports known for detention in transit, with no risk assessment.

### 7.7 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|-|-|-|-|
| No customs recordal | Unaware of the system; thinks the cost is high | Submit recordal to GACC; record in key destination countries at the same time | Recordal certificate |
| OEM authorisation documents missing or expired | Not checked when taking orders | Check trademark rights and scope of authorisation before accepting orders; set up an authorisation ledger | Authorisation ledger; spot-check of recent orders |
| Customs notification not answered in time | No named contact | Name a contact and a backup; set a response procedure | Procedure document; drill or actual response records |
| Declared brand does not match goods | Declaration staff unfamiliar with requirements | Train declaration staff; check before shipment | Training records; spot-check of declarations |
| Recordal information out of date | No update mechanism | Update the recordal within 30 days of any change in authorisation | Update records |

### 7.8 Factory self-check points

- Is there proof of rights or valid authorisation for every exported brand?
- Is the company's own brand recorded with GACC, and is the recordal still valid?
- When customs calls for confirmation, who is responsible and how quickly can they reply?
- Does the brand declared to customs match the goods?
- Are you aware of the detention risk at the main transhipment ports?

## 8. Online channels and e-commerce platforms

**Key points**
- Platforms handle infringement on a "notice and takedown" basis. The brand must first complete brand registration on the platform.
- Online enforcement needs a fixed process: detect, assess, collect evidence, complain, take administrative/judicial action, file records.
- Secure evidence before complaining, with notarisation or test purchases where needed.
- Besides trademarks, theft of product photos, videos and domain names is common and should be monitored as well.
- Suppliers must not sell brand products or overstock online without permission. This gap is often missed in audits.

### 8.1 What is required

The common position across jurisdictions: after receiving a valid infringement notice, a platform must act promptly, or it becomes jointly liable. Platforms are also being asked to take on more proactive governance duties.

| Jurisdiction/platform | Mechanism | What the brand needs to do |
|-|-|-|
| China (Taobao/Tmall, JD.com, etc.) | Platform IP protection portals, complaint and takedown, store penalties | Register/record the brand, upload proof of rights, file complaints proactively |
| EU | Digital Services Act (DSA): notice and action mechanism, trusted flagger system | Submit structured notices; apply to become a trusted flagger if eligible |
| US Amazon | Brand Registry, Project Zero (brand can remove listings directly) | Complete Brand Registry with a registered trademark |
| Southeast Asia (Shopee, Lazada) | Each platform's IP complaint channel | Upload local registration certificates; complain in the platform's format |
| US copyright | DMCA notice and takedown | Send DMCA notices to the platform |

Buyer expectations: suppliers do not sell brand products, samples, defective goods or overstock through any online channel, and do not use brand images or names to promote themselves.

### 8.2 What Chinese law says

- **E-Commerce Law (《电子商务法》) Art. 42**: a right holder who believes there is infringement can notify the platform to delete, block, disconnect links or terminate transactions. The notice must include preliminary evidence of infringement. If the platform does not act promptly, it is jointly liable with the seller for the additional damage. A party whose wrong notice causes loss is liable by law; a party that sends a wrong notice in bad faith pays double compensation.
- **E-Commerce Law Art. 43**: the seller complained about can submit a declaration of non-infringement. If, within 15 days after the platform forwards it, the platform has not received notice that the right holder has filed a complaint with authorities or a lawsuit, it must end the measures taken.
- **E-Commerce Law Art. 45**: a platform that knows or should know of infringement and does not take necessary measures is jointly liable.
- **Civil Code Arts. 1195–1197**: notice rules for online infringement and platform liability.
- **Regulations on the Protection of the Right to Network Dissemination of Information (《信息网络传播权保护条例》)**: notice-and-takedown rules for works such as images and videos.
- **Domain names**: disputes over .cn and similar domains can go to dispute resolution providers recognised by CNNIC (CNDRP); generic top-level domains use the UDRP. This is usually faster and cheaper than litigation.

### 8.3 How auditors check

There are two audit targets: the brand's own online enforcement system, and whether the supplier is leaking products online.

**Documents (brand)**
- Brand registration records on each platform and status of uploaded proof of rights.
- Online monitoring plan (in-house or third party); complaint ledger and outcomes for the last 12 months.
- Evidence records: screenshots, notarial certificates, test purchase records.

**Documents (supplier)**
- Clauses in the supplier–brand contract on online sales, overstock handling and use of images.
- Records of how defective goods, overstock and samples are handled (destroyed or returned).
- List of online stores and social media accounts in the company's name.

**Cross-checks**
- Search the main platforms for the brand name, model numbers and keywords such as "original order" (原单), "surplus order" (尾单) and "direct from factory" (工厂直供). Check for stores linked to the supplier or its location.
- Compare online product photos with the brand's official photos and factory samples.
- Does the overstock quantity match the destruction/return records?

**Interviews**
- Brand protection team: How long on average from finding an infringing link to takedown? Which cases are escalated to administrative or judicial action?
- Supplier's sales/e-commerce staff: Does the company have online stores? How are defective goods and overstock handled?
- Production workers: Does anyone buy defective goods from the factory?

### 8.4 SOP for handling online infringement

| Stage | Action | Suggested time limit | Responsible |
|-|-|-|-|
| 1. Detect | Monitoring alert, manual confirmation; screenshots (URL, store name, product images, price, sales volume) | Same day | Brand protection team / monitoring provider |
| 2. Prioritise | Rank by safety risk, sales volume, degree of infringement, seller history | Within 24 hours | IP/legal |
| 3. Secure evidence | Web evidence preservation; notarisation for major cases; test purchases | 1–3 days | IP/legal, external lawyers |
| 4. Platform complaint | Submit evidence of infringement, proof of rights and declaration; track the result; watch for non-infringement declarations and the 15-day deadline | High priority within 2 days, others within 5 days | Brand protection team |
| 5. Administrative report | Report to market regulation authorities; trace the source of goods; combine with customs recordal to intercept | At the same time as finding the source | Legal, external lawyers |
| 6. Judicial | Civil litigation, criminal complaint, property preservation | Major cases | External lawyers |
| 7. Filing | Record the infringer, outcome, compensation and repeat offenders | Monthly | IP department |

::: warning
Secure evidence before complaining. Once a link is taken down, evidence often can no longer be collected, and a wrong complaint may lead to liability for compensation.
:::

### 8.5 Protecting images, videos and domain names

- **Images**: add invisible watermarks to official images; use reverse image search tools to monitor theft; send copyright notices to platforms.
- **Videos**: watch for edited clips used for counterfeits or scam ads; send takedown notices under the Regulations on the Protection of the Right to Network Dissemination of Information or the DMCA.
- **Domain names**: register .com/.cn and main-market domains for the main brand words; start domain dispute proceedings against look-alike domains registered in bad faith.

### 8.6 Red flags

- Many "original order", "surplus order" or "factory store" products online, priced far below genuine products.
- Online listings use sample photos or unreleased styles that only exist inside the factory.
- The supplier or its employees own online stores selling similar products.
- No destruction or return records for overstock and defective goods.
- The brand has no platform registration, and no one follows up complaints.

### 8.7 Common findings and corrective actions

| Common finding | Usual root cause | Corrective action | Evidence that the corrective action works |
|-|-|-|-|
| Brand not registered on main platforms | No one responsible for online channels | Name a person responsible; complete registration on main platforms | Registration screenshots |
| No complaint ledger, no follow-up | No fixed process | Adopt the SOP in 8.4; set up a ledger | Ledger for the last 3 months and takedown rate |
| Supplier sells overstock online | Not covered in the contract; overstock handling not supervised | Contract bans online sales; overstock destroyed under witness or returned | Revised contract, destruction records, follow-up online search finds nothing |
| Official images widely stolen | No watermarks, no monitoring | Add watermarks, run regular reverse image searches, file bulk complaints | Monitoring reports, complaint outcomes |
| Complaints rejected for lack of evidence | Evidence not collected before complaining | Take screenshots and preserve evidence before complaining; notarise for major cases | Evidence preservation records |

### 8.8 Factory self-check points

- Does the company or any employee sell the customer's branded products, samples or overstock on any platform?
- Are defective goods, overstock and samples destroyed or returned as the customer requires, with records kept?
- Does the company use the customer's trademarks, images or name to promote itself?
- Is there a rule forbidding employees from photographing or sharing unreleased products?
- When a platform infringement complaint is received, who handles it and how is it answered?



## 9. Supplier IP risk assessment

**Key points**
- Not every supplier needs the same level of control. First group suppliers into tiers by how much IP they handle, and put your resources on Tier 1.
- A self-assessment questionnaire is only a starting point. Tier 1 suppliers should have an on-site audit every year.
- The core of an on-site audit is "the numbers must match": moulds, anti-counterfeiting labels, raw materials, finished goods and shipments must check against each other.
- Contract clauses (production reporting, mould ownership, audit rights) are the basis for on-site controls. A supplier that refuses these clauses is itself a red flag.

### 9.1 What is required

Buyers and brands usually require suppliers to:

- Use the customer's trademarks, designs and technical documents only within the authorised scope. No overruns, no reselling.
- Register, store and track customer-specific moulds, tooling and anti-counterfeiting materials separately.
- Classify technical documents by confidentiality level and give employees and subcontractors access only on a "minimum necessary" basis.
- Not subcontract without written consent. Approved subcontractors must sign confidentiality clauses and accept audits.
- Report production volumes regularly and accept customer audits.

### 9.2 What Chinese law says

| Issue | Legal basis | What it means for the audit |
|-|-|-|
| Trademark infringement | Trademark Law (《商标法》) Art. 57 | Using an identical or similar trademark on identical or similar goods without permission is infringement. Labelling overrun goods falls under this article |
| Trade secrets | Anti-Unfair Competition Law (《反不正当竞争法》), trade secret provisions (article numbers after the 2025 revision (to verify)) | The owner is protected only if it has taken "appropriate confidentiality measures". These measures are exactly what the audit checks |
| Employee confidentiality and non-compete | Labour Contract Law (《劳动合同法》) Art. 23, 24 | Confidentiality obligations can be agreed. Non-compete applies only to senior managers, senior technical staff and others with confidentiality obligations; it may not exceed 2 years, and monthly compensation must be paid |
| Customs protection | Regulations on Customs Protection of Intellectual Property Rights (《知识产权海关保护条例》) | The rights holder can record its rights with the General Administration of Customs; customs can then act against infringing imports and exports |

### 9.3 How auditors check

**Documents**
- Customer trademark licence agreement (validity period, scope of use).
- Mould ledger; records of issue and destruction of anti-counterfeiting labels (last 6–12 months).
- Raw material purchase invoices, production records, warehouse stock and shipping documents for the last 6 months, for checking production volume.
- Confidentiality policy, document classification policy, list of NDA and non-compete signatories.
- IT system access settings, access logs, account closure records for employees who left in the last 24 months.
- List of suppliers and subcontractors; subcontracting contracts.

**Cross-checks**
- Raw material purchased ÷ consumption per unit ≈ order quantity + reasonable loss?
- Anti-counterfeiting labels issued = quantity shipped + scrapped labels?
- Moulds in the ledger = moulds counted on site?
- HR list of leavers = IT list of closed accounts?

**On site**
- Mould store: are customer-specific moulds marked, separated and locked?
- Labelling/coding process: is there CCTV, and how long is footage kept?
- Warehouse: is there clearly more finished goods than open orders?
- Site: are there unknown third parties or undisclosed subcontracted work?

**Interviews**
- IP or confidentiality lead: how the rules are set and who approves access rights.
- Production supervisor: how surplus labels and defective goods are handled; who can take moulds.
- HR: how documents are recovered, accounts closed and confidentiality obligations confirmed when someone leaves.
- Line workers: do they know what is customer-confidential; have they been trained?

For sample questions, see [Interview question templates (Chinese)](/zh/templates/interview-questions).

### 9.4 Supplier risk tiers

| Tier | Supplier type | Main risks | Control requirements |
|-|-|-|-|
| Tier 1 (critical) | OEM/ODM/contract factories with access to core designs, formulas or processes; factories using customer moulds or labels | Trade secret leaks, overrun counterfeits, misuse of moulds | Full IP contract clauses + trademark licence agreement + NDA/non-compete; production reporting; control of anti-counterfeiting materials; annual on-site audit |
| Tier 2 (medium) | Suppliers of key materials and key components; mould and tool makers holding product design information | Leaks of technical documents and specifications; also supplying competitors | NDA; document classification; basic IP clauses; audit about every 2 years |
| Tier 3 (basic) | Suppliers of standard materials and common parts; logistics and warehousing providers | Finished goods and packaging misused in distribution | IP clauses in standard purchasing terms; channel for reporting anomalies |
| Tier 4 (low) | Office supplies, non-core services | Little or no contact with IP | Standard confidentiality clause |

### 9.5 Supplier self-assessment questions

For the annual self-assessment of Tier 1 and Tier 2 suppliers, and for onboarding new suppliers. For the full questionnaire, see [Supplier self-assessment questionnaire (Chinese)](/zh/templates/saq).

| Area | Question | Evidence to attach |
|-|-|-|
| Basic management | Is there an IP or confidentiality management policy? Who is responsible? | Policy document; appointment of the responsible person |
| Technical documents | Are technical documents classified? Who can access, download, print them? Do employees and subcontractors sign NDAs? | Classification policy; access list; NDA list |
| Trademarks and moulds | How do you prevent unauthorised labelling? Are customer-specific moulds registered separately? Do you report production volumes to the customer? | Labelling procedure; mould ledger; production reports |
| Anti-counterfeiting and raw materials | How are anti-counterfeiting labels issued, reconciled and destroyed? How do you stop counterfeit raw materials entering production? | Issue slips; destruction records; incoming material check records |
| History and training | In the last 3 years, have you been accused of infringement or involved in IP disputes? Do you run IP training? | Case description; training records |

Self-assessment answers must be verified on site. They cannot be taken as conclusions on their own.

### 9.6 On-site audit focus

| Audit area | What to check | Evidence source | High-risk signs |
|-|-|-|-|
| Moulds and tooling | Are customer-specific moulds registered separately and physically separated; destruction records for scrapped moulds | Mould ledger; on-site count; destruction certificates | Ledger does not match orders; scrapped moulds cannot be accounted for |
| Anti-counterfeiting materials | Do label/chip quantities match shipments; destruction of scrapped labels | Issue slips; shipping documents; scrapped label records | Leftover quantity well above normal loss; person who took them cannot explain where they went |
| Technical documents | System access rights; closing accounts of leavers; print and download controls | System access logs; leaver records | Accounts of former employees still active; no control on printing |
| Subcontracting | Any undisclosed subcontractors; confidentiality clauses in subcontracts | Supplier list; contracts; access control records | Unknown subcontractors or unidentified people found |
| Production volume | Do raw material purchases, semi-finished goods, finished goods and shipments match | Purchase invoices; stock records; shipping lists | Clearly more finished goods or raw materials than orders need |
| People | NDAs for key positions; training; exit confirmation | Signatory list; training sign-in sheets; exit interview records | Core technical staff have not signed NDAs; no training ever |

### 9.7 Red flags

- Raw material purchases clearly exceed what orders need, with no explanation.
- More anti-counterfeiting labels issued than goods shipped, or no records of scrapped labels.
- Customer-specific moulds with unexplained wear, missing, or used outside production hours.
- Former employees can still log in to systems.
- Undisclosed subcontractors or third parties on site.
- The supplier refuses the production reporting clause, refuses customer ownership of moulds, or asks to delete the audit rights clause.
- The supplier applies in its own name for trademarks or design patents similar to the customer's brand.

### 9.8 Common findings and corrective action

| Common finding | Usual root cause | Corrective action | Evidence that the action works |
|-|-|-|-|
| Incomplete mould ledger; customer-specific and general moulds stored together | No one assigned to manage moulds; ledger records only new moulds | Assign a responsible person; full count; mark, lock and separate customer-specific moulds; scrapping needs the customer's written approval and witnessed destruction | Count sheet matches ledger; site photos; witnessed destruction records |
| Anti-counterfeiting labels cannot be reconciled with shipments | Labels issued in bulk by batch; use and loss not recorded | Issue per order within limits; collect unused labels daily; reconcile monthly; destroy scrapped labels under supervision | Reconciliation sheets for 3 months in a row; destruction records signed by the supervisor |
| Accounts of former employees not closed | HR and IT processes not linked | Add IT account closure and document return to the exit checklist; compare HR and account lists monthly | Closure records for recent leavers; monthly comparison sheet |
| Key positions have no NDA or non-compete | Onboarding only covers the employment contract | Sign NDAs now; sign non-compete agreements for necessary positions as the law requires and pay compensation | Signatory list covers all key positions; compensation payment records |
| Undisclosed subcontracting | Work sent out ad hoc when capacity is short | Set up a subcontracting approval procedure; disclose to the customer and get written consent; add confidentiality clauses to subcontracts | Customer approval records; subcontracts; subcontractor audit reports |
| Technical documents can be freely printed and copied | No classification; same access for everyone | Classify documents; grant access by role; restrict download, printing and sending out; keep access logs | Access list; log samples; spot-check records |

### 9.9 Factory self-check points

- Are all customer-specific moulds in the ledger? Does the on-site count match?
- Anti-counterfeiting labels this month: issued = shipped + scrapped?
- Do raw material purchases match order quantities?
- For people who left last month: are all accounts closed? Were documents returned?
- Have all key positions signed confidentiality agreements?
- Has the customer given written consent for all outsourced processing?
- Has the factory ever applied in its own name for a trademark similar to a customer's brand?

## 10. How to carry out the audit

This section explains how to run an on-site IP audit of a Tier 1 supplier. You can use the [Audit checklist (Chinese)](/zh/templates/audit-checklist).

### 10.1 Preparation

2–3 weeks before the audit, send the supplier a document request list and ask for everything to be ready on the audit day:

| Category | Documents | Period |
|-|-|-|
| Policies | IP or confidentiality management policy; document classification policy; subcontracting management policy | Current version |
| Contracts | Customer trademark licence agreement; NDA and non-compete templates and signatory lists; subcontracts | Current |
| Moulds and labels | Mould ledger; records of issue, reconciliation and destruction of anti-counterfeiting labels | Last 12 months |
| Production volume | Raw material purchase invoices, daily production reports, stock records, shipping documents | Last 6 months |
| People | Employee roster; leaver list; IP training records | Leavers in last 24 months; training in last 12 months |
| IT | System access list; access log samples; account list | Logs for last 12 months |
| History | Description of IP disputes, complaints or infringement allegations in the last 3 years | Last 3 years |

At the same time, prepare inside the buyer: order and shipment data for this supplier, number of labels issued, list of customer moulds, findings from the last audit. These are the basis for on-site checks.

### 10.2 A one-day audit route

| Time | Content | Method | Output |
|-|-|-|-|
| 08:30–09:00 | Opening meeting: explain scope, confirm the document list | Meeting | Status of documents |
| 09:00–10:30 | Policy review: confidentiality policy, NDAs, training, document classification | Document review | Policy findings |
| 10:30–12:00 | Access control for technical documents: system access demo, leaver accounts, print and download records | System demo + document review | Information security findings |
| 13:00–14:30 | Production site: mould count, anti-counterfeiting label check, CCTV at labelling, subcontracting | On site + ledger check | Production control findings |
| 14:30–15:30 | Interviews: IP lead, production supervisor, HR, line workers | One to one | Interview notes |
| 15:30–16:30 | Sort findings, set grades, draft corrective action requirements | Audit team internal | List of findings |
| 16:30–17:00 | Closing meeting: present findings, agree corrective action dates, sign records | Meeting | Signed audit record, draft corrective action plan |

::: tip
Checking production volume takes the most time. Ask the supplier to send purchase and shipment data before the audit, do a first comparison in the office, and check only the differences on site.
:::

### 10.3 How to grade findings

Percentage scoring is no longer used. Grade each finding at one of three levels:

| Grade | Meaning | Examples | Action |
|-|-|-|-|
| Critical | Has caused or is very likely to cause loss of customer IP, or involves concealment or falsification | Clearly more finished goods or raw materials than orders, with no explanation; large numbers of anti-counterfeiting labels unaccounted for; undisclosed subcontractor found making customer products; falsified ledgers or records; supplier applies for a trademark similar to the customer's brand | Escalate immediately; suspend new or high-sensitivity orders; correct within 30 days with on-site re-check; if needed start legal assessment and recover moulds, documents and labels |
| Major | Controls missing or not working, but no actual loss found | Incomplete mould ledger; no monthly label reconciliation; leaver accounts not closed in time; some key positions without NDAs | Submit corrective action plan within 30 days; complete and submit evidence within 90 days |
| Observation | Practice can be improved; not yet a violation | Training too general; access logs kept only 6 months; policies not updated for years | Recommend improvement; follow up at next audit |

The overall result can be based on the findings: any critical finding means "Fail"; only major and observation findings means "Conditional pass"; only observations means "Pass".

### 10.4 Corrective action follow-up

1. **Confirm at the closing meeting**: write the facts, evidence and grade for each finding, and have the supplier sign to confirm.
2. **Corrective action plan**: the supplier submits it by the deadline, stating root cause, actions, responsible person and completion date. Send back any plan that only says "strengthen management".
3. **Evidence review**: major findings can be closed with documents, photos and records; critical findings need an on-site re-check.
4. **Re-check**: re-check critical findings on site within 30–60 days; spot-check major findings at the next annual audit.
5. **Escalation**: if corrective action is overdue, or the same kind of critical problem is found again at re-check, suspend the business relationship under the contract. Before exit, first count and recover moulds, technical documents and anti-counterfeiting materials. For exit arrangements, see the [Exit guide](/en/exit-guide).

For corrective action records you can use the [Form templates (Chinese)](/zh/templates/forms).


---

## 11. Questions to ask

### 11.1 Factories ask themselves

- Where are the customer's drawings, moulds and formulas kept? Who can access them? Could a departing employee take them?
- Are brand labels, hang tags and packaging issued by quantity? How are defective goods and leftover materials handled, and is there a record?
- For this order, do production volume, materials used and quantity shipped match?
- Have we subcontracted any customer orders to other factories? Does the customer know?
- For designs and processes we developed ourselves, does the contract say who owns them?

### 11.2 Buyers ask suppliers

- How do you keep our drawings and moulds? Can you show me the register?
- How do you handle defective goods, leftover materials and surplus brand labels? Who supervises destruction?
- Do you subcontract? Who are the subcontractors?
- Do you also make similar products for our competitors?

### 11.3 Buyers ask themselves

- Are our trademarks registered in the production country and the main sales countries? Are they recorded with customs?
- Does the contract clearly state who owns designs, moulds and improvements?
- Do our order quantities include a "loss allowance" that gives cover for overruns?
- When we find fakes, do we have a fixed process for collecting evidence and filing complaints?

### 11.4 Auditors ask factories

- Show me the label purchase, issue, use and destruction records for this order.
- Take me to the mould room and show me the marking and usage log for customer moulds.
- Show me the access settings for technical documents and the list of confidentiality agreement signatories.
- Show me the records of defective goods handling for the last three months, with the matching photos or videos.

---

## 12. Red flags at a glance

If any of the following occurs, escalate for investigation immediately.

| Signal | What it may mean | Next step | Section |
|-|-|-|-|
| Raw material purchases clearly exceed what orders need, with no reasonable explanation | Overruns are happening | Check purchases, production and shipments for the last 6 months; surprise count of the finished goods warehouse | 9 |
| More anti-counterfeiting labels issued than goods shipped, or no scrapped label records | Surplus labels may be leaking out | Full reconciliation; stop issuing new labels; check who took them | 9 |
| Customer-specific moulds with unexplained wear, missing, or used at unauthorised times | Moulds used to make counterfeits | On-site count; pull CCTV footage; recover or seal the moulds | 9 |
| Several core technical staff leave at once and join a competitor or start their own business | Trade secrets may leave with them | Check document return and account closure at exit; assess whether legal action is needed | 9 |
| Low-priced copies of similar quality to genuine goods appear on the market; consumer verification fails | Overrun or counterfeit goods are already on the market | Test purchase to collect evidence; compare batch and serial numbers; trace the source factory | Sections 8, 9 |
| The same serial number is scanned in many places, or verification codes are scanned unusually often | Serial numbers copied in bulk | Freeze that batch of codes; investigate code issuing and printing | Section 6 |
| Supplier refuses the production reporting clause, refuses customer ownership of moulds, or asks to delete audit rights | Intends to break rules or avoid oversight | Do not accept; treat as a veto condition for onboarding or renewal | 9 |
| Supplier applies in its own name for trademarks, design patents or patents similar to the customer's brand | Bad-faith registration or preparing an IP attack on the customer | File an opposition or invalidation request; review the relationship | Sections 3, 5 |
| Undisclosed subcontractors or unidentified third parties found on site | Production out of control; technical documents may leak | Ask for a written explanation; audit the subcontractor; suspend orders if needed | 9 |
| Former employees' accounts can still log in to the technical document system | Technical documents may already have been taken | Disable the account immediately; pull access logs | 9 |

---

## 13. Checklist

Filter by your role. Ticks are saved only in this browser.

<ClientOnly><ExitChecklist lang="en" store-key="scdd-ip-en" :items="ipItems('en')" :phases="IP_PHASES.en" :roles="IP_ROLES.en" /></ClientOnly>


---

## Appendix Key resources

For definitions of terms, see the [Glossary](/en/glossary).

### A.1 Monitoring tools and platforms

| Tool/resource | Type | Use |
|-|-|-|
| WIPO Global Brand Database | Free | Global trademark search; find similar trademarks |
| China Trademark Office website (CNIPA) | Free | Check status of trademark applications, registrations and oppositions in China |
| Alibaba Intellectual Property Protection Platform (IPP) | Platform, registration needed | Infringement complaints on Taobao, Tmall, AliExpress and other platforms |
| Amazon Brand Registry | Platform, registration needed | Brand protection and infringement complaints on Amazon |
| TinEye and other reverse image search tools | Free/paid | Find stolen product images |
| Commercial brand monitoring services (e.g. Corsearch, MarkMonitor, Red Points) | Paid | Trademark filing alerts, e-commerce and domain monitoring, bulk complaints |
| Patent analysis tools | Paid | Monitor competitors' patent activity; suited to technology-intensive industries |

Tool features and names change. Check before you choose one.

### A.2 Abbreviations

| Abbreviation | Full name | Meaning |
|-|-|-|
| CNIPA | China National Intellectual Property Administration | China's national IP office |
| CM | Contract Manufacturer | Contract manufacturer |
| NCA | Non-Compete Agreement | Non-compete agreement |
| NDA | Non-Disclosure Agreement | Confidentiality agreement |
| ODM | Original Design Manufacturer | Original design manufacturer |
| OEM | Original Equipment Manufacturer | Original equipment manufacturer |
| TLA | Trademark License Agreement | Trademark licence agreement |
| TRIPS | Trade-Related Aspects of Intellectual Property Rights | Agreement on Trade-Related Aspects of Intellectual Property Rights |
| WIPO | World Intellectual Property Organization | World Intellectual Property Organization |


---

## Templates for this guide

::: tip Ready-to-use template files
The templates below match this guide and can be used directly in IP protection work:

|Template|Use in this guide|
|-|-|
|[Supplier Code of Conduct (SCoC) §5 IP clauses (Chinese)](/zh/templates/supplier-code)|Supplier onboarding; contract annex|
|[Supplier self-assessment questionnaire, Section F (IP protection) (Chinese)](/zh/templates/saq)|Annual IP assessment|
|[Pre-audit document request list, Part 4 (IP compliance) (Chinese)](/zh/templates/audit-checklist)|Send 30 days before on-site audit|
|[Interview question bank: IP interviews (Chinese)](/zh/templates/interview-questions)|On the audit day|
|[IP incident report form (Chinese)](/zh/templates/forms#表单六-知识产权事件报告表)|Fill in within 24 hours of finding an IP incident|
|[Corrective action plan (CAP) (Chinese)](/zh/templates/forms#表单三-整改行动计划-cap)|Corrective action on findings after the audit|
|:::||

---

## Use AI to create tailored IP protection documents

::: tip 🤖 AI prompt quick start
Paste the prompts below into Claude, ChatGPT or another AI to quickly create first drafts of IP compliance documents.

**Create an IP SAQ:**

```
You are an intellectual property compliance expert. Please create an IP protection
self-assessment questionnaire for a \[industry] contract factory that designs and
produces on behalf of customers, covering: scope of non-disclosure agreements (NDA),
control of technical drawings and moulds, access control for design files,
management of departing employees, anti-counterfeiting detection procedures,
customs recordal (HAIP system).
For each question give: when it applies, supporting documents needed, risk level (high/medium/low).
Write the output in English.
```

**Create a confidential information management procedure:**

```
Please draft a confidential information management procedure for a \[industry]
manufacturer holding customers' proprietary technology, with reference to Article 9
of China's Anti-Unfair Competition Law and the US Defend Trade Secrets Act (DTSA),
covering: information classification (public/internal/confidential/top secret),
access authorisation procedure, storage and destruction of technical drawings,
employee confidentiality obligations and consequences of breaches.
Write the output in English.
```

**Create IP risk audit questions:**

```
Please create a list of 20 management interview questions for assessing a contract
supplier's IP protection capability, focusing on: technical document management,
subcontracting control, mould ownership, tracking of departed staff, and experience
handling past IP incidents. Give 2 follow-up questions for each.
Write the output in English.
```

📖 Full prompt library and advanced tips → [Use AI to create tailored compliance documents](/en/ai-prompts)
:::

