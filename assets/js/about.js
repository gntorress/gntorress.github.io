
/* ==========================================================
   IMPORTS
========================================================== */

import {
    getSkills,
    getFeaturedSkills,
    getEducation,
    getCertifications
} from "./data-service.js";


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
   SKILL TAGS
========================================================== */

function createSkillTags(skills = []) {

    const container = createElement("div", "skills-list");

    skills.forEach(skill => {

        const tag = createElement(
            "span",
            "skill-tag",
            skill
        );

        container.appendChild(tag);

    });

    return container;

}


/* ==========================================================
   EXPERTISE CARDS
========================================================== */

function createExpertiseCard(group, index) {

    const card = createElement(
        "article",
        "expertise-card"
    );

    const number = createElement(
        "span",
        "expertise-number",
        String(index + 1).padStart(2, "0")
    );

    const title = createElement("h3", "", group.title);

    const description = createElement(
        "p",
        "",
        group.description
    );

    const skills = createSkillTags(group.skills || []);

    card.append(
        number,
        title,
        description,
        skills
    );

    return card;

}


/* ==========================================================
   EDUCATION CARDS
========================================================== */

function createEducationCard(education) {

    const card = createElement(
        "article",
        "education-card"
    );

    const heading = createElement(
        "div",
        "education-heading"
    );

    const information = document.createElement("div");


    // Degree

    information.appendChild(
        createElement("h3", "", education.degree)
    );


    // University

    information.appendChild(
        createElement(
            "p",
            "institution-name",
            education.institution
        )
    );


    // Minor

    if (education.minor) {

        information.appendChild(
            createElement(
                "p",
                "education-meta",
                `Minor in ${education.minor}`
            )
        );

    }


    // Location

    if (education.location) {

        information.appendChild(
            createElement(
                "p",
                "education-meta",
                education.location
            )
        );

    }

    heading.appendChild(information);


    // Graduation date

    if (education.graduation_date) {

        heading.appendChild(
            createElement(
                "span",
                "graduation-date",
                education.graduation_date
            )
        );

    }

    card.appendChild(heading);


    // Description

    if (education.description) {

        card.appendChild(
            createElement(
                "p",
                "education-description",
                education.description
            )
        );

    }


    // Coursework

    if (education.coursework?.length) {

        const coursework = createElement(
            "div",
            "coursework-section"
        );

        coursework.append(

            createElement("h4", "", "Relevant coursework"),

            createSkillTags(education.coursework)

        );

        card.appendChild(coursework);

    }

    return card;

}


/* ==========================================================
   CERTIFICATION CARDS
========================================================== */

function createCertificationCard(certification) {

    const card = createElement(
        "article",
        "certification-card"
    );


    // Optional badge image

    const imageUrl = getSafeUrl(
        certification.badge_image
    );

    if (imageUrl) {

        const image = createElement(
            "img",
            "certification-image"
        );

        image.alt = `${certification.title} badge`;

        image.addEventListener("error", () => {
            image.remove();
        }, { once: true });

        image.src = imageUrl;

        card.appendChild(image);

    }


    // Exam code

    if (certification.exam_code) {

        card.appendChild(
            createElement(
                "span",
                "certification-code",
                certification.exam_code
            )
        );

    }


    // Certification name

    card.appendChild(
        createElement("h3", "", certification.title)
    );


    // Issuing organization

    card.appendChild(
        createElement(
            "p",
            "certification-issuer",
            certification.issuer
        )
    );


    // Description

    if (certification.description) {

        card.appendChild(
            createElement(
                "p",
                "certification-description",
                certification.description
            )
        );

    }


    // Optional issue date

    if (certification.issued_date) {

        card.appendChild(
            createElement(
                "p",
                "certification-date",
                `Issued ${certification.issued_date}`
            )
        );

    }


    // Optional verification link

    const credentialUrl = getSafeUrl(
        certification.credential_url
    );

    if (credentialUrl) {

        const link = createElement(
            "a",
            "text-link",
            "Verify credential ↗"
        );

        link.href = credentialUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.appendChild(link);

    }

    return card;

}


/* ==========================================================
   REUSABLE SECTION LOADER
========================================================== */

async function loadSection(
    containerId,
    dataFunction,
    cardFunction,
    emptyMessage
) {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.setAttribute("aria-busy", "true");

    try {

        const items = await dataFunction();

        if (items.length === 0) {

            container.replaceChildren(
                createElement(
                    "div",
                    "empty-state",
                    emptyMessage
                )
            );

            return;

        }

        const cards = items.map(
            (item, index) => cardFunction(item, index)
        );

        container.replaceChildren(...cards);

    } catch (error) {

        console.error(`Unable to load ${containerId}:`, error);

        container.replaceChildren(
            createElement(
                "div",
                "empty-state",
                "This information is temporarily unavailable."
            )
        );

    } finally {

        container.setAttribute("aria-busy", "false");

    }

}


/* ==========================================================
   HOMEPAGE FEATURED SKILLS
========================================================== */

async function loadHomepageSkills() {

    const container = document.getElementById(
        "featured-skills"
    );

    if (!container) return;

    try {

        const skills = await getFeaturedSkills();

        const tags = skills.map(skill => {

            return createElement(
                "span",
                "skill-tag",
                skill
            );

        });

        container.replaceChildren(...tags);

    } catch (error) {

        // Keep the existing homepage skill tags
        // if the data cannot be loaded.

        console.error(
            "Unable to load featured skills:",
            error
        );

    }

}


/* ==========================================================
   INITIALIZATION
========================================================== */

function initializeAbout() {

    loadSection(
        "skills-grid",
        getSkills,
        createExpertiseCard,
        "No technical skills available."
    );

    loadSection(
        "education-list",
        getEducation,
        createEducationCard,
        "No education information available."
    );

    loadSection(
    "certification-list",
    getCertifications,
    createCertificationCard,
    "No certifications available."
);

    loadHomepageSkills();

}

initializeAbout();
