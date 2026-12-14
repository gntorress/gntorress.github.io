
/* ==========================================================
   CONTACT FORM INITIALIZATION
========================================================== */

function initializeContactForm() {

    const form = document.getElementById("contact-form");

    if (!form) return;

    const fields = document.getElementById("contact-fields");

    const submitButton = document.getElementById("submit-button");

    const status = document.getElementById("form-status");

    const message = document.getElementById("message");

    const characterCount = document.getElementById("character-count");


    /* ======================================================
       FORM CONFIGURATION
    ====================================================== */

    const endpoint = form.dataset.endpoint.trim();

    let submitting = false;


    /* ======================================================
       STATUS MESSAGES
    ====================================================== */

    function showStatus(text, type = "") {

        status.textContent = text;

        status.className = "form-status";

        if (type) {
            status.classList.add(type);
        }

    }


    /* ======================================================
       CHARACTER COUNT
    ====================================================== */

    function updateCharacterCount() {

        characterCount.textContent =
            `${message.value.length} / ${message.maxLength}`;

    }

    message.addEventListener(
        "input",
        updateCharacterCount
    );


    /* ======================================================
       CHECK FORM CONFIGURATION
    ====================================================== */

    const endpointIsValid =
        /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/
            .test(endpoint);

    if (!endpointIsValid) {

        fields.disabled = true;

        showStatus(
            "Online messaging is not yet available. " +
            "Please contact me directly by email."
        );

        return;

    }

    fields.disabled = false;

    form.action = endpoint;

    showStatus("");


    /* ======================================================
       SUBMIT CONTACT FORM
    ====================================================== */

    async function submitForm(event) {

        event.preventDefault();

        if (submitting) return;

        if (!form.reportValidity()) return;


        // Prevent duplicate submissions.

        submitting = true;

        submitButton.disabled = true;

        submitButton.textContent = "Sending...";

        showStatus("Sending your message...");

        form.setAttribute("aria-busy", "true");


        try {

            const formData = new FormData(form);

            const response = await fetch(endpoint, {

                method: "POST",

                body: formData,

                headers: {

                    "Accept": "application/json"

                }

            });


            // Rate limiting

            if (response.status === 429) {

                showStatus(
                    "Too many submissions. Please wait a moment " +
                    "before trying again.",
                    "error"
                );

                return;

            }


            // Unsuccessful submission

            if (!response.ok) {

                throw new Error(
                    `Submission failed: ${response.status}`
                );

            }


            // Successful submission

            showStatus(
                "Thank you! Your message has been submitted.",
                "success"
            );

            form.reset();

            updateCharacterCount();


        } catch (error) {

            console.error("Contact form error:", error);

            showStatus(
                "Your message could not be submitted. " +
                "Please try again or contact me directly by email.",
                "error"
            );


        } finally {

            submitting = false;

            submitButton.disabled = false;

            submitButton.textContent = "Send message ↗";

            form.setAttribute("aria-busy", "false");

        }

    }


    /* ======================================================
       EVENT LISTENERS
    ====================================================== */

    form.addEventListener(
        "submit",
        submitForm
    );

    updateCharacterCount();

}


/* ==========================================================
   INITIALIZATION
========================================================== */

initializeContactForm();
