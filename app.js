import { featuredProjects, githubProjects, skillCategories } from './data.js';
import { getFlagshipDiagram, getProjectGraphic } from './graphics.js';

const CATEGORY_ALL = 'All';

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderFeaturedProjects() {
  const container = document.getElementById('featured-projects');
  if (!container) return;

  featuredProjects.forEach((project) => {
    const card = createEl('article', 'card featured-card');

    const topBlock = createEl('div');
    const header = createEl('div', 'project-top');
    const titleWrap = createEl('div');
    titleWrap.appendChild(createEl('span', 'project-badge', project.badge));
    titleWrap.appendChild(createEl('h3', 'project-title', project.title));

    const repoLink = createEl('a', 'repo-link', 'GitHub ↗');
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.setAttribute('aria-label', `View ${project.title} on GitHub`);

    header.append(titleWrap, repoLink);
    topBlock.appendChild(header);

    const tags = createEl('div', 'tag-row');
    project.stack.forEach((tech) => {
      tags.appendChild(createEl('span', 'tag', tech));
    });
    topBlock.appendChild(tags);

    const diagramMarkup = getFlagshipDiagram(project.id);
    if (diagramMarkup) {
      const diagramWrap = createEl('div', 'diagram-wrap');
      diagramWrap.innerHTML = diagramMarkup;
      topBlock.appendChild(diagramWrap);
    }

    const list = createEl('ul', 'bullet-list');
    project.highlights.forEach((point) => {
      list.appendChild(createEl('li', '', point));
    });

    card.append(topBlock, list);
    container.appendChild(card);
  });
}

function renderProjectFilters(activeCategory, onSelect) {
  const filterBar = document.getElementById('project-filters');
  if (!filterBar) return;

  const categories = [CATEGORY_ALL, ...new Set(githubProjects.map((p) => p.category))];
  filterBar.replaceChildren();

  categories.forEach((category) => {
    const btn = createEl('button', 'filter-btn', category);
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    const isActive = category === activeCategory;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
    btn.addEventListener('click', () => onSelect(category));
    filterBar.appendChild(btn);
  });
}

function renderGithubProjects(activeCategory) {
  const grid = document.getElementById('github-projects');
  if (!grid) return;

  const filtered =
    activeCategory === CATEGORY_ALL
      ? githubProjects
      : githubProjects.filter((p) => p.category === activeCategory);

  grid.replaceChildren();

  filtered.forEach((project) => {
    const card = createEl('article', 'card mini-project-card');

    const top = createEl('div', 'mini-project-top');
    const lang = createEl('span', 'lang-pill');
    lang.appendChild(createEl('span', 'lang-dot'));
    lang.appendChild(document.createTextNode(project.language));

    const link = createEl('a', 'repo-link', 'Code ↗');
    link.href = project.repoUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `Open ${project.title} repository on GitHub`);
    top.append(lang, link);

    const graphicMarkup = getProjectGraphic(project.id);
    const graphicWrap = createEl('div', 'mini-graphic-wrap');
    if (graphicMarkup) {
      graphicWrap.innerHTML = graphicMarkup;
    }

    const body = createEl('div');
    body.appendChild(createEl('h4', 'mini-project-title', project.title));
    body.appendChild(createEl('p', 'mini-project-desc', project.description));

    const tags = createEl('div', 'tag-row');
    tags.style.marginBottom = '0';
    project.tags.forEach((tag) => {
      tags.appendChild(createEl('span', 'tag', tag));
    });

    card.append(top, graphicWrap, body, tags);
    grid.appendChild(card);
  });
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  skillCategories.forEach((group) => {
    const card = createEl('article', 'card skill-card');
    card.appendChild(createEl('h3', '', group.title));

    const pills = createEl('div', 'skill-pills');
    group.skills.forEach((skill) => {
      pills.appendChild(createEl('span', 'skill-pill', skill));
    });

    card.appendChild(pills);
    grid.appendChild(card);
  });
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved);
  }

  btn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    drawer.hidden = expanded;
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      btn.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    });
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });
}

function initScrollSpy() {
  const links = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function init() {
  let activeCategory = CATEGORY_ALL;

  const handleFilterSelect = (category) => {
    activeCategory = category;
    renderProjectFilters(activeCategory, handleFilterSelect);
    renderGithubProjects(activeCategory);
  };

  renderFeaturedProjects();
  renderProjectFilters(activeCategory, handleFilterSelect);
  renderGithubProjects(activeCategory);
  renderSkills();

  initThemeToggle();
  initMobileMenu();
  initCopyButtons();
  initScrollSpy();

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

init();
