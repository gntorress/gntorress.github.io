
/* ==========================================================
   IMPORTS
========================================================== */

import {
    getExperience,
    getFeaturedExperience,
    getProjects
} from "./data-service.js";


/* ==========================================================
   HELPER FUNCTION
========================================================== */

function createElement(tag, className = "", text = "") {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;

}


/* ==========================================================
   EXPERIENCE HEADING
========================================================== */

function createExperienceHeading(job, detailed) {

    const heading = createElement(
        "div",
        "experience-heading"
    );

    const jobInformation = document.createElement("div");


    // Job title and company

    const title = createElement("h3", "", job.title);

    const company = createElement(
        "p",
        "company-name",
        job.company
    );

    jobInformation.append(title, company);


    // Location

    if (detailed && job.location) {

        const location = createElement(
            "p",
            "job-location",
            job.location
        );

        jobInformation.appendChild(location);

    }


    // Employment dates

    const dates = createElement("div", "job-date-group");

    const endDate = job.current
        ? "Present"
        : job.end_date || "";

    const dateText = [
        job.start_date,
        endDate
    ].filter(Boolean).join(" — ");

    const date = createElement(
        "span",
        "experience-date",
        dateText
    );

    dates.appendChild(date);


    // Current position indicator

    if (detailed && job.current) {

        const currentLabel = createElement(
            "span",
            "current-label",
            "Current position"
        );

        dates.appendChild(currentLabel);

    }


    heading.append(jobInformation, dates);

    return heading;

}


/* ==========================================================
   TECHNOLOGY TAGS
========================================================== */

function createTechnologyTags(technologies) {

    const container = createElement(
        "div",
        "skills-list"
    );

    technologies.forEach(technology => {

        const tag = createElement(
            "span",
            "skill-tag",
            technology
        );

        container.appendChild(tag);

    });

    return container;

}


/* ==========================================================
   EXPERIENCE DETAIL LIST
========================================================== */

function createDetailList(title, items, listClass) {

    if (!Array.isArray(items) || items.length === 0) {
        return null;
    }

    const section = createElement(
        "div",
        "experience-details"
    );

    const heading = createElement("h4", "", title);

    const list = createElement("ul", listClass);

    items.forEach(item => {

        const listItem = createElement("li", "", item);

        list.appendChild(listItem);

    });

    section.append(heading, list);

    return section;

}


/* ==========================================================
   RELATED PROJECTS
========================================================== */

function createRelatedProjects(job, projects) {

    const relatedSlugs = job.related_projects || [];

    const relatedProjects = relatedSlugs
        .map(slug => projects.find(project => project.slug === slug))
        .filter(Boolean);


    // Hide the section if there are no published related projects.

    if (relatedProjects.length === 0) {
        return null;
    }


    const section = createElement(
        "div",
        "experience-details"
    );

    const heading = createElement(
        "h4",
        "",
        "Related projects"
    );

    const links = createElement(
        "div",
        "related-projects-list"
    );


    relatedProjects.forEach(project => {

        const link = createElement(
            "a",
            "related-project-link"
        );

        link.href =
            `project.html?slug=${encodeURIComponent(project.slug)}`;

        link.textContent = project.title;

        const arrow = createElement("span", "", "↗");

        arrow.setAttribute("aria-hidden", "true");

        link.appendChild(arrow);

        links.appendChild(link);

    });


    section.append(heading, links);

    return section;

}


/* ==========================================================
   CREATE EXPERIENCE CARD
========================================================== */

export function createExperienceCard(
    job,
    detailed = false,
    projects = []
) {

    const card = createElement(
        "article",
        "experience-card"
    );

    if (job.current) {
        card.classList.add("current-position");
    }


    // Heading

    card.appendChild(
        createExperienceHeading(job, detailed)
    );


    // Detailed or short description

    const description = createElement(
        "p",
        "experience-description",
        detailed
            ? job.description || job.summary
            : job.summary
    );

    card.appendChild(description);


    // Detailed information for the Experience page

    if (detailed) {

        const responsibilities = createDetailList(
            "Key responsibilities",
            job.responsibilities,
            "responsibility-list"
        );

        if (responsibilities) {
            card.appendChild(responsibilities);
        }


        const achievements = createDetailList(
            "Highlights and achievements",
            job.achievements,
            "achievement-list"
        );

        if (achievements) {
            card.appendChild(achievements);
        }

    }


    // Skills and technologies

    const technologies = job.technologies || [];

    if (technologies.length > 0) {

        const displayedTechnologies = detailed
            ? technologies
            : technologies.slice(0, 6);

        card.appendChild(
            createTechnologyTags(displayedTechnologies)
        );

    }


    // Related projects only appear in the detailed version

    if (detailed) {

        const relatedProjects = createRelatedProjects(
            job,
            projects
        );

        if (relatedProjects) {
            card.appendChild(relatedProjects);
        }

    }


    return card;

}


/* ==========================================================
   RENDER EXPERIENCE
========================================================== */

function renderExperience(
    experience,
    container,
    detailed,
    projects
) {

    container.replaceChildren();


    if (experience.length === 0) {

        const message = createElement(
            "div",
            "empty-state",
            "No professional experience available."
        );

        container.appendChild(message);

        return;

    }


    experience.forEach(job => {

        const card = createExperienceCard(
            job,
            detailed,
            projects
        );

        container.appendChild(card);

    });

}


/* ==========================================================
   LOAD EXPERIENCE
========================================================== */

async function loadExperience() {

    const container = document.getElementById(
        "experience-list"
    );

    if (!container) return;


    const detailed = container.dataset.view === "detailed";

    container.setAttribute("aria-busy", "true");


    try {

        const experience = detailed
            ? await getExperience()
            : await getFeaturedExperience();


        let projects = [];

        if (detailed) {

            try {

                projects = await getProjects();

            } catch (error) {

                console.warn(
                    "Related projects could not be loaded:",
                    error
                );

            }

        }


        renderExperience(
            experience,
            container,
            detailed,
            projects
        );


    } catch (error) {

        console.error("Unable to load experience:", error);

        const message = createElement(
            "div",
            "empty-state",
            "Unable to load professional experience."
        );

        container.replaceChildren(message);


    } finally {

        container.setAttribute("aria-busy", "false");

    }

}


/* ==========================================================
   INITIALIZATION
========================================================== */

loadExperience();
