<?php

/**
 * form-validation.php
 * Handles form submissions:
 *  - Reservation Form  (#reservation-form)
 *  - Ask Team Form     (#ask-team-form)
 *  - Contact Form      (#contact-form)
 *
 * Each form sends a POST request with a "form_type" field as an identifier.
 * Response: JSON { success: bool, message: string }
 */

header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');


/* ================================================
   HELPER FUNCTIONS
================================================ */

/**
 * Sanitize a string input
 */
function sanitize(string $value): string
{
    return htmlspecialchars(strip_tags(trim($value)), ENT_QUOTES, 'UTF-8');
}

/**
 * Validate email format
 */
function isValidEmail(string $email): bool
{
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/**
 * Send a JSON response and stop execution
 */
function sendResponse(bool $success, string $message, int $httpCode = 200): void
{
    http_response_code($httpCode);
    echo json_encode([
        'success' => $success,
        'message' => $message,
    ]);
    exit;
}


/* ================================================
   REQUEST VALIDATION
================================================ */

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, 'Invalid request method.', 405);
}

$formType = isset($_POST['form_type']) ? sanitize($_POST['form_type']) : '';

if (empty($formType)) {
    sendResponse(false, 'Form type is not specified.', 400);
}


/* ================================================
   FORM ROUTING
================================================ */

