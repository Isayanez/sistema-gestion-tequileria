# 🌵 Tequilería Isabelita — Sistema de Gestión (Monorepo)

## Información Institucional
* **Institución:** Instituto Sanmiguelense
* **Asignatura:** Páginas Web II
* **Cátedra:** Profra. Lizeth Abril González Vázquez
* **Año:** 2026

---

## Descripción del Proyecto

Aplicación web desarrollada sobre una arquitectura **monorepo**, compuesta por:

* **Backend:** API REST construida con **NestJS** y **TypeORM**, con autenticación **JWT**, guards por roles, validación con DTOs y persistencia relacional en **MySQL / MariaDB**.
* **Frontend:** SPA desarrollada en **Angular**, con manejo de estado, interceptores HTTP, componentes modulares y protección de rutas.

---

## 🔑 Usuario de prueba

La aplicación permite registrar nuevos usuarios, pero también puedes iniciar sesión con esta cuenta de prueba:

| Correo | Contraseña |
| --- | --- |
| `ymariaisabel647@gmail.com` | `369369` |

---

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) **v18 o superior**
- [npm](https://www.npmjs.com/) (incluido con Node.js)
- **MySQL** o **MariaDB** (servidor local o vía Docker)

Verifica las versiones con:
```bash
node -v
npm -v
```

---

## 🚀 Guía de Instalación y Ejecución

### 1. Clonar el repositorio
```bash
git clone https://github.com/Isayanez/sistema-gestion-tequileria.git
cd sistema-gestion-tequileria
```

### 2. Crear la base de datos

Inicia tu servidor de MySQL y crea la base de datos. Las **tablas se crean automáticamente** al arrancar el backend (`synchronize: true`), por lo que **no necesitas importar ningún script SQL**.

```bash
mysql -u root -p -e "CREATE DATABASE gestion_db CHARACTER SET utf8mb4;"
```

> Si tu MySQL no tiene contraseña para `root`, puedes quitar el `-p`.

### 3. Configurar el archivo `.env` del backend

El archivo `.env` **no se incluye** en el repositorio por seguridad. Cópialo desde el ejemplo:

```bash
cd backend
cp .env.example .env
```

Luego edita `backend/.env` con tus datos de conexión:

```env
PORT=3001
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_NAME=gestion_db
JWT_SECRET=cambia_esta_clave_secreta
```

> Ajusta `DB_USERNAME`, `DB_PASSWORD` y `DB_PORT` según tu instalación de MySQL
> (por defecto MySQL usa el puerto **3306**).

### 4. Ejecutar el Backend (NestJS) ⚙️

En una terminal:
```bash
cd backend
npm install
npm run start:dev
```

El servidor API quedará disponible en: **http://localhost:3001/api**

### 5. Ejecutar el Frontend (Angular) 💻

En **otra** terminal:
```bash
cd frontend
npm install
npx ng serve
```

La aplicación se abrirá en: **http://localhost:4200**

---

## 🍎 Notas para macOS

1. **Verificar permisos del proyecto** (si `npm install` falla por permisos):
   ```bash
   chmod -R 755 .
   ```
2. Si el sistema bloquea el acceso al puerto, revisa que no haya otro servicio usándolo.
3. Al ejecutar `npx ng serve`, Angular abrirá la app en tu navegador por defecto.
4. Si `npm install` requiere permisos, evita usar `sudo` con npm y corrige los permisos de la carpeta (paso 1).

---

## 🧩 Estructura del Proyecto

```
sistema-gestion-tequileria/
├── backend/            # API REST (NestJS + TypeORM + MySQL)
│   ├── src/
│   │   ├── auth/       # Autenticación JWT y usuarios
│   │   ├── clients/    # Gestión de clientes
│   │   ├── products/   # Gestión de productos
│   │   ├── orders/     # Gestión de pedidos
│   │   ├── seed/       # Datos iniciales
│   │   └── common/     # Utilidades y DTOs compartidos
│   ├── .env.example    # Plantilla de variables de entorno
│   └── package.json
├── frontend/           # SPA (Angular)
│   └── src/
└── README.md
```

---

## ✨ Funcionalidades Principales

- Inicio de sesión y registro con autenticación **JWT**.
- Inicio con bienvenida personalizada.
- Catálogo interactivo de tequilas con filtro automático de productos.
- Modal para consultar el detalle de stock y precio de cada producto.
- Gestión de clientes y pedidos.
- Protección de rutas según el rol del usuario.

---

## 🛠️ Tecnologías Utilizadas

- **Backend:** NestJS, TypeORM, MySQL/MariaDB, JWT, bcrypt
- **Frontend:** Angular, TypeScript, RxJS
- **Herramientas:** Node.js, npm

---

## 📄 Licencia

Proyecto académico desarrollado para la asignatura **Páginas Web II** del Instituto Sanmiguelense.
