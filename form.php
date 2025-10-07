<?php
// Import PHPMailer classes
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Load PHPMailer files
require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name     = htmlspecialchars($_POST['name']);
    $email    = htmlspecialchars($_POST['email']);
    $num      = htmlspecialchars($_POST['num']);
    $prop     = htmlspecialchars($_POST['prop']);
    $whatsapp = isset($_POST['whatsapp']) ? "Yes" : "No";

    $mail = new PHPMailer(true);

    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host       = "smtp.gmail.com";
        $mail->SMTPAuth   = true;
        $mail->Username   = "alishamarinadsouza@gmail.com"; // your Gmail address
        $mail->Password   = "gpxftwzeqhomdfmg";   // app password from Google
        $mail->SMTPSecure = "tls";
        $mail->Port       = 587;

        // Recipients
        $mail->setFrom("alishamarinadsouza@gmail.com", "kitchen4uwebsite");
        $mail->addAddress("alishamarinadsouza@gmail.com"); // where you want to receive the form

        // Content
        $mail->isHTML(true);
        $mail->Subject = "New Consultation Booking";
        $mail->Body    = "
            <h2>New Booking</h2>
            <p><b>Name:</b> $name</p>
            <p><b>Email:</b> $email</p>
            <p><b>Mobile Number:</b> $num</p>
            <p><b>Looking For:</b> $prop</p>
            <p><b>Whatsapp Updates:</b> $whatsapp</p>
        ";

        $mail->send();
        echo "<h2>✅ Your details are submitted. Our staff will contact you soon.</h2>";
    } catch (Exception $e) {
        echo "❌ Message could not be sent. Error: {$mail->ErrorInfo}";
    }
}
?>
