# Simple Blog Project

## Backend (Laravel)
- REST API для статей и комментариев
- Модели: Article, Comment
- CRUD для статей
- Добавление комментариев

## Frontend (React)
- Список статей
- Просмотр статьи с комментариями
- Добавление статьи и комментариев

## Docker
- Контейнеризация Laravel + MySQL + Nginx + React

### Запуск
```bash
docker-compose up -d --build
docker exec -it backend php artisan migrate --seed
```
