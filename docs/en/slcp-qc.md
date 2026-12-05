---
aside: false
title: SLCP Tool Online QC
description: Check a filled offline SLCP Facility Tool or Verifier Tool in your browser - nothing is uploaded - and see every finding on the page or download an Excel report
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

<script setup>
import SlcpQcChecker from '../components/SlcpQcChecker.vue'
</script>

# 🧪 SLCP Tool Online QC

Before submitting, drop the filled **offline SLCP Facility Tool** (or the platform's self-assessment download) or the **Verifier Tool** below. The checker works out which tool it is:
- **Facility Tool:** checks the facility's answers.
- **Verifier Tool:** checks the verifier's inputs, including the SLCP platform's automated data quality checks.

Every finding is listed on the page, with readiness, completeness and a self-check score, and you can download it all as an Excel report.

<ClientOnly>
  <SlcpQcChecker lang="en" />
</ClientOnly>

::: info Your file stays on your computer
The checker (Python) runs inside your browser. The tool is read in memory on your machine and is not uploaded to any server. The first check downloads about 15 MB of runtime, which your browser then caches.
:::

## Reading the results

- **Error** = must fix · **Warning** = review · **Info** = note.
- **Readiness:** *Not ready* means at least one Error (the SLCP platform blocks these for verifiers). *Review* means more than 10 Warnings.
- **Completeness:** the share of required questions answered (Facility Tool), or the share of facility answers with a verification selection (Verifier Tool).
- **Self-check score:** 100, minus 4 per Error (max 50), 1 per Warning (max 30) and 0.5 per Info (max 10). It is a self-check aid, not an SLCP rating.
- **Filters:** click a count to filter by severity. You can also filter by rule, or search for a key, question number or text.
- **Row** is the row in the tool's `SLCP Data Collection Tool` sheet. Question numbers come from your tool, so they match what you see in it.

## What it checks

| Group | IDs | Facility | Verifier | Summary |
|------|------|:-:|:-:|------|
| Language | LANG-01..04 | | ✓ | Verification Data, Corrected Response and verifier answers in English (except "in local language as per business license" questions). A facility answer in another language cannot be *Accurate* |
| Selection | SEL-01..18 | | ✓ | *Accurate* has no correction. Any correction differs from the facility answer. *Inaccurate* / *Updated* need a correction plus Verification Data. A blank facility answer only with *Facility did not reply*, *Not visible*, *No longer applicable* or *Verification only*. A facility answer needs a selection from the question's list. Verification Data is at most 6,000 characters and contains "Reason:" plus a source |
| Data type | DATA-01..09 | ✓ | ✓ | Whole numbers, non-negative numbers, percentages (stored as fractions: 0.12 = 12 %), lat/long in range and inside the facility country, YYYY-MM-DD dates, answers in the option list, checkboxes = X |
| Legal flag | LEGAL-01..07 | | ✓ | X and a Legal Reference always go together and need Verification Data. A violation needs X plus a reference. X on a compliant or "no applicable legal requirement" answer is flagged. China with a union in place: free-to-form, free-to-join and federations questions |
| Specific | SPEC | ✓ | ✓ | 60 h and rest days, forced vs voluntary overtime, duplicates, youngest worker, volume vs capacity, contact details, harassment cases, working-hour thresholds, OS ID format. Verifier only: sampling vs answers, validation method |
| Relevance | REL-01..06 | ✓ | ✓ | A child answered while the parent's answer doesn't trigger it. "None of the above" ticked with other options. Breakdown > total. Implausible proportions. Visible questions left unanswered |
| Plausibility | PLAUS-01..04 | ✓ | ✓ | Nationalities, languages or wage grades = 0. Lead time over 52 weeks. A wage of 0 for one gender only. Built area under 2 m² per worker |
| Platform advisory | ADV-01..04 | | ✓ | Non-consecutive verification days without a reason. No *Inaccurate - Incorrect* in the report. *Not applicable due to special facility circumstances* used. Zero legal non-compliances |
| Data issue | CONS-04..06 | ✓ | ✓ | Hours of operation or shifts adding up to more than 24 hours a day. Self/joint-assessment data older than two months: the Verification Protocol only allows verifying data completed in the past two months. Verifier only: verification started before the self/joint-assessment was submitted |
| Text quality | TEXT-01..07 | ✓ | ✓ | Explanation contradicts the selection (e.g. *Accurate* with "misunderstood"). Common misspellings. Text that stops mid-sentence. Placeholders ("N/A", "xxx", "as above") where a description is asked for. Vague wording ("some", "usually", "approximately") where a fact is expected. The same text pasted on many unrelated questions. Verifier only: a source named but no record, document or sample ("confirmed onsite" is not evidence) |
| Missing information | GAP-01..03 | ✓ | ✓ | Key workforce figures, subcontracting / home work / agency labour, and country-specific questions left blank |
| Weak replies | WEAK-01, 04 | ✓ | ✓ | Verifier: many very short or boilerplate explanations. Facility: many "Not applicable" / "unknown" answers |

**SLCP platform checks.** Since November 2026 the SLCP platform checks reports on submission ([list of automated data quality checks](https://slcp.zendesk.com/hc/article_attachments/31495285677596)). The Verifier check covers the blocking checks #1–#19 as Errors and the advisory checks #29–#32 as Warnings. Each rule's title names its platform check, e.g. *[SLCP #19]*. Not covered: #10 joint-assessment details (not in the offline tool) and #33 Better Work Zero Tolerance Protocol.

Only questions that currently apply are checked. A question hidden by show/hide logic isn't reported, even if it still holds an old value.

::: warning Please note
This is a self-check aid for facilities and verifiers. It does **not** replace the SLCP Verification Protocol or a verifier body's quality review.
:::

---

🧰 [All tools](/en/tools.html) · [Report data extractor](/en/data-extract.html) · [Download for offline use](/tools/slcp-qc/slcp-qc-checker.zip)
