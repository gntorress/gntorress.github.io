
/* ==========================================================
   CREATE PROJECT CARD
========================================================== */

export function createProjectCard(project) {

    // The entire card is a clickable link.

    const card = document.createElement("a");

    card.className = "project-card";

    card.href =
        `project.html?slug=${encodeURIComponent(project.slug)}`;

    card.setAttribute(
        "aria-label",
        `View project: ${project.title}`
    );


    // Optional project image

    if (project.cover_image) {

        const image = document.createElement("img");

        image.src = project.cover_image;

        image.alt = `${project.title} preview`;

        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.remove();
        }, { once: true });

        card.appendChild(image);

    }


    // Category

    const category = document.createElement("span");

    category.className = "section-label";

    category.textContent = project.category;


    // Title

    const title = document.createElement("h3");

    title.textContent = project.title;


    // Summary

    const summary = document.createElement("p");

    summary.textContent = project.summary;


    // Technology tags

    const technologies = document.createElement("div");

    technologies.className = "skills-list";

    (project.technologies || []).forEach(technology => {

        const tag = document.createElement("span");

        tag.className = "skill-tag";

        tag.textContent = technology;

        technologies.appendChild(tag);

    });


    // Visual call to action

    const viewProject = document.createElement("span");

    viewProject.className = "project-card-link";

    viewProject.textContent = "View case study ↗";


    card.append(

        category,

        title,

        summary,

        technologies,

        viewProject

    );


    return card;

}


/* ==========================================================
   RENDER PROJECTS
========================================================== */

export function renderProjects(projects, container) {

    if (!container) return;

    container.replaceChildren();


    projects.forEach(project => {

        container.appendChild(
            createProjectCard(project)
        );

    });


    if (projects.length === 0) {

        const message = document.createElement("div");

        message.className = "empty-state";

        message.textContent = "No projects available.";

        container.appendChild(message);

    }

}
