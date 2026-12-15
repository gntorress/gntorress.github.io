const DATA_PATH = new URL("../../data/", import.meta.url);

async function fetchData(filename) {

    const response = await fetch(
        new URL(filename, DATA_PATH)
    );

    if (!response.ok) {
        throw new Error(`Unable to load ${filename}`);
    }

    return response.json();

}

export async function getProjects() {

    const projects = await fetchData("projects.json");

    return projects
        .filter(project => project.published)
        .sort((a, b) => a.display_order - b.display_order);

}

export async function getFeaturedProjects() {

    const projects = await getProjects();

    return projects.filter(project => project.featured);

}

export async function getProjectBySlug(slug) {

    const projects = await getProjects();

    return projects.find(project => project.slug === slug);

}
/* ==========================================================
   PROFESSIONAL EXPERIENCE
========================================================== */

export async function getExperience() {

    const experience = await fetchData("experience.json");

    return experience
        .filter(job => job.published)
        .sort((a, b) => a.display_order - b.display_order);

}


export async function getFeaturedExperience() {

    const experience = await getExperience();

    return experience.filter(job => job.featured);

}


/* ==========================================================
   ABOUT PAGE DATA
========================================================== */

async function getPublishedContent(filename) {

    const items = await fetchData(filename);

    return items
        .filter(item => item.published)
        .sort((a, b) => a.display_order - b.display_order);

}


/* Technical skills */

export async function getSkills() {

    return getPublishedContent("skills.json");

}


/* Featured homepage skills */

export async function getFeaturedSkills() {

    const groups = await getSkills();

    const skills = groups.flatMap(
        group => group.featured_skills || []
    );

    return [...new Set(skills)];

}


/* Education */

export async function getEducation() {

    return getPublishedContent("education.json");

}


/* Certifications */

export async function getCertifications() {

    return getPublishedContent("certifications.json");

}

/* ==================== PLAYGROUND ==================== */

export async function getPlayground() {

    return getPublishedContent("playground.json");

}

/* ==========================================================
   WEBSITE SETTINGS
========================================================== */

export async function getSettings() {

    return fetchData("settings.json");

}