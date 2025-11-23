# Запустить все сервисы
docker-compose up --build

# Приложение будет доступно по адресам:
# Frontend: http://localhost
# Backend API: http://localhost:3000
# PostgreSQL: localhost:5432

Оптимизация:
Оптимизированные индексы
Connection pooling

📊 API Endpoints
GET /items
Получить элементы с пагинацией

Параметры:
limit - количество элементов (default: 10)
offset - смещение (default: 0)

Пример:
bash
curl "http://localhost:3000/items?limit=5&offset=10"
POST /items/seed

Заполнить базу тестовыми данными
bash
curl -X POST http://localhost:3000/items/seed

🧪 Нагрузочное тестирование
Откройте http://localhost

Настройте параметры:
Количество запросов (1-10,000)
Задержка между запросами (0-5000 мс)
Запустите тест и наблюдайте статистику

Отслеживаемые метрики:
✅ Отправлено запросов
✅ Успешных responses
✅ Ошибок
✅ Общее время выполнения
✅ Среднее время ответа

🔧 Оптимизации производительности
Реализованные оптимизации
Индексы PostgreSQL

sql
CREATE INDEX idx_items_id ON items(id);
CREATE INDEX idx_items_created_at ON items(created_at);

Правильная очередность запуска

Результаты оптимизаций
Нагрузка	До оптимизаций	После оптимизаций
100 запросов	909 мс	    844 мс
1000 запросов	16465 мс	8416 мс
10000 запросов	224607 мс	89178 мс