switch ($formType) {

    /* ============================================
       1. RESERVATION FORM  (#reservation-form)
          Fields: name, email, date, guest
    ============================================ */
    case 'reservation':

        $name  = isset($_POST['name'])  ? sanitize($_POST['name'])  : '';
        $email = isset($_POST['email']) ? sanitize($_POST['email']) : '';
        $date  = isset($_POST['date'])  ? sanitize($_POST['date'])  : '';
        $guest = isset($_POST['guest']) ? sanitize($_POST['guest']) : '';

        // Validation
        if (empty($name)) {
            sendResponse(false, 'Your name is required.');
        }

        if (empty($email)) {
            sendResponse(false, 'Email address is required.');
        }

        if (!isValidEmail($email)) {
            sendResponse(false, 'Please enter a valid email address.');
        }

        if (empty($date)) {
            sendResponse(false, 'Preferred date is required.');
        }

        if (empty($guest)) {
            sendResponse(false, 'Number of guests is required.');
        }

        if (!is_numeric($guest) || (int)$guest < 1) {
            sendResponse(false, 'Number of guests must be at least 1.');
        }

        /*
         * TODO: Send an email notification or save to the database
         *
         * Example using mail():
         *   $to      = 'admin@yourdomain.com';
         *   $subject = 'New Reservation Request from ' . $name;
         *   $body    = "Name   : $name\nEmail  : $email\n"
         *            . "Date   : $date\nGuests : $guest";
         *   $headers = "From: noreply@yourdomain.com\r\nReply-To: $email";
         *   mail($to, $subject, $body, $headers);
         *
         * Example using PDO:
         *   $stmt = $pdo->prepare(
         *       "INSERT INTO reservations (name, email, date, guest, created_at)
         *        VALUES (?, ?, ?, ?, NOW())"
         *   );
         *   $stmt->execute([$name, $email, $date, (int)$guest]);
         */

        sendResponse(true, 'Thank you! Your reservation request has been submitted.');
        break;


    /* ============================================
       2. ASK TEAM FORM  (#ask-team-form)
          Fields: name, email, topic, question
    ============================================ */
    case 'ask-team':

        $name     = isset($_POST['name'])     ? sanitize($_POST['name'])     : '';
        $email    = isset($_POST['email'])    ? sanitize($_POST['email'])    : '';
        $topic    = isset($_POST['topic'])    ? sanitize($_POST['topic'])    : '';
        $question = isset($_POST['question']) ? sanitize($_POST['question']) : '';

        // Allowed topic values
        $allowedTopics = [
            'reservation',
            'experience',
            'private-dining',
            'general-inquiry',
        ];

        // Validation
        if (empty($name)) {
            sendResponse(false, 'Your name is required.');
        }

        if (empty($email)) {
            sendResponse(false, 'Email address is required.');
        }

        if (!isValidEmail($email)) {
            sendResponse(false, 'Please enter a valid email address.');
        }

        if (empty($topic)) {
            sendResponse(false, 'Please select an inquiry topic.');
        }

        if (!in_array($topic, $allowedTopics, true)) {
            sendResponse(false, 'Invalid inquiry topic selected.');
        }

        if (empty($question)) {
            sendResponse(false, 'Your question is required.');
        }

        if (strlen($question) < 10) {
            sendResponse(false, 'Question must be at least 10 characters long.');
        }

        /*
         * TODO: Send an email notification or save to the database
         *
         * Example using mail():
         *   $to      = 'team@yourdomain.com';
         *   $subject = 'New Inquiry: ' . ucfirst($topic) . ' from ' . $name;
         *   $body    = "Name     : $name\nEmail    : $email\n"
         *            . "Topic    : $topic\n\nQuestion:\n$question";
         *   $headers = "From: noreply@yourdomain.com\r\nReply-To: $email";
         *   mail($to, $subject, $body, $headers);
         *
         * Example using PDO:
         *   $stmt = $pdo->prepare(
         *       "INSERT INTO inquiries (name, email, topic, question, created_at)
         *        VALUES (?, ?, ?, ?, NOW())"
         *   );
         *   $stmt->execute([$name, $email, $topic, $question]);
         */

        sendResponse(true, 'Thank you! Your inquiry has been submitted successfully.');
        break;


    /* ============================================
       3. CONTACT FORM  (#contact-form)
          Fields: fullName, emailAddress,
                  subject, question
    ============================================ */
    case 'contact':

        $fullName = isset($_POST['fullName'])      ? sanitize($_POST['fullName'])      : '';
        $email    = isset($_POST['emailAddress'])  ? sanitize($_POST['emailAddress'])  : '';
        $subject  = isset($_POST['subject'])       ? sanitize($_POST['subject'])       : '';
        $question = isset($_POST['question'])      ? sanitize($_POST['question'])      : '';

        // Allowed subject values
        $allowedSubjects = [
            'reservation',
            'experience',
            'private-dining',
            'general-inquiry',
        ];

        // Validation
        if (empty($fullName)) {
            sendResponse(false, 'Full name is required.');
        }

        if (empty($email)) {
            sendResponse(false, 'Email address is required.');
        }

        if (!isValidEmail($email)) {
            sendResponse(false, 'Please enter a valid email address.');
        }

        if (empty($subject)) {
            sendResponse(false, 'Please select a subject.');
        }

        if (!in_array($subject, $allowedSubjects, true)) {
            sendResponse(false, 'Invalid subject selected.');
        }

        if (empty($question)) {
            sendResponse(false, 'Your question is required.');
        }

        if (strlen($question) < 10) {
            sendResponse(false, 'Question must be at least 10 characters long.');
        }

        /*
         * TODO: Send an email notification or save to the database
         *
         * Example using mail():
         *   $to      = 'admin@yourdomain.com';
         *   $subject = 'New Contact Message: ' . $subject . ' from ' . $fullName;
         *   $body    = "Name     : $fullName\nEmail    : $email\n"
         *            . "Subject  : $subject\n\nQuestion:\n$question";
         *   $headers = "From: noreply@yourdomain.com\r\nReply-To: $email";
         *   mail($to, $subject, $body, $headers);
         *
         * Example using PDO:
         *   $stmt = $pdo->prepare(
         *       "INSERT INTO contacts (full_name, email, subject, question, created_at)
         *        VALUES (?, ?, ?, ?, NOW())"
         *   );
         *   $stmt->execute([$fullName, $email, $subject, $question]);
         */

        sendResponse(true, 'Thank you! Your message has been sent successfully.');
        break;


    /* ============================================
       DEFAULT — unknown form_type
    ============================================ */
    default:
        sendResponse(false, 'Unknown form type.', 400);
        break;
}