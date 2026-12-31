/* ==========================================================================
   Parth Sharma — Portfolio Interactions
   Vanilla ES6, zero external dependencies, keyboard-accessible.
   ========================================================================== */

(function () {
  'use strict';

  const CASE_STUDIES = [
    {
      id: 'carrier-cost',
      index: '01 / 05',
      org: 'Walmart Canada · eCommerce',
      impact: '$500K/yr Saved',
      stack: 'BigQuery · Tableau · SQL',
      image: 'assets/case-ecommerce.jpg',
      imageAlt: 'Topographic contour lines representing retail eCommerce carrier and store cost paths',
      title: 'Carrier & Store Cost Optimization',
      context:
        'High-volume retail eCommerce fulfillment generates complex cost interactions across carriers, store operations, and service levels. Stakeholders needed clear visibility into which operational patterns were driving avoidable spend.',
      approach:
        'Analyzed eCommerce operational data inside GCP BigQuery, isolating carrier and store performance trends and building diagnostic Tableau dashboards tailored for leadership review. Partnered with senior stakeholders to translate findings into concrete operational adjustments supported by clear cost-driver narratives.',
      outcomes: [
        'Identified actionable fulfillment and carrier changes generating $500K in annual cost savings.',
        'Established repeatable performance tracking across both carrier partners and store fulfillment nodes.',
        'Delivered concise, time-sensitive insights within hours to support fast operational decisions.'
      ],
      tags: ['GCP BigQuery', 'Tableau', 'SQL', 'Cost Diagnostics', 'Carrier Performance', 'Executive Storytelling']
    },
    {
      id: 'self-serve-suite',
      index: '02 / 05',
      org: 'Walmart Canada · eCommerce',
      impact: '−30% Manual Effort',
      stack: 'BigQuery · Tableau Prep · Python',
      image: 'assets/case-automation.jpg',
      imageAlt: 'Layered architectural planes depicting governed, automated reporting pipelines',
      title: 'Self-Serve Reporting & Governance Suite',
      context:
        'Frequent ad-hoc requests across multiple planning cadences pulled analyst capacity toward manual data pulls and created risk of inconsistent metric definitions across stakeholder groups.',
      approach:
        'Architected executive-level Tableau dashboards and self-serve, multi-frequency reporting workflows (daily, weekly, monthly, quarterly) powered by GCP BigQuery, Tableau Prep, and Python automation. Paired each data product with structured data dictionaries and Business Requirements Traceability Matrices.',
      outcomes: [
        'Reduced manual reporting effort by 30% by replacing repetitive asks with reusable self-serve products.',
        'Delivered a 15% improvement in operational efficiency across reporting and planning workflows.',
        'Standardized KPI frameworks and governance artifacts to preserve trust and cross-functional alignment.'
      ],
      tags: ['Tableau Prep', 'Python Automation', 'GCP BigQuery', 'Data Dictionaries', 'BRTM Governance', 'KPI Design']
    },
    {
      id: 'bell-ssot',
      index: '03 / 05',
      org: 'Bell Canada · Telecom Supply Chain',
      impact: '25 hrs/wk Automated',
      stack: 'Tableau · SQL · Automation',
      image: 'assets/case-telecom.jpg',
      imageAlt: 'Sculptural cylinders linked by fine arcs representing a unified telecom KPI network',
      title: 'Supply Chain Single Source of Truth',
      context:
        'Telecom supply chain and revenue operations teams relied on fragmented operational reports, making cross-unit comparisons slow and creating heavy recurring manual reporting overhead.',
      approach:
        'Facilitated structured requirements sessions with senior stakeholders across supply chain and operations, then designed and shipped 50+ Tableau performance dashboards and SQL-based reports backed by automated multi-frequency refresh workflows.',
      outcomes: [
        'Eliminated 25 hours per week of manual reporting effort across recurring operational cadences.',
        'Improved data accessibility by 20% and achieved 95% alignment between business objectives and reporting outputs.',
        'Established a trusted single source of truth for operational KPIs, contributing to lower delivery delays and holding costs.'
      ],
      tags: ['Tableau', 'SQL', 'Reporting Automation', 'Stakeholder Alignment', 'Root Cause Analysis', 'Telecom Ops']
    },
    {
      id: 'ai-workflows',
      index: '04 / 05',
      org: 'Walmart Canada · AI Enablement',
      impact: 'Faster Turnaround',
      stack: 'Claude · SQL · Python · Tableau',
      image: '',
      imageAlt: '',
      title: 'Enterprise AI-Augmented Analytics Workflows',
      context:
        'Modern analytics teams face rising demand for rapid executive answers without compromising code quality, metric accuracy, or data governance standards.',
      approach:
        'Embedded an enterprise AI agent (Claude) into day-to-day analytics workflows spanning SQL query development, Python scripting, Tableau review, and executive reporting preparation. Continuously evaluated test-and-learn opportunities to identify high-leverage workflow gains.',
      outcomes: [
        'Significantly reduced turnaround time on recurring analytical deliverables without sacrificing output quality.',
        'Integrated AI assistance responsibly alongside established data governance and review standards.',
        'Championed continuous improvement and practical test-and-learn adoption across analytics practices.'
      ],
      tags: ['Enterprise AI (Claude)', 'SQL', 'Python', 'Tableau', 'Executive Reporting', 'Process Innovation']
    },
    {
      id: 'ryder-logistics',
      index: '05 / 05',
      org: 'Ryder Systems Canada · Logistics',
      impact: '−10% Delivery Delays',
      stack: 'KPI Design · Root Cause · Visio',
      image: '',
      imageAlt: '',
      title: 'Inventory Accuracy & Delivery Delay Reduction',
      context:
        'Large enterprise logistics clients needed sharper inventory visibility and operational controls to prevent delivery delays and control annual holding costs.',
      approach:
        'Developed client-facing logistics KPI dashboards, workflow diagrams, and analytical reports. Led root cause analysis and process optimization initiatives to isolate bottlenecks and institute targeted operational controls.',
      outcomes: [
        'Reduced delivery delays by 10% through targeted workflow improvements and operational controls.',
        'Improved inventory management accuracy, contributing to annual reductions in holding costs for major clients.',
        'Aligned cross-functional operations teams through clear process mapping and executive presentations.'
      ],
      tags: ['Logistics Analytics', 'KPI Dashboards', 'Root Cause Analysis', 'Workflow Mapping', 'MS Visio', 'Inventory Ops']
    }
  ];

  // Header scroll border
  const header = document.getElementById('site-header');
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  // Dynamic footer year (stays accurate in 2026/2027+)
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  function closeMobileNav() {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('click', function (e) {
      if (siteNav.classList.contains('is-open') && !siteNav.contains(e.target) && !navToggle.contains(e.target)) {
        closeMobileNav();
      }
    });
  }

  // Active section spy for nav links
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = navLinks
    .map(function (link) {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const targetHref = '#' + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle('is-active', link.getAttribute('href') === targetHref);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.05 }
    );
    observedSections.forEach(function (sec) {
      spy.observe(sec);
    });
  }

  // Reveal-on-scroll animation (respects reduced motion)
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) {
      el.classList.add('is-revealed');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-revealed');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // Case Study Filtering
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const allCards = Array.from(document.querySelectorAll('[data-case-id]'));
  const primaryGrid = document.getElementById('work-primary-grid');
  const secondaryGrid = document.getElementById('work-secondary-grid');
  const emptyState = document.getElementById('work-empty');

  function applyFilter(filter) {
    filterBtns.forEach(function (btn) {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    let visibleCount = 0;
    let primaryVisible = 0;
    let secondaryVisible = 0;

    allCards.forEach(function (card) {
      const cats = (card.dataset.categories || '').split(/\s+/);
      const show = filter === 'all' || cats.includes(filter);
      card.classList.toggle('is-hidden', !show);
      if (show) {
        visibleCount += 1;
        card.classList.add('is-revealed');
        if (card.classList.contains('case-card')) primaryVisible += 1;
        if (card.classList.contains('initiative-card')) secondaryVisible += 1;
      }
    });

    if (primaryGrid) primaryGrid.style.display = primaryVisible > 0 ? '' : 'none';
    if (secondaryGrid) {
      secondaryGrid.style.display = secondaryVisible > 0 ? '' : 'none';
      secondaryGrid.style.marginTop = primaryVisible > 0 ? '' : '0';
    }
    if (emptyState) emptyState.classList.toggle('is-visible', visibleCount === 0);
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  // Case Study Slide-Over Drawer
  const drawer = document.getElementById('case-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close');
  const prevBtn = document.getElementById('drawer-prev');
  const nextBtn = document.getElementById('drawer-next');
  const drawerBody = document.getElementById('drawer-body');
  const drawerMedia = document.getElementById('drawer-media');
  const drawerImg = document.getElementById('drawer-img');
  const drawerEyebrow = document.getElementById('drawer-eyebrow');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerOrg = document.getElementById('drawer-org');
  const drawerImpact = document.getElementById('drawer-impact');
  const drawerStack = document.getElementById('drawer-stack');
  const drawerContext = document.getElementById('drawer-context');
  const drawerApproach = document.getElementById('drawer-approach');
  const drawerOutcomes = document.getElementById('drawer-outcomes');
  const drawerTags = document.getElementById('drawer-tags');

  let activeIndex = -1;
  let lastTriggerEl = null;

  function renderCaseStudy(index) {
    const item = CASE_STUDIES[index];
    if (!item) return;

    activeIndex = index;
    drawerEyebrow.textContent = 'Case Study · ' + item.index;
    drawerTitle.textContent = item.title;
    drawerOrg.textContent = item.org;
    drawerImpact.textContent = item.impact;
    drawerStack.textContent = item.stack;
    drawerContext.textContent = item.context;
    drawerApproach.textContent = item.approach;

    if (item.image) {
      drawerMedia.style.display = '';
      drawerImg.src = item.image;
      drawerImg.alt = item.imageAlt;
    } else {
      drawerMedia.style.display = 'none';
      drawerImg.src = '';
      drawerImg.alt = '';
    }

    drawerOutcomes.innerHTML = '';
    item.outcomes.forEach(function (text) {
      const li = document.createElement('li');
      li.textContent = text;
      drawerOutcomes.appendChild(li);
    });

    drawerTags.innerHTML = '';
    item.tags.forEach(function (tag) {
      const li = document.createElement('li');
      li.className = 'skill-tag';
      li.textContent = tag;
      drawerTags.appendChild(li);
    });

    if (drawerBody) drawerBody.scrollTop = 0;
  }

  function openDrawer(caseId, triggerEl) {
    const idx = CASE_STUDIES.findIndex(function (c) {
      return c.id === caseId;
    });
    if (idx === -1) return;

    lastTriggerEl = triggerEl || document.activeElement;
    renderCaseStudy(idx);
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  allCards.forEach(function (card) {
    card.addEventListener('click', function () {
      openDrawer(card.dataset.caseId, card);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDrawer(card.dataset.caseId, card);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      const nextIdx = (activeIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
      renderCaseStudy(nextIdx);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      const nextIdx = (activeIndex + 1) % CASE_STUDIES.length;
      renderCaseStudy(nextIdx);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeDrawer();
    } else if (e.key === 'ArrowRight') {
      renderCaseStudy((activeIndex + 1) % CASE_STUDIES.length);
    } else if (e.key === 'ArrowLeft') {
      renderCaseStudy((activeIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
    }
  });

  // Copy Email with Toast feedback
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const email = btn.dataset.copyEmail;
      if (!email) return;
      try {
        await copyText(email);
        showToast('Copied ' + email + ' to clipboard');
      } catch (_err) {
        showToast('Email: ' + email);
      }
    });
  });
})();
