<?php
session_start();
include("db.php");

if (isset($_POST['login'])) {

    $email = mysqli_real_escape_string($conn, $_POST['email']);
    $password = $_POST['password'];

    $query = "SELECT * FROM employees WHERE email='$email'";
    $result = mysqli_query($conn, $query);

    if (mysqli_num_rows($result) > 0) {

        $row = mysqli_fetch_assoc($result);

      
        if (password_verify($password, $row['password'])) {

            $_SESSION['user_id'] = $row['employee_id'];
            $_SESSION['role_id'] = $row['role_id'];

            
            switch ($row['role_id']) {
                case 1:
                    header("Location: admin/dashboard.php");
                    break;
                case 2:
                    header("Location: hod/dashboard.php");
                    break;
                case 3:
                    header("Location: hop/dashboard.php");
                    break;
                default:
                    header("Location: staff/dashboard.php");
            }

        } else {
            $_SESSION['error'] = "Invalid password";
            header("Location: index.php");
        }

    } else {
        $_SESSION['error'] = "User not found";
        header("Location: index.php");
    }
}
?>