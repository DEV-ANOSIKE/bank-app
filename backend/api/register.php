<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json");

include("../config/database.php");

$data = json_decode(file_get_contents("php://input"));

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if(!$data){

    echo json_encode([
        "message" => "No Data Received"
    ]);

    exit();
}

$fullname = $data->fullname;
$email = $data->email;
$username = $data->username;
$password = password_hash($data->password, PASSWORD_DEFAULT);

$account_number = rand(1000000000,9999999999);

$query = "INSERT INTO users 
(fullname,email,username,password,account_number)
VALUES
('$fullname','$email','$username','$password','$account_number')";

if($conn->query($query)){

    echo json_encode([
        "message" => "Account Created"
    ]);

}else{

    echo json_encode([
        "message" => "Registration Failed"
    ]);
}