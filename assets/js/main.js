
/* ==========================================================
   IMPORTS
========================================================== */

import { getFeaturedProjects } from "./data-service.js";

import { renderProjects } from "./projects.js";


/* ==========================================================
   COPYRIGHT YEAR
========================================================== */

function updateCopyrightYear() {

    const yearElement = document.getElementById("current-year");

    if (!yearElement) return;

    yearElement.textContent = new Date().getFullYear();

}


/* ==========================================================
   PROJECT LOADING STATES
========================================================== */

function showProjectMessage(container, message, showLink = false) {

    const messageBox = document.createElement("div");

    messageBox.className = "empty-state";


    const text = document.createElement("p");

    text.textContent = message;

    messageBox.appendChild(text);


    if (showLink) {

        const link = document.createElement("a");

        link.href = "projects.html";

        link.className = "text-link";

        link.textContent = "View all projects ↗";

        messageBox.appendChild(link);

    }


    container.replaceChildren(messageBox);

}


/* ==========================================================
   FEATURED PROJECTS
========================================================== */

async function loadFeaturedProjects() {

    const container = document.getElementById("featured-projects");


    // Other pages may not contain a featured projects section.

    if (!container) return;


    container.setAttribute("aria-busy", "true");


    try {

        // Retrieve published and featured projects.

        const projects = await getFeaturedProjects();


        // Handle an empty project list.

        if (projects.length === 0) {

            showProjectMessage(
                container,
                "No featured projects are currently available.",
                true
            );

            return;

        }


        // Generate and display project cards.

        renderProjects(projects, container);


    } catch (error) {

        console.error("Error loading featured projects:", error);


        showProjectMessage(
            container,
            "Featured projects could not be loaded.",
            true
        );


    } finally {

        container.setAttribute("aria-busy", "false");

    }

}


/* ==========================================================
   WEBSITE INITIALIZATION
========================================================== */

function initializeWebsite() {

    updateCopyrightYear();

    loadFeaturedProjects();


    /*
        FUTURE CMS FUNCTIONALITY

        These functions will be implemented when
        the remaining content is moved into JSON
        and eventually Supabase.

        loadSiteSettings();
        loadProfessionalHighlights();
        loadExperience();
        loadFeaturedSkills();
        loadEducation();
        loadCertifications();
        loadSocialLinks();
    */

}


/* ==========================================================
   START WEBSITE
========================================================== */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}
