---
layout: project
categories: papers
permalink: papers/llm-self-defense
id: llm-self-defense

# cover
feature-title: "LLM Self Defense: By Self Examination, LLMs Know They Are Being Tricked"
feature-description: Mansi Phute, Alec Helbling, Matthew Hull, <b>ShengYun Peng</b>, Sebastian Szyller, Cory Cornelius, Duen Horng Chau
image: /images/featured/23_llm-self-defense.png
featured: true
feature-order: 20230901
coming-soon: false
venue: ICLR Tiny Papers Track
year: 2024
award: Deployed by ADP
code: https://github.com/poloclub/llm-self-defense
code-stars: 53

# content
title: "LLM Self Defense: By Self Examination, LLMs Know They Are Being Tricked"
authors:
  - Mansi Phute
  - Alec Helbling
  - Matthew Hull
  - ShengYun Peng
  - Sebastian Szyller
  - Cory Cornelius
  - Duen Horng Chau
pdf: https://arxiv.org/abs/2308.07308
figure: /images/papers/23_llm-self-defense.png
figure-alt: "A second language model checks a generated response for harmful content before it reaches the user."
figure-width: 750
figure-height: 470
caption: "LLM SELF DEFENSE detects if the response to a user prompt is harmful. An LLM could be subjected to a nefarious prompt and produce malevolent output. However, LLM SELF DEFENSE can be used to detect if its own response is harmful by presenting the response to another LLM instance with instructions on how to detect harmful text without requiring any additional data, pre-processing or training."
selected: false
type: conference
doi: 
bibtex: |-
  @inproceedings{phute2024llm,
    title={{LLM} Self Defense: By Self Examination, {LLMs} Know They Are Being Tricked},
    author={Phute, Mansi and Helbling, Alec and Hull, Matthew and Peng, ShengYun and Szyller, Sebastian and Cornelius, Cory and Chau, Duen Horng},
    booktitle={ICLR 2024 Tiny Papers Track},
    year={2024},
    url={https://openreview.net/forum?id=YoqgcIA19o}
  }
---
Large language models (LLMs) are popular for high-quality text generation but can produce harmful content, even when aligned with human values through reinforcement learning. Adversarial prompts can bypass their safety measures. We propose "LLM Self Defense", a simple approach to defend against these attacks by having an LLM screen the induced responses. Our method does not require any fine-tuning, input preprocessing, or iterative output generation. Instead, we incorporate the generated content into a pre-defined prompt and employ another instance of an LLM to analyze the text and predict whether it is harmful. We test LLM Self Defense on GPT 3.5 and Llama 2, two of the current most prominent LLMs against various types of attacks, such as forcefully inducing affirmative responses to prompts and prompt engineering attacks. Notably, LLM Self Defense succeeds in reducing the attack success rate to virtually 0 using both GPT 3.5 and Llama 2.
