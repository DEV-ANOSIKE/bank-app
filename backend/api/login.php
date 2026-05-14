<?php

require "../vendor/autoload.php";
require "../JWTHandler.php";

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

$username = $data->username;
$password = $data->password;

$query = "SELECT * FROM users WHERE username='$username'";

$result = $conn->query($query);

if($result->num_rows > 0){

    $user = $result->fetch_assoc();

    if(password_verify($password, $user['password'])){

        $jwt = new JWTHandler();

        $token = $jwt->generate($user);

        unset($user['password']);

        echo json_encode([

            "message" => "Login Successful",

            "token" => $token,

            "user" => $user

        ]);

    }else{

        echo json_encode([
            "message" => "Wrong Password"
        ]);
    }

}else{

    echo json_encode([
        "message" => "User Not Found"
    ]);
}