---
layout: project
categories: papers
permalink: papers/agent-amendments
id: agent-amendments
featured: false
selected: false
summary: true
title: "The Agent Amendments: Repairing exams for trustworthy evaluation"
authors:
  - Matthew Hull
  - Alex Greenhalgh
  - Jonathan Bodea
  - Aeree Cho
  - ShengYun Peng
  - Ali Payani
  - Duen Horng Chau
venue: AAAI-27 Workshop on LLM Agents Under Threat in Cyberspace
year: 2027
type: workshop
pdf: https://arxiv.org/abs/2612.04609
code: https://github.com/poloclub/agent-amendments
video: https://youtu.be/L2w6IgbBPG0
figure: /images/papers/26_agent-amendments.png
figure-alt: "Map of flaws in Agents’ Last Exam grouped by task specification, environment, agent, and grader."
figure-width: 2110
figure-height: 1409
caption: "Figure 3. Where flaws arise in Agents’ Last Exam. The map groups each flaw by the component responsible and counts the tasks it affected in at least one run."
bibtex: |-
  @article{hull2026agentamendments,
    title={The Agent Amendments: Repairing Exams for Trustworthy Evaluation},
    author={Hull, Matthew and Greenhalgh, Alex and Bodea, Jonathan and Cho, Aeree and Peng, ShengYun and Payani, Ali and Chau, Duen Horng},
    journal={arXiv preprint arXiv:2612.04609},
    year={2026}
  }
---
When an AI agent fails a benchmark task, how much of the failure can we attribute to the test itself? We audit the task instructions, execution environment, agent software, and grader in Agents’ Last Exam (ALE). We find that the software can discard task requirements when it shortens a long conversation, while the environment can allow internet access on tasks that prohibit it. We introduce the Agent Amendments to correct these and other flaws, then evaluate seven models on the Linux tasks in ALE-Claw. Every open-weight model gains more from the repairs than either GPT model. Qwen3.8-27B gains 8.4 percentage points, bringing its score to 67.4%, within 0.4 points of GPT-6.1 Terra.
