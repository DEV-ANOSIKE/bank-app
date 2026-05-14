<?php

$host = "localhost";
$user = "root";
$password = "";
$database = "bank_app";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die("Connection Failed");
}