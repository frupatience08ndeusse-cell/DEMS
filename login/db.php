<?php
$conn = mysqli_connect("localhost", "root", "", "dems");

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
?>