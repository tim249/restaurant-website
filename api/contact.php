<?php
// contact.php - receives the contact form from React.
// It checks the data and saves the message to a file on this computer.
// It does NOT send an email (see README for what email needs).

header('Content-Type: application/json; charset=utf-8');

// A small helper that sends a JSON reply and stops the script.
function reply(int $status, array $data): void
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

// Only accept POST requests (what a form submission uses).
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['success' => false, 'message' => 'Please use the contact form to send a message.']);
}

// Read the JSON that React sent.
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) {
    reply(400, ['success' => false, 'message' => 'We could not read your message. Please try again.']);
}

// Clean up the values. trim() removes spaces at the start and end.
$name    = trim((string) ($input['name'] ?? ''));
$email   = trim((string) ($input['email'] ?? ''));
$message = trim((string) ($input['message'] ?? ''));

// Check each field and collect any problems.
$errors = [];

if ($name === '') {
    $errors['name'] = 'Please enter your name.';
} elseif (mb_strlen($name) > 100) {
    $errors['name'] = 'Your name is too long (100 characters maximum).';
}

if ($email === '') {
    $errors['email'] = 'Please enter your email address.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 254) {
    $errors['email'] = 'Please enter a valid email address.';
}
if ($message === '') {
    $errors['message'] = 'Please enter a message.';
} elseif (mb_strlen($message) < 10) {
    $errors['message'] = 'Your message is a bit short. Please write at least 10 characters.';
} elseif (mb_strlen($message) > 2000) {}

if (!empty($errors)) {
    reply(422, [
        'success' => false,
        'message' => 'Please fix the problems below.',
        'errors'  => $errors,
    ]);
}

// Save the message to a file next to this script.
// The first line of the file stops a browser from ever showing its contents.
$file = __DIR__ . '/messages.log.php';
$line = json_encode([
    'received' => date('Y-m-d H:i:s'),
    'name'     => $name,
    'email'    => $email,
    'message'  => $message,
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";

if (!file_exists($file)) {
    $line = "<?php http_response_code(403); exit; ?>\n" . $line;
}

if (file_put_contents($file, $line, FILE_APPEND | LOCK_EX) === false) {
    reply(500, ['success' => false, 'message' => 'Sorry, we could not save your message. Please try again later.']);
}

reply(200, ['success' => true, 'message' => 'Thank you! Your message has been received.']);