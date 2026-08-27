<?php
// Ustawienie odpowiedzi w formacie JSON
header('Content-Type: application/json; charset=utf-8');

// Akceptujemy tylko żądania metodą POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode([
        'status' => 'error',
        'message' => 'Niedozwolona metoda żądania.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Pobranie i oczyszczenie danych wejściowych
$name    = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_SPECIAL_CHARS);
$email   = filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL);
$phone   = filter_input(INPUT_POST, 'phone', FILTER_SANITIZE_SPECIAL_CHARS);
$service = filter_input(INPUT_POST, 'service', FILTER_SANITIZE_SPECIAL_CHARS);
$message = filter_input(INPUT_POST, 'message', FILTER_SANITIZE_SPECIAL_CHARS);

// Weryfikacja wymaganych pól
if (!$name || !$email || !$message) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Wypełnij wszystkie wymagane pola poprawnie.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// Odbiorca wiadomości
$to = "pawel.skladanowski01@gmail.com";

// Temat wiadomości
$subject = "Nowe zapytanie z landing page od: " . $name;

// Treść wiadomości e-mail
$email_content  = "Otrzymałeś nowe zapytanie ze strony landing page:\n\n";
$email_content .= "Imię i nazwisko / Firma: " . $name . "\n";
$email_content .= "E-mail klienta: " . $email . "\n";
$email_content .= "Numer telefonu: " . ($phone ? $phone : "Nie podano") . "\n";
$email_content .= "Wybrana usługa: " . ($service ? $service : "Nie wybrano") . "\n\n";
$email_content .= "Treść wiadomości:\n" . $message . "\n";

// Adres nadawcy z domeny e-pablo.pl
$from_email = "kontakt@e-pablo.pl"; 

$headers  = "From: Landing Page <" . $from_email . ">\r\n";
$headers .= "Reply-To: " . $name . " <" . $email . ">\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Wysyłka wiadomości z ustawionym parametrem Return-Path (-f) dla lepszej dostarczalności
if (mail($to, $subject, $email_content, $headers, "-f" . $from_email)) {
    echo json_encode([
        'status' => 'success',
        'message' => 'Wiadomość wysłana pomyślnie.'
    ], JSON_UNESCAPED_UNICODE);
} else {
    echo json_encode([
        'status' => 'error',
        'message' => 'Wystąpił problem z wysłaniem wiadomości. Proszę o kontakt telefoniczny.'
    ], JSON_UNESCAPED_UNICODE);
}
?>