# Backend Turnos y Reservas

API REST para gestionar los servicios de un consultorio odontológico, construida con Node.js y Express como parte del Sistema Backend de Turnos y Reservas (Backend I, Coderhouse).

La API permite listar, buscar, crear, actualizar y eliminar servicios (consultas, limpiezas, blanqueamientos, etc.). La lógica de los servicios está en la clase `ServiceManager`, que guarda los datos en un archivo JSON, y las rutas de Express se conectan a ella.

## Tecnologías

- Node.js (ESM)
- Express
- dotenv

## Instalación

```bash
git clone https://github.com/danip0int/proyecto-backend-reservas.git
cd proyecto-backend-reservas
npm install
cp .env.example .env
```

Después, completar los valores del archivo `.env` (ver la sección de variables de entorno).

## Ejecución

```bash
npm start      # ejecuta el servidor
npm run dev    # ejecuta el servidor y lo reinicia al guardar cambios
```

El servidor queda escuchando en `http://localhost:8080` (o en el puerto que se defina en el `.env`).

## Variables de entorno

| Variable | Descripción | Ejemplo |
|---|---|---|
| PORT | Puerto en el que escucha el servidor | 8080 |
| NODE_ENV | Entorno de ejecución | development |

Si falta alguna, la aplicación no arranca y muestra un mensaje de error.

## Estructura del proyecto

```
src/
├── config/env.config.js          # carga y valida las variables de entorno
├── data/services.json            # datos de los servicios
├── managers/ServiceManager.js    # lógica de los servicios
├── routes/services.router.js     # endpoints de /api/services
├── app.js                        # configuración de Express
└── server.js                     # levanta el servidor
```

## Recurso `services`

Cada servicio tiene esta forma:

```json
{
  "id": 1,
  "name": "Consulta odontológica",
  "description": "Revisión general y diagnóstico del estado bucal",
  "duration": 15,
  "price": 20000,
  "category": "consulta",
  "available": true
}
```

| Campo | Descripción |
|---|---|
| id | Identificador. Se genera automáticamente |
| name | Nombre del servicio |
| description | Descripción del servicio |
| duration | Duración en minutos |
| price | Precio |
| category | Categoría (consulta, prevención, estética) |
| available | Indica si el servicio está disponible (true / false) |

## Endpoints

| Método | Ruta | Descripción | Respuestas |
|---|---|---|---|
| GET | `/api/services` | Lista todos los servicios. Acepta filtros `?category=` y `?available=` | 200 |
| GET | `/api/services/:sid` | Devuelve un servicio por id | 200 / 404 |
| POST | `/api/services` | Crea un servicio. El id se genera solo | 201 / 400 |
| PUT | `/api/services/:sid` | Actualiza un servicio (no permite modificar el id) | 200 / 404 |
| DELETE | `/api/services/:sid` | Elimina un servicio | 200 / 404 |

### Formato de las respuestas

Respuesta exitosa:

```json
{ "status": "success", "payload": [] }
```

Respuesta con error:

```json
{ "status": "error", "message": "Servicio no encontrado" }
```

### Ejemplos de uso

**Listar todos los servicios**

```bash
curl -i http://localhost:8080/api/services
```

**Filtrar por categoría y disponibilidad**

```bash
curl -i "http://localhost:8080/api/services?category=consulta"
curl -i "http://localhost:8080/api/services?available=true"
curl -i "http://localhost:8080/api/services?category=consulta&available=true"
```

**Obtener un servicio por id**

```bash
curl -i http://localhost:8080/api/services/1
```

**Crear un servicio** (responde 201; si faltan campos, responde 400)

```bash
curl -i -X POST http://localhost:8080/api/services \
  -H "Content-Type: application/json" \
  -d '{"name":"Ortodoncia","description":"Consulta de evaluación ortodóntica","duration":40,"