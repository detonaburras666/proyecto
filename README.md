# CAP App con MySQL

Esta app utiliza MySQL para registrar usuarios y guardar datos de la página.

## Archivos importantes

- `server.js`: servidor Express que sirve la página y expone la API.
- `conexion.js`: conexión MySQL con `mysql2/promise`.
- `routes/auth.js`: rutas de registro y login.
- `routes/data.js`: ruta para guardar datos de página.
- `models/User.js`: operaciones de usuario en MySQL.
- `models/PageData.js`: guarda datos de página en MySQL.
- `mysql_setup.sql`: esquema de base de datos MySQL.
- `tarea.html`: frontend que consume la API.
- `js/app.js`: lógica de login/registro y guardado de página.

## Configuración

1. Instala dependencias:

```bash
npm install
```

2. Crea la base de datos MySQL con el esquema:

```bash
mysql -u root -p < mysql_setup.sql
```

3. Copia `.env.example` a `.env` y ajusta tus credenciales:

```bash
cp .env.example .env
```

Ejemplo de `.env`:

```text
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=capdb
JWT_SECRET=tu_secreto_aqui
```

4. Inicia el servidor:

```bash
npm start
```

5. Abre en el navegador:

```text
http://localhost:3000/tarea.html
```

## Endpoints

- `POST /api/auth/register`
  - Body: `{ username, email, password }`
  - Crea la cuenta y devuelve token.

- `POST /api/auth/login`
  - Body: `{ email, password }`
  - Devuelve token y usuario.

- `POST /api/data/save`
  - Header: `Authorization: Bearer <token>`
  - Body: `{ title, content }`
  - Guarda datos relacionados con el usuario.

## Consultar usuarios que han ingresado

Con el nuevo campo `last_login` puedes ver todos los usuarios que han iniciado sesión:

```sql
USE capdb;
SELECT id, username, email, last_login
FROM users
WHERE last_login IS NOT NULL
ORDER BY last_login DESC;
```

Para ver el historial detallado de logins:

```sql
SELECT h.id, u.username, u.email, h.login_at, h.ip_address
FROM login_history h
JOIN users u ON u.id = h.user_id
ORDER BY h.login_at DESC;
```

## Notas

- Ahora `tarea.html` usa `js/app.js` para la lógica de login/registro.
- El servidor está configurado para usar MySQL y no MongoDB.
- Si necesitas exponerlo hoy, asegúrate de que MySQL esté corriendo y el archivo `.env` esté configurado.
