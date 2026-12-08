<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

session_set_cookie_params([
    'httponly' => true,
    'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    'samesite' => 'Lax',
    'path' => '/',
]);
session_start();

function respond(int $status, array $data): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function currentUser(): ?array
{
    if (!isset($_SESSION['user_id'], $_SESSION['user_name'], $_SESSION['user_email'])) {
        return null;
    }

    return [
        'id' => (int) $_SESSION['user_id'],
        'name' => (string) $_SESSION['user_name'],
        'email' => (string) $_SESSION['user_email'],
    ];
}

function textLength(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value) : strlen($value);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(200, [
        'ok' => true,
        'user' => currentUser(),
    ]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, [
        'ok' => false,
        'message' => 'Метод не поддерживается.',
    ]);
}

$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$input = str_contains($contentType, 'application/json')
    ? json_decode((string) file_get_contents('php://input'), true)
    : $_POST;

if (!is_array($input)) {
    respond(400, ['ok' => false, 'message' => 'Некорректные данные запроса.']);
}

$mode = (string) ($input['mode'] ?? '');

if ($mode === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params['path'], '', $params['secure'], true);
    }
    session_destroy();
    respond(200, ['ok' => true, 'message' => 'Вы вышли из аккаунта.']);
}

$email = strtolower(trim((string) ($input['email'] ?? '')));
$password = (string) ($input['password'] ?? '');

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'message' => 'Введите корректный email.']);
}

if (strlen($password) < 6) {
    respond(422, ['ok' => false, 'message' => 'Пароль должен содержать не менее 6 символов.']);
}

try {
    $pdo = database();

    if ($mode === 'register') {
        $name = trim((string) ($input['name'] ?? ''));
        $passwordConfirm = (string) ($input['password_confirm'] ?? '');

        if (textLength($name) < 2 || textLength($name) > 100) {
            respond(422, ['ok' => false, 'message' => 'Имя должно содержать от 2 до 100 символов.']);
        }
        if ($password !== $passwordConfirm) {
            respond(422, ['ok' => false, 'message' => 'Пароли не совпадают.']);
        }

        $statement = $pdo->prepare(
            'INSERT INTO users (name, email, password_hash) VALUES (:name, :email, :password_hash)'
        );

        try {
            $statement->execute([
                'name' => $name,
                'email' => $email,
                'password_hash' => password_hash($password, PASSWORD_DEFAULT),
            ]);
        } catch (PDOException $exception) {
            if ((string) $exception->getCode() === '23000') {
                respond(409, ['ok' => false, 'message' => 'Пользователь с таким email уже существует.']);
            }
            throw $exception;
        }

        session_regenerate_id(true);
        $_SESSION['user_id'] = (int) $pdo->lastInsertId();
        $_SESSION['user_name'] = $name;
        $_SESSION['user_email'] = $email;

        respond(201, [
            'ok' => true,
            'message' => 'Аккаунт создан.',
            'user' => currentUser(),
        ]);
    }

    if ($mode !== 'login') {
        respond(400, ['ok' => false, 'message' => 'Неизвестная операция.']);
    }

    $statement = $pdo->prepare(
        'SELECT id, name, email, password_hash FROM users WHERE email = :email LIMIT 1'
    );
    $statement->execute(['email' => $email]);
    $user = $statement->fetch();

    if (!$user || !password_verify($password, $user['password_hash'])) {
        respond(401, ['ok' => false, 'message' => 'Неверный email или пароль.']);
    }

    if (password_needs_rehash($user['password_hash'], PASSWORD_DEFAULT)) {
        $update = $pdo->prepare('UPDATE users SET password_hash = :hash WHERE id = :id');
        $update->execute([
            'hash' => password_hash($password, PASSWORD_DEFAULT),
            'id' => $user['id'],
        ]);
    }

    session_regenerate_id(true);
    $_SESSION['user_id'] = (int) $user['id'];
    $_SESSION['user_name'] = (string) $user['name'];
    $_SESSION['user_email'] = (string) $user['email'];

    respond(200, [
        'ok' => true,
        'message' => 'Вход выполнен.',
        'user' => currentUser(),
    ]);
} catch (RuntimeException $exception) {
    respond(503, ['ok' => false, 'message' => $exception->getMessage()]);
} catch (PDOException $exception) {
    error_log($exception->getMessage());
    respond(503, [
        'ok' => false,
        'message' => 'Не удалось подключиться к базе данных.',
    ]);
}
