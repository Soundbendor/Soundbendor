---
layout: page
permalink: /research/
title: Research
nav: true
nav_order: 0
---

{%- comment -%} pages where each tag has results: lab publications first, then projects, then theses {%- endcomment -%}
{%- assign pubtags = "|" -%}
{%- for e in site.data.bibkeys -%}{%- if e[1].page == "/publications/" -%}{%- assign pubtags = pubtags | append: e[1].tags | append: "|" -%}{%- endif -%}{%- endfor -%}
{%- assign thesistags = "|" -%}
{%- for e in site.data.bibkeys -%}{%- if e[1].page == "/theses/" -%}{%- assign thesistags = thesistags | append: e[1].tags | append: "|" -%}{%- endif -%}{%- endfor -%}
{%- assign projtags = "|" -%}
{%- for p in site.data.projects -%}{%- assign pj = p.tags | join: "|" -%}{%- assign projtags = projtags | append: pj | append: "|" -%}{%- endfor -%}

{% for a in site.data.research %}
<section class="sb-rarea" id="{{ a.id }}" style="--sb-accent: {{ a.accent }};">
  <h2 class="sb-rarea-title">{{ a.title }}</h2>
  <div class="sb-rarea-body">
    <img class="sb-rarea-img" src="{{ a.image | prepend: '/assets/img/' | relative_url }}" alt="{{ a.alt | strip | escape }}" loading="lazy">
    <div class="sb-rarea-text">
      <p>{{ a.summary }}</p>
      <div class="sb-tags sb-rarea-tags">
        {%- for t in a.tags -%}
          {%- assign needle = "|" | append: t | append: "|" -%}
          {%- if pubtags contains needle -%}{%- assign dest = '/publications/' -%}
          {%- elsif projtags contains needle -%}{%- assign dest = '/projects/' -%}
          {%- elsif thesistags contains needle -%}{%- assign dest = '/theses/' -%}
          {%- else -%}{%- assign dest = '/publications/' -%}{%- endif -%}
          <a class="sb-tag sb-t-{{ t | slugify }}" data-tag="{{ t }}" href="{{ dest | relative_url }}?tag={{ t | url_encode }}">{{ t }}</a>
        {%- endfor -%}
        {%- if a.feature -%}
          {%- if a.feature.url contains '://' -%}{%- assign fu = a.feature.url -%}{%- else -%}{%- assign fu = a.feature.url | relative_url -%}{%- endif -%}
          <a class="sb-rarea-feature" href="{{ fu }}">{{ a.feature.label }} <i class="fa-solid fa-arrow-right"></i></a>
        {%- endif -%}
      </div>
      {%- assign a_items = site.data.explore | where: "area", a.id -%}
      {%- assign a_try = "" | split: "" -%}{%- assign a_data = "" | split: "" -%}
      {%- for r in a_items -%}{%- if r.soon -%}{%- continue -%}{%- endif -%}{%- if r.kind == "Demo" or r.kind == "Curiosity" -%}{%- assign a_try = a_try | push: r -%}{%- elsif r.kind == "Dataset" or r.kind == "Code" -%}{%- assign a_data = a_data | push: r -%}{%- endif -%}{%- endfor -%}
      {%- if a_try.size > 0 or a_data.size > 0 -%}
      <div class="sb-rarea-try">
        {%- if a_try.size > 0 -%}<b>Try it</b>{%- for r in a_try -%}<a href="{% if r.kind == 'Curiosity' %}{{ '/explore/' | relative_url }}{% else %}{{ '/data/' | relative_url }}{% endif %}#{{ r.kind | slugify }}-{{ r.name | slugify }}">{{ r.name }}</a>{%- unless forloop.last %} · {% endunless -%}{%- endfor -%}{%- endif -%}
        {%- if a_try.size > 0 and a_data.size > 0 -%}<span class="sb-sep"></span>{%- endif -%}
        {%- if a_data.size > 0 -%}{%- assign n_ds = a_data | where: "kind", "Dataset" -%}{%- assign n_cd = a_data | where: "kind", "Code" -%}<b>{% if n_cd.size == 0 %}Data{% elsif n_ds.size == 0 %}Code{% else %}Data and code{% endif %}</b>{%- for r in a_data -%}<a href="{% if r.kind == 'Curiosity' %}{{ '/explore/' | relative_url }}{% else %}{{ '/data/' | relative_url }}{% endif %}#{{ r.kind | slugify }}-{{ r.name | slugify }}">{{ r.name }}</a>{%- unless forloop.last %} · {% endunless -%}{%- endfor -%}{%- endif -%}
      </div>
      {%- endif -%}
    </div>
  </div>
</section>
{% endfor %}

