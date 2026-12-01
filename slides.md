---
transition: none
theme: default
title: LLM SATs FTW
description: Augmenting Analyst Decision Making with AI driven Structured Analytic Techniques
author: Scott J Roberts
lang: en
layout: intro
---

# LLM SATs FTW

<!-- TODO(#7): Event line below says "SANS Emerging Threat Summit 2025" — update for the next venue (or make it a placeholder). -->
<!-- TODO(#5): Talk content is from May 2025. Refresh the AI material for 2026 (reasoning models, agents/tool use, MCP, multi-agent critique). -->
<!-- TODO(#10): Repo cleanup — remove the committed 14MB `typescript` terminal recording and `.DS_Store` (also scrub from git history, repo is public — already in .gitignore); delete template leftovers (_example.md, pages/imported-slides.md, components/Counter.vue, snippets/, unused images/onedoes_sats.jpg); replace boilerplate README; fill or delete empty LICENSE.MD / CONTRIBUTING.md; pick Netlify OR Vercel; upgrade Slidev 51. -->
<!-- TODO(misc): Most slides have no speaker notes — add them. -->

Augmenting Analyst Decision Making with AI driven Structured Analytic Techniques

<div class="absolute bottom-10">
  <span class="font-600">
    Scott J Roberts - SANS Emerging Threat Summit 2025
  </span>
</div>

---
layout: image-right
image: https://avatars.githubusercontent.com/u/44774?v=4
---

# Scott J Roberts

<!-- TODO(#7): Verify bio is current (USU / Taurus.blue roles). -->
<!-- TODO(#10): Avatar image is hotlinked from GitHub — download into images/ so the deck works offline. -->

- Instructor of Cyber Security<br>@ [Utah State University](https://www.usu.edu)
- Founder @ [Taurus.blue](https://taurus.blue)
- Author of Intelligence Driven Incident Response with Rebekah Brown
- _Former_ SANS 578 Instructor

---
layout: section
---

# Threat, Problems, & Solutions

---
level: 2
layout: fact
---

# Threat:<br>Cognitive Bias

## A systematic deviation from the truth based on **System 1** thinking.

---
level: 2
layout: quote
---

# "Structured analysis is a mechanism by which internal thought processes are externalized in a systemic and transparent manner so that they can be shared, built on, and easily critiqued by others."

~ Structured Analytic Techniques for Intelligence Analysis by Heuer & Pherson

---

# The Problem

# SATs are hard to learn, hard to use, hard to teach, work best in teams, and take too long to execute effectively.


---
level: 2
layout: fact
---

# Analysts + SATs + LLMs == Profit??

---
layout: section
---

# Experiments

<!-- TODO(#6): Add a methodology slide after this section header: model + version, prompt structure per SAT, what the human reviewed, how output quality was judged. -->
<!-- TODO(#5): Add a "what I used then vs. now" slide; ideally re-run all three experiments on a current model. -->


---

# SAT: Starbursting

## "**Starbursting** is a brainstorming technique that focuses on generating questions rather than eliciting ideas or answers. It uses the six questions commonly asked by journalists: Who? What? How? When? Where? and Why?"

### ~ Structured Analytic Techniques for Intelligence Analysis by Heuer & Pherson

<!-- TODO(#4): Definition promises six questions (incl. How) — the demo output only has five. -->

<!-- A Brainstorming technique -->

---
title: Starbursting
---

# Starbursting

<!-- TODO(#4): Generated questions are templated ("<W-word> … ransomware attack on the hospital?") and add little. Show a better prompt's output side by side, or call this out as the weakest result. -->
<!-- TODO(#6): Name the model and show the prompt used. -->

- Built a Streamlit app to run the Starbursting SAT
- Zero shot based on the SAT
    - Given a scenario, generate questions for who, what, when, where, why, and how
- Output a JSON file with the results for human review
- **Test Case:** A ransomware attack on a hospital

---
title: Starbursting Screenshot 1
layout: image
image: images/starburst_1.png
---

---
title: Starbursting Screenshot 2
layout: image
image: images/starburst_2.png
---
 
---
title: Starbursting JSON
level: 2
---

<!-- TODO(#4): JSON has no "answer_how" key — regenerate with all six questions. -->

```json
{
  "topic": "A ransomware attack on a hospital",
  "answer_who": [
    "Who carried out the ransomware attack on the hospital?",
    "Who was affected by the ransomware attack on the hospital?",
    "Who responded to the ransomware attack on the hospital?"
  ],
  "answer_what": [
    "What was the impact of the ransomware attack on the hospital?",
    "What measures were taken to mitigate the ransomware attack on the hospital?",
    "What was the ransom demand in the ransomware attack on the hospital?"
  ],
  "answer_when": [
    "When did the ransomware attack on the hospital occur?",
    "When was the ransomware attack on the hospital discovered?",
    "When was the ransomware attack on the hospital resolved?"
  ],
  "answer_where": [
    "Where did the ransomware attack on the hospital originate from?",
    "Where were the hospital's systems affected by the ransomware attack?",
    "Where was the response to the ransomware attack coordinated from?"
  ],
  "answer_why": [
    "Why was the hospital targeted in the ransomware attack?",
    "Why was the ransomware attack on the hospital successful?",
    "Why did the ransomware attack on the hospital cause the damage it did?"
  ]
}
```

---
level: 2
---
# Starbursting Visual Output

<!-- TODO(#4): Mindmap has no "How" branch — add it once the JSON is regenerated. -->

```mermaid {theme: 'neutral', scale: 0.8}
---
config:
  theme: neo
---
mindmap
  root((A ransomware attack on a hospital))
    Who
      Who carried out the ransomware attack on the hospital?
      Who was affected by the ransomware attack on the hospital?
      Who responded to the ransomware attack on the hospital?
    What
      What was the impact of the ransomware attack on the hospital?
      What measures were taken to mitigate the ransomware attack on the hospital?
      What was the ransom demand in the ransomware attack on the hospital?
    When
      When did the ransomware attack on the hospital occur?
      When was the ransomware attack on the hospital discovered?
      When was the ransomware attack on the hospital resolved?
    Where
      Where did the ransomware attack on the hospital originate from?
      Where were the hospital's systems affected by the ransomware attack?
      Where was the response to the ransomware attack coordinated from?
    Why
      Why was the hospital targeted in the ransomware attack?
      Why was the ransomware attack on the hospital successful?
      Why did the ransomware attack on the hospital cause the damage it did?
```

---

# SAT: Analysis of Competing Hypotheses (ACH)

## "**Analysis of Competing Hypotheses (ACH)** is an analytic process that identifies a complete set of alternative hypotheses, systematically evaluates data that are consistent or inconsistent with each hypothesis, and proceeds by rejecting hypotheses rather than trying to confirm what appears to be the most likely hypotheses."

### ~ Structured Analytic Techniques for Intelligence Analysis by Heuer & Pherson

<!-- A Hypothesis Generation and Testing technique -->

---
title: ACH
---

# Analysis of Competing Hypotheses

<!-- TODO(#5): Re-run with grounded evidence (retrieval or analyst-supplied evidence) instead of model-generated evidence. -->
<!-- TODO(#6): Name the model and show the prompts for each of the three stages. -->

- Built a Streamlit app to run the ACH SAT
- Multi stage process based on the SAT
    - Accepts a complex question
    - First API Call: Generate a list of hypotheses
    - Second Set of API Calls: Generate a list of evidence
    - Third Set of API Calls: Score every piece of evidence against every hypothesis
- Output a CSV file with the results for human review
- **Test Case:** Who was behind the XZ backdoor?

---
title: ACH Screenshot 1
layout: image
image: images/ach_1.png
level: 2
---

---
title: ACH Screenshot 2
layout: image
image: images/ach_2.png
level: 2
---

---
title: ACH Screenshot 3
layout: image
image: images/ach_3.png
level: 2
---

---
title: ACH Output
level: 2
---

<!-- TODO(#2): The evidence in this matrix (ach.csv) is hallucinated — "for sale on dark web marketplaces", "used in financial fraud", "process hollowing" are all false for XZ (multi-year maintainer-takeover of liblzma). Hypotheses also miss the obvious one: a patient long-con operator who became a maintainer. Call this out explicitly and turn it into the "ungrounded ACH produces confident fiction" lesson. -->

![ACH Matrix](./images/ach_matrix.png)

---

# SAT: Key Assumptions Check

## "The **Key Assumptions Check** is a systematic effort to make explicit and question the assumptions (the mental model) that guide an analyst's interpretation of evidence and reasoning about any particular problem."

### ~ Structured Analytic Techniques for Intelligence Analysis by Heuer & Pherson

<!-- An Assessment of Cause and Effect Technique-->

---
layout: image-right
image: images/strider.png
---
# Key Assumptions Check

<!-- TODO(#6): "Zero-shot classification of the text" is vague — say what was classified, with which model and prompt. -->

- Built a Streamlit app to run the Key Assumptions Check SAT
    - Accepts a PDF file, extracts text
    - Zero-shot classification of the text
    - Generates a list of key assumptions
- **Test Case:** [Strider Technologies - Inside the Shadow Network](https://content.striderintel.com/wp-content/uploads/2025/05/Strider-Inside-Shadow-Network-Report.pdf)
    - The report is about North Korean IT workers and their involvement in cybercrime

---
title: Key Assumptions Check Screenshot 1
layout: image
image: images/kac_1.png
---

---
title: Key Assumptions Check Screenshot 2
layout: image
image: images/kac_2.png
---

---

# Key Assumptions Check

<!-- TODO(#3): These are the report's claims/findings reworded as "The document assumes…", not underlying assumptions (e.g. "attribution indicators are reliable", "front companies are knowingly complicit"). Call out the claim-vs-assumption confusion as a teaching moment. -->

- The document assumes that IT workers are involved in the manipulation of cryptocurrency markets, including the use of malware to mine cryptocurrencies.
- The document assumes that North Korean IT workers are dispatched abroad to countries like the PRC, Russia, Southeast Asia, Africa, and the Middle East.
- The document assumes that North Korean IT workers are involved in cybercrime activities such as hacking, ransomware deployment, and intellectual property theft.
- The document assumes that North Korean IT workers are using false identities and front companies to infiltrate Western businesses.
- The document assumes that PRC-based entities are involved in shipping equipment for DPRK remote workers.
- The document assumes that PRC-based front companies are facilitating the global operations of fraudulent North Korean IT workers.

[...]

---
level: 2
layout: fact
---

# Results & Limitations

## Well it depends...

<!-- TODO(#1): This is the slide the talk builds to and it's empty. Add a per-SAT scorecard: useful? time vs. doing it by hand? what went wrong? would a human have done better? -->
<!-- TODO(#2/#3/#4): Pull the ACH hallucinations, KAC claim/assumption confusion, and shallow Starbursting questions into the limitations here. -->

---
layout: section
---
# Conclusion

---
layout: two-cols-header
level: 2
---
# Jevons Paradox

<!-- TODO(#8): Cite Jevons, *The Coal Question* (1865) instead of PhilosophyTerms.com (the quote is their wording, so it needs rephrasing). -->
<!-- TODO(#9): Tie this to the thesis — does cheaper analysis mean analysts run more SATs, not fewer? Currently feels like an abrupt pivot. -->

::left::

## "The Jevons Paradox is when making something work better actually leads to using more of it, not less."

### ~_PhilosophyTerms.com: Jevons Paradox_

::right::

```mermaid {theme: 'neutral', scale: 0.8}
---
id: 38a3f8d5-4955-4258-9702-0cb303ee4a18
---
flowchart TD
    A[Technological Advancement] --> B[Increased Efficiency]
    B --> C[Cost or Price Reduction]
    C --> D[Increased Consumption]
    D --> E[Economic Growth]
    E --> F[Further Demand for Resources]
    F --> B
```

<!-- Source: https://philosophyterms.com/jevons-paradox/ -->

---
level: 2
layout: fact
---

# AI → IA
## Artificial Intelligence to Intelligence Augmentation


---

# Takeaways

<!-- TODO(#6): "Experimentation is always better than theory" needs the methodology/results slides to back it up. -->

- LLMs are not a replacement for Analysts
- Let computers do computer things, let humans do human things, and figure out how they work together
- Experimentation is always better than theory
- An AI system doesn't have to be better than a human, just better than the best available human (~ Ethan Mollick)

---
title: Vibe Check
layout: image
image: https://i.kym-cdn.com/entries/icons/original/000/053/522/vibe_vibe.jpg
---

<!-- TODO(#10): Hotlinked meme image — download into images/ so the deck works offline. -->

---
layout: image-right
image: https://avatars.githubusercontent.com/u/44774?v=4
---

# Contact

<!-- TODO(#7): Verify contact links/affiliations are current. -->
<!-- TODO(#10): Hotlinked GitHub avatar — use a local copy. -->

- [sroberts.io](https://sroberts.io)
- [taurus.blue](https://taurus.blue) & [usu.edu](https://www.usu.edu)
- [linkedin.com/in/scottroberts](https://www.linkedin.com/in/scottroberts/)
- [github.com/sroberts/talk-llm-sats-ftw-code](https://github.com/sroberts/talk-llm-sats-ftw-code)

---
layout: end
---

# Thank You!!!
