---
layout: project
categories: papers
permalink: papers/llm-safety-survey
id: llm-safety-survey

# cover
feature-title: "Interpretation Meets Safety: A Survey on Interpretation Methods and Tools for Improving LLM Safety"
feature-description: Seongmin Lee, Aeree Cho, Grace Kim, <b>ShengYun Peng</b>, Mansi Phute, Duen Horng Chau
image: /images/featured/25_safety-survey.png
featured: true
feature-order: 20250605
coming-soon: false
venue: EMNLP
year: 2025
award: 
award-link: 
highlight: "Went Viral on LinkedIn (❤️ 340+)"
highlight-link: https://www.linkedin.com/posts/seongmin-lee-8b8a97209_im-excited-to-share-that-our-paper-interpretation-share-7364271836429230080-e8ba?utm_source=share&utm_medium=member_desktop&rcm=ACoAACSpufMBbS3PQLPmcyNOfzTepJ80Jt1S5gc
code:

# content
title: "Interpretation Meets Safety: A Survey on Interpretation Methods and Tools for Improving LLM Safety"
authors:
  - Seongmin Lee
  - Aeree Cho
  - Grace Kim
  - ShengYun Peng
  - Mansi Phute
  - Duen Horng Chau
pdf: https://arxiv.org/abs/2506.05451
figure: /images/papers/25_safety-survey.png
figure-alt: "A map connects interpretation techniques to safety improvements at each stage of an LLM workflow."
figure-width: 3255
figure-height: 1299
caption: "Visual overview of our survey's unified framework bridging LLM interpretation and safety, summarizing the connections between safety-focused interpretation methods, the safety enhancements they inform, and the tools that operationalize them. We organize surveyed research using a novel taxonomy based on LLM workflow: training, input tokens, inference, and generation."
selected: false
type: conference
doi: 10.18653/v1/2025.emnlp-main.1091
bibtex: |-
  @inproceedings{lee-etal-2025-interpretation,
    title={Interpretation Meets Safety: A Survey on Interpretation Methods and Tools for Improving {LLM} Safety},
    author={Lee, Seongmin and Cho, Aeree and Kim, Grace C. and Peng, ShengYun and Phute, Mansi and Chau, Duen Horng},
    booktitle={Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing},
    year={2025},
    pages={21503--21534},
    publisher={Association for Computational Linguistics},
    doi={10.18653/v1/2025.emnlp-main.1091},
    url={https://aclanthology.org/2025.emnlp-main.1091/}
  }
---
As large language models (LLMs) see wider real-world use, understanding and mitigating their unsafe behaviors is critical. Interpretation techniques can reveal causes of unsafe outputs and guide safety, but such connections with safety are often overlooked in prior surveys. We present the first survey that bridges this gap, introducing a unified framework that connects safety-focused interpretation methods, the safety enhancements they inform, and the tools that operationalize them. Our novel taxonomy, organized by LLM workflow stages, summarizes nearly 70 works at their intersections. We conclude with open challenges and future directions. This timely survey helps researchers and practitioners navigate key advancements for safer, more interpretable LLMs.