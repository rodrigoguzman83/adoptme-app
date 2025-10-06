# 🐾 AdoptMe - Sistema de Adopción de Mascotas

API REST desarrollada con Node.js y Express para gestionar un sistema de adopción de mascotas. El proyecto implementa un backend completo con autenticación, gestión de usuarios, mascotas y adopciones.

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Ejecución](#-ejecución)
- [Documentación de la API](#-documentación-de-la-api)
  - [Sesiones](#sesiones)
  - [Usuarios](#usuarios)
  - [Mascotas](#mascotas)
  - [Adopciones](#adopciones)
  - [Mocks](#mocks)
- [Testing](#-testing)
- [Estructura del Proyecto](#-estructura-del-proyecto)

---

## ✨ Características

- ✅ Sistema de autenticación con JWT
- ✅ CRUD completo de usuarios y mascotas
- ✅ Sistema de adopciones
- ✅ Generación de datos mock para testing
- ✅ Carga de imágenes de mascotas
- ✅ Arquitectura en capas (DAO, Repository, Controller)
- ✅ Encriptación de contraseñas con bcrypt
- ✅ Tests automatizados

---

## 🛠 Tecnologías

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación basada en tokens
- **Bcrypt** - Encriptación de contraseñas
- **Faker.js** - Generación de datos mock
- **Multer** - Manejo de archivos
- **Mocha & Chai** - Testing
- **Supertest** - Testing de APIs

---

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (v14 o superior)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cuenta (o MongoDB local)
- [Git](https://git-scm.com/)

---

## 🚀 Instalación

1. **Clonar el repositorio**

```bash
git clone <url-del-repositorio>
cd RecursosBackend-Adoptme-main
```

2. **Instalar dependencias**

```bash
npm install
```

---

## ⚙️ Configuración

1. **Crear archivo de variables de entorno**

Copia el archivo `.env.example` y renómbralo a `.env`:

```bash
cp .env.example .env
```

2. **Configurar variables de entorno**

Edita el archivo `.env` con tus credenciales:

```env
# Server Configuration
PORT=8080

# MongoDB Configuration
MONGO_USER=tu_usuario_mongo
MONGO_PASSWORD=tu_contraseña_mongo
MONGO_CLUSTER=tu_cluster.mongodb.net
MONGO_DB=nombre_de_tu_base_de_datos

# JWT Configuration
JWT_SECRET=tu_clave_secreta_jwt
JWT_EXPIRES_IN=1h

# Cookie Configuration
COOKIE_MAX_AGE=3600000

# Bcrypt Configuration
BCRYPT_SALT_ROUNDS=10
```

---

## 🏃‍♂️ Ejecución

### Modo Desarrollo (con auto-reload)

```bash
npm run dev
```

### Modo Producción

```bash
npm start
```

El servidor se ejecutará en `http://localhost:8080` (o el puerto configurado en `.env`)

---

## 📚 Documentación de la API

### Sesiones

#### `POST /api/sessions/register`
Registra un nuevo usuario en el sistema.

**Body:**
```json
{
  "first_name": "Juan",
  "last_name": "Pérez",
  "email": "juan@example.com",
  "password": "123456"
}
```

**Respuesta exitosa:**
```json
{
  "status": "success",
  "payload": "User created"
}
```

---

#### `POST /api/sessions/login`
Inicia sesión y devuelve un token JWT.

**Body:**
```json
{
  "email": "juan@example.com",
  "password": "123456"
}
```

**Respuesta exitosa:**
```json
{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

#### `GET /api/sessions/current`
Obtiene la información del usuario autenticado (requiere token).

**Headers:**
```
Authorization: Bearer <token>
```

**Respuesta exitosa:**
```json
{
  "status": "success",
  "payload": {
    "_id": "507f1f77bcf86cd799439011",
    "first_name": "Juan",
    "last_name": "Pérez",
    "email": "juan@example.com",
    "role": "user"
  }
}
```

---

#### `GET /api/sessions/unprotectedLogin`
Login sin protección (para testing).

---

#### `GET /api/sessions/unprotectedCurrent`
Obtiene usuario actual sin protección (para testing).

---

### Usuarios

#### `GET /api/users`
Obtiene todos los usuarios registrados.

**Respuesta exitosa:**
```json
{
  "status": "success",
  "payload": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "first_name": "Juan",
      "last_name": "Pérez",
      "email": "juan@example.com",
      "role": "user",
      "pets": []
    }
  ]
}
```

---

#### `GET /api/users/:uid`
Obtiene un usuario específico por su ID.

**Parámetros:**
- `uid`: ID del usuario

**Respuesta exitosa:**
```json
{
  "status": "success",
  "payload": {
    "_id": "507f1f77bcf86cd799439011",
    "first_name": "Juan",
    "last_name": "Pérez",
    "email": "juan@example.com",
    "role": "user",
    "pets": []
  }
}
```

---

#### `PUT /api/users/:uid`
Actualiza la información de un usuario.

**Parámetros:**
- `uid`: ID del usuario

**Body:**
```json
{
  "first_name": "Juan Carlos",
  "last_name": "Pérez García"
}
```

---

#### `DELETE /api/users/:uid`
Elimina un usuario del sistema.

**Parámetros:**
- `uid`: ID del usuario

---

### Mascotas

#### `GET /api/pets`
Obtiene todas las mascotas disponibles.

**Respuesta exitosa:**
```json
{
  "status": "success",
  "payload": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Firulais",
      "specie": "dog",
      "birthDate": "2020-05-15",
      "adopted": false,
      "owner": null
    }
  ]
}
```

---

#### `POST /api/pets`
Crea una nueva mascota sin imagen.

**Body:**
```json
{
  "name": "Firulais",
  "specie": "dog",
  "birthDate": "2020-05-15"
}
```

---

#### `POST /api/pets/withimage`
Crea una nueva mascota con imagen.

**Content-Type:** `multipart/form-data`

**Form Data:**
- `name`: Nombre de la mascota
- `specie`: Especie (dog, cat, etc.)
- `birthDate`: Fecha de nacimiento
- `image`: Archivo de imagen

---

#### `PUT /api/pets/:pid`
Actualiza la información de una mascota.

**Parámetros:**
- `pid`: ID de la mascota

**Body:**
```json
{
  "name": "Firulais Jr.",
  "adopted": true
}
```

---

#### `DELETE /api/pets/:pid`
Elimina una mascota del sistema.

**Parámetros:**
- `pid`: ID de la mascota

---

### Adopciones

#### `GET /api/adoptions`
Obtiene todas las adopciones registradas.

**Respuesta exitosa:**
```json
{
  "status": "success",
  "payload": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "owner": "507f1f77bcf86cd799439011",
      "pet": "507f1f77bcf86cd799439012",
      "adoptionDate": "2024-10-02T00:00:00.000Z"
    }
  ]
}
```

---

#### `GET /api/adoptions/:aid`
Obtiene una adopción específica por su ID.

**Parámetros:**
- `aid`: ID de la adopción

---

#### `POST /api/adoptions/:uid/:pid`
Crea una nueva adopción asociando un usuario con una mascota.

**Parámetros:**
- `uid`: ID del usuario (adoptante)
- `pid`: ID de la mascota

**Respuesta exitosa:**
```json
{
  "status": "success",
  "message": "Pet adopted",
  "payload": {
    "_id": "507f1f77bcf86cd799439013",
    "owner": "507f1f77bcf86cd799439011",
    "pet": "507f1f77bcf86cd799439012",
    "adoptionDate": "2024-10-02T00:00:00.000Z"
  }
}
```

---

### Mocks

Endpoints para generar datos de prueba.

#### `GET /api/mocks/mockingpets`
Genera 100 mascotas mock sin guardarlas en la base de datos.

**Respuesta exitosa:**
```json
{
  "status": "success",
  "payload": [
    {
      "name": "Max",
      "specie": "dog",
      "birthDate": "2021-03-10",
      "adopted": false
    }
    // ... 99 mascotas más
  ]
}
```

---

#### `GET /api/mocks/mockingusers`
Genera 50 usuarios mock sin guardarlos en la base de datos.

**Respuesta exitosa:**
```json
{
  "status": "success",
  "payload": [
    {
      "first_name": "María",
      "last_name": "González",
      "email": "maria.gonzalez@example.com",
      "password": "$2b$10$...",
      "role": "user",
      "pets": []
    }
    // ... 49 usuarios más
  ]
}
```

---

#### `POST /api/mocks/generateData`
Genera e inserta usuarios y mascotas mock en la base de datos.

**Body:**
```json
{
  "users": 10,
  "pets": 20
}
```

**Respuesta exitosa:**
```json
{
  "status": "success",
  "message": "Datos generados e insertados correctamente",
  "payload": {
    "usersInserted": 10,
    "petsInserted": 20
  }
}
```

---

## 🧪 Testing

El proyecto incluye tests automatizados con Mocha, Chai y Supertest.

```bash
npm test
```

---

## 📁 Estructura del Proyecto

```
RecursosBackend-Adoptme-main/
├── src/
│   ├── app.js                 # Punto de entrada de la aplicación
│   ├── controllers/           # Controladores de las rutas
│   │   ├── users.controller.js
│   │   ├── pets.controller.js
│   │   ├── adoptions.controller.js
│   │   └── sessions.controller.js
│   ├── dao/                   # Data Access Objects
│   │   ├── Users.dao.js
│   │   ├── Pets.dao.js
│   │   ├── Adoption.js
│   │   └── models/            # Modelos de Mongoose
│   │       ├── User.js
│   │       ├── Pet.js
│   │       └── Adoption.js
│   ├── dto/                   # Data Transfer Objects
│   │   ├── User.dto.js
│   │   └── Pet.dto.js
│   ├── repository/            # Capa de repositorio
│   │   ├── GenericRepository.js
│   │   ├── PetRepository.js
│   │   └── AdoptionRepository.js
│   ├── routes/                # Definición de rutas
│   │   ├── users.router.js
│   │   ├── pets.router.js
│   │   ├── adoption.router.js
│   │   ├── sessions.router.js
│   │   └── mocks.router.js
│   ├── services/              # Servicios de negocio
│   │   └── index.js
│   └── utils/                 # Utilidades
│       ├── uploader.js
│       ├── mockingPets.js
│       └── mockingUsers.js
├── test/                      # Tests automatizados
│   └── supertest.test.js
├── .env.example               # Ejemplo de variables de entorno
├── .gitignore
├── package.json
└── README.md
```

---

## 👨‍💻 Autor

Proyecto desarrollado para el curso de Backend de CoderHouse.

---

## 📄 Licencia

ISC
