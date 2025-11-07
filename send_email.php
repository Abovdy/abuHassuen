<?php
if($_SERVER["REQUEST_METHOD"] == "POST"){
    $to = "youremail@example.com"; // ضع بريدك هنا
    $subject = "حجز جديد من الموقع";

    $name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $phone = htmlspecialchars($_POST['phone']);
    $message = htmlspecialchars($_POST['message']);

    $body = "الاسم: $name\nالبريد: $email\nرقم الهاتف: $phone\nالرسالة:\n$message";

    $headers = "From: $email";

    if(mail($to, $subject, $body, $headers)){
        echo "تم إرسال الحجز بنجاح! سنتواصل معك قريباً.";
    } else {
        echo "حدث خطأ، حاول مرة أخرى.";
    }
}
?>
