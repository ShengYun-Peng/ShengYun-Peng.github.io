---
layout: home
title: Home
image: /images/2026-phd-square.webp
redirect_from: /about/
---

<div id="intro-wrapper" class="l-middle">
	<h1 id="intro-title">Anthony Peng</h1>
	<!-- <div id="intro-subtitle">CS PhD at Georgia Tech</div> -->

	<div id="intro-content">
		<div id="intro-text">
			<div class="intro-greeting">
				Hi, I'm Anthony, a CS&nbsp;PhD at <span class="intro-school"><img class="intro-logo" width="19" src="/images/gatech.svg" alt=""> Georgia Tech.</span>
			</div>
			<div style="height: 0.5rem"></div>
			<div>
				My research aims to make <b>foundation models safe and reliable as their capabilities scale</b>. I develop training methods and design principles that strengthen safety during adaptation and reasoning, improve robustness and visual understanding, and expand capabilities within practical data and compute budgets.
			</div>
			<div style="height: 0.5rem"></div>
			<div>
				My dissertation, advised by <a href="http://www.cc.gatech.edu/~dchau/">Polo Chau</a>, has elevated foundational AI efforts across leading technology organizations, including Nvidia, Meta, IBM Research, Intel Lab, and ADP.
			</div>

			<!-- <div>
				research advances <b>safer, more efficient, and robust AI systems at scale</b> &mdash; spanning training, inference, and deployment &mdash; by tackling core challenges in safety alignment, inference efficiency, and scalable system design across language, vision, and multimodal models:
				<b> &bull; Advancing Safety Alignment Throughout Model Training</b>: LLM safety basin, the first framework explaining how minimal unsafe data can collapse alignment during fine-tuning (<a href="https://arxiv.org/abs/2405.17374">NeurIPS'24</a>); robust CNN architectures that achieved SOTA on RobustBench (<a href="https://arxiv.org/abs/2308.16258">BMVC'23, Best Poster Award</a>); dynamic safety shaping framework for LLM finetuning risk mitigation (<a href="https://arxiv.org/abs/2505.17196">NeurIPS'25</a>).
				<br>
				<b> &bull; Optimizing Inference for Scalability and Throughput</b>: video VLM scaling study for optimal inference (<a href="https://arxiv.org/abs/2505.18855">ACL'25</a>); token reduction method that doubles LLM inference throughput (In Submission); a scalable framework that empowers MLLMs to understand composite images (<a href="https://arxiv.org/abs/2412.05243">ICCV'25</a>).
				<br>
				<b> &bull; Bridging Research and Deployment for Real-World Impact</b>: UniTable, a modular table parsing system with 539 stars (workshops at <a href="https://arxiv.org/abs/2311.05565">NeurIPS'23 (oral)</a>, <a href="https://arxiv.org/abs/2402.15578">AAAI'24 (oral)</a>, &amp; <a href="https://arxiv.org/abs/2403.04822">NeurIPS'24</a>); distributed systems tutorials on <a href="https://medium.com/polo-club-of-data-science/multi-gpu-training-in-pytorch-with-code-part-1-single-gpu-example-d682c15217a8">Medium</a> (33K+ readers).
			</div>
			<div style="height: 1rem"></div>
			<div>
				I am fortunate to have collaborated with researchers, developers, scientists, and engineers at 
				<img class="intro-logo" style="width: 19px; padding-bottom: 5px;" src="/images/gatech.svg"> Georgia Tech, 
				<img class="intro-logo" style="width: 20px; padding-bottom: 3px;" src="/images/meta.png"> Meta, 
				<img class="intro-logo" style="width: 28px; padding-bottom: 3px;" src="/images/ibm.png"> IBM Research, 
				<img class="intro-logo" style="width: 33px; padding-bottom: 3px;" src="/images/intel.svg"> Intel Lab, 
				<img class="intro-logo" style="width: 34px; padding-bottom: 3px;" src="/images/adp.png"> ADP, 
				<img class="intro-logo" style="width: 24px; padding-bottom: 3px;" src="/images/ucla.svg"> UCLA. 
			</div> -->
		</div>
		<div id="intro-sidebar">
			<div id="intro-image-wrapper">
				<img id="intro-image" src="{{ page.image | relative_url }}" width="1254" height="1254" alt="Anthony Peng" fetchpriority="high">
			</div>
			<div id="intro-title-socials">
				{% for link in site.data.social-links %}
					{% if link.on-homepage == true %}
						{% include social-link.html link=link %}
					{% endif %}
				{% endfor %}
			</div>
			<div id="everything-else">
				<a id="say-hello" href="mailto:{{ site.email }}" aria-controls="email-options"><i class="fas fa-envelope icon-right-space" aria-hidden="true"></i>Say Hello</a>
				<a href="{{ '/cv/' | relative_url }}"><div>CV</div></a>
			</div>
			<div id="email-options" hidden>
				<span>{{ site.email }}</span>
				<a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to={{ site.email | url_encode }}" target="_blank" rel="noopener">Compose in Gmail</a>
				<button type="button" aria-live="polite">Copy email</button>
			</div>
		</div>
	</div>
</div>


<hr class="l-middle home-hr">

<div class="highlights-heading l-middle" id="research">
	<h2 class="feature-title">Research Highlights</h2>
	<a href="{{ '/cv/' | relative_url }}#publications">All publications <span aria-hidden="true">&rarr;</span></a>
</div>
<div style="height: 1rem"></div>
<div class="cover-wrapper cover-wrapper-1-col l-page">
	{% assign sortedPublications = site.categories.papers | sort: 'feature-order' | reverse %}
	{% for feature in sortedPublications %}
		{% if feature.featured == true %}
			{% include feature.html feature=feature %}
		{% endif %}
	{% endfor %}
</div>

<div style="height: 4rem"></div>



[gt]: http://www.gatech.edu "Georgia Tech"
[cse]: http://cse.gatech.edu "Georgia Tech Computational Science and Engineering"
[coc]: http://www.cc.gatech.edu "Georgia Tech College of Computing"

[cv]: {{ site.url }}/cv
[polo]: http://www.cc.gatech.edu/~dchau/ "Polo Chau"
[poloclub]: http://poloclub.gatech.edu "Polo Club of Data Science"

<!-- <img class="intro-logo" style="width: 19px; padding-bottom: 5px;" src="/images/poloclub.png"> <a href="http://poloclub.gatech.edu">Polo Club of Data Science</a> -->

<!-- I have strong interests in building reliable algorithms and toolkits that understand, fortify and democratize AI security with an eye towards scalability and practicality in real-world settings.  -->

<!-- , with an emphasis on enhancing deep learning algorithm safety and explainability. I achieve this through methods of architecture modification, multi-task learning, and visualizing model behavior under adversarial attacks. My work also spans application domains such as multimodal systems, object detection, object tracking, table representation learning, and structural health monitoring. -->


<!-- In general, I have strong interests in creating scalable, efficient, and robust multimodal models.
scalable and practical AI security algorithms and toolkits. -->
