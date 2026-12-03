/* ================================================
   form-script.js
   Client-side form validation:
   - Reservation Form  (#reservation-form)
   - Ask Team Form     (#ask-team-form)
   - Contact Form      (#contact-form)
================================================ */

/* ================================================
   HELPER FUNCTIONS
================================================ */

/**
 * Show alert then auto-hide after a given duration
 * @param {string} selector - alert class selector
 * @param {number} duration - display duration in ms
 */
function showAlert(selector, duration = 4000) {
    const $alert = $(selector);
    $alert.removeClass("hidden");
    setTimeout(() => $alert.addClass("hidden"), duration);
}

/**
 * Validate that all inputs, selects, and textareas in a form are not empty
 * @param {jQuery} $form
 * @returns {boolean}
 */
function isFormValid($form) {
    let valid = true;
    $form.find("input, select, textarea").each(function () {
        // Skip hidden inputs used by custom dropdowns
        if ($(this).attr("hidden") !== undefined) return true;

        if ($(this).val() === null || $(this).val().trim() === "") {
            valid = false;
            return false; // break .each()
        }
    });
    return valid;
}

/**
 * Reset custom dropdown UI back to its placeholder state
 * @param {jQuery} $form
 */
function resetCustomDropdown($form) {
    $form.find("[data-dropdown-value]").text("...");
    $form.find("[data-dropdown-value]").addClass("is-placeholder");
    $form.find("[data-dropdown-toggle]").attr("aria-expanded", "false");
    $form.find("[data-dropdown-menu]").removeClass("open");
}


/* ================================================
   RESERVATION FORM  (#reservation-form)
   Fields: name, email, date, guest
================================================ */

function initReservationForm() {
    $("#reservation-form").on("submit", function (e) {
        e.preventDefault();
        const $form = $(this);

        if (isFormValid($form)) {
            $form[0].reset();
            showAlert(".success-message-reservation");
        } else {
            showAlert(".error-message-reservation");
        }
    });
}


/* ================================================
   ASK TEAM FORM  (#ask-team-form)
   Fields: name, email, topic (custom dropdown), question
================================================ */

function initAskTeamForm() {
    $("#ask-team-form").on("submit", function (e) {
        e.preventDefault();
        const $form = $(this);

        // Validate regular inputs and textareas
        let valid = true;

        $form.find("input, textarea").each(function () {
            if ($(this).val().trim() === "") {
                valid = false;
                return false; // break .each()
            }
        });

        // Validate native select from custom dropdown
        const topicVal = $form.find("select[name='topic']").val();
        if (!topicVal || topicVal.trim() === "") {
            valid = false;
        }

        if (valid) {
            $form[0].reset();
            resetCustomDropdown($form);
            showAlert(".success-message-ask-team");
        } else {
            showAlert(".error-message-ask-team");
        }
    });
}


/* ================================================
   CONTACT FORM  (#contact-form)
   Fields: fullName, emailAddress, subject
           (custom dropdown), question
================================================ */

function initContactForm() {
    $("#contact-form").on("submit", function (e) {
        e.preventDefault();
        const $form = $(this);

        // Validate regular inputs and textareas
        let valid = true;

        $form.find("input, textarea").each(function () {
            if ($(this).val().trim() === "") {
                valid = false;
                return false; // break .each()
            }
        });

        // Validate native select from custom dropdown
        const subjectVal = $form.find("select[name='subject']").val();
        if (!subjectVal || subjectVal.trim() === "") {
            valid = false;
        }

        if (valid) {
            $form[0].reset();
            resetCustomDropdown($form);
            showAlert(".success-message-reservation");
        } else {
            showAlert(".error-message-reservation");
        }
    });
}


/* ================================================
   INIT
================================================ */

$(document).ready(function () {
    initReservationForm();
    initAskTeamForm();
    initContactForm();
});