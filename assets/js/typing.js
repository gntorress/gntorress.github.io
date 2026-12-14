
function initializeTyping() {

    const nameElement = document.getElementById("typed-name");

    if (!nameElement) return;

    const fullName = nameElement.textContent.trim();

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    let index = 0;

    const typingSpeed = 75;
    const startDelay = 400;

    nameElement.textContent = "";
    nameElement.classList.add("typing-cursor");

    function typeCharacter() {

        if (index < fullName.length) {

            nameElement.textContent += fullName.charAt(index);

            index++;

            setTimeout(typeCharacter, typingSpeed);

        } else {

            // Stop the blinking cursor after a few seconds.
            setTimeout(() => {
                nameElement.classList.remove("typing-cursor");
            }, 3000);

        }

    }

    setTimeout(typeCharacter, startDelay);

}

document.addEventListener("DOMContentLoaded", initializeTyping);
