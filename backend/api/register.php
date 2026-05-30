<?php
// ============================================================
//  api/register.php
//  POST — Create a new user account
//  Body: { username, email, password }
// ============================================================

require '../includes/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['error' => 'Method not allowed']);
}

$body    = getBody();
$username = trim($body['username'] ?? '');
$email    = trim($body['email']    ?? '');
$password = trim($body['password'] ?? '');

if (!$username || !$email || !$password) {
    respond(400, ['error' => 'All fields are required.']);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, ['error' => 'Invalid email address.']);
}

if (strlen($password) < 6) {
    respond(400, ['error' => 'Password must be at least 6 characters.']);
}

$users = loadUsers();

// Check for duplicate username or email
foreach ($users as $u) {
    if (strtolower($u['username']) === strtolower($username)) {
        respond(409, ['error' => 'Username already taken.']);
    }
    if (strtolower($u['email']) === strtolower($email)) {
        respond(409, ['error' => 'Email already registered.']);
    }
}

$newUser = [
    'id'         => uniqid('u_', true),
    'username'   => $username,
    'email'      => $email,
    'password'   => password_hash($password, PASSWORD_DEFAULT),
    'role'       => 'Member',
    'created_at' => date('Y-m-d H:i:s'),
];

$users[] = $newUser;
saveUsers($users);

// Don't return the password hash
unset($newUser['password']);
respond(201, ['message' => 'Account created successfully.', 'user' => $newUser]);
