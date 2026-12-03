/* Render skill categories from data/skills.json. */

(function () {
  window.addEventListener('DOMContentLoaded', () => {
    const categoriesContainer = document.getElementById('skills-categories-grid');
    if (!categoriesContainer) return;

    const categoryNames = {
      programming: { title: 'Programming Languages', icon: 'code-2' },
      frontend: { title: 'Frontend Development', icon: 'layout-template' },
      backend: { title: 'Backend Development', icon: 'server' },
      database: { title: 'Databases', icon: 'database' },
      'computer science': { title: 'Computer Science', icon: 'brain-circuit' },
      'development tools': { title: 'Development Tools', icon: 'wrench' },
      'software engineering': { title: 'Software Engineering', icon: 'workflow' },
      'product engineering': { title: 'Product Engineering', icon: 'layers-3' },
      'ai and productivity': { title: 'AI & Productivity', icon: 'sparkles' },
      'leadership and communication': {
        title: 'Leadership & Communication',
        icon: 'users-round'
      }
    };

    function renderSkills(data) {
      categoriesContainer.replaceChildren();

      Object.entries(data).forEach(([category, skills]) => {
        const details = categoryNames[category] || {
          title: category.replace(/\b\w/g, character => character.toUpperCase()),
          icon: 'terminal'
        };
        const card = document.createElement('div');
        card.className = 'skill-category-card reveal active';

        const heading = document.createElement('h2');
        heading.className = 'skill-cat-header';
        const icon = document.createElement('i');
        icon.setAttribute('data-lucide', details.icon);
        icon.setAttribute('aria-hidden', 'true');
        heading.append(icon, document.createTextNode(details.title));

        const list = document.createElement('div');
        list.className = 'skill-items-list';
        skills.forEach(skill => {
          const badge = document.createElement('span');
          badge.className = 'skill-info';
          badge.textContent = skill;
          list.appendChild(badge);
        });

        card.append(heading, list);
        categoriesContainer.appendChild(card);
      });

      if (window.lucide) window.lucide.createIcons();
    }

    fetch('data/skills.json')
      .then(response => {
        if (!response.ok) {
          throw new Error(`Skills request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then(renderSkills)
      .catch(error => {
        console.error('Unable to load skill categories.', error);
        const message = document.createElement('p');
        message.className = 'skill-load-error';
        message.setAttribute('role', 'status');
        message.textContent = 'Skills are temporarily unavailable. Please try again later.';
        categoriesContainer.replaceChildren(message);
      });
  });
})();
