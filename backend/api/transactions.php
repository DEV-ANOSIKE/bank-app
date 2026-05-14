<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include("../config/database.php");
include("../config/cors.php");

include("../config/database.php");

require "../middleware/AuthMiddleware.php";

$auth = new AuthMiddleware();

$user = $auth->verifyToken();

if (!isset($_GET['user_id'])) {
    echo json_encode([]);
    exit();
}

$user_id = $_GET['user_id'];

$stmt = $conn->prepare("
    SELECT * FROM transactions 
    WHERE user_id = ? 
    ORDER BY id DESC
");

$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();

$transactions = [];

while ($row = $result->fetch_assoc()) {
    $transactions[] = $row;
}

echo json_encode($transactions);