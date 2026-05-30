<?php
// ============================================================
//  includes/helpers.php
//  Shared utilities: CORS headers, JSON response, load/save users
// ============================================================

// Allow React dev server to talk to this API
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

define('USERS_FILE', __DIR__ . '/../users.json');

function loadUsers(): array
{
    if (!file_exists(USERS_FILE)) return [];
    $data = file_get_contents(USERS_FILE);
    return json_decode($data, true) ?? [];
}

function saveUsers(array $users): void
{
    file_put_contents(USERS_FILE, json_encode(array_values($users), JSON_PRETTY_PRINT));
}

function respond(int $code, array $data): void
{
    http_response_code($code);
    echo json_encode($data);
    exit();
}

function getBody(): array
{
    return json_decode(file_get_contents("php://input"), true) ?? [];
}
