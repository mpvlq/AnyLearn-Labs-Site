<?php
/**
 * AnyLearn Labs - obsługa formularzy na hostingu home.pl (statyczna wersja strony).
 *
 * Obsługuje: formularz kontaktowy (strona główna), Współpraca i zapis do newslettera.
 * Wysyła wiadomość e-mailem i wraca na stronę formularza z komunikatem.
 */

// ===================== USTAWIENIA =====================

// Adres, na który trafiają wiadomości z formularzy
$RECIPIENT = 'maciej.piotr.pulka@gmail.com';

// Nadawca: MUSI to być skrzynka założona w panelu home.pl w Twojej domenie,
// np. formularz@anylearnlabs.pl - inaczej poczta może nie dojść lub trafić do spamu.
$FROM = 'formularz@TWOJA-DOMENA.pl';

// ======================================================

mb_internal_encoding('UTF-8');

$FORMS = [
    'kontakt'    => ['path' => '/',            'anchor' => 'o-nas'],
    'wspolpraca' => ['path' => '/wspolpraca/', 'anchor' => 'formularz'],
    'newsletter' => ['path' => '/blog/',       'anchor' => 'newsletter'],
];
$FORMATS = ['Prelekcja', 'Warsztaty', 'Konsultacje 1 na 1', 'Żadna z wymienionych'];
// Pages with the newsletter box; the sign-up returns to the one it was sent from
$NEWSLETTER_PAGES = ['/', '/blog/'];

function go_back($form, $status)
{
    global $FORMS;
    $target = $FORMS[$form];
    header('Location: ' . $target['path'] . '?form=' . $form . '&status=' . $status . '#' . $target['anchor'], true, 303);
    exit;
}

/** Trimmed POST value, or null when it is longer than $max characters. */
function field($name, $max)
{
    $value = isset($_POST[$name]) && is_string($_POST[$name]) ? trim($_POST[$name]) : '';
    return mb_strlen($value) > $max ? null : $value;
}

/** Collapse line breaks so a value can be used safely in a mail header. */
function one_line($value)
{
    return trim(preg_replace('/[\r\n\t]+/', ' ', $value));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /', true, 303);
    exit;
}

$form = isset($_POST['form_type']) && is_string($_POST['form_type']) ? $_POST['form_type'] : '';
if (!isset($FORMS[$form])) {
    header('Location: /', true, 303);
    exit;
}

if ($form === 'newsletter') {
    $back = field('back', 50);
    if (in_array($back, $NEWSLETTER_PAGES, true)) {
        $FORMS['newsletter']['path'] = $back;
    }
}

// Spam trap: people never see this field, bots fill it in. Pretend it worked.
if (field('website', 500) !== '') {
    go_back($form, 'ok');
}

$email = field('email', 254);
if ($email === null || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    go_back($form, 'niepoprawne');
}
$email = one_line($email);

if ($form === 'newsletter') {
    $subject = 'Nowy zapis do newslettera: ' . $email;
    $body = "Nowa osoba zapisała się do newslettera.\n\nEmail: $email\n";
} else {
    $name = field('name', 100);
    $message = field('message', 2000);
    if ($name === null || $name === '' || $message === null || $message === '') {
        go_back($form, 'niepoprawne');
    }
    $name = one_line($name);

    if ($form === 'wspolpraca') {
        $format = field('format', 100);
        if (!in_array($format, $FORMATS, true)) {
            go_back($form, 'niepoprawne');
        }
        $subject = "Zapytanie o współpracę ($format) od $name";
        $body = "Od: $name\nEmail: $email\nForma współpracy: $format\n\nWiadomość:\n$message\n";
    } else {
        $subject = "Nowa wiadomość kontaktowa od $name";
        $body = "Od: $name\nEmail: $email\n\nWiadomość:\n$message\n";
    }
}

if (strpos($FROM, 'TWOJA-DOMENA') !== false) {
    error_log('formularz.php: ustaw $FROM na skrzynkę w Twojej domenie');
    go_back($form, 'blad');
}

$headers = implode("\r\n", [
    'From: AnyLearn Labs <' . $FROM . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$sent = mail(
    $RECIPIENT,
    mb_encode_mimeheader($subject, 'UTF-8', 'B'),
    $body,
    $headers,
    '-f' . $FROM
);

if (!$sent) {
    error_log('formularz.php: mail() nie wysłał wiadomości (' . $form . ')');
}
go_back($form, $sent ? 'ok' : 'blad');
