![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232b.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)

# Swoyachovskiy E-commerce Store (Fullstack)

![Status: WIP](https://img.shields.io/badge/status-work%20in%20progress-orange)

> **Note:** This project is under active development. The architecture, features, and tech stack are subject to frequent updates as I implement new functionality and optimizations.

[🇷🇺 Русский](#russian) | [🇺🇸 English](#english)

---

<a name="russian"></a>

## 🇷🇺 Описание (RU)

Современный интернет-магазин одежды с интеграцией **NoSQL** базы данных (**MongoDB**) и **Cloudinary**. Проект полностью переведен на **TypeScript** для обеспечения высокой надежности кода и типизации данных.

### 🚀 Стек технологий

- **Frontend**: React, TypeScript (TSX), Vite, Axios.
- **Backend**: Node.js, Express, Mongoose (NoSQL).
- **Инфраструктура**: MongoDB Atlas (Cluster0), Cloudinary, Postman.

### ✨ Ключевые фичи

- **Type Safety**: Полная типизация интерфейсов на фронтенде, исключающая ошибки при работе с данными.
- **Fullstack Search**: Реализован «живой» поиск товаров через регулярные выражения MongoDB.
- **Cloud Management**: Автоматическая оптимизация и трансформация изображений через Cloudinary API.
- **Hybrid Mode**: Сервер поддерживает работу в режиме "заглушки", если основная база данных временно недоступна.

### 📦 Как запустить

1.  **Клонировать репозиторий**:

    ```bash
    git clone [https://github.com/vadimchaikin2007/online-shop-swoyachovskiy-.git](https://github.com/vadimchaikin2007/online-shop-swoyachovskiy-.git)
    ```

2.  **Настроить Backend**:

    - Перейдите в папку `ecom-backend`.
    - Создайте файл `config.js` (используйте предоставленный в проекте шаблон).
    - Выполните команды:
      ```bash
      npm install
      node server.js
      ```

3.  **Настроить Frontend**:
    - Перейдите в корневую папку `online-shop`.
    - Выполните установку зависимостей:
      ```bash
      npm install
      ```
    - Запустите проект:
      ```bash
      npm run dev
      ```

---

<a name="english"></a>

## 🇺🇸 Description (EN)

A modern Fullstack E-commerce store built with React, TypeScript, and NoSQL (MongoDB). Focused on high performance, scalability, and code reliability.

### 🚀 Tech Stack

- **Frontend**: React, TypeScript, Vite, Axios.
- **Backend**: Node.js, Express, Mongoose.
- **Infrastructure**: MongoDB Atlas, Cloudinary, Postman.

### ✨ Key Features

- **Type Safety**: End-to-end typing for frontend interfaces, preventing data-related bugs.
- **Fullstack Search**: Real-time product search powered by MongoDB regex queries.
- **Cloud Management**: Dynamic image optimization and hosting via Cloudinary API.
- **Hybrid Mode**: Built-in reliability layer that ensures the app works even during DB downtime.

### 📦 Quick Start

1.  **Clone the repo**:

    ```bash
    git clone [https://github.com/vadimchaikin2007/online-shop-swoyachovskiy-.git](https://github.com/vadimchaikin2007/online-shop-swoyachovskiy-.git)
    ```

2.  **Setup Backend**:

    - Navigate to the `ecom-backend` directory.
    - Create a `config.js` file from the template.
    - Run:
      ```bash
      npm install
      node server.js
      ```

3.  **Setup Frontend**:
    - Go to the root directory `online-shop`.
    - Run:
      ```bash
      npm install
      ```
    - Start the development server:
      ```bash
      npm run dev
      ```
