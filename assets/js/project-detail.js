
/* ==========================================================
   IMPORTS
========================================================== */

import { getProjects } from "./data-service.js";


/* ==========================================================
   DOM ELEMENTS
========================================================== */

const statusElement = document.getElementById("project-status");

const contentElement = document.getElementById("project-content");

const caseStudyBody = document.getElementById("case-study-body");

const contentsList = document.getElementById("project-contents");


/* ==========================================================
   HELPER FUNCTIONS
========================================================== */

function setText(id, value) {

    const element = document.getElementById(id);

    if (element) {
        element.textContent = value || "";
    }

}


function getSafeUrl(value) {

    if (!value) return null;

    try {

        const url = new URL(value, document.baseURI);

        if (["http:", "https:"].includes(url.protocol)) {
            return url.href;
        }

    } catch (error) {

        console.warn("Invalid URL:", value);

    }

    return null;

}


/* ==========================================================
   PROJECT HERO
========================================================== */

function renderHero(project) {

    document.title =
        `${project.title} | Gabriella Torres-Santiago`;


    const description = document.querySelector(
        'meta[name="description"]'
    );

    if (description) {
        description.content = project.summary || project.title;
    }


    setText(
        "project-category",
        `${project.category || "Project"} / Case Study`
    );

    setText("project-title", project.title);

    setText("project-summary", project.summary);


    // Technology tags

    const technologies = document.getElementById(
        "project-technologies"
    );

    technologies.replaceChildren();

    (project.technologies || []).forEach(technology => {

        const tag = document.createElement("span");

        tag.className = "skill-tag";

        tag.textContent = technology;

        technologies.appendChild(tag);

    });


    // Optional external links

    const links = document.getElementById("project-links");

    links.replaceChildren();

    const externalLinks = [

        {
            label: "View source code ↗",
            url: project.github_url
        },

        {
            label: "Live demonstration ↗",
            url: project.demo_url
        }

    ];

    externalLinks.forEach(item => {

        const url = getSafeUrl(item.url);

        if (!url) return;

        const link = document.createElement("a");

        link.href = url;

        link.textContent = item.label;

        link.className = "btn btn-secondary";

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        links.appendChild(link);

    });

}


/* ==========================================================
   COVER IMAGE
========================================================== */

function renderCover(project) {

    const cover = document.getElementById("project-cover");

    const image = document.getElementById("project-cover-image");

    const url = getSafeUrl(project.cover_image);

    if (!url) {

        cover.hidden = true;

        return;

    }

    image.alt = `${project.title} preview`;

    image.addEventListener("error", () => {

        cover.hidden = true;

    }, { once: true });

    image.src = url;

    cover.hidden = false;

}


/* ==========================================================
   PROJECT METADATA
========================================================== */

function renderMetadata(project) {

    const container = document.getElementById("project-metadata");

    container.replaceChildren();

    const metadata = [

        {
            label: "Organization",
            value: project.organization
        },

        {
            label: "Project type",
            value: project.category
        },

        {
            label: "My role",
            value: project.role
        },

        {
            label: "Status",
            value: project.status
        }

    ];

    metadata.forEach(item => {

        if (!item.value) return;

        const wrapper = document.createElement("div");

        const label = document.createElement("span");

        label.className = "metadata-label";

        label.textContent = item.label;


        const value = document.createElement("p");

        value.className = "metadata-value";

        value.textContent = item.value;


        wrapper.append(label, value);

        container.appendChild(wrapper);

    });

    container.hidden = container.children.length === 0;

}


/* ==========================================================
   CASE STUDY SECTION BUILDER
========================================================== */

let sectionCount = 0;


function createSection(id, title) {

    sectionCount++;

    const section = document.createElement("section");

    section.className = "case-study-section";

    section.id = id;


    const label = document.createElement("span");

    label.className = "section-label";

    label.textContent =
        `${String(sectionCount).padStart(2, "0")} / Case Study`;


    const heading = document.createElement("h2");

    heading.textContent = title;


    section.append(label, heading);

    caseStudyBody.appendChild(section);


    // Add the section to the table of contents.

    const listItem = document.createElement("li");

    const link = document.createElement("a");

    link.href = `#${id}`;

    link.textContent = title;


    listItem.appendChild(link);

    contentsList.appendChild(listItem);


    return section;

}


/* ==========================================================
   TEXT SECTIONS
========================================================== */

function renderTextSection(id, title, content) {

    if (typeof content !== "string" || !content.trim()) return;

    const section = createSection(id, title);

    const paragraph = document.createElement("p");

    paragraph.textContent = content;

    section.appendChild(paragraph);

}


/* ==========================================================
   FEATURE LIST
========================================================== */

