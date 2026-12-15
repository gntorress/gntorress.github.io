
/* ==========================================================
   IMPORTS
========================================================== */

import { getSettings } from "./data-service.js";

import { applyPageContent } from "./page-content.js";


/* ==========================================================
   FALLBACK SETTINGS

   Used if settings.json cannot be loaded.
========================================================== */

const defaultSettings = {

    site: {
        name: "Gabriella Torres-Santiago",
        logo: "GT",
        professional_title: "Power Platform & Application Developer",
        location: "South Carolina, USA",
        resume_url: "assets/documents/resume.pdf"
    },

    availability: {
        available: true,
        message: "Open to new opportunities"
    },

    contact: {
        email: "gtorres7456@outlook.com",
        github: "https://github.com/gntorress",
        linkedin: "https://www.linkedin.com/in/gntorress/"
    },

    navigation: [
        {
            label: "About",
            url: "about.html",
            visible: true
        },
        {
            label: "Work",
            url: "projects.html",
            related_pages: ["project.html"],
            visible: true
        },
        {
            label: "Experience",
            url: "experience.html",
            visible: true
        },
        {
            label: "Playground",
            url: "playground.html",
            related_pages: ["games.html"],
            visible: true
        },
        {
            label: "Contact",
            url: "contact.html",
            visible: true
        }
    ],

    footer: {
        description: "Designed and developed by Gabriella Torres-Santiago.",
        show_github: true,
        show_linkedin: true,
        show_contact: true,
        show_back_to_top: true
    }

};


/* ==========================================================
   HELPER FUNCTIONS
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


function getSafeUrl(value) {

    if (typeof value !== "string" || !value.trim()) {
        return null;
    }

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


function createLink(text, url, className = "", newTab = false) {

    const link = createElement("a", className, text);

    const safeUrl = getSafeUrl(url);

    if (safeUrl) {
        link.href = safeUrl;
    }

    if (newTab) {

        link.target = "_blank";

        link.rel = "noopener noreferrer";

    }

    return link;

}


function getCurrentPage() {

    return window.location.pathname.split("/").pop()
        || "index.html";

}


function setText(id, value) {

    const element = document.getElementById(id);

    if (element && typeof value === "string") {

        element.textContent = value;

    }

}


function updateLink(id, value) {

    const element = document.getElementById(id);

    const safeUrl = getSafeUrl(value);

    if (element && safeUrl) {

        element.href = safeUrl;

    }

}


/* ==========================================================
   CREATE LOGO
========================================================== */

function createLogo(settings) {

    const logo = createLink(
        settings.site.logo,
        "index.html",
        "logo"
    );

    const accent = createElement("span", "", ".");

    logo.appendChild(accent);

    logo.setAttribute("aria-label", "Homepage");

    if (getCurrentPage() === "index.html") {

        logo.setAttribute("aria-current", "page");

    }

    return logo;

}


/* ==========================================================
   CREATE HEADER
========================================================== */

function renderHeader(settings) {

    const header = document.getElementById("site-header");

    if (!header) return;


    // Navigation container

    const navbar = createElement(
        "nav",
        "navbar container"
    );

    navbar.setAttribute(
        "aria-label",
        "Main navigation"
    );


    // Logo

    navbar.appendChild(
        createLogo(settings)
    );


    // Navigation links

    const navLinks = createElement(
        "ul",
        "nav-links"
    );

    const currentPage = getCurrentPage();


    settings.navigation.forEach(item => {

        if (!item || item.visible === false) return;

        if (!getSafeUrl(item.url)) return;


        const listItem = createElement("li");

        const link = createLink(
            item.label,
            item.url
        );


        // Determine whether this navigation item
        // represents the currently displayed page.

        const targetPage = new URL(link.href)
            .pathname.split("/").pop() || "index.html";

        const relatedPages = Array.isArray(
            item.related_pages
        ) ? item.related_pages : [];


        if (currentPage === targetPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        } else if (relatedPages.includes(currentPage)) {

            link.classList.add("active");

        }


        listItem.appendChild(link);

        navLinks.appendChild(listItem);

    });


    navbar.appendChild(navLinks);


    // Resume button

    const resumeLink = createLink(
        "Résumé ↗",
        settings.site.resume_url,
        "btn btn-secondary nav-resume",
        true
    );

    resumeLink.id = "resume-link";

    resumeLink.setAttribute("data-site-resume", "");

    navbar.appendChild(resumeLink);


    // Replace existing header content

    header.replaceChildren(navbar);

}


