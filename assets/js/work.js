
/* ==========================================================
   IMPORTS
========================================================== */

import { getProjects } from "./data-service.js";

import { renderProjects } from "./projects.js";


/* ==========================================================
   APPLICATION STATE
========================================================== */

let allProjects = [];

let selectedCategory = "all";

let selectedTechnology = "all";

let searchQuery = "";


/* ==========================================================
   DOM ELEMENTS
========================================================== */

const projectContainer =
    document.getElementById("all-projects");

const searchInput =
    document.getElementById("project-search");

const technologyFilter =
    document.getElementById("technology-filter");

const categoryButtons =
    document.querySelectorAll(".filter-btn");

const projectCount =
    document.getElementById("project-count");

const resetButton =
    document.getElementById("reset-filters");


/* ==========================================================
   TECHNOLOGY OPTIONS
========================================================== */

function populateTechnologyFilter() {

    // Combine technologies from every published project.

    const technologies = allProjects.flatMap(project => {

        return project.technologies || [];

    });


    // Remove duplicates and sort alphabetically.

    const uniqueTechnologies = [...new Set(technologies)]
        .sort((a, b) => a.localeCompare(b));


    // Reset the dropdown.

    technologyFilter.replaceChildren();


    // Default option.

    const defaultOption = document.createElement("option");

    defaultOption.value = "all";

    defaultOption.textContent = "All technologies";

    technologyFilter.appendChild(defaultOption);


    // Generate technology options.

    uniqueTechnologies.forEach(technology => {

        const option = document.createElement("option");

        option.value = technology;

        option.textContent = technology;

        technologyFilter.appendChild(option);

    });

}


/* ==========================================================
   FILTER PROJECTS
========================================================== */

function filterProjects() {

    return allProjects.filter(project => {


        /* Category matching */

        const matchesCategory =

            selectedCategory === "all" ||

            (project.category || "").toLowerCase()
                === selectedCategory;


        /* Technology matching */

        const matchesTechnology =

            selectedTechnology === "all" ||

            (project.technologies || [])
                .includes(selectedTechnology);


        /* Searchable content */

        const searchableContent = [

            project.title,

            project.summary,

            project.description,

            project.category,

            ...(project.technologies || [])

        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();


        /* Search matching */

        const matchesSearch =

            searchableContent.includes(searchQuery);


        /* Combine all filters */

        return (

            matchesCategory &&

            matchesTechnology &&

            matchesSearch

        );

    });

}


/* ==========================================================
   PROJECT COUNT
========================================================== */

function updateProjectCount(filteredProjects) {

    const visibleCount = filteredProjects.length;

    const totalCount = allProjects.length;

    projectCount.textContent =

        `Showing ${visibleCount} of ${totalCount} projects`;

}


/* ==========================================================
   EMPTY AND ERROR STATES
========================================================== */

function showMessage(message, description = "") {

    const messageBox = document.createElement("div");

    messageBox.className = "empty-state";


    const heading = document.createElement("h3");

    heading.textContent = message;

    messageBox.appendChild(heading);


    if (description) {

        const paragraph = document.createElement("p");

        paragraph.textContent = description;

        paragraph.style.marginTop = "12px";

        messageBox.appendChild(paragraph);

    }


    projectContainer.replaceChildren(messageBox);

}


/* ==========================================================
   DISPLAY PROJECTS
========================================================== */

function displayProjects() {

    const filteredProjects = filterProjects();

    updateProjectCount(filteredProjects);


    if (filteredProjects.length === 0) {

        showMessage(

            "No matching projects.",

            "Try changing your search or clearing your filters."

        );

        return;

    }


    renderProjects(

        filteredProjects,

        projectContainer

    );

}


/* ==========================================================
   ACTIVE CATEGORY BUTTON
========================================================== */

function updateCategoryButtons() {

    categoryButtons.forEach(button => {

        const isActive =

            button.dataset.category === selectedCategory;


        button.classList.toggle("active", isActive);


        button.setAttribute(

            "aria-pressed",

            String(isActive)

        );

    });

}


/* ==========================================================
   RESET FILTERS
========================================================== */

function resetFilters() {

    selectedCategory = "all";

    selectedTechnology = "all";

    searchQuery = "";


    searchInput.value = "";

    technologyFilter.value = "all";


    updateCategoryButtons();

    displayProjects();

}


/* ==========================================================
   EVENT LISTENERS
========================================================== */

function initializeFilters() {


    /* Search */

    searchInput.addEventListener("input", event => {

        searchQuery = event.target.value
            .trim()
            .toLowerCase();

        displayProjects();

    });


    /* Technology */

    technologyFilter.addEventListener("change", event => {

        selectedTechnology = event.target.value;

        displayProjects();

    });


    /* Category */

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            selectedCategory = button.dataset.category;

            updateCategoryButtons();

            displayProjects();

        });

    });


    /* Reset */

    resetButton.addEventListener("click", resetFilters);

}


/* ==========================================================
   LOAD PROJECTS
========================================================== */

async function loadProjects() {

    projectContainer.setAttribute("aria-busy", "true");


    try {

        // Retrieve all published projects.

        allProjects = await getProjects();


        // Generate technology options.

        populateTechnologyFilter();


        // Display projects.

        displayProjects();


        // Activate filtering after loading.

        initializeFilters();


    } catch (error) {

        console.error("Unable to load projects:", error);


        projectCount.textContent = "Projects unavailable";


        showMessage(

            "Unable to load projects.",

            "Please refresh the page and try again."

        );


    } finally {

        projectContainer.setAttribute("aria-busy", "false");

    }

}


/* ==========================================================
   INITIALIZE PAGE
========================================================== */

loadProjects();
