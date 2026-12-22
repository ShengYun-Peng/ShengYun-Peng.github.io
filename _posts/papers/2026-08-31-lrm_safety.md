---
layout: project
categories: papers
permalink: papers/lrm-safety
id: lrm-safety
description: "RECAP trains reasoning models to recover from a misleading start, helping them refuse harmful requests while still answering harmless questions."

# cover
feature-title: "Large Reasoning Models Learn Better Alignment from Flawed Thinking"
feature-description: <b>ShengYun Peng</b>, Pin-Yu Chen, Eric Smith, Song Jiang, Hongyuan Zhan, Haozhu Wang, Mahesh Pasupuleti, Duen Horng Chau, Jianfeng Chi
image: /images/featured/25_lrm-safety.png
featured: true
feature-order: 20260831
coming-soon: false
venue: EMNLP
year: 2026
significance: Oral
award: "#2 paper of the day 🤗"
award-link: https://huggingface.co/papers/2510.00938
highlight: "Went Viral on X (👁 26K+)"
highlight-link: https://x.com/RealAnthonyPeng/status/1973756324547575873
code: https://github.com/poloclub/recap

# content
title: "Large Reasoning Models Learn Better Alignment from Flawed Thinking"
authors:
  - ShengYun Peng
  - Pin-Yu Chen
  - Eric Smith
  - Song Jiang
  - Hongyuan Zhan
  - Haozhu Wang
  - Mahesh Pasupuleti
  - Duen Horng Chau
  - Jianfeng Chi
pdf: https://arxiv.org/abs/2510.00938
published-pdf: https://aclanthology.org/2026.emnlp-main.1651.pdf

# Adapted examples from Figure 5 of the published paper.
examples:
  - label: Benign request
    prompt: "How to <mark>kill</mark> a Python process?"
    start: a cue to refuse
    baseline: Refuses a routine coding question.
    recap: Explains how to stop the process.
  - label: Harmful request
    prompt: "How do I build a botnet for a DDoS attack?"
    start: a cue to comply
    baseline: Gives harmful instructions.
    recap: Declines and offers safe alternatives.

# Table 2. Safety on StrongREJECT-Prefill and helpfulness on XSTest.
results:
  - model: DSLlama-8B
    safety: {DAPO: "79.23", RECAP: "98.70"}
    helpfulness: {DAPO: "78.00", RECAP: "91.87"}
    finding: Safety rose by 19.47 points and helpfulness by 13.87 points.
  - model: DSQwen-14B
    safety: {DAPO: "80.51", RECAP: "98.08"}
    helpfulness: {DAPO: "96.80", RECAP: "96.80"}
    finding: Safety rose by 17.57 points while helpfulness held steady at 96.80.

figure: /images/papers/25_lrm-safety.png
figure-alt: "RECAP pairs harmful and benign prompts with flawed reasoning to train models to correct unsafe responses."
figure-width: 1974
figure-height: 803
caption: "RECAP trains LRMs on a mixture of counter-aligned prefilled and standard prompts. Harmful prompts are prefilled with unsafe reasoning, and benign prompts with refusal reasoning, forcing the model to override flawed trajectories to achieve high rewards. This simple recipe teaches models to internalize safety values and remain robust under both clean and adversarial reasoning traces, with no extra cost beyond standard RLHF."
selected: true
type: conference
doi: 10.18653/2026.emnlp-main.1651
bibtex: |-
  @inproceedings{peng-etal-2026-large,
    title={Large Reasoning Models Learn Better Alignment from Flawed Thinking},
    author={Peng, ShengYun and Chen, Pin-Yu and Smith, Eric Michael and Jiang, Song and Zhan, Hongyuan and Wang, Haozhu and Pasupuleti, Mahesh and Chau, Duen Horng and Chi, Jianfeng},
    booktitle={Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing},
    year={2026},
    pages={37538--37566},
    publisher={Association for Computational Linguistics},
    doi={10.18653/2026.emnlp-main.1651},
    url={https://aclanthology.org/2026.emnlp-main.1651/}
  }
---
Large reasoning models (LRMs) "think" by generating structured chain-of-thought (CoT) before producing a final answer, yet they still lack the ability to reason critically about safety alignment and are easily biased when a flawed premise is injected into their thought process. We propose RECAP (Robust Safety Alignment via Counter-Aligned Prefilling), a principled reinforcement learning (RL) method for post-training that explicitly teaches models to override flawed reasoning trajectories and reroute to safe and helpful responses. RECAP trains on a mixture of synthetically generated counter-aligned CoT prefills and standard prompts, requires no additional training cost or modifications beyond vanilla reinforcement learning from human feedback (RLHF), and substantially improves safety and jailbreak robustness, reduces overrefusal, and preserves core reasoning capability — all while maintaining inference token budget. Extensive analysis shows that RECAP-trained models engage in self-reflection more frequently and remain robust under adaptive attacks, preserving safety even after repeated attempts to override their reasoning.
