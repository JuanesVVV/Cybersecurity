## 🛡️ CyberShield User Panel

**CyberShield** es una aplicación web modular para la gestión de usuarios en entornos de ciberseguridad. Permite autenticación, registro, visualización y administración de usuarios con roles y niveles de acceso. Está construida con **React**, **Node.js**, **Express** y **MySQL**, siguiendo principios de claridad, modularidad y extensibilidad.

---

## 📁 Estructura del Proyecto

```
proyecto-usuarios/
├── backend/
│   ├── config/
│   │   └── database.js         # Conexión a MySQL
│   ├── routes/
│   │   └── usuarios.js         # Rutas CRUD y login
│   └── server.js               # Servidor Express
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── UserList.js     # Componente principal
│   │   ├── App.js              # Entrada de React
│   │   └── styles.css          # Estilos temáticos
│   └── public/
│       └── index.html          # HTML base
└── README.md
```

---

## ⚙️ Requisitos

- Node.js ≥ 18
- MySQL Server
- Navegador moderno (Chrome, Firefox, Edge)

---

## 🚀 Instalación

### 1. Clona el repositorio

```bash
git clone https://github.com/tu-usuario/cybershield-user-panel.git
cd proyecto-usuarios
```

### 2. Instala dependencias

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Configura la base de datos

Ejecuta este script en MySQL:

```sql
CREATE DATABASE cybershield_users;
USE cybershield_users;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  telefono VARCHAR(20),
  rol VARCHAR(50),
  nivel_acceso VARCHAR(20),
  password VARCHAR(255),
  activo BOOLEAN DEFAULT TRUE,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO usuarios (nombre, email, telefono, rol, nivel_acceso, password) VALUES
('Alice Vega', 'alice@cybershield.com', '3001112233', 'admin', 'alto', 'admin123');
```

---

## 🧪 Ejecución

### Backend

```bash
cd backend
node server.js
```

Servidor disponible en: `http://localhost:5001`

### Frontend

```bash
cd frontend
npm start
```

Aplicación disponible en: `http://localhost:3000`

---

## 🔐 Funcionalidades

- **Login seguro** con validación de credenciales
- **Registro de usuarios** con rol, nivel de acceso y contraseña
- **Visualización en tabla** con datos dinámicos desde MySQL
- **Estilo temático** tipo terminal con tipografía Orbitron
- **Modularidad** para escalar componentes y rutas
- **Mensajes de error** claros y controlados

---

## 🎨 Estilos

- Fondo oscuro tipo terminal
- Tipografía futurista: Orbitron
- Botones ciber-tecnológicos
- Tabla con bordes fluorescentes
- Formularios centrados y con sombra

---

## 🛠️ Tecnologías

| Área       | Tecnología              |
|------------|-------------------------|
| Frontend   | React, Axios, CSS       |
| Backend    | Node.js, Express        |
| Base datos | MySQL                   |
| Estilos    | Orbitron, diseño oscuro |