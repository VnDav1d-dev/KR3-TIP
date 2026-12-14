# КР3 по ТИП. React и API на Node.js

**Варданян Давид Жирайрович**  ·  Группа ЭФБО-15-25

## Отчёты по практическим работам

- [ПР7. Создание компонентного интерфейса на React](practice-07/README.md)
- [ПР8. Работа React-приложения с API](practice-08/README.md)
- [ПР9. Создание собственного HTTP API](practice-09/README.md)

## Проекты

Три проекта на основе [заготовок курса TIP-JS](https://github.com/adyshkins/TIP-JS/tree/37fd64e6f09e728e60e6304d50eda07c398bbd1c/practices). Для запуска нужны Node.js 24 и npm. Команды ниже выполняются из корня репозитория.

## Что показать

| Задание | Код | Результат |
| --- | --- | --- |
| 1. Фильтр | [App](practice-07/src/App.jsx), [кнопки](practice-07/src/components/TaskFilters.jsx), [отбор](practice-07/src/domain/task-service.js), [список](practice-07/src/components/TaskList.jsx) | «Завершенные» выделяется. Видны 5 из 12 задач. При поиске отсутствующей строки выводится «Список задач пуст». |
| 2. Загрузка | [useTaskData](practice-08/src/hooks/useTaskData.js), [клиент](practice-08/src/task-api.js) | В DevTools → Console сначала видно `true 0`, после ответа API — `false 7`. React StrictMode в режиме разработки повторяет первый эффект. |
| 3. GET | [Маршрут](practice-09/src/routes.js), [параметры](practice-09/src/validation.js), [выборка](practice-09/src/task-service.js) | В массиве `data` только задачи № 1, 10, 16, 25, 31. В `meta.total` лежит число 5. |
| 4. POST | [Проверка полей](practice-09/src/validation.js), [ответ 400](practice-09/src/routes.js), [тест](practice-09/checks/kr3.test.js) | Для трёх пробелов в названии сервер возвращает HTTP 400 и описание ошибки в `error.details.title`. |

## Подготовка и тесты

```sh
npm --prefix practice-07 ci
npm --prefix practice-08 ci
npm --prefix practice-09 ci
npm --prefix practice-07 test
npm --prefix practice-08 test
npm --prefix practice-09 test
```

## ПР7

```sh
npm --prefix practice-07 run dev -- --port 5187
```

Открыть http://127.0.0.1:5187/ и нажать «Завершенные». Исходный фильтр варианта 1 показывает задачи в работе. При выборе статуса меняется состояние React, а исходный массив остаётся прежним.

## ПР8

В двух терминалах из корня запустить по одной команде.

```sh
npm --prefix practice-08 run api
npm --prefix practice-08 run dev -- --port 5188
```

Открыть http://127.0.0.1:5188/, перейти в консоль и обновить страницу. При смене фильтра хук отменяет устаревший запрос. Если запрос завершился с ошибкой, интерфейс сохраняет предыдущие данные и показывает сообщение.

## ПР9

Остановить API ПР8 через Ctrl+C, чтобы освободить порт 5505. Запустить сервер.

```sh
npm --prefix practice-09 start
```

В другом терминале выполнить три запроса. Последний показывает, что после ошибки сервер продолжает отвечать.

```sh
curl -i 'http://localhost:5505/api/tasks?completed=true'
curl -i http://localhost:5505/api/tasks -H 'Content-Type: application/json' -d '{"title":"   ","priority":"high","categoryId":2}'
curl -i http://localhost:5505/api/health
```

При прямом вызове `createApp()` сохраняется контракт ПР9 с операциями чтения. Для задания 4 точка входа [server.js](practice-09/src/server.js) передаёт `allowCreate: true`. Сервер проверяет название до записи, поскольку запрос можно отправить в обход HTML-формы.
