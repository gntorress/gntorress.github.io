
/* ==========================================================
   IMPORTS
========================================================== */

import { initializeTyping } from "./typing.js";


/* ==========================================================
   HELPER FUNCTIONS
========================================================== */

function setText(id, value) {

    const element = document.getElementById(id);

    if (element && typeof value === "string") {

        element.textContent = value;

    }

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


/* ==========================================================
   HOMEPAGE CONTENT
========================================================== */

function applyHomeContent(settings) {

    const home = settings.content?.home || {};


    /* Dynamic name and typing animation */

    initializeTyping(settings.site?.name);


    /* Homepage text */

    setText(
        "hero-title",
        settings.site?.professional_title
    );

    setText(
        "hero-introduction",
        home.introduction
    );

    setText(
        "home-about-preview",
        home.about_preview
    );

    setText(
        "home-playground-preview",
        home.playground_preview
    );


    /* Homepage availability */

    const availability = document.getElementById(
        "home-availability"
    );

    const availabilityText = document.getElementById(
        "home-availability-text"
    );

    const available =
        settings.availability?.available !== false;


    if (availability) {

        availability.dataset.available = String(available);

    }


    if (availabilityText) {

        availabilityText.textContent = available

            ? settings.availability?.message
                || "Open to new opportunities"

            : "Not currently seeking opportunities";

    }

}


/* ==========================================================
   ABOUT PAGE CONTENT
========================================================== */

function applyAboutContent(settings) {

    const about = settings.content?.about || {};


    /* Biography */

    setText(
        "bio-heading",
        about.heading
    );

    setText(
        "bio-primary",
        about.primary
    );

    setText(
        "bio-secondary",
        about.secondary
    );

    setText(
        "bio-tertiary",
        about.tertiary
    );

    setText(
        "bio-location",
        settings.site?.location
    );


    /* Personal interests */

    setText(
        "personal-description",
        about.personal_description
    );

    const interestsContainer = document.getElementById(
        "personal-interests"
    );


    if (
        interestsContainer &&
        Array.isArray(about.interests)
    ) {

        const tags = about.interests

            .filter(interest =>
                typeof interest === "string" &&
                interest.trim()
            )

            .map(interest => {

                const tag = document.createElement("span");

                tag.className = "skill-tag";

                tag.textContent = interest;

                return tag;

            });


        interestsContainer.replaceChildren(...tags);

    }

}


/* ==========================================================
   PLAYGROUND CONTENT
========================================================== */

function applyPlaygroundContent(settings) {

    const playground = settings.content?.playground || {};

    setText(
        "lab-description",
        playground.introduction
    );

    setText(
        "lab-secondary-description",
        playground.secondary_description
    );

    setText(
        "future-experiments-description",
        playground.future_description
    );

}


/* ==========================================================
   CONTACT PAGE CONTENT
========================================================== */

function applyContactContent(settings) {

    const contact = settings.content?.contact || {};

    setText(
        "contact-introduction",
        contact.introduction
    );

    setText(
        "contact-opportunities-description",
        contact.opportunities_description
    );

}


/* ==========================================================
   GLOBAL RESUME LINKS
========================================================== */

function applyResumeLinks(settings) {

    const resumeUrl = getSafeUrl(
        settings.site?.resume_url
    );

    if (!resumeUrl) return;


    const resumeLinks = document.querySelectorAll(
        "a[data-site-resume]"
    );


    resumeLinks.forEach(link => {

        link.href = resumeUrl;

    });

}


/* ==========================================================
   APPLY ALL PAGE CONTENT
========================================================== */

export function applyPageContent(settings) {

    if (!settings) return;

    applyHomeContent(settings);

    applyAboutContent(settings);

    applyPlaygroundContent(settings);

    applyContactContent(settings);

    applyResumeLinks(settings);

}
