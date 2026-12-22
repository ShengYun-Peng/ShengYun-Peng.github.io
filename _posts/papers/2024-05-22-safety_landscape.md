---
layout: project
categories: papers
permalink: papers/llm-safety-landscape
id: llm-safety-landscape

# cover
feature-title: "Navigating the Safety Landscape: Measuring Risks in Finetuning Large Language Models"
feature-description: <b>ShengYun Peng</b>, Pin-Yu Chen, Matthew Hull, Duen Horng Chau
image: /images/featured/24_safety-landscape.png
featured: true
feature-order: 20240522
coming-soon: false
venue: NeurIPS
year: 2024
award: 
award-link: 
highlight: "Went Viral on X (👁 21K+)"
highlight-link: https://x.com/RealAnthonyPeng/status/1797996615426539874?s=20
code: https://github.com/ShengYun-Peng/llm-landscape

# content
title: "Navigating the Safety Landscape: Measuring Risks in Finetuning Large Language Models"
authors:
  - ShengYun Peng
  - Pin-Yu Chen
  - Matthew Hull
  - Duen Horng Chau
pdf: https://arxiv.org/abs/2405.17374
figure: /images/papers/24_safety-landscape.png
figure-alt: "The safety basin around aligned model weights and the changes that occur during harmful and benign finetuning."
figure-width: 1752
figure-height: 1284
caption: "<b>A</b>. \"Safety basin\", a new phenomenon observed universally in the model parameter space of popular open-source LLMs. Our discovery inspires us to propose the new VISAGE safety metric that measures the safety in LLM finetuning by probing its safety landscape.
<b>B</b>. Visualizing the safety landscape of the aligned model also enables us to understand why finetuning with harmful data compromises safety but finetuning with both harmful and safe data preserves the safety."
selected: true
type: conference
doi: 10.52202/079017-3032
bibtex: |-
  @inproceedings{peng2024navigating,
    title={Navigating the Safety Landscape: Measuring Risks in Finetuning Large Language Models},
    author={Peng, ShengYun and Chen, Pin-Yu and Hull, Matthew and Chau, Duen Horng},
    booktitle={Advances in Neural Information Processing Systems},
    year={2024},
    volume={37},
    pages={95692--95715},
    publisher={Curran Associates, Inc.},
    doi={10.52202/079017-3032},
    url={https://proceedings.neurips.cc/paper_files/paper/2024/file/ada93fa6643735f294be51dc31eebbd4-Paper-Conference.pdf}
  }
---
Safety alignment is the key to guide the behaviors of large language models (LLMs) are in line with human preferences and restrict harmful behaviors at inference time, but recent studies show that it can be easily compromised by finetuning with only a few adversarially designed training examples. We aim to measure the risks in finetuning LLMs through navigating the LLM safety landscape. We discover a new phenomenon observed universally in the model parameter space of popular open-source LLMs, termed as "safety basin": randomly perturbing model weights maintains the safety level of the original aligned model in its local neighborhood. Our discovery inspires us to propose the new VISAGE safety metric that measures the safety in LLM finetuning by probing its safety landscape. Visualizing the safety landscape of the aligned model enables us to understand how finetuning compromises safety by dragging the model away from the safety basin. LLM safety landscape also highlights the system prompt’s critical role in protecting a model, and that such protection transfers to its perturbed variants within the safety basin. These observations from our safety landscape research provide new insights for future work on LLM safety community.