# Краткий ответ на задания

---

## 1️⃣ ОСНОВНЫЕ ТЕГИ HTML-ДОКУМЕНТА

### 📌 **Структура HTML документа**

```html
<!DOCTYPE html>
<html lang="ru">
<head>
    <!-- Служебная информация -->
    <meta charset="UTF-8">
    <title>Заголовок</title>
</head>
<body>
    <!-- Видимое содержимое -->
    <h1>Привет, мир!</h1>
</body>
</html>
```

---

### 📌 **<html>** — корневой элемент

```html
<html lang="ru">
    <!-- Весь документ -->
</html>
```

**Назначение:**
- Корневой элемент документа
- Атрибут `lang` указывает язык
- Все остальные теги внутри

---

### 📌 **<head>** — служебная информация

```html
<head>
    <!-- Кодировка -->
    <meta charset="UTF-8">
    
    <!-- Адаптивность -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- Заголовок вкладки -->
    <title>Моя страница</title>
    
    <!-- Подключение стилей -->
    <link rel="stylesheet" href="style.css">
    
    <!-- SEO -->
    <meta name="description" content="Описание">
    <meta name="keywords" content="ключевые слова">
</head>
```

**Назначение:**
- Мета-информация
- Подключение стилей
- Заголовок страницы
- Настройки кодировки
- Данные для SEO

---

### 📌 **<body>** — содержимое страницы

```html
<body>
    <!-- Всё видимое содержимое -->
    <header>Шапка</header>
    <main>Основной контент</main>
    <footer>Подвал</footer>
    
    <!-- Подключение скриптов -->
    <script src="script.js"></script>
</body>
```

**Назначение:**
- Всё видимое содержимое
- Текст, изображения, формы
- Интерактивные элементы

---

## 2️⃣ СВОЙСТВА ДЛЯ ОТОБРАЖЕНИЯ

### 📌 **display** — управляет отображением

```css
/* Основные значения */
display: none;          /* Полностью скрыт, не занимает место */
display: block;         /* Блочный элемент (div, p) */
display: inline;        /* Строчный элемент (span, a) */
display: inline-block;  /* Строчно-блочный (button) */
display: flex;          /* Гибкий контейнер */
display: grid;          /* Сетка */
```

**В проекте:**
```css
.form-step {
    display: none;      /* Скрываем все шаги */
}
.form-step.active {
    display: block;     /* Показываем активный */
}
```

---

### 📌 **visibility** — видимость элемента

```css
visibility: visible;   /* Видим (по умолчанию) */
visibility: hidden;    /* Не видим, но место занимает */
visibility: collapse;  /* Для таблиц */
```

**Отличие от display:**
```css
.display-none { display: none; }       /* Исчезает полностью */
.visibility-hidden { visibility: hidden; } /* Не виден, место есть */
```

---

### 📌 **overflow** — управление переполнением

```css
overflow: visible;   /* Выходит за пределы (по умолчанию) */
overflow: hidden;    /* Обрезается */
overflow: scroll;    /* Всегда скролл */
overflow: auto;      /* Скролл при необходимости */

/* Для разных осей */
overflow-x: hidden;
overflow-y: auto;
```

**В проекте:**
```css
.checkbox-group {
    max-height: 180px;
    overflow-y: auto;  /* Скролл при переполнении */
}
```

---

### 📌 **opacity** — прозрачность

```css
opacity: 1;    /* Полностью видимый */
opacity: 0.5;  /* Полупрозрачный (50%) */
opacity: 0;    /* Полностью прозрачный */
```

**Особенности:**
- Значение от 0 до 1
- Элемент остаётся в потоке
- Можно анимировать

**В проекте:**
```css
.form-step {
    opacity: 0;
    transition: opacity 0.3s ease;
}
.form-step.active {
    opacity: 1;
}
```

---

### 📌 **Сравнение свойств**

| Свойство | Виден? | Занимает место? | Взаимодействие? |
|----------|--------|-----------------|-----------------|
| `display: none` | ❌ | ❌ | ❌ |
| `visibility: hidden` | ❌ | ✅ | ❌ |
| `opacity: 0` | ❌ | ✅ | ✅ |
| `opacity: 0.5` | ⚠️ Частично | ✅ | ✅ |

```css
/* Пример */
.box1 { display: none; }      /* Исчезает полностью */
.box2 { visibility: hidden; } /* Не виден, но место есть */
.box3 { opacity: 0; }         /* Прозрачный, но кликабельный */
.box4 { opacity: 0.5; }       /* Полупрозрачный */
```

---

## 🎯 Шпаргалка

### Структура HTML

```html
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Заголовок</title>
</head>
<body>
    <!-- Содержимое -->
</body>
</html>
```

### Свойства отображения

| Свойство | Что делает |
|----------|------------|
| `display: none` | Полностью скрывает |
| `visibility: hidden` | Скрывает, но место остаётся |
| `overflow: auto` | Скролл при необходимости |
| `opacity: 0.5` | Полупрозрачный |