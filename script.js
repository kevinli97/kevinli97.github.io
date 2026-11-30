/* ==========================================================================
   Ziwei Li — Academic Homepage Logic
   Publications data, filtering, BibTeX generation, bilingual toggle, theme, schematic
   ========================================================================== */

(() => {
  'use strict';

  const PUBLICATIONS = [
    {
      id: 'wu2021asicon',
      index: 1,
      authors: ['G. Wu', 'Z. Li', 'Y. Zhao', 'F. Ye', 'J. Ren'],
      title: 'A 5-bit High-Linearity, Binary-Recombination-Redundancy Sub-SAR ADC in 300MS/s, 14-bit Pipelined-SAR ADC',
      venueShort: 'ASICON 2021',
      venueFull: '2021 IEEE 14th International Conference on ASIC (ASICON)',
      location: 'Kunming, China',
      year: 2021,
      pages: '1-4',
      doi: '10.1109/ASICON52560.2021.9620444',
      url: 'https://ieeexplore.ieee.org/document/9620444',
      firstAuthor: false,
      topic: 'adc',
    },
    {
      id: 'li2021asicon',
      index: 2,
      authors: ['Z. Li', 'Y. Zhao', 'G. Wu', 'F. Ye', 'J. Ren'],
      title: 'A Wide-Range 12b 150MS/s P-SAR ADC with Open-Loop Residue Amplifier for Ultrasound AFE',
      venueShort: 'ASICON 2021',
      venueFull: '2021 IEEE 14th International Conference on ASIC (ASICON)',
      location: 'Kunming, China',
      year: 2021,
      pages: '1-4',
      doi: '10.1109/ASICON52560.2021.9620280',
      url: 'https://ieeexplore.ieee.org/document/9620280',
      firstAuthor: true,
      topic: 'adc',
    },
    {
      id: 'li2021isocc',
      index: 3,
      authors: ['Z. Li', 'G. Wu', 'Y. Zhao', 'F. Ye', 'J. Ren'],
      title: 'Resistive Degeneration Linearization Dynamic Residue Amplifiers for Pipelined ADCs',
      venueShort: 'ISOCC 2021',
      venueFull: '2021 18th International SoC Design Conference (ISOCC)',
      location: 'Jeju Island, Republic of Korea',
      year: 2021,
      pages: '9-10',
      doi: '10.1109/ISOCC53507.2021.9613883',
      url: 'https://ieeexplore.ieee.org/document/9613883',
      firstAuthor: true,
      topic: 'amp',
    },
    {
      id: 'li2020apccas',
      index: 4,
      authors: ['Z. Li', 'W. He', 'F. Ye', 'J. Ren'],
      title: 'A Low-Power Low-Noise Dynamic Comparator With Latch-Embedding Floating Amplifier',
      venueShort: 'APCCAS 2020',
      venueFull: '2020 IEEE Asia Pacific Conference on Circuits and Systems (APCCAS)',
      location: 'Ha Long, Vietnam',
      year: 2020,
      pages: '39-42',
      doi: '10.1109/APCCAS50809.2020.9301705',
      url: 'https://ieeexplore.ieee.org/document/9301705',
      firstAuthor: true,
      topic: 'block',
    },
    {
      id: 'he2020apccas',
      index: 5,
      authors: ['W. He', 'Z. Li', 'F. Ye', 'J. Ren'],
      title: 'A Low Power Reference Voltage Buffer and High Density Unit capacitor in a 12b 200MS/s SAR ADC',
      venueShort: 'APCCAS 2020',
      venueFull: '2020 IEEE Asia Pacific Conference on Circuits and Systems (APCCAS)',
      location: 'Ha Long, Vietnam',
      year: 2020,
      pages: '82-85',
      doi: '10.1109/APCCAS50809.2020.9301670',
      url: 'https://ieeexplore.ieee.org/document/9301670',
      firstAuthor: false,
      topic: 'block',
    },
    {
      id: 'he2020icsict_buf',
      index: 6,
      authors: ['W. He', 'Z. Li', 'F. Ye', 'J. Ren'],
      title: 'A Low Power, wide-band input buffer for 12bit 1GS/s ADC',
      venueShort: 'ICSICT 2020',
      venueFull: '2020 IEEE 15th International Conference on Solid-State & Integrated Circuit Technology (ICSICT)',
      location: 'Kunming, China',
      year: 2020,
      pages: '1-3',
      doi: '10.1109/ICSICT49897.2020.9278237',
      url: 'https://ieeexplore.ieee.org/document/9278237',
      firstAuthor: false,
      topic: 'block',
    },
    {
      id: 'zhou2020icsict',
      index: 7,
      authors: ['C. Zhou', 'M. Chen', 'Z. Li', 'C. Chen', 'F. Ye', 'J. Ren'],
      title: 'Deep Compression Methods for Neural Network-based SAR-Pipelined ADC Calibrator',
      venueShort: 'ICSICT 2020',
      venueFull: '2020 IEEE 15th International Conference on Solid-State & Integrated Circuit Technology (ICSICT)',
      location: 'Kunming, China',
      year: 2020,
      pages: '1-3',
      doi: '10.1109/ICSICT49897.2020.9278216',
      url: 'https://ieeexplore.ieee.org/document/9278216',
      firstAuthor: false,
      topic: 'adc',
    },
    {
      id: 'li2020icsict_amp',
      index: 8,
      authors: ['Z. Li', 'W. He', 'Y. Wang', 'F. Ye', 'J. Ren'],
      title: 'A 100MS/s Linear Gain-Boosted Capacitively Degenerated Dynamic Amplifier for Pipelined ADCs',
      venueShort: 'ICSICT 2020',
      venueFull: '2020 IEEE 15th International Conference on Solid-State & Integrated Circuit Technology (ICSICT)',
      location: 'Kunming, China',
      year: 2020,
      pages: '1-3',
      doi: '10.1109/ICSICT49897.2020.9278328',
      url: 'https://ieeexplore.ieee.org/document/9278328',
      firstAuthor: true,
      topic: 'amp',
    },
    {
      id: 'li2020icsict_comp',
      index: 9,
      authors: ['Z. Li', 'W. He', 'C. Zhou', 'F. Ye', 'J. Ren'],
      title: 'An Energy-Efficient Dynamic Comparator with Push-Pull Cross-Coupled Pre-Amplifier for SAR ADCs',
      venueShort: 'ICSICT 2020',
      venueFull: '2020 IEEE 15th International Conference on Solid-State & Integrated Circuit Technology (ICSICT)',
      location: 'Kunming, China',
      year: 2020,
      pages: '1-3',
      doi: '10.1109/ICSICT49897.2020.9278323',
      url: 'https://ieeexplore.ieee.org/document/9278323',
      firstAuthor: true,
      topic: 'block',
    },
    {
      id: 'he2020icsict_ra',
      index: 10,
      authors: ['W. He', 'Z. Li', 'M. Chen', 'F. Ye', 'J. Ren'],
      title: 'A Low Power Residue Amplifier using Incomplete Settled Differential Flipped Voltage Follower',
      venueShort: 'ICSICT 2020',
      venueFull: '2020 IEEE 15th International Conference on Solid-State & Integrated Circuit Technology (ICSICT)',
      location: 'Kunming, China',
      year: 2020,
      pages: '1-3',
      doi: '10.1109/ICSICT49897.2020.9278144',
      url: 'https://ieeexplore.ieee.org/document/9278144',
      firstAuthor: false,
      topic: 'amp',
    },
  ];

  const I18N = {
    en: {
      pageTitle: 'Ziwei Li — Analog & Mixed-Signal IC Design | Fudan University',
      brandSub: 'Microelectronics · Fudan',
      navOverview: 'Overview',
      navResearch: 'Research',
      navPublications: 'Publications',
      langToggle: '中文',
      heroEyebrow: 'Fudan University · Microelectronics',
      heroRole: 'M.Sc. in Microelectronics · Analog & Mixed-Signal Integrated Circuit Design',
      heroBio:
        'My research focuses on <strong>analog and mixed-signal integrated circuit design</strong>, specializing in high-speed, high-resolution data converters. I completed the full design, tape-out, and silicon testing of a <strong>14-bit 28-nm CMOS pipelined ADC</strong>, and design a <strong>pipelined-SAR ADC</strong> tailored for ultrasonic imaging analog front-ends.',
      copyEmail: 'Copy',
      copied: 'Copied',
      btnPublications: 'Publications',
      figureCaptionLeft: '28-nm CMOS Mixed-Signal',
      figureCaptionRight: '14-bit Pipelined / P-SAR',
      metric1Label: 'IEEE Conference Papers',
      metric2Label: 'First-Author Publications',
      metric3Label: '28-nm CMOS Pipelined ADC (Tape-out & Tested)',
      metric4Label: '12-bit P-SAR ADC for Ultrasound AFE',
      researchKicker: '01 · Research Focus',
      researchTitle: 'Data Converter Architectures & Building Blocks',
      researchDesc:
        'From system-level pipelined-SAR architectures and digital calibration to low-noise, energy-efficient analog circuit blocks in advanced CMOS.',
      r1Count: '3 Papers',
      r1Title: 'Pipelined & P-SAR ADCs',
      r1Body:
        'Design, tape-out, and measurement of a 14-bit 28-nm CMOS pipelined ADC alongside a wide-range 12-bit 150 MS/s pipelined-SAR ADC for ultrasonic imaging AFE and NN-based calibration.',
      r1Meta: '28-nm CMOS · Ultrasound AFE',
      r2Count: '3 Papers',
      r2Title: 'Dynamic Residue Amplifiers',
      r2Body:
        'High-linearity open-loop and gain-boosted dynamic residue amplifiers utilizing resistive and capacitive degeneration as well as incomplete-settled differential flipped voltage followers.',
      r2Meta: 'Linearization · Open-Loop',
      r3Count: '4 Papers',
      r3Title: 'Comparators & Analog Buffers',
      r3Body:
        'Low-power, low-noise dynamic comparators with latch-embedding floating or push-pull pre-amplifiers, complemented by wideband input buffers and reference voltage buffers for GS/s-class ADCs.',
      r3Meta: 'Low Noise · Energy Efficient',
      viewRelated: 'Filter papers',
      schematicTitle: 'Interactive Architecture · Pipelined-SAR ADC Signal Chain',
      schematicHint: 'Click any stage to filter related publications below',
      pubKicker: '02 · Selected Works',
      pubTitle: 'Published Papers',
      pubDesc:
        'Peer-reviewed IEEE conference publications in analog and mixed-signal IC design, with direct IEEE Xplore links and one-click BibTeX citations.',
      filterAll: 'All',
      filterFirst: 'First Author',
      topicLabel: 'Topic',
      topicAll: 'All Topics',
      topicAdc: 'ADC Architecture',
      topicAmp: 'Residue Amplifiers',
      topicBlock: 'Comparators & Buffers',
      searchPlaceholder: 'Search title, co-author, venue, or DOI...',
      showingPrefix: 'Showing',
      showingOf: 'of',
      showingSuffix: 'publications',
      resetFilters: 'Reset filters',
      firstAuthorBadge: 'First Author',
      ieeeBtn: 'IEEE Xplore',
      bibtexBtn: 'BibTeX',
      copyBibtex: 'Copy BibTeX',
      bibtexCopied: 'Copied!',
      emptyText: 'No publications match your current filter or search query.',
      yearPapers: (n) => `${n} ${n === 1 ? 'paper' : 'papers'}`,
      footerRole: 'M.Sc. in Microelectronics, Fudan University',
      backToTop: 'Back to top',
    },
    zh: {
      pageTitle: 'Ziwei Li 的个人主页 — 复旦大学微电子 · 模拟与混合信号集成电路设计',
      brandSub: '复旦大学 · 微电子',
      navOverview: '简介',
      navResearch: '研究方向',
      navPublications: '发表论文',
      langToggle: 'EN',
      heroEyebrow: '复旦大学 · 微电子学院',
      heroRole: '微电子学硕士 · 模拟与混合信号集成电路设计',
      heroBio:
        '研究方向聚焦于<strong>模拟与混合信号集成电路设计</strong>，重点面向高速、高精度模数转换器（ADC）。已完成一款 <strong>14-bit 28-nm CMOS 流水线（Pipelined）ADC</strong> 的完整电路设计、流片与芯片测试，并致力于面向<strong>超声成像模拟前端（Ultrasound AFE）</strong>的流水线逐次逼近型（Pipelined-SAR）ADC 设计。',
      copyEmail: '复制',
      copied: '已复制',
      btnPublications: '浏览论文列表',
      figureCaptionLeft: '28-nm CMOS 混合信号示意',
      figureCaptionRight: '14-bit Pipelined / P-SAR',
      metric1Label: 'IEEE 国际会议发表论文',
      metric2Label: '第一作者论文',
      metric3Label: '28-nm CMOS 流水线 ADC（已流片测试）',
      metric4Label: '超声成像前端 12-bit P-SAR ADC',
      researchKicker: '01 · 研究方向',
      researchTitle: '高速高精度模数转换器架构与核心电路',
      researchDesc:
        '涵盖先进工艺下流水线-SAR ADC 系统架构、数字校准以及低噪声高能效模拟核心模块设计。',
      r1Count: '3 篇论文',
      r1Title: 'Pipelined 与 P-SAR ADC 架构',
      r1Body:
        '完成 14-bit 28-nm CMOS 流水线 ADC 的设计、流片与测试；设计面向超声成像 AFE 的宽输入范围 12-bit 150 MS/s P-SAR ADC，并探索基于神经网络的 ADC 数字校准压缩方法。',
      r1Meta: '28-nm CMOS · 超声成像 AFE',
      r2Count: '3 篇论文',
      r2Title: '动态余量放大器（Residue Amplifier）',
      r2Body:
        '研究基于电阻/电容退化线性化技术的高线性度动态余量放大器、开环动态放大器以及非完全建立差分翻转电压跟随器（FVF）低功耗放大器。',
      r2Meta: '线性化技术 · 开环动态放大',
      r3Count: '4 篇论文',
      r3Title: '比较器与高速模拟缓冲器',
      r3Body:
        '设计嵌入式锁存浮空放大器与推挽交叉耦合预放大结构的低功耗低噪声动态比较器，以及面向高速 ADC 的宽带输入缓冲器与低功耗参考电压缓冲器。',
      r3Meta: '低噪声 · 高能效模块',
      viewRelated: '筛选相关论文',
      schematicTitle: '交互式信号链 · Pipelined-SAR ADC 架构示意',
      schematicHint: '点击任意电路模块，即可快速筛选下方对应研究论文',
      pubKicker: '02 · 学术成果',
      pubTitle: '发表论文',
      pubDesc:
        '已发表于 ASICON、ISOCC、APCCAS、ICSICT 等 IEEE 国际会议的同行评审论文，支持按作者位次/年份/主题筛选与一键复制 BibTeX。',
      filterAll: '全部',
      filterFirst: '第一作者',
      topicLabel: '主题',
      topicAll: '全部主题',
      topicAdc: 'ADC 架构',
      topicAmp: '余量放大器',
      topicBlock: '比较器与缓冲器',
      searchPlaceholder: '搜索论文标题、合作者、会议名称或 DOI...',
      showingPrefix: '当前显示',
      showingOf: '/',
      showingSuffix: '篇论文',
      resetFilters: '重置筛选',
      firstAuthorBadge: '第一作者',
      ieeeBtn: 'IEEE Xplore',
      bibtexBtn: 'BibTeX',
      copyBibtex: '复制 BibTeX',
      bibtexCopied: '已复制!',
      emptyText: '没有符合当前筛选条件或关键词的论文。',
      yearPapers: (n) => `${n} 篇`,
      footerRole: '复旦大学 · 微电子学硕士',
      backToTop: '返回顶部',
    },
  };

  const TOPIC_LABELS = {
    en: {
      adc: 'ADC Architecture',
      amp: 'Residue Amplifiers',
      block: 'Comparators & Buffers',
    },
    zh: {
      adc: 'ADC 架构',
      amp: '余量放大器',
      block: '比较器与缓冲器',
    },
  };

  // Application State
  const state = {
    lang: 'en',
    theme: 'light',
    scope: 'all', // 'all' | 'first' | '2021' | '2020'
    topic: 'all', // 'all' | 'adc' | 'amp' | 'block'
    query: '',
    openBibtex: new Set(),
  };

  // Helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildBibtex(pub) {
    const authorsBib = pub.authors.join(' and ');
    return [
      `@inproceedings{${pub.id},`,
      `  author    = {${authorsBib}},`,
      `  title     = {{${pub.title}}},`,
      `  booktitle = {${pub.venueFull}},`,
      `  year      = {${pub.year}},`,
      `  pages     = {${pub.pages}},`,
      `  address   = {${pub.location}},`,
      `  doi       = {${pub.doi}}`,
      `}`,
    ].join('\n');
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  function formatAuthorsHtml(authors) {
    return authors
      .map((name, idx) => {
        const formatted =
          name === 'Z. Li'
            ? `<span class="author-self">${escapeHtml(name)}</span>`
            : escapeHtml(name);
        if (idx === authors.length - 1 && authors.length > 1) {
          return ` and ${formatted}`;
        }
        return idx === 0 ? formatted : `, ${formatted}`;
      })
      .join('');
  }

  // Theme management
  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem('zl-theme');
    } catch (_) {}
    if (saved === 'dark' || saved === 'light') {
      state.theme = saved;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      state.theme = 'dark';
    }
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const sunIcon = document.getElementById('icon-sun');
    const moonIcon = document.getElementById('icon-moon');
    const themeBtn = document.getElementById('theme-toggle');
    if (sunIcon && moonIcon) {
      sunIcon.style.display = state.theme === 'dark' ? 'block' : 'none';
      moonIcon.style.display = state.theme === 'dark' ? 'none' : 'block';
    }
    if (themeBtn) {
      themeBtn.setAttribute(
        'aria-label',
        state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('zl-theme', state.theme);
    } catch (_) {}
    applyTheme();
  }

  // Language management
  function initLang() {
    let saved = null;
    try {
      saved = localStorage.getItem('zl-lang');
    } catch (_) {}
    if (saved === 'zh' || saved === 'en') {
      state.lang = saved;
    }
    applyLang();
  }

  function applyLang() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
      }
    });

    const searchInput = document.getElementById('pub-search');
    if (searchInput) {
      searchInput.placeholder = t.searchPlaceholder;
    }

    renderPublications();
  }

  function toggleLang() {
    state.lang = state.lang === 'en' ? 'zh' : 'en';
    try {
      localStorage.setItem('zl-lang', state.lang);
    } catch (_) {}
    applyLang();
  }

  // Filter & Render Publications
  function getFilteredPublications() {
    const q = state.query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      if (state.scope === 'first' && !pub.firstAuthor) return false;
      if (state.scope === '2021' && pub.year !== 2021) return false;
      if (state.scope === '2020' && pub.year !== 2020) return false;
      if (state.topic !== 'all' && pub.topic !== state.topic) return false;

      if (q) {
        const haystack = [
          pub.title,
          pub.authors.join(' '),
          pub.venueShort,
          pub.venueFull,
          pub.location,
          pub.doi,
          String(pub.year),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function syncFilterControls() {
    document.querySelectorAll('[data-scope]').forEach((btn) => {
      const active = btn.getAttribute('data-scope') === state.scope;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-topic-filter]').forEach((btn) => {
      const active = btn.getAttribute('data-topic-filter') === state.topic;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const clearBtn = document.getElementById('search-clear');
    if (clearBtn) {
      clearBtn.hidden = state.query.length === 0;
    }
  }

  function renderPublications() {
    const container = document.getElementById('publications-container');
    const statusText = document.getElementById('pub-status-text');
    const resetBtn = document.getElementById('reset-filters-btn');
    if (!container) return;

    const t = I18N[state.lang];
    const filtered = getFilteredPublications();
    const isFiltered = state.scope !== 'all' || state.topic !== 'all' || state.query.trim() !== '';

    if (statusText) {
      statusText.textContent = `${t.showingPrefix} ${filtered.length} ${t.showingOf} ${PUBLICATIONS.length} ${t.showingSuffix}`;
    }
    if (resetBtn) {
      resetBtn.hidden = !isFiltered;
    }

    syncFilterControls();

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>${escapeHtml(t.emptyText)}</p>
          <button type="button" class="btn btn-secondary" id="empty-reset-btn">${escapeHtml(t.resetFilters)}</button>
        </div>
      `;
      const emptyBtn = document.getElementById('empty-reset-btn');
      if (emptyBtn) {
        emptyBtn.addEventListener('click', resetFilters);
      }
      return;
    }

    // Group by year descending
    const groups = new Map();
    filtered.forEach((pub) => {
      if (!groups.has(pub.year)) groups.set(pub.year, []);
      groups.get(pub.year).push(pub);
    });

    const years = Array.from(groups.keys()).sort((a, b) => b - a);
    const htmlParts = years.map((year) => {
      const list = groups.get(year);
      const itemsHtml = list
        .map((pub) => {
          const numStr = String(pub.index).padStart(2, '0');
          const bibOpen = state.openBibtex.has(pub.id);
          const bibText = buildBibtex(pub);
          const topicName = TOPIC_LABELS[state.lang][pub.topic] || pub.topic;

          return `
            <li class="pub-item" data-pub-id="${pub.id}">
              <div class="pub-num" aria-hidden="true">${numStr}</div>
              <div class="pub-body">
                <div class="pub-meta-top">
                  <span class="venue-badge">${escapeHtml(pub.venueShort)}</span>
                  ${
                    pub.firstAuthor
                      ? `<span class="role-badge">${escapeHtml(t.firstAuthorBadge)}</span>`
                      : ''
                  }
                  <span class="topic-tag">${escapeHtml(topicName)}</span>
                </div>
                <h3 class="pub-title">
                  <a href="${escapeHtml(pub.url)}" target="_blank" rel="noopener noreferrer">
                    ${escapeHtml(pub.title)}
                  </a>
                </h3>
                <p class="pub-authors">${formatAuthorsHtml(pub.authors)}</p>
                <p class="pub-venue-full">
                  ${escapeHtml(pub.venueFull)}, ${escapeHtml(pub.location)}, ${pub.year}, pp. ${escapeHtml(pub.pages)}.
                </p>
                <div class="pub-actions">
                  <a
                    class="pub-action-btn"
                    href="${escapeHtml(pub.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>${escapeHtml(t.ieeeBtn)}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
                  </a>
                  <button
                    type="button"
                    class="pub-action-btn"
                    data-bibtex-toggle="${pub.id}"
                    aria-expanded="${bibOpen}"
                    aria-controls="bibtex-${pub.id}"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                    <span>${escapeHtml(t.bibtexBtn)}</span>
                  </button>
                  <span class="pub-doi-text">DOI: ${escapeHtml(pub.doi)}</span>
                </div>
                <div class="bibtex-drawer" id="bibtex-${pub.id}" ${bibOpen ? '' : 'hidden'}>
                  <div class="bibtex-bar">
                    <span>BibTeX · ${escapeHtml(pub.id)}</span>
                    <button type="button" class="bibtex-copy-btn" data-bibtex-copy="${pub.id}">
                      ${escapeHtml(t.copyBibtex)}
                    </button>
                  </div>
                  <pre class="bibtex-pre"><code>${escapeHtml(bibText)}</code></pre>
                </div>
              </div>
            </li>
          `;
        })
        .join('');

      return `
        <div class="pub-year-group">
          <h3 class="pub-year-heading">
            <span>${year}</span>
            <span class="pub-year-count">${escapeHtml(t.yearPapers(list.length))}</span>
          </h3>
          <ol class="pub-list">
            ${itemsHtml}
          </ol>
        </div>
      `;
    });

    container.innerHTML = htmlParts.join('');
  }

  function resetFilters() {
    state.scope = 'all';
    state.topic = 'all';
    state.query = '';
    const searchInput = document.getElementById('pub-search');
    if (searchInput) searchInput.value = '';
    renderPublications();
  }

  function filterByTopicAndScroll(topic) {
    state.scope = 'all';
    state.topic = topic;
    state.query = '';
    const searchInput = document.getElementById('pub-search');
    if (searchInput) searchInput.value = '';
    renderPublications();

    const pubSection = document.getElementById('publications');
    if (pubSection) {
      pubSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Interactive coupling between Research Cards & ADC Signal Chain SVG
  function setupResearchInteraction() {
    const cards = document.querySelectorAll('.research-card[data-topic]');
    const blocks = document.querySelectorAll('.sch-block[data-topic]');

    function highlightTopic(topic) {
      cards.forEach((c) => {
        c.classList.toggle('is-highlighted', topic !== null && c.getAttribute('data-topic') === topic);
      });
      blocks.forEach((b) => {
        b.classList.toggle('is-active', topic !== null && b.getAttribute('data-topic') === topic);
      });
    }

    cards.forEach((card) => {
      const topic = card.getAttribute('data-topic');
      card.addEventListener('mouseenter', () => highlightTopic(topic));
      card.addEventListener('mouseleave', () => highlightTopic(null));
      card.addEventListener('click', () => filterByTopicAndScroll(topic));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          filterByTopicAndScroll(topic);
        }
      });
    });

    blocks.forEach((block) => {
      const topic = block.getAttribute('data-topic');
      block.addEventListener('mouseenter', () => highlightTopic(topic));
      block.addEventListener('mouseleave', () => highlightTopic(null));
      block.addEventListener('click', () => filterByTopicAndScroll(topic));
      block.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          filterByTopicAndScroll(topic);
        }
      });
    });
  }

  // Event bindings
  function bindEvents() {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.addEventListener('click', toggleLang);

    // Copy email
    const emailCopyBtn = document.getElementById('copy-email-btn');
    if (emailCopyBtn) {
      let timer = null;
      emailCopyBtn.addEventListener('click', async () => {
        try {
          await copyText('zwli19@fudan.edu.cn');
          const label = emailCopyBtn.querySelector('.copy-label');
          const t = I18N[state.lang];
          emailCopyBtn.classList.add('is-copied');
          if (label) label.textContent = t.copied;
          clearTimeout(timer);
          timer = setTimeout(() => {
            emailCopyBtn.classList.remove('is-copied');
            if (label) label.textContent = I18N[state.lang].copyEmail;
          }, 1800);
        } catch (_) {}
      });
    }

    // Publication scope tabs
    document.querySelectorAll('[data-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scope = btn.getAttribute('data-scope');
        renderPublications();
      });
    });

    // Publication topic chips
    document.querySelectorAll('[data-topic-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.topic = btn.getAttribute('data-topic-filter');
        renderPublications();
      });
    });

    // Live search
    const searchInput = document.getElementById('pub-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        renderPublications();
      });
    }

    const searchClear = document.getElementById('search-clear');
    if (searchClear) {
      searchClear.addEventListener('click', () => {
        state.query = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        renderPublications();
      });
    }

    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetFilters);
    }

    // Delegated BibTeX toggle & copy
    const pubContainer = document.getElementById('publications-container');
    if (pubContainer) {
      pubContainer.addEventListener('click', async (e) => {
        const toggleBtn = e.target.closest('[data-bibtex-toggle]');
        if (toggleBtn) {
          const id = toggleBtn.getAttribute('data-bibtex-toggle');
          if (state.openBibtex.has(id)) {
            state.openBibtex.delete(id);
          } else {
            state.openBibtex.add(id);
          }
          const drawer = document.getElementById(`bibtex-${id}`);
          const isOpen = state.openBibtex.has(id);
          toggleBtn.setAttribute('aria-expanded', String(isOpen));
          if (drawer) drawer.hidden = !isOpen;
          return;
        }

        const copyBtn = e.target.closest('[data-bibtex-copy]');
        if (copyBtn) {
          const id = copyBtn.getAttribute('data-bibtex-copy');
          const pub = PUBLICATIONS.find((p) => p.id === id);
          if (!pub) return;
          try {
            await copyText(buildBibtex(pub));
            copyBtn.classList.add('is-copied');
            copyBtn.textContent = I18N[state.lang].bibtexCopied;
            setTimeout(() => {
              copyBtn.classList.remove('is-copied');
              copyBtn.textContent = I18N[state.lang].copyBibtex;
            }, 1800);
          } catch (_) {}
        }
      });
    }
  }

  // Subtle Scroll Reveal & Nav Active Spy
  function setupObservers() {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const sections = ['overview', 'research', 'publications']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll('.nav-link');

    if ('IntersectionObserver' in window && sections.length) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((sec) => spyObserver.observe(sec));
    }
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLang();
    bindEvents();
    setupResearchInteraction();
    setupObservers();
  });
})();
