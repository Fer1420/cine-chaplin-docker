# 🎬 Cine Chaplin – Proyecto Full Stack con Docker

Proyecto de gestión de cine desarrollado con **Quasar (Vue 3)**, **Node.js + Express**, **MySQL** y **Docker Compose**.

---

## 🧱 Tecnologías usadas

- **Frontend:** Quasar Framework (Vue 3) + Nginx
- **Backend:** Node.js + Express
- **Base de datos:** MySQL 8
- **Contenedores:** Docker & Docker Compose

---

## 📦 Estructura del proyecto

```
Proyecto cine chaplin/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── quasar.config.js
│   ├── package.json
│   └── Dockerfile
│
├── database/
│   └── init.sql
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🚀 Cómo ejecutar el proyecto

### 1️⃣ Requisitos

- Docker
- Docker Compose

---

### 2️⃣ Levantar el proyecto

Desde la raíz del proyecto:

```bash
sudo docker-compose up --build
```

Esto levantará automáticamente:

- MySQL (con tablas creadas desde `init.sql`)
- Backend en **[http://localhost:3001](http://localhost:3001)**
- Frontend en **[http://localhost:9000](http://localhost:9000)**

---

### 3️⃣ Bajar y borrar todo (incluida la base de datos)

```bash
sudo docker-compose down -v
```

---

## 🗄️ Base de datos

La base de datos se crea automáticamente al iniciar Docker.

### Tablas incluidas:

- **usuarios**
- **peliculas**
- **reservas**

El script de creación se encuentra en:

```
database/init.sql
```

---

## 👤 Roles de usuario

- `usuario`
- `admin`

El rol se maneja desde la tabla `usuarios`.

---

## 🔐 Autenticación

- Registro de usuarios
- Login con email y contraseña
- Contraseñas encriptadas con **bcrypt**

---

## 🎥 Funcionalidades

- Registro y login de usuarios
- Listado de películas
- Reserva de entradas
- Panel de administración

---

## 📝 Notas

- El proyecto está preparado para ser evaluado y ejecutado con un solo comando.
- No requiere configuraciones manuales de base de datos.

---

## ✅ Autor

Proyecto realizado como trabajo académico – **Cine Chaplin** 🎞️
Integrantes del grupo:
- Fernando Morales
- Camila Correa
- Jhon Marquez
- Angel Araujo
