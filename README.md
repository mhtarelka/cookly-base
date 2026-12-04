Полностью переписал сайт без React, TypeScript, Vite и Tailwind.

Теперь структура такая:

- `index.html` — HTML-разметка и подключение файлов
- `styles.css` — все стили и адаптивная вёрстка
- `app.js` — навигация, поиск, категории и избранное
- `index.php` — PHP-точка входа
- `public/assets/dishes.png` — изображения блюд

Удалены:

- React и `lucide-react`
- TypeScript-файлы
- Vite-конфигурация
- `package.json`
- `pnpm-lock.yaml`
- папка `src`

JavaScript успешно прошёл проверку синтаксиса. Проверить PHP через `php -l` не получилось, поскольку PHP CLI не установлен в рабочем окружении. Сам PHP-файл минимальный и выводит `index.html`.

Для локального запуска через PHP:

```bash
php -S localhost:8000
```

Затем открыть:

```text
http://localhost:8000
```