/* ==========================================================
   CREATE FOOTER
========================================================== */

function renderFooter(settings) {

    const footer = document.getElementById("site-footer");

    if (!footer) return;


    const footerContent = createElement(
        "div",
        "footer-content container"
    );


    // Website information

    const information = createElement("div");

    const logo = createLogo(settings);

    const description = createElement(
        "p",
        "",
        settings.footer.description
    );

    const copyright = createElement("p");

    const year = createElement(
        "span",
        "",
        String(new Date().getFullYear())
    );

    year.id = "current-year";

    copyright.append(
        "© ",
        year,
        ` ${settings.site.name}`
    );

    information.append(
        logo,
        description,
        copyright
    );


    // Footer links

    const links = createElement(
        "div",
        "footer-links"
    );


    if (settings.footer.show_github) {

        links.appendChild(

            createLink(
                "GitHub ↗",
                settings.contact.github,
                "",
                true
            )

        );

    }


    if (settings.footer.show_linkedin) {

        links.appendChild(

            createLink(
                "LinkedIn ↗",
                settings.contact.linkedin,
                "",
                true
            )

        );

    }


    if (settings.footer.show_contact) {

        links.appendChild(

            createLink(
                "Contact ↗",
                "contact.html"
            )

        );

    }


    if (settings.footer.show_back_to_top) {

        links.appendChild(

            createLink(
                "Back to top ↑",
                "#main-content"
            )

        );

    }


    footerContent.append(
        information,
        links
    );

    footer.replaceChildren(footerContent);

}


/* ==========================================================
   APPLY GENERAL WEBSITE SETTINGS
========================================================== */

function applySiteSettings(settings) {

    // Homepage professional title

    setText(
        "hero-title",
        settings.site.professional_title
    );


    // About and Contact page locations

    setText(
        "bio-location",
        settings.site.location
    );

    setText(
        "contact-location",
        settings.site.location
    );


    // Contact page social links

    updateLink(
        "contact-linkedin",
        settings.contact.linkedin
    );

    updateLink(
        "contact-github",
        settings.contact.github
    );

    updateLink(
        "contact-resume",
        settings.site.resume_url
    );


    // Contact page email

    const emailLink = document.getElementById(
        "contact-email"
    );

    const email = settings.contact.email;

    if (
        emailLink &&
        typeof email === "string" &&
        /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email)
    ) {

        emailLink.href = `mailto:${email}`;

        const emailText = emailLink.querySelector("p");

        if (emailText) {

            emailText.textContent = email;

        }

    }


    // Contact page availability

    const availability = document.getElementById(
        "contact-availability"
    );

    if (availability) {

        const dot = createElement(
            "span",
            "contact-status-dot"
        );

        dot.setAttribute("aria-hidden", "true");

        if (!settings.availability.available) {

            dot.style.backgroundColor =
                "var(--text-secondary)";

            dot.style.boxShadow = "none";

        }

        availability.replaceChildren(
            dot,
            settings.availability.available
                ? settings.availability.message
                : "Not currently seeking opportunities"
        );

    }

}


/* ==========================================================
   LOAD SETTINGS
========================================================== */

async function loadSiteSettings() {

    try {

        const data = await getSettings();

        if (!data || typeof data !== "object" ||
            Array.isArray(data)) {

            throw new Error("Invalid website settings");

        }

        // Keep default values if individual settings
        // have not been configured yet.

        return {

            site: {
                ...defaultSettings.site,
                ...data.site
            },

            availability: {
                ...defaultSettings.availability,
                ...data.availability
            },

            contact: {
                ...defaultSettings.contact,
                ...data.contact
            },

            navigation: Array.isArray(data.navigation)
                ? data.navigation
                : defaultSettings.navigation,

            footer: {
                ...defaultSettings.footer,
                ...data.footer
            },

            content: data.content || {}

        };

    } catch (error) {

        console.error(
            "Unable to load website settings:",
            error
        );

        return defaultSettings;

    }

}


/* ==========================================================
   INITIALIZE WEBSITE LAYOUT
========================================================== */

async function initializeLayout() {

    const settings = await loadSiteSettings();

    renderHeader(settings);

    renderFooter(settings);

    applySiteSettings(settings);

    applyPageContent(settings);

}


/* ==========================================================
   START
========================================================== */

initializeLayout();
