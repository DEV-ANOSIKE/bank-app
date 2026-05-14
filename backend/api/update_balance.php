<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json");

include("../config/database.php");

$data = json_decode(file_get_contents("php://input"));

$user_id = $data->user_id;
$balance = $data->balance;

$query = "UPDATE users 
SET balance='$balance'
WHERE id='$user_id'";

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if($conn->query($query)){

    echo json_encode([
        "message" => "Balance Updated"
    ]);

}else{

    echo json_encode([
        "message" => "Failed"
    ]);
}