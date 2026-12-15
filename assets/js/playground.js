
/* ==========================================================
   IMPORTS
========================================================== */

import { getPlayground } from "./data-service.js";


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
   EXPERIMENT PREVIEW
========================================================== */

function createPreview(experiment) {

    const preview = createElement(
        "div",
        "experiment-preview"
    );

    function showSymbol() {

        const symbol = createElement(
            "span",
            "experiment-symbol",
            experiment.symbol || "</>"
        );

        symbol.setAttribute("aria-hidden", "true");

        preview.replaceChildren(symbol);

    }

    const imageUrl = getSafeUrl(experiment.cover_image);

    if (imageUrl) {

        const image = document.createElement("img");

        image.alt = `${experiment.title} preview`;

        image.loading = "lazy";

        image.addEventListener("error", showSymbol, {
            once: true
        });

        preview.appendChild(image);

        image.src = imageUrl;

    } else {

        showSymbol();

    }

    return preview;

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
   EXPERIMENT ACTIONS
========================================================== */

function createActions(experiment) {

    const actions = createElement(
        "div",
        "experiment-actions"
    );

    const playUrl = getSafeUrl(experiment.play_url);

    const githubUrl = getSafeUrl(experiment.github_url);


    // Play or view experiment

    if (playUrl) {

        const button = createElement(
            "a",
            "btn btn-primary",
            experiment.category === "Game"
                ? "Play experiment ↗"
                : "View experiment ↗"
        );

        button.href = playUrl;

        actions.appendChild(button);

    }


    // Optional source code link

    if (githubUrl) {

        const button = createElement(
            "a",
            "btn btn-secondary",
            "Source code ↗"
        );

        button.href = githubUrl;

        button.target = "_blank";

        button.rel = "noopener noreferrer";

        actions.appendChild(button);

    }

    return actions;

}


/* ==========================================================
   CREATE EXPERIMENT CARD
========================================================== */

function createExperimentCard(experiment) {

    const card = createElement(
        "article",
        "experiment-card"
    );


    // Preview image or symbol

    card.appendChild(
        createPreview(experiment)
    );


    // Category and status

    const category = createElement(
        "span",
        "section-label",
        [
            experiment.category,
            experiment.status
        ].filter(Boolean).join(" / ")
    );


    // Title

    const title = createElement(
        "h3",
        "",
        experiment.title
    );


    // Description

    const description = createElement(
        "p",
        "",
        experiment.description
    );


    // Technology tags

    const technologies = createTechnologyTags(
        experiment.technologies || []
    );


    card.append(
        category,
        title,
        description,
        technologies
    );


    // Action buttons

    const actions = createActions(experiment);

    if (actions.children.length > 0) {

        card.appendChild(actions);

    }

    return card;

}


/* ==========================================================
   LOAD PLAYGROUND
========================================================== */

async function loadPlayground() {

    const container = document.getElementById(
        "playground-grid"
    );

    if (!container) return;

    container.setAttribute("aria-busy", "true");

    try {

        const experiments = await getPlayground();

        if (experiments.length === 0) {

            container.replaceChildren(

                createElement(
                    "div",
                    "empty-state",
                    "More experiments are coming soon."
                )

            );

            return;

        }

        const cards = experiments.map(
            createExperimentCard
        );

        container.replaceChildren(...cards);

    } catch (error) {

        console.error("Unable to load playground:", error);

        container.replaceChildren(

            createElement(
                "div",
                "empty-state",
                "Unable to load experiments."
            )

        );

    } finally {

        container.setAttribute("aria-busy", "false");

    }

}


/* ==========================================================
   INITIALIZATION
========================================================== */

loadPlayground();
