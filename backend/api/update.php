<?php
// ============================================================
//  api/update.php
//  PUT — Update a user's profile
//  Body: { id, username, email, password (optional) }
// ============================================================

require '../includes/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(405, ['error' => 'Method not allowed']);
}

$body     = getBody();
$id       = trim($body['id']       ?? '');
$username = trim($body['username'] ?? '');
$email    = trim($body['email']    ?? '');
$password = trim($body['password'] ?? '');
$role     = trim($body['role']     ?? '');

if (!$id || !$username || !$email) {
    respond(400, ['error' => 'ID, username, and email are required.']);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, ['error' => 'Invalid email address.']);
}

$users = loadUsers();
$found = false;

foreach ($users as &$u) {
    if ($u['id'] === $id) {
        // Check duplicate username/email for OTHER users
        foreach ($users as $other) {
            if ($other['id'] !== $id) {
                if (strtolower($other['username']) === strtolower($username)) {
                    respond(409, ['error' => 'Username already taken.']);
                }
                if (strtolower($other['email']) === strtolower($email)) {
                    respond(409, ['error' => 'Email already in use.']);
                }
            }
        }

        $u['username'] = $username;
        $u['email']    = $email;
        if ($role) $u['role'] = $role;
        if ($password && strlen($password) >= 6) {
            $u['password'] = password_hash($password, PASSWORD_DEFAULT);
        }

        $found = $u;
        break;
    }
}
unset($u);

if (!$found) {
    respond(404, ['error' => 'User not found.']);
}

saveUsers($users);
unset($found['password']);
respond(200, ['message' => 'Profile updated successfully.', 'user' => $found]);
