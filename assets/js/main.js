/* ==================== FOOTER ==================== */

function updateCopyrightYear() {

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

}


/* ==================== INITIALIZATION ==================== */

function initializeWebsite() {

    updateCopyrightYear();

    // Future CMS functionality:
    // loadSiteSettings();
    // loadFeaturedProjects();
    // loadFeaturedSkills();

}

initializeWebsite();