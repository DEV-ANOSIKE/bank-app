<?php

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class JWTHandler {

private $secret = "beansweydondonedondoneandnaedeysweetpasscosegetleveldie";
    public function generate($user){

        $payload = [

            "iss" => "localhost",
            "aud" => "localhost",

            "iat" => time(),

            "exp" => time() + (60 * 60 * 24),

            "data" => [

                "id" => $user['id'],
                "fullname" => $user['fullname'],
                "username" => $user['username'],
"role" => $user['role']

            ]
        ];

        return JWT::encode(
            $payload,
            $this->secret,
            'HS256'
        );
    }

    public function validate($token){

        try {

            return JWT::decode(
                $token,
                new Key($this->secret, 'HS256')
            );

        } catch(Exception $e){

            return null;
        }
    }
}