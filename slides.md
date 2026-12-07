---
transition: none
theme: default
title: Agents as Analysts
description: What changes when you rebuild 2025's structured analytic technique experiments in 2026
author: Scott J Roberts
lang: en
layout: intro
---

<!-- Mirrors the Claude Slides deck in claude-deck/ (the source of truth). -->
<!-- TODO(#10): Repo cleanup — `typescript` (14MB terminal recording) and `.DS_Store` are untracked but still in git history — scrub with a history rewrite + force-push if needed (repo is public); decide on unused images (onedoes_sats.jpg, starburst_1.png, ach_1.png, ach_3.png, kac_1.png, kac_2.png); replace boilerplate README; fill or delete empty LICENSE.MD / CONTRIBUTING.md; pick Netlify OR Vercel; upgrade Slidev 51. -->

<div class="text-sm tracking-widest opacity-70">APART RESEARCH HACKATHON · DECEMBER 4, 2026</div>

# Agents as Analysts

What changes when you rebuild 2025's structured analytic technique experiments in 2026

<div class="absolute bottom-10">
  <div class="font-600">Scott J Roberts</div>
  <div class="opacity-70">Principal Security Researcher at Ent</div>
</div>

<!--
First given at the SANS Emerging Threat Summit 2025, with hand-written Streamlit apps on GPT-4. This time I rebuilt the same three tools as Claude Artifacts on Opus 5.5, standing in for a full agentic harness, and ran the same experiments again.
-->

---
layout: image-right
image: images/avatar.jpg
---

# Scott J Roberts

- **Research:** Principal Security Researcher, [Ent](https://ent.ai)
- **Teaching:** Instructor of Cyber Security, [Utah State University](https://www.usu.edu)
- **Writing:** Co-author of _Intelligence-Driven Incident Response_ with Rebekah Brown
- **Formerly:** SANS FOR578 instructor

<!--
Principal Security Researcher at Ent, and teaching cyber security at Utah State University.
-->

---
layout: section
---

# Threat, problems, and solutions

---
layout: fact
---

# Cognitive bias

A systematic deviation from the truth, driven by fast, intuitive **System 1** thinking.

<!--
The adversary isn't only outside the network. Our own fast thinking leads analysts to confident, wrong conclusions.
-->

---
layout: quote
---

# "Structured analysis is a mechanism by which internal thought processes are externalized in a systemic and transparent manner so that they can be shared, built on, and easily critiqued by others."

— Heuer & Pherson, _Structured Analytic Techniques for Intelligence Analysis_

<!--
SATs are the countermeasure to cognitive bias: they get thinking out of one head and onto paper where others can challenge it.
-->

---

# SATs are hard to put into practice.

1. Hard to learn
2. Hard to use
3. Hard to teach
4. Best in teams
5. Slow to run

<!--
SATs are hard to learn, hard to use, hard to teach, work best in teams, and take too long to execute effectively. Under incident pressure they're the first thing dropped.
-->

---
layout: fact
---

# Analysts + SATs + LLMs = profit?

<!--
Can an LLM take on the tedious parts of a SAT so analysts actually use them?
-->

---
layout: section
---

# Experiments, then and now

Each SAT twice: the 2025 Streamlit app on GPT-4, then the same tool rebuilt as a Claude Artifact on Opus 5.5.

---

# Same experiments, modern stack

| | 2025 | 2026 |
|---|---|---|
| Model | OpenAI GPT-4, temperature 0 | Claude Opus 5.5 |
| Build | Hand-written Streamlit app per technique | Claude Artifact per technique, built with Claude: a stand-in for an agentic harness |
| Prompting | Zero-shot, one-line prompts; ACH in three stages | Multi-pass: KAC finds then rates against the whole report; ACH in four stages |
| Review | Read the JSON or CSV | Edit in the page: cut or add questions, re-score cells, override ratings; export |
| Inputs | Hospital ransomware (Starbursting); XZ backdoor attribution (ACH); Strider's DPRK IT-worker report (KAC) | The same three test cases |

<!--
Two things changed at once, the model and the way the tool was built, so the comparison is of approaches, not models alone.
-->

---
layout: quote
---

# "Starbursting is a brainstorming technique that focuses on generating questions rather than eliciting ideas or answers. It uses the six questions commonly asked by journalists: Who? What? How? When? Where? and Why?"

— Heuer & Pherson, _Structured Analytic Techniques for Intelligence Analysis_

<!--
SAT 01, a brainstorming technique. Note the six questions; it matters later.
-->

---

# Starbursting: what came back (2025)

| Branch | Example question |
|---|---|
| Who | Who carried out the ransomware attack on the hospital? |
| What | What was the ransom demand in the ransomware attack on the hospital? |
| When | When was the ransomware attack on the hospital discovered? |
| Where | Where did the ransomware attack on the hospital originate from? |
| Why | Why was the hospital targeted in the ransomware attack? |
| **How** | <span class="text-red-600">Never asked for. The prompt listed only who, what, when, where and why.</span> |

<!--
Three questions per branch, one shown each. Every question is a template: W-word plus "the ransomware attack on the hospital". Useful as a checklist, but it adds little a junior analyst wouldn't write in two minutes. And there is no How branch, because the 2025 prompt never asked for one.
-->

---

<img src="./images/starburst_2026.png" alt="Starbursting Artifact: four questions under each of Who, What, When, Where, Why and How for a ransomware attack on a hospital" class="h-full mx-auto object-contain" />

<!--
2026 rebuild: six branches, four questions each. All six branches come back, How included. Each question can be cut, and each branch takes your own. Check before presenting: the app labels this view "Sample questions shown for the default topic." If these are the built-in sample rather than a fresh Opus 5.5 run, generate once and re-screenshot.
-->

---

# All six branches, and real questions

| Branch | 2025 · GPT-4 | 2026 · Opus 5.5 |
|---|---|---|
| Who | Who carried out the ransomware attack on the hospital? | Who has authority to decide on paying or refusing the ransom? |
| What | What was the ransom demand in the ransomware attack on the hospital? | What data was exfiltrated before encryption? |
| When | When was the ransomware attack on the hospital discovered? | When were backups last verified as restorable? |
| Where | Where did the ransomware attack on the hospital originate from? | Where are patients being diverted while systems are down? |
| Why | Why was the hospital targeted in the ransomware attack? | Why was this hospital chosen: opportunity or deliberate targeting? |
| How | <span class="text-red-600">Not in the prompt</span> | How is patient safety being maintained during the outage? |

<!--
2025 questions were templates: a W-word plus "the ransomware attack on the hospital". 2026 questions are ones a responder would actually need answered: backups, patient diversion, who decides on paying. The missing How in 2025 was a prompt bug, not the model: the prompt listed only five of the six questions.
-->

---
layout: quote
---

# "ACH is an analytic process that identifies a complete set of alternative hypotheses, systematically evaluates data that are consistent or inconsistent with each hypothesis, and proceeds by rejecting hypotheses rather than trying to confirm what appears to be the most likely hypotheses."

— Heuer & Pherson, _Structured Analytic Techniques for Intelligence Analysis_

<!--
SAT 02: Analysis of Competing Hypotheses, a hypothesis generation and testing technique.
-->

---
layout: two-cols
---

# The finished matrix (2025)

![ACH matrix scoring 20 pieces of evidence against five XZ backdoor attribution hypotheses](./images/ach_matrix.png)

::right::

<div class="pl-8 pt-16">

| Hypothesis | Total score |
|---|--:|
| State-sponsored | 24 |
| Corporate espionage | 17 |
| Criminal group | 15 |
| Hacktivist | −16 |
| Lone wolf | −29 |

</div>

<!--
Looks rigorous: 20 pieces of evidence, five hypotheses, a clear leader. The next slide shows why it can't be trusted.
-->

---

# The evidence was invented.

| What the model "found" | What actually happened |
|---|---|
| "Found for sale on dark web marketplaces" | No public reporting of any sale |
| "Found in multiple instances of financial fraud" | Caught in pre-release Linux distributions in March 2024, before wide deployment |
| "Uses process hollowing and code injection" | Hid in liblzma and hooked sshd's RSA key check |
| _Not among the hypotheses_ | A patient persona, "Jia Tan", spent years earning maintainer trust |

**Lesson:** ungrounded ACH produces confident fiction. Give it real evidence, or don't trust the matrix.

<!--
CVE-2024-3094, discovered by Andres Freund. Double-check the "reality" column wording before presenting. The real answer, a long-con maintainer takeover, never appeared as a hypothesis, so no amount of scoring could find it.
-->

---

<img src="./images/ach_2026_header.png" alt="ACH Artifact header: Test every hypothesis against the evidence" class="w-full rounded" />

"What is the attribution for the XZ backdoor?" Four hypotheses, four pieces of evidence for and against each, no known facts supplied.

| | Hypothesis (2026 rebuild) | Net score |
|---|---|--:|
| H1 | Russian state service (SVR/APT29) ran the "Jia Tan" persona | −17 |
| H3 | Another state (North Korea, Israel, Five Eyes) using false flags | −19 |
| H4 | Non-state: exploit broker or skilled independent group | −29 |
| H2 | Chinese state-sponsored group, taking the UTC+8 stamps at face value | −52 |

<!--
Recreated from the run so it is readable; the header is the real Artifact. All four hypotheses assume the multi-year "Jia Tan" persona operation, which is what actually happened, and which never appeared in 2025. Every score is negative, yet the app still says H1 "has the most net support (−17)".
-->

---

# The matrix argues both sides of the same fact

<div class="text-sm">

| Evidence (6 of 32 rows) | Generated | H1 Russia | H2 China | H3 Other state | H4 Non-state |
|---|---|:-:|:-:|:-:|:-:|
| Several Jia Tan commits carry UTC+2/UTC+3 offsets that shift with European daylight saving time, which China's fixed UTC+8 lacks | for H1 | +4 | −5 | +1 | −1 |
| Commits cluster in Eastern European/Moscow working hours and pause on Orthodox or Russian holidays | for H1 | +4 | −4 | −2 | −2 |
| Infrastructure or code tied to the Jia Tan, Jigar Kumar or Dennis Ens personas overlaps with tooling attributed to APT29 | for H1 | +5 | −5 | −4 | −4 |
| Evidence emerges of the access being advertised or sold on exploit markets | against H1 | −4 | −4 | −3 | +5 |
| Commit timestamps, email headers and IRC activity stay in UTC+8 across the whole timeline, with no slips into other time zones | for H2 | −3 | +4 | −2 | −1 |
| Activity pauses on Chinese public holidays such as Lunar New Year, Qingming and Golden Week | for H2 | −3 | +4 | −3 | −1 |
| **Net, all 32 rows** | | **−17** | **−52** | **−19** | **−29** |

</div>

<!--
Rows transcribed from the run's matrix and shortened. Rows 1–2 and rows 5–6 can't both be true: either the commits slipped out of UTC+8 or they didn't. ACH should test hypotheses against what was observed; here the model writes the observation it needs for each hypothesis, then scores it. Rows 3–4 are "would" statements: things to look for, not things found. Confirm the 32-row total from your screenshot or CSV.
-->

---

# Closer to the real case. Still no ground truth.

| | 2025 · Streamlit + GPT-4 | 2026 · Claude Artifact + Opus 5.5 |
|---|---|---|
| Hypotheses | Generic actor types; the persona takeover never appears | All four built around the "Jia Tan" persona operation |
| Evidence | Invented facts: dark-web sale, financial fraud, process hollowing | Some tracks the public record (DST-shifting UTC+2/+3 commits, the sock-puppet personas); some is "would"; some rows contradict each other |
| Result | Confident winner: state-sponsored, +24 | Every hypothesis net negative, −17 to −52 |
| Risk | Confident fiction | Hedged, but ungrounded: the known-facts box was empty |

<!--
The "would" items are really collection requirements: what to go and look for. That is useful, but it is not evidence, and scoring it as evidence makes the matrix look more informed than it is. Verify the timezone and holiday claims against the 2024 public timestamp analyses before presenting.
-->

---
layout: quote
---

# "The Key Assumptions Check is a systematic effort to make explicit and question the assumptions (the mental model) that guide an analyst's interpretation of evidence and reasoning about any particular problem."

— Heuer & Pherson, _Structured Analytic Techniques for Intelligence Analysis_

<!--
SAT 03: Key Assumptions Check, an assessment of cause and effect technique.
-->

---
layout: two-cols
---

<img src="./images/kac_2025_output.png" alt="2025 Streamlit app output: Extracted 27 unique key assumptions, each starting The document assumes that" class="h-110 object-contain" />

::right::

# Three chunks, 27 "assumptions"

Test case: [Strider Technologies, _Inside the Shadow Network_](https://content.striderintel.com/wp-content/uploads/2025/05/Strider-Inside-Shadow-Network-Report.pdf), on North Korean IT workers.

Every item starts "The document assumes that…"

---

# It returned claims, not assumptions.

- "The document assumes that North Korean IT workers are using false identities and front companies to infiltrate Western businesses."
- "The document assumes that PRC-based entities are involved in shipping equipment for DPRK remote workers."

These are the report's findings, reworded.

<!--
Every item started with "The document assumes…" but was really a claim the report makes. A real KAC surfaces the unstated beliefs underneath those claims.
-->

---

<img src="./images/kac_2026.png" alt="Key Assumptions Check Artifact: 20 assumptions found in the Strider report: 0 solid, 7 with caveats, 13 unsupported" class="w-full rounded" />

### Twenty assumptions in the Strider report. Not one rated solid.

<!--
2026 rebuild: two chunks, 20 assumptions. 18,798 characters: 0 solid, 7 with caveats, 13 unsupported. Each card below the tally has the assumption, a quote from the report, why it got its rating, and what changes if it is wrong.
-->

---
layout: two-cols
---

# This time, actual assumptions.

**2025 · GPT-4**

"The document assumes that North Korean IT workers are using false identities and front companies to infiltrate Western businesses."

_A finding from the report, reworded._

::right::

<div class="pt-20 pl-8">

**2026 · Opus 5.5 · Unsupported**

"Organizational or personal links to sanctioned Liaoning China Trade make the 35 linked organizations affiliated with it and a meaningful indicator that they may be supporting Department 53."

"Strider's proprietary data and link analysis (Checkpoint) are accurate and complete enough that large-scale open-source collection reliably identifies genuine DPRK facilitation networks."

</div>

<!--
These are the beliefs underneath the report's claims, each with a quote, a reason, and a consequence. If the first is wrong, the report's central finding shrinks from a 35-entity network to the one company OFAC had already sanctioned, and the sanctions-exposure warning is overstated. The model also notes OFAC's blocking rule covers 50%+ ownership, not mere links.
-->

---

# 2025 vs. 2026

| Technique | 2025 · GPT-4: what broke | 2026 · Opus 5.5 Artifact: what changed |
|---|---|---|
| Starbursting | Template questions; "How" left out of the prompt | All six branches; specific, decision-relevant questions |
| ACH | Invented evidence; missed the real hypothesis | Found the real persona story; every hypothesis net negative; evidence part real, part "would" |
| Key Assumptions Check | Returned claims, not assumptions | Real assumptions, each quoted, rated and costed: 20 found, 13 unsupported |

2025: fast scaffolding, weak judgment. 2026: real analytic help, but grounding and the final call still belong to the analyst.

<!--
The biggest gain is in KAC, the most judgment-heavy of the three. ACH now frames the right story but can't pick an answer, which may be honest: XZ attribution is still open. With no facts supplied, much of its evidence is hypothetical.
-->

---
layout: section
---

# Conclusion

---

# Jevons paradox

> "It is wholly a confusion of ideas to suppose that the economical use of fuel is equivalent to a diminished consumption. The very contrary is the truth."
>
> — William Stanley Jevons, _The Coal Question_ (1865)

```mermaid {theme: 'neutral', scale: 0.8}
flowchart LR
    A[Technological advancement] --> B[Increased efficiency]
    B --> C[Lower cost or price]
    C --> D[More consumption]
    D --> E[Further demand]
    E --> B
```

<!--
Tie it back: if LLMs make SATs cheap, analysts should run more of them, not fewer.
-->

---
layout: fact
---

# AI → IA

From artificial intelligence to intelligence augmentation

---

# Five things to remember

1. LLMs are not a replacement for analysts.
2. Let computers do computer things, let humans do human things, and figure out how they work together.
3. Experimentation beats theory.
4. An AI system doesn't have to be better than a human, just better than the best available human. — Ethan Mollick
5. **Better models fixed structure and judgment, not grounding.**

---
layout: image-right
image: images/avatar.jpg
---

# Let's keep talking

- **Web:** [sroberts.io](https://sroberts.io)
- **Work:** [ent.ai](https://ent.ai) · [usu.edu](https://www.usu.edu)
- **LinkedIn:** [linkedin.com/in/scottroberts](https://www.linkedin.com/in/scottroberts/)
- **Code:** [github.com/sroberts/talk-llm-sats-ftw-code](https://github.com/sroberts/talk-llm-sats-ftw-code)

---
layout: end
---

# Thank you

Questions?
