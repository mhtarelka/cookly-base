<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'message' => 'Используйте POST-запрос.',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(501);
echo json_encode([
    'ok' => false,
    'message' => 'Подключите здесь проверку пользователя и работу с базой данных.',
], JSON_UNESCAPED_UNICODE);
