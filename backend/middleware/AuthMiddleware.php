<?php

require "../vendor/autoload.php";

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class AuthMiddleware {

    private $secret = "beansweydondonedondoneandnaedeysweetpasscosegetleveldie";

    public function verifyToken(){

        $headers = getallheaders();

        if(!isset($headers['Authorization'])){

            echo json_encode([
                "message" => "Access Denied"
            ]);

            exit();
        }

        $authHeader = $headers['Authorization'];

        $token = str_replace("Bearer ", "", $authHeader);

        try {

            $decoded = JWT::decode(
                $token,
                new Key($this->secret, 'HS256')
            );

            return $decoded;

        } catch(Exception $e){

            echo json_encode([
                "message" => "Invalid Token"
            ]);

            exit();
        }
    }
}