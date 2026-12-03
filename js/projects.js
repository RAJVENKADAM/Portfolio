/* Render project cards and their case-study dialog. */

(function () {
  window.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("projects-grid-container");
    const modal = document.getElementById("case-study-modal");
    if (!grid) return;

    let projects = [];
    let lastFocusedElement = null;

    function renderProjects() {
      grid.replaceChildren();

      projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "project-card reveal active";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-haspopup", "dialog");
        card.setAttribute("aria-label", `Open ${project.title} case study`);

        const title = document.createElement("h2");
        title.className = "project-card-title";
        title.textContent = project.title;

        const description = document.createElement("p");
        description.className = "project-card-description";
        description.textContent = project.description || "";

        const tags = document.createElement("div");
        tags.className = "project-tech-tags";
        tags.setAttribute("aria-label", "Technologies used");

        (project.technologies || []).forEach((technology) => {
          const tag = document.createElement("span");
          tag.className = "tech-tag-pill";
          tag.textContent = technology;
          tags.appendChild(tag);
        });

        card.append(title, description, tags);
        card.addEventListener("click", () => openCaseStudy(project));
        card.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openCaseStudy(project);
          }
        });
        grid.appendChild(card);
      });

      if (window.lucide) window.lucide.createIcons();
    }

    function addProjectStructuredData() {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Software projects by Rajvenkadam S",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.description,
            keywords: project.technologies,
            creator: {
              "@type": "Person",
              "@id": "https://rajvenkadam.github.io/Portfolio/#person",
              name: "Rajvenkadam S",
            },
          },
        })),
      };
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(structuredData).replace(/</g, "\\u003c");
      document.head.appendChild(script);
    }

    function closeCaseStudy() {
      if (!modal) return;

      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";

      if (lastFocusedElement instanceof HTMLElement) {
        lastFocusedElement.focus();
      }
    }

    function openCaseStudy(project) {
      if (!modal) return;

      const title = document.getElementById("modal-title-text");
      const description = document.getElementById("modal-desc");
      const challenge = document.getElementById("modal-challenge");
      const learning = document.getElementById("modal-learning");
      const features = document.getElementById("modal-features-list");
      const technologies = document.getElementById("modal-tech-list");

      if (title) title.textContent = project.title;
      if (description) description.textContent = project.description || "";
      if (challenge) {
        challenge.textContent =
          project.challenges || "No distinct engineering challenges provided.";
      }
      if (learning) {
        learning.textContent =
          project.learning || "No technical takeaways provided.";
      }

      if (features) {
        features.replaceChildren();
        (project.features || []).forEach((feature) => {
          const item = document.createElement("li");
          item.className = "modal-section-body";

          const featureIcon = document.createElement("i");
          featureIcon.className = "modal-feature-icon";
          featureIcon.setAttribute("data-lucide", "check");
          featureIcon.setAttribute("aria-hidden", "true");

          const featureText = document.createElement("span");
          featureText.textContent = feature;
          item.append(featureIcon, featureText);
          features.appendChild(item);
        });
      }

      if (technologies) {
        technologies.replaceChildren();
        (project.technologies || []).forEach((technology) => {
          const tag = document.createElement("span");
          tag.className = "tech-tag-pill";
          tag.textContent = technology;
          technologies.appendChild(tag);
        });
      }

      if (window.lucide) window.lucide.createIcons();

      lastFocusedElement = document.activeElement;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      document.getElementById("close-modal")?.focus();
    }

    document.getElementById("close-modal")?.addEventListener("click", closeCaseStudy);

    window.addEventListener("click", (event) => {
      if (event.target === modal) closeCaseStudy();
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal?.classList.contains("open")) {
        closeCaseStudy();
      }
    });

    fetch("data/projects.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Projects request failed with status ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) {
          throw new Error("Project data must be an array.");
        }

        projects = data;
        addProjectStructuredData();
        renderProjects();
      })
      .catch((error) => {
        console.error("Unable to load project data.", error);
        const message = document.createElement("p");
        message.className = "project-load-error";
        message.setAttribute("role", "status");
        message.textContent =
          "Projects are temporarily unavailable. Please try again later.";
        grid.replaceChildren(message);
      });
  });
})();