function renderFeatures(features) {

    if (!Array.isArray(features) || features.length === 0) return;

    const section = createSection("features", "Key features");

    const list = document.createElement("ul");

    list.className = "feature-list";


    features.forEach(feature => {

        const item = document.createElement("li");

        item.textContent = feature;

        list.appendChild(item);

    });


    section.appendChild(list);

}


/* ==========================================================
   IMAGE GALLERY
========================================================== */

function renderGallery(images, disclaimerText) {

    if (!Array.isArray(images) || images.length === 0) return;


    const gallery = document.createElement("div");

    gallery.className = "project-gallery";


    images.forEach(item => {

        if (!item) return;

        const url = getSafeUrl(item.src);

        if (!url) return;


        const figure = document.createElement("figure");

        figure.className = "gallery-item";


        // Allow visitors to open the full-size screenshot.

        const link = document.createElement("a");

        link.href = url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";


        const image = document.createElement("img");

        image.src = url;

        image.alt = item.alt || item.caption || "Project screenshot";

        image.loading = "lazy";


        link.appendChild(image);

        figure.appendChild(link);


        // Optional image caption.

        if (item.caption) {

            const caption = document.createElement("figcaption");

            caption.textContent = item.caption;

            figure.appendChild(caption);

        }


        gallery.appendChild(figure);

    });


    // Do not create an empty gallery section.

    if (!gallery.children.length) return;


    const section = createSection("gallery", "Project gallery");


    // Optional gallery disclaimer.
    // Displayed directly below the section heading.

    if (
        typeof disclaimerText === "string" &&
        disclaimerText.trim()
    ) {

        const disclaimer = document.createElement("p");

        disclaimer.className = "gallery-disclaimer";

        disclaimer.textContent = disclaimerText;

        section.appendChild(disclaimer);

    }


    // Append the screenshots after the disclaimer.

    section.appendChild(gallery);

}


/* ==========================================================
   RENDER FULL CASE STUDY
========================================================== */

function renderCaseStudy(project) {

    caseStudyBody.replaceChildren();

    contentsList.replaceChildren();

    sectionCount = 0;


    // Overview

    renderTextSection(
        "overview",
        "Overview",
        project.overview || project.description || project.summary
    );


    // Challenge

    renderTextSection(
        "challenge",
        "The challenge",
        project.challenge
    );


    // Responsibilities

    renderTextSection(
        "role",
        "My role",
        project.responsibilities || project.role
    );


    // Architecture and implementation

    renderTextSection(
        "implementation",
        "Architecture & implementation",
        project.implementation
    );


    // Key features

    renderFeatures(project.features);


    // Outcome

    renderTextSection(
        "outcome",
        "Outcome",
        project.outcome
    );


    // Optional improvements

    renderTextSection(
        "improvements",
        "Improvements",
        project.improvements
    );


    // Image gallery and optional disclaimer

    renderGallery(
        project.gallery,
        project.gallery_disclaimer
    );


    // Hide the sidebar if no sections exist.

    document.getElementById("case-study-sidebar").hidden =
        contentsList.children.length === 0;

}


/* ==========================================================
   NEXT PROJECT
========================================================== */

function renderNextProject(project, projects) {

    const nextLink = document.getElementById("next-project");

    nextLink.hidden = true;


    const currentIndex = projects.findIndex(
        item => item.slug === project.slug
    );

    const nextProject = projects[currentIndex + 1];

    if (!nextProject) return;


    nextLink.href =
        `project.html?slug=${encodeURIComponent(nextProject.slug)}`;

    nextLink.textContent = `Next: ${nextProject.title} →`;

    nextLink.hidden = false;

}


/* ==========================================================
   ERROR HANDLING
========================================================== */

function showError(message) {

    contentElement.hidden = true;

    statusElement.hidden = false;

    statusElement.textContent = message;

}


/* ==========================================================
   LOAD PROJECT
========================================================== */

async function loadProject() {

    const parameters = new URLSearchParams(
        window.location.search
    );

    const slug = parameters.get("slug");


    if (!slug) {

        showError("No project was selected.");

        return;

    }


    try {

        const projects = await getProjects();

        const project = projects.find(
            item => item.slug === slug
        );


        if (!project) {

            showError("This project could not be found.");

            return;

        }


        renderHero(project);

        renderCover(project);

        renderMetadata(project);

        renderCaseStudy(project);

        renderNextProject(project, projects);


        statusElement.hidden = true;

        contentElement.hidden = false;


    } catch (error) {

        console.error("Unable to load project:", error);

        showError("Unable to load this project. Please try again.");

    }

}


/* ==========================================================
   INITIALIZATION
========================================================== */

loadProject();
