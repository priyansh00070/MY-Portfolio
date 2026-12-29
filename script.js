// Priyansh portfolio interactions and PORTFOLIO_DATA configuration.
/*
      EDIT: CENTRAL CONTENT CONFIGURATION.
      Update your identity, project, education, skills and social links here.
      To add an item, copy one object in its array. To remove an item, delete that object.
      Keep project claims factual: describe what you personally configured, changed or learned.
    */
    const PORTFOLIO_DATA = {
      // EDIT: Update your name, course, location, short bio and email here.
      identity: {
        name: "Priyansh",
        initials: "P",
        shortRole: "B.Tech CS · GLA University",
        role: "B.Tech Computer Science Student",
        location: "India",
        availability: "Open to internships & project collaborations",
        intro: "I'm Priyansh, a second-year Computer Science student at GLA University. I learn by building small projects, pulling apart how they work, and improving them one step at a time.",
        bio: "I'm a second-year B.Tech Computer Science student at GLA University. I like understanding how software works, then testing that understanding by building something useful. Lately, I've been working with Python and SQL, using Pandas and NumPy for data work, and getting more comfortable with Git, Docker, and project workflows. I'm interested in data science and machine learning, but I want the fundamentals to be solid before I chase tools or titles.",
        email: "priyansh.0.0.07.0@gmail.com",
        currentlyBuilding: "SupoClip — a personal setup to explore a self-hosted video clipping workflow.",
        currentlyLearning: "Python, SQL, Pandas, NumPy, and the foundations of machine learning and classification.",
        currentlyExploring: "Data analysis, classification, and practical ways to turn an idea into a working tool.",
        interests: "The gym, anime, and making room to reset between study sessions."
      },

      // EDIT: Add your projects here. Copy this object to add another project; remove it to hide this one.
      projects: [
        {
          id: "supoclip",
          title: "SupoClip — personal setup",
          year: "In progress",
          category: "web",
          categoryLabel: "Personal build · Self-hosted workflow",
          summary: "A personal exploration of a self-hosted tool for turning long videos into short, captioned clips.",
          tags: ["Docker", "Docker Compose", "Git", "Video workflow"],
          problem: "When I want to reuse a useful moment from a long video, finding it and preparing it as a short clip can take more time than expected. I wanted to understand a workflow that could help with that for my own use.",
          built: "I'm setting up and exploring the existing SupoClip codebase locally with Docker Compose, then tracing how it takes a source video, identifies useful moments, frames them vertically, and adds captions. SupoClip is an existing project; my work here is the personal setup and exploration, not a claim that I created the original application.",
          outcome: "This is still a work in progress. My aim is to get a repeatable local workflow running for personal use and understand its moving parts well enough to make informed changes. I'll add specific changes and results here as I complete them.",
          live: "https://www.supoclip.com/",
          liveLabel: "Project site",
          code: "https://github.com/FujiwaraChoki/supoclip",
          codeLabel: "Original repository"
        }
      ],

      // EDIT: Education records only. Add a real internship or role here when you have one.
      education: [
        {
          title: "B.Tech in Computer Science",
          organisation: "GLA University",
          date: "2025 — 2029",
          status: "2nd year · 4th semester",
          summary: "Currently pursuing a Bachelor of Technology in Computer Science. Coursework and independent practice are helping me build a foundation in programming, databases, software development and data-focused problem-solving.",
          points: ["Expected graduation · 2029", "Currently in semester 4", "Based in India"]
        }
      ],

      // EDIT: Add or remove skills based on what you can currently use with confidence.
      skills: [
        { group: "Languages", items: ["Python", "SQL", "Java (basics)"] },
        { group: "Frontend & UI", items: ["HTML", "CSS", "JavaScript (basics)"] },
        { group: "Data & analysis", items: ["Pandas", "NumPy", "Exploratory data analysis", "Data visualisation", "MySQL"] },
        { group: "Workflow & tools", items: ["Git & GitHub", "Docker", "Docker Compose", "Jupyter", "VS Code"] }
      ],

      // EDIT: Social links. The GitHub URL below is your actual profile, not the GitHub homepage.
      socials: [
        { label: "GitHub", url: "https://github.com/priyansh00070", icon: "github" },
        { label: "LinkedIn", url: "https://linkedin.com/in/priyansh-73678b384", icon: "linkedin" },
        { label: "LeetCode", url: "https://leetcode.com/u/CELESTIAL07", icon: "leetcode" }
      ]
    };

    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
    const iconArrow = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
    const iconExternal = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6m-10 4L20 4M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></svg>';

    function bindIdentity() {
      const identity = PORTFOLIO_DATA.identity;
      $$('[data-bind]').forEach(node => {
        const value = identity[node.dataset.bind];
        if (value) node.textContent = value;
      });
      $('.brand-mark').textContent = identity.initials || identity.name.charAt(0);
      $('.brand').setAttribute('aria-label', `${identity.name}, go to homepage`);
      $('#emailDirect').textContent = identity.email;
      $('#emailDirect').href = `mailto:${identity.email}`;
      $('#yearNow').textContent = new Date().getFullYear();
    }

    function renderProjectArtwork() {
      const bars = [10,18,25,14,29,17,35,23,13,27,34,18,24,11,30,19,37,22,13,26,16,31,20,12];
      return `<div class="project-visual" aria-label="Illustration of a video clipping workflow">
        <div class="clip-board">
          <div class="clip-board-top"><span>Clip workflow / preview</span><strong>PERSONAL SETUP</strong></div>
          <div class="clip-preview-row">
            <div class="clip-screen"><span>Source media · long form</span></div>
            <div class="clip-stack">
              <div class="clip-mini"><span class="clip-thumb"></span><span class="clip-mini-text"><b>Selected moment</b><span>00:42 · vertical</span></span></div>
              <div class="clip-mini"><span class="clip-thumb"></span><span class="clip-mini-text"><b>Caption pass</b><span>Subtitle layer</span></span></div>
              <div class="clip-mini"><span class="clip-thumb"></span><span class="clip-mini-text"><b>Export format</b><span>Short-form clip</span></span></div>
            </div>
          </div>
          <div class="clip-wave" aria-hidden="true">${bars.map((height, i) => `<i style="--h:${height}px"></i>`).join('')}</div>
          <div class="clip-board-foot"><span>Illustrative workflow</span><span>Exploration / ongoing</span></div>
        </div>
      </div>`;
    }

    function renderProjects(filter = "all") {
      const projects = PORTFOLIO_DATA.projects.filter(project => filter === "all" || project.category === filter);
      $('#projectCount').textContent = `${String(projects.length).padStart(2, '0')} ${projects.length === 1 ? 'project' : 'projects'}`;
      $('#projectGrid').innerHTML = projects.length ? projects.map(project => `
        <article class="project-card">
          ${renderProjectArtwork()}
          <div class="project-copy">
            <div class="project-meta"><span>${escapeHTML(project.categoryLabel)}</span><span>${escapeHTML(project.year)}</span></div>
            <h3>${escapeHTML(project.title)}</h3>
            <p>${escapeHTML(project.summary)}</p>
            <div class="tag-row">${project.tags.map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join('')}</div>
            <div class="project-bottom">
              <button class="text-action" type="button" data-case="${escapeHTML(project.id)}">Open project notes ${iconArrow}</button>
              ${project.code ? `<a class="text-action secondary" href="${escapeHTML(project.code)}" target="_blank" rel="noopener">${escapeHTML(project.codeLabel || 'Repository')} ${iconExternal}</a>` : ''}
            </div>
          </div>
        </article>`).join('') : '<div class="empty-state">No projects in this category yet.</div>';
      observeReveals($('#projectGrid'));
    }

    function openCaseStudy(id) {
      const project = PORTFOLIO_DATA.projects.find(item => item.id === id);
      if (!project) return;
      $('#caseBody').innerHTML = `
        <span class="eyebrow">${escapeHTML(project.categoryLabel)} / ${escapeHTML(project.year)}</span>
        <h2 id="caseTitle">${escapeHTML(project.title)}</h2>
        <p class="dialog-lede">${escapeHTML(project.summary)}</p>
        <div class="case-grid">
          <section class="case-block"><h3>The problem</h3><p>${escapeHTML(project.problem)}</p></section>
          <section class="case-block"><h3>What I'm doing</h3><p>${escapeHTML(project.built)}</p></section>
          <section class="case-block" style="grid-column:1/-1"><h3>Current outcome</h3><p>${escapeHTML(project.outcome)}</p></section>
        </div>
        <div class="case-links">${project.live ? `<a class="text-action" href="${escapeHTML(project.live)}" target="_blank" rel="noopener">${escapeHTML(project.liveLabel || 'Project site')} ${iconExternal}</a>` : ''}${project.code ? `<a class="text-action secondary" href="${escapeHTML(project.code)}" target="_blank" rel="noopener">${escapeHTML(project.codeLabel || 'Repository')} ${iconExternal}</a>` : ''}</div>`;
      $('#caseDialog').showModal();
    }

    function renderEducation() {
      $('#educationList').innerHTML = PORTFOLIO_DATA.education.map(item => `
        <article class="education-card">
          <aside class="education-aside"><span class="number">01</span><small>Learning path / current</small></aside>
          <div class="education-main">
            <div class="education-meta"><span>${escapeHTML(item.date)}</span><span>${escapeHTML(item.status)}</span></div>
            <h3>${escapeHTML(item.title)}</h3><div class="institution">${escapeHTML(item.organisation)}</div>
            <p>${escapeHTML(item.summary)}</p>
            <div class="education-points">${item.points.map(point => `<span>${escapeHTML(point)}</span>`).join('')}</div>
          </div>
        </article>`).join('');
    }

    function renderSkills() {
      $('#skillsGrid').innerHTML = PORTFOLIO_DATA.skills.map(group => `
        <section class="skill-group"><h3>${escapeHTML(group.group)}</h3><div class="skill-pills">${group.items.map(item => `<span class="skill-pill">${escapeHTML(item)}</span>`).join('')}</div></section>`).join('');
    }

    function socialIcon(name) {
      const paths = {
        github: '<path d="M9 19c-4.2 1.3-4.2-2.1-5.9-2.5M15 21v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.7 2.6 5.7 2.9 5.7 2.9a4.3 4.3 0 0 0-.1 3.2 4.7 4.7 0 0 0-1.3 3.2c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 9 17.6V21"/>',
        linkedin: '<path d="M4 9v11M4 4v.1M9 20v-6.2a4 4 0 0 1 8 0V20M9 10v10"/><circle cx="4" cy="5" r="1"/>',
        leetcode: '<path d="m14 3-7 7a5 5 0 0 0 0 7l2 2a5 5 0 0 0 7 0l4-4M11 6l6 6M8 15h10"/>'
      };
      return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || paths.github}</svg>`;
    }

    function renderSocials() {
      const socials = PORTFOLIO_DATA.socials.map(item => `<a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHTML(item.label)} profile">${socialIcon(item.icon)}${escapeHTML(item.label)} ↗</a>`).join('');
      $('#footerSocials').innerHTML = `${socials}<a href="mailto:${escapeHTML(PORTFOLIO_DATA.identity.email)}">${socialIcon('linkedin')}Email ↗</a>`;
    }

    let toastTimer;
    function showToast(message) {
      const toast = $('#toast');
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    async function copyEmail() {
      const email = PORTFOLIO_DATA.identity.email;
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        }
      } catch (error) { /* Continue to the fallback below. */ }
      if (!copied) {
        const field = document.createElement('textarea');
        field.value = email; field.style.position = 'fixed'; field.style.opacity = '0';
        document.body.appendChild(field); field.select();
        try { copied = document.execCommand('copy'); } catch (error) { copied = false; }
        field.remove();
      }
      showToast(copied ? 'Email copied to clipboard' : `Email: ${email}`);
    }

    function applyTheme(theme) {
      document.documentElement.dataset.theme = theme;
      try { localStorage.setItem('portfolio-theme', theme); } catch (error) { /* Theme still applies for this visit. */ }
      const dark = theme === 'dark';
      $('#themeToggle').setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      $('#themeIcon').innerHTML = dark
        ? '<path d="M20.5 14.2A8.4 8.4 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>'
        : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>';
      $('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--paper').trim();
    }

    function initTheme() {
      let saved = null;
      try { saved = localStorage.getItem('portfolio-theme'); } catch (error) { /* Use system preference when storage is unavailable. */ }
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(saved || (prefersDark ? 'dark' : 'light'));
      $('#themeToggle').addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
    }

    function updateClock() {
      $('#localClock').textContent = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
    }

    function initScrollEffects() {
      const progress = $('#topProgress');
      const navLinks = $$('.nav-links a');
      let ticking = false;
      const updateProgress = () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${total > 0 ? Math.min(100, window.scrollY / total * 100) : 0}%`;
        ticking = false;
      };
      window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; } }, { passive: true });
      updateProgress();
      const spy = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }), { rootMargin: '-28% 0px -62% 0px', threshold: 0 });
      $$('main section[id]').forEach(section => spy.observe(section));
    }

    let revealObserver;
    function observeReveals(root = document) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const elements = $$('.reveal', root);
      if (reduced || !('IntersectionObserver' in window)) { elements.forEach(element => element.classList.add('visible')); return; }
      if (!revealObserver) revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
      }), { threshold: .12, rootMargin: '0px 0px -25px 0px' });
      elements.filter(element => !element.classList.contains('visible')).forEach(element => revealObserver.observe(element));
    }

    const commands = [
      { group: 'Navigate', label: 'Home', hint: 'Top of page', symbol: '⌂', run: () => location.hash = '#home' },
      { group: 'Navigate', label: 'Selected work', hint: 'Current project', symbol: '↗', run: () => location.hash = '#work' },
      { group: 'Navigate', label: 'About me', hint: 'Story and current focus', symbol: '✳', run: () => location.hash = '#about' },
      { group: 'Navigate', label: 'Education', hint: 'GLA University', symbol: '↳', run: () => location.hash = '#journey' },
      { group: 'Navigate', label: 'Toolkit', hint: 'Skills and tools', symbol: '⌘', run: () => location.hash = '#craft' },
      { group: 'Navigate', label: 'Contact', hint: 'Start a conversation', symbol: '✉', run: () => location.hash = '#contact' },
      { group: 'Actions', label: 'Toggle colour theme', hint: 'Light / warm dark', symbol: '◐', run: () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark') },
      { group: 'Actions', label: 'Copy email', hint: 'Clipboard', symbol: '▣', run: copyEmail },
      { group: 'Connect', label: 'Open GitHub', hint: 'GitHub profile', symbol: '↗', run: () => window.open('https://github.com/priyansh00070', '_blank', 'noopener') },
      { group: 'Connect', label: 'Open LinkedIn', hint: 'LinkedIn profile', symbol: '↗', run: () => window.open('https://linkedin.com/in/priyansh-73678b384', '_blank', 'noopener') },
      { group: 'Connect', label: 'Open LeetCode', hint: 'LeetCode profile', symbol: '↗', run: () => window.open('https://leetcode.com/u/CELESTIAL07', '_blank', 'noopener') }
    ];

    function renderCommands(query = '') {
      const normalized = query.toLowerCase().trim();
      const filtered = commands.filter(item => `${item.group} ${item.label} ${item.hint}`.toLowerCase().includes(normalized));
      const groups = [...new Set(filtered.map(item => item.group))];
      $('#commandList').innerHTML = groups.length ? groups.map(group => `<div class="command-group-label">${escapeHTML(group)}</div>${filtered.filter(item => item.group === group).map(item => `<button type="button" class="command-item" data-command="${escapeHTML(item.label)}"><span class="command-symbol">${escapeHTML(item.symbol)}</span><span>${escapeHTML(item.label)}</span><small>${escapeHTML(item.hint)}</small></button>`).join('')}`).join('') : '<p class="empty-state">No matching action.</p>';
    }

    function openCommandPalette() {
      $('#commandDialog').showModal();
      $('#commandInput').value = '';
      renderCommands();
      setTimeout(() => $('#commandInput').focus(), 20);
    }

    function initCommands() {
      $('#commandOpen').addEventListener('click', openCommandPalette);
      $('#commandInput').addEventListener('input', event => renderCommands(event.target.value));
      $('#commandList').addEventListener('click', event => {
        const button = event.target.closest('[data-command]');
        if (!button) return;
        const command = commands.find(item => item.label === button.dataset.command);
        $('#commandDialog').close();
        command?.run();
      });
      document.addEventListener('keydown', event => {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openCommandPalette(); }
      });
    }

    function initProjectInteractions() {
      $$('[data-project-filter]').forEach(button => button.addEventListener('click', () => {
        $$('[data-project-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        renderProjects(button.dataset.projectFilter);
      }));
      $('#projectGrid').addEventListener('click', event => {
        const trigger = event.target.closest('[data-case]');
        if (trigger) openCaseStudy(trigger.dataset.case);
      });
      $('[data-close-case]').addEventListener('click', () => $('#caseDialog').close());
      $('#caseDialog').addEventListener('click', event => { if (event.target === $('#caseDialog')) $('#caseDialog').close(); });
    }

    function initMobileNav() {
      const toggle = $('#menuToggle');
      const nav = $('#mobileNav');
      const close = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation menu'); };
      toggle.addEventListener('click', () => {
        const open = !nav.classList.contains('open');
        nav.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      });
      nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
      document.addEventListener('click', event => { if (!nav.contains(event.target) && !toggle.contains(event.target)) close(); });
      window.addEventListener('resize', () => { if (window.innerWidth > 760) close(); });
    }

    function initContactForm() {
      $('#copyEmail').addEventListener('click', copyEmail);
      const form = $('#contactForm');
      const setError = (id, message) => { $(`#${id}`).textContent = message; };
      form.addEventListener('submit', event => {
        event.preventDefault();
        const name = $('#formName').value.trim();
        const email = $('#formEmail').value.trim();
        const message = $('#formMessage').value.trim();
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        setError('nameError', name ? '' : 'Please add your name.');
        setError('emailError', validEmail ? '' : 'Enter a valid email address.');
        setError('messageError', message.length >= 10 ? '' : 'Add a little more detail (at least 10 characters).');
        $('#formName').setAttribute('aria-invalid', String(!name));
        $('#formEmail').setAttribute('aria-invalid', String(!validEmail));
        $('#formMessage').setAttribute('aria-invalid', String(message.length < 10));
        if (!name || !validEmail || message.length < 10) { showToast('Please check the highlighted fields'); return; }
        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:${PORTFOLIO_DATA.identity.email}?subject=${subject}&body=${body}`;
        showToast('Opening your email app');
        form.reset();
      });
      [['formName','nameError'], ['formEmail','emailError'], ['formMessage','messageError']].forEach(([field, error]) => $(`#${field}`).addEventListener('input', () => { setError(error, ''); $(`#${field}`).removeAttribute('aria-invalid'); }));
    }

    function init() {
      bindIdentity();
      renderProjects();
      renderEducation();
      renderSkills();
      renderSocials();
      initTheme();
      initScrollEffects();
      initCommands();
      initProjectInteractions();
      initMobileNav();
      initContactForm();
      updateClock();
      setInterval(updateClock, 30000);
      observeReveals();
    }
    init();
