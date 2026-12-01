---
title: Оновлення Gramps Web
description: Як оновити інсталяцію Gramps Web на основі Docker Compose до останньої версії.
---

Якщо ви використовуєте один із методів інсталяції на основі Docker Compose, оновити Gramps Web до останньої версії просто. У папці, де розташовано ваш `docker-compose.yml`, виконайте такі команди

```bash
docker compose pull
docker compose up -d
```

Для переходу між незначними версіями [Gramps Web API](https://github.com/gramps-project/gramps-web-api) цього достатньо. Проте стежте за [примітками до випусків Gramps Web API](https://github.com/gramps-project/gramps-web-api/releases), оскільки можуть виникнути несумісні зміни, що потребують додаткової уваги або змін конфігурації.

Зверніть увагу, що стандартний образ Docker `grampsweb:latest` завжди поєднує останню версію API з останньою версією фронтенду. Якщо ви хочете оновлювати ці два компоненти окремо — що можливо, — знадобиться складніше налаштування, ніж описане тут.
