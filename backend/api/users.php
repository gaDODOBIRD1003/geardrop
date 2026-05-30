<?php
// ============================================================
//  api/users.php
//  GET — Return all users (no passwords)
// ============================================================

require '../includes/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(405, ['error' => 'Method not allowed']);
}

$users = loadUsers();

// Strip passwords before sending
$safe = array_map(function($u) {
    unset($u['password']);
    return $u;
}, $users);

respond(200, ['users' => array_values($safe)]);
