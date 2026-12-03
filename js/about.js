/* js/about.js - Professional Development Timeline */

(function () {
  window.addEventListener("DOMContentLoaded", () => {
    const timelineContainer = document.getElementById(
      "history-timeline-container",
    );

    if (!timelineContainer) return;

    const roadmap = document.getElementById("journey-roadmap");
    const roadmapRail = roadmap
      ? roadmap.querySelector(".journey-roadmap-rail")
      : null;

    const milestones = [
      {
        year: "2024",
        title: "Completed Higher Secondary Education",
        description:
          "Completed higher secondary education and developed an interest in technology, engineering, problem-solving, and software development.",
      },
      {
        year: "2024",
        title: "Started B.Tech in Information Technology",
        description:
          "Joined Knowledge Institute of Technology, Salem, to pursue a B.Tech in Information Technology, beginning formal studies in computing, programming, and engineering fundamentals.",
      },
      {
        year: "Semester 1 (2024–2025)",
        title: "Academic Foundation & Book Publication",
        description:
          "Published my first book, Agnikanavugal, inspired by the life and vision of Dr. A.P.J. Abdul Kalam, while developing a foundation in Information Technology and engineering studies.",
      },
      {
        year: "Semester 2 (2025)",
        title: "Idea Lab Ambassador & Engineering Clinic",
        description:
          "Selected as the Idea Lab Ambassador representing my department. Following specialised training, supported fellow students in developing PCB circuits through the Engineering Clinic initiative. This experience strengthened my technical communication, mentoring, and collaborative problem-solving skills.",
      },
      {
        year: "Semester 2 (2025)",
        title: "Technical Support Engineer Intern",
        description:
          "Joined Thulir Home Care Products as a Technical Support Engineer Intern. Contributed to technology-related operational activities and supported digital process improvements.",
      },
      {
        year: "Semester 3 (2025)",
        title: "IoT Mentorship & Practical Engineering",
        description:
          "Continued as an Idea Lab Ambassador, completing additional training in Internet of Things concepts. Supported student teams with hardware fundamentals, connected systems, and prototype development, gaining experience in technical guidance and collaborative execution.",
      },
      {
        year: "Semester 3 (2025)",
        title: "Exploring Software & Product Development",
        description:
          "Developed an interest in software product engineering through independent learning and project exploration. Focused on understanding how software products are designed, implemented, tested, and improved to address practical requirements.",
      },
      {
        year: "Semester 4 (2026)",
        title: "Engineering Practices & Product Validation",
        description:
          "Expanded my software development experience by applying AI-assisted tools alongside independent technical problem-solving. Focused on requirement analysis, technical research, system understanding, and evaluating product feasibility before implementation.",
      },
      {
        year: "Semester 4 (2026)",
        title: "Project Development & AMUX",
        description:
          "Worked on software projects across application development and engineering domains. Also began contributing to AMUX, a product-focused technology initiative, with an emphasis on building practical software products and applying structured product engineering practices.",
      },
      {
        year: "Semester 5 (2026 – Present)",
        title: "Strengthening Software Engineering Foundations",
        description:
          "Shifted greater focus towards software engineering fundamentals and preparation for product-based engineering roles. Currently strengthening Java, Data Structures and Algorithms, object-oriented programming, databases, system design, backend development, and software architecture.",
      },
    ];

    // Retain the existing glass-card pointer interaction.
    document.querySelectorAll(".glass-card").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();

        card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);

        card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
      });
    });

    function updateRoadmapRail() {
      if (!roadmap || !roadmapRail) return;

      const dots = timelineContainer.querySelectorAll(
        ".journey-roadmap-item .journey-roadmap-dot",
      );
      if (dots.length === 0) return;

      const roadmapTop = roadmap.getBoundingClientRect().top;
      const firstDot = dots[0].getBoundingClientRect();
      const lastDot = dots[dots.length - 1].getBoundingClientRect();
      const start = firstDot.top + firstDot.height / 2 - roadmapTop;
      const end = lastDot.top + lastDot.height / 2 - roadmapTop;

      roadmapRail.style.top = `${start}px`;
      roadmapRail.style.bottom = "auto";
      roadmapRail.style.height = `${Math.max(0, end - start)}px`;
    }

    function renderTimeline(data) {
      const fragment = document.createDocumentFragment();

      data.forEach((milestone, index) => {
        const item = document.createElement("div");
        item.className = "journey-roadmap-item";
        item.style.setProperty("--item-index", index);

        if (index === 0) {
          const startDot = document.createElement("div");
          startDot.className = "journey-roadmap-dot journey-roadmap-start-dot";
          startDot.setAttribute("aria-hidden", "true");
          item.appendChild(startDot);
        }

        const dot = document.createElement("div");
        dot.className = "journey-roadmap-dot";
        dot.setAttribute("aria-hidden", "true");

        const card = document.createElement("div");
        card.className = "glass-card journey-roadmap-card";

        const year = document.createElement("div");
        year.className = "journey-roadmap-year";
        year.textContent = milestone.year;

        const title = document.createElement("div");
        title.className = "journey-roadmap-title";
        title.textContent = milestone.title;

        const description = document.createElement("div");
        description.className = "journey-roadmap-desc";
        description.textContent = milestone.description;

        card.append(year, title, description);
        item.append(dot, card);
        fragment.appendChild(item);
      });

      timelineContainer.replaceChildren(fragment);
      requestAnimationFrame(updateRoadmapRail);

      // Refresh existing scroll-reveal behaviour for the new elements.
      window.dispatchEvent(new Event("scroll"));
    }

    renderTimeline(milestones);

    window.addEventListener("resize", updateRoadmapRail);
    if ("ResizeObserver" in window) {
      const roadmapObserver = new ResizeObserver(updateRoadmapRail);
      roadmapObserver.observe(timelineContainer);
    }
    window.addEventListener("load", updateRoadmapRail, { once: true });

    if (window.lucide) window.lucide.createIcons();
  });
})();
