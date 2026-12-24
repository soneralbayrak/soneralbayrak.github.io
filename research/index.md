---
title: Research
description: >-
  What Soner Albayrak works on and why: the conformal bootstrap, correlators
  in anti-de Sitter space and holography, and the cosmological bootstrap.
last_revised: 2026-12-24
math: true
translation:
  lang: tr
  url: /tr/research/
  label: Türkçe
toc:
  - { id: bootstrap,  title: The Bootstrap }
  - { id: cosmo,      title: Holography and Cosmology }
  - { id: numeric,    title: Numerical Techniques in Physics }
  - { id: foundational,  title: Foundational Problems }
  - { id: students,  title: For Students }
---
{%- comment -%}
DRAFT. This text was written from your CV, your METU group page and the
subjects of your papers so that the page has a shape to start from; it is
meant to be rewritten in your own words. Sections are `## Heading {#id}`,
numbered automatically; keep the `toc:` list above in the same order.
The Turkish twin is tr/research/index.md: when something changes here,
change it there too.
{%- endcomment -%}

<p class="lead"> It is a blurry line between consuming knowledge and producing it: I am actively learning about a diverse range of topics, from machine learning and quantum information to conformal symmetries and quantum gravity. The fields to which I have had contributed are much more limited though, please see my research articles on <a href="https://inspirehep.net/authors/1375262">INSPIRE<span class="ft">web</span></a>. Below, I provide a brief motivation for a selection of these fields.</p>

## The Bootstrap {#bootstrap}

We natural scientists used to hope that elegance and beauty would lead us to the unique description of the nature. Ancient people believed perfection was to be found in the trajectories of celestial objects, renaissance philosophers sought it in the mathematical descriptions, and scientists as late as early 20th century giants (Einstein being a prime example) took elegance as part of their scientific criteria.

Modern perspective is different. We now posit the existence of an abstract object, *a theory space*, and we try to understand it even if we do not fully understand where our universe is in this space.

Certain convincing arguments, sociological or scientific, can be provided as to why we do it. But it matters not: we want to understand not only what our universe is but how it would have been (or even what *a parallel universe* might be) if it lived on a different point in this theory space.

Bootstrap is an approach to explore the theory space. It is an *umbrella term*; it is not a particular technique or a certain technology but rather a *philosophy* that one can use as a meta-principle in any branch of theoretical physics.

In a mere sentence, the gist of the bootstrap philosophy is simple: if you can not fully understand the theory space with the available physical models and mathematical theorems, do not try to make progress by making *more and more assumptions*; instead, rely on fundamental principles we hold to be true to *carve out* the theory space!

There is a more philosophical side to the bootstrap regarding the usage of *constructivism* in Physics; but operationally, it could not be simpler: one uses available principles (such as unitarity, locality, causality, and so on) and demand internal consistency to explore the subset of theory space where our universe can actually be!

Bootstrap has been used as the meta-principle in a multitude of research programs; *conformal bootstrap*, *s-matrix bootstrap*, and *cosmological bootstrap* are some interesting examples! My own doctoral dissertation was part of the ongoing conformal bootstrap research, but I am interested in many of these programs and am eagerly following many facets of this giant community.

  <figure class="timetable">
    <a target="_blank" rel="noopener noreferrer" href="images/bootstrap.jpg"><img src="images/bootstrap.jpg" width="9061" height="6052" decoding="async" alt="bootstrap 2026"></a>
    <figcaption>Bootstrap 2026 Workshop, London</figcaption>
  </figure>

## Holography and Cosmology {#cosmo}

What exactly is the origin of our universe? Why do we see roughly the same distribution of galaxies wherever we look at the sky? How can we consider interactions of fundamental particles in a curved background? And how on Earth any of these seem to be related to how water behaves if you boil it at $$218$$ atmospheric pressure?

If you boil water at $$218$$ atmospheric pressure, you would see that it becomes *milk-like*, opaque, not allowing any light to pass it at all! That is because the correlations at the water become so-strong that *no frequency of light* can ever pass it without scattering. Mathematical description of this boiling water is a *conformal field theory* and such special theories can help us understand things as small as a proton moving around a black hole and as large as the universe itself $$ 10^{-35}$$ seconds after its birth.

