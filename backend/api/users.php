<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json");

include("../config/database.php");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$query = "SELECT * FROM users ORDER BY id DESC";

$result = $conn->query($query);

$users = [];

while($row = $result->fetch_assoc()){

    unset($row['password']);

    $users[] = $row;
}

echo json_encode($users);