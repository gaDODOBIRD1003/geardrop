<?php
// ============================================================
//  api/login.php
//  POST — Authenticate a user
//  Body: { username, password }
// ============================================================

require '../includes/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['error' => 'Method not allowed']);
}

$body     = getBody();
$username = trim($body['username'] ?? '');
$password = trim($body['password'] ?? '');

if (!$username || !$password) {
    respond(400, ['error' => 'Username and password are required.']);
}

$users = loadUsers();

foreach ($users as $u) {
    if (strtolower($u['username']) === strtolower($username)) {
        if (password_verify($password, $u['password'])) {
            unset($u['password']);
            respond(200, ['message' => 'Login successful.', 'user' => $u]);
        } else {
            respond(401, ['error' => 'Incorrect password.']);
        }
    }
}

respond(404, ['error' => 'User not found.']);
