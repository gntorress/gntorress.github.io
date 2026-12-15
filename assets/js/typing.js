
/* ==========================================================
   DYNAMIC NAME TYPING ANIMATION
========================================================== */

export function initializeTyping(name) {

    const typedName = document.getElementById("typed-name");

    const placeholder = document.getElementById("name-placeholder");

    const accessibleName = document.getElementById("accessible-name");

    if (!typedName) return;


    /* ==================== NAME ==================== */

    const fullName =
        typeof name === "string" && name.trim()
            ? name.trim()
            : typedName.textContent.trim();

    if (!fullName) return;


    /* Reserve space for the full name. */

    if (placeholder) {

        placeholder.textContent = fullName;

    }


    /* Screen readers receive the complete name. */

    if (accessibleName) {

        accessibleName.textContent = fullName;

    }


    /* ==================== ACCESSIBILITY ==================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    if (reducedMotion.matches) {

        typedName.textContent = fullName;

        return;

    }


    /* ==================== ANIMATION SETTINGS ==================== */

    const typingSpeed = 75;

    const startDelay = 400;

    const cursorDuration = 3000;

    const characters = Array.from(fullName);

    let characterIndex = 0;


    /* ==================== PREPARE ANIMATION ==================== */

    typedName.textContent = "";

    typedName.classList.add("is-typing");


    /* ==================== TYPE CHARACTERS ==================== */

    function typeCharacter() {

        if (reducedMotion.matches) {

            typedName.textContent = fullName;

            typedName.classList.remove("is-typing");

            return;

        }

        if (characterIndex < characters.length) {

            typedName.textContent += characters[characterIndex];

            characterIndex++;

            setTimeout(typeCharacter, typingSpeed);

        } else {

            setTimeout(() => {

                typedName.classList.remove("is-typing");

            }, cursorDuration);

        }

    }


    /* ==================== START ANIMATION ==================== */

    setTimeout(typeCharacter, startDelay);

}
