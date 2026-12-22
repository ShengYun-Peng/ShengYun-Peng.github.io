---
layout: project
categories: papers
permalink: papers/robust-principles
id: robust-principles

# cover
feature-title: "Robust Principles: Architectural Design Principles for Adversarially Robust CNNs"
feature-description: <b>ShengYun Peng</b>, Weilin Xu, Cory Cornelius, Matthew Hull, Kevin Li, Rahul Duggal, Mansi Phute, Jason Martin, Duen Horng Chau
image: /images/featured/23_robust-principles.png
featured: true
feature-order: 20230801
venue: BMVC
year: 2023
award: Best Poster (Paper) Award
award-link: /papers/award/23_robust-principles.pdf
highlight: "#1 on RobustBench CIFAR-10 Leaderboard (2023)"
highlight-link: https://robustbench.github.io/#div_cifar10_Linf_heading
code: https://github.com/poloclub/robust-principles

# content
title: "Robust Principles: Architectural Design Principles for Adversarially Robust CNNs"
authors:
  - ShengYun Peng
  - Weilin Xu
  - Cory Cornelius
  - Matthew Hull
  - Kevin Li
  - Rahul Duggal
  - Mansi Phute
  - Jason Martin
  - Duen Horng Chau
pdf: https://arxiv.org/abs/2308.16258
video: https://www.youtube.com/watch?v=S-N1iuA0hAY
poster: /papers/posters/22_robarch.pdf
figure: /images/papers/23_robust-principles.png
figure-alt: "Design choices for robust convolutional networks at the network, block, and layer levels."
figure-width: 2451
figure-height: 1177
caption: "We synthesize a suite of generalizable architectural design principles to robustify CNNs, spanning a network’s macro and micro designs: (A) optimal range for depth and width configurations, (B) preferring convolutional over patchify stem stage, and (C) robust residual block design by adopting squeeze and excitation blocks, and non-parametric smooth activation functions. The principles consistently and markedly improve AutoAttack accuracy for CIFAR-10, CIFAR-100, and ImageNet over the wide spectrum of AT methods, model parameters, and network design spaces."
selected: false
type: conference
doi: 
bibtex: |-
  @inproceedings{peng2023robust,
    title={Robust Principles: Architectural Design Principles for Adversarially Robust {CNNs}},
    author={Peng, ShengYun and Xu, Weilin and Cornelius, Cory and Hull, Matthew and Li, Kevin and Duggal, Rahul and Phute, Mansi and Martin, Jason and Chau, Duen Horng},
    booktitle={Proceedings of the 34th British Machine Vision Conference (BMVC)},
    year={2023},
    publisher={BMVA Press}
  }
---
We aim to unify existing works' diverging opinions on how architectural components affect the adversarial robustness of CNNs. To accomplish our goal, we synthesize a suite of three generalizable robust architectural design principles: (a) optimal range for depth and width configurations, (b) preferring convolutional over patchify stem stage, and (c) robust residual block design through adopting squeeze and excitation blocks and non-parametric smooth activation functions. Through extensive experiments across a wide spectrum of dataset scales, adversarial training methods, model parameters, and network design spaces, our principles consistently and markedly improve AutoAttack accuracy: 1-3 percentage points (pp) on CIFAR-10 and CIFAR-100, and 4-9 pp on ImageNet.