How? Well, for one thing *holography* does relate such theories to *flat space scattering amplitudes* and *AdS correlation functions*. It is then actually possible to extend this progress to *dS wavefunctions*, things that one needs to analyze to understand the dynamics of our universe's evolution during its infancy, in a period called *inflation*. Holography, and cosmology, and scattering amplitudes are not so far away from each other after all.

This is precisely what my longtime friend and mentor <a href="https://savankharel.com/">Savan Kharel<span class="ft">web</span></a> and I had worked on for almost a decade, which we got to summarize nicely in <a href="https://arxiv.org/abs/2609.19252">this comprehensive review<span class="ft">web</span></a>. We are also in the process of writing a graduate-level introductory textbook (*Scattering Amplitudes for Cosmology and Holography*) as a pedagogical first step into these research areas, so stay tuned for that!

  <figure class="timetable">
    <a target="_blank" rel="noopener noreferrer" href="images/savan.jpg"><img src="images/savan.jpg" width="9061" height="6052" decoding="async" alt=""></a>
    <figcaption>With my longtime friend and mentor <a href="https://savankharel.com/">Savan Kharel<span class="ft">web</span></a>, New Haven, 2020 <span class="ft">photo credit: bengisu yaroğlu</span></figcaption>
  </figure>


## Numerical Techniques in Physics {#numeric}

Having originally received an engineering education with a focus on control systems, my mind works like a control engineer in many ways:

1. everything is an optimization problem;
2. always make do with what you have;
3. utilize any and all available tools.

These principles ultimately lead one to be a *pragmatist*, and a pragmatist physicist resorts to *numerical methods*. Indeed, theoretical solutions for the majority of the problems in Physics require advanced (mostly unavailable) mathematical machinery, whereas one can progress nicely in many cases if one accepts *not having the full picture*.

These principles actually align well with the bootstrap philosophy: if we can not solve something exactly, let's focus on what we can learn about it, either *analytically* or *numerically*. My research so far was mostly on the analytical side hence my contribution to the numerical literature has been actually minimal despite my irresistible love for computers and programming in general. I do follow the field closely though; and, I would love to participate more, particularly with the technologies beyond the traditional numerical methods, such as *deep learning*.

  <figure class="timetable">
    <a target="_blank" rel="noopener noreferrer" href="images/numeric.jpg"><img src="images/numeric.jpg" decoding="async" alt=""></a>
    <figcaption>From my work on \(\text{QED}_3\), <a href="https://journals.aps.org/prd/abstract/10.1103/PhysRevD.105.085008">Phys.Rev.D 105 (2022) 8<span class="ft">web</span></a></figcaption>
  </figure>

## Foundational Problems {#foundational}

Having spent considerable time with specialized problems from a variety of different fields, such as *celestial loop amplitudes* or *three dimensional quantum electrodynamics* or *scattering of gluons in curved space* or *geometric description of perturbative unitarity in cosmology*, I finally have moved on to more fundamental and ironically simpler sounding problems in the past year: 
1. How should we define information and entropy?
2. How do different methods of quantizations play out in quantum mechanics?
3. How do we measure quantumness of a system?

I have been pondering about such questions for a while now; obviously, there is a huge literature dedicated to these questions but the answers remain unknown at the fundamental level. Feel free to check my <a href="https://arxiv.org/search/hep-th?searchtype=author&query=Albayrak">ARXIV<span class="ft">web</span></a> to see my latest work, some of which are very likely to be related to these questions.
  <figure class="timetable">
    <a target="_blank" rel="noopener noreferrer" href="images/foundational.jpg"><img src="images/foundational.jpg" decoding="async" alt=""></a>
    <figcaption>An example of my intellectual contribution to the foundational problems of Physics at the time, Walter Burke Institute for Theoretical Physics, 2021 <span class="ft">photo credit: bengisu yaroğlu</span></figcaption>
  </figure>

## For Students {#students}

Science is a social endeavour. I would be happy to have a chat with you regarding possibilities of collaborations including thesis advising: simply stop by my office or send me an email.
  <figure class="timetable">
    <a target="_blank" rel="noopener noreferrer" href="images/students.jpg"><img src="images/students.jpg" decoding="async" alt=""></a>
    <figcaption>A picture I took at Oliver Thompson Lecture Theatre in 2026: my master's students at the time, Mustafa Ateş (left) and Mustafa Efe Özkara (right).</figcaption>
  </figure>