# Backend Turnos y Reservas

API REST para gestionar los servicios y las reservas de un consultorio odontológico, construida con Node.js, Express y FileSystem como parte del Sistema Backend de Turnos y Reservas (Backend I, Coderhouse).

La API maneja dos recursos: `services` (los servicios que se pueden reservar) y `bookings` (las reservas de los clientes). Los datos se guardan en archivos JSON, por lo que se conservan al reiniciar el servidor.

## Tecnologías

- Node.js (ESM)
- Express
- dotenv
- FileSystem (`fs/promises`)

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

El servidor queda escuchando en `http://localhost:8080` (o en el puerto definido en el `.env`).

## Variables de entorno

| Variable | Descripción | Ejemplo |
|---|---|---|
| PORT | Puerto en el que escucha el servidor | 8080 |
| NODE_ENV | Entorno de ejecución | development |

Si falta alguna, la aplicación no arranca y muestra un mensaje de error.

## Estructura del proyecto

```
src/
├── config/env.config.js            # carga y valida las variables de entorno
├── controllers/
│   ├── services.controller.js      # peticiones y respuestas de services
│   └── bookings.controller.js      # peticiones y respuestas de bookings
├── data/
│   ├── services.json               # datos de los servicios
│   └── bookings.json               # datos de las reservas
├── managers/
│   ├── ServiceManager.js           # persistencia de los servicios
│   └── BookingManager.js           # persistencia de las reservas
├── routes/
│   ├── services.router.js          # endpoints de /api/services
│   └── bookings.router.js          # endpoints de /api/bookings
├── app.js                          # configuración de Express
└── server.js                       # levanta el servidor
```
## Organización por capas

- **Router:** define los endpoints y los conecta con su controller.
- **Controller:** valida la petición, llama al manager y arma la respuesta.
- **Manager:** lee y escribe los archivos JSON, sin usar `req` ni `res`.

## Recurso `services`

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
| id | Se genera automáticamente |
| name | Nombre del servicio |
| description | Descripción del servicio |
| duration | Duración en minutos |
| price | Precio |
| category | Categoría (consulta, prevención, estética) |
| available | Si el servicio está disponible (true / false) |

## Recurso `bookings`

```json
{
  "id": 1,
  "clientName": "Juan Perez",
  "clientEmail": "juan@mail.com",
  "date": "2026-12-20",
  "time": "10:30",
  "status": "pending",
  "services": [
    { "service": 1, "quantity": 2 }
  ]
}
```

| Campo | Descripción |
|---|---|
| id | Se genera automáticamente |
| clientName | Nombre del cliente (obligatorio) |
| clientEmail | Email del cliente (obligatorio) |
| date | Fecha de la reserva (obligatorio) |
| time | Hora de la reserva (obligatorio) |
| status | Estado de la reserva. Si no se envía, queda `pending` |
| services | Servicios de la reserva. Se crea vacío y se completa con el endpoint de agregar servicios |

Cada ítem de `services` guarda el id del servicio y la cantidad. Si se agrega dos veces el mismo servicio, no se duplica el ítem: aumenta su `quantity`.

## Endpoints

### Services

| Método | Ruta | Descripción | Respuestas |
|---|---|---|---|
| GET | `/api/services` | Lista todos los servicios. Acepta filtros `?category=` y `?available=` | 200 |
| GET | `/api/services/:sid` | Devuelve un servicio por id | 200 / 400 / 404 |
| POST | `/api/services` | Crea un servicio (el id se genera solo) | 201 / 400 |
| PUT | `/api/services/:sid` | Actualiza un servicio (no permite modificar el id) | 200 / 400 / 404 |
| DELETE | `/api/services/:sid` | Elimina un servicio | 200 / 400 / 404 |

### Bookings

| Método | Ruta | Descripción | Respuestas |
|---|---|---|---|
| POST | `/api/bookings` | Crea una reserva con `services` vacío | 201 / 400 |
| GET | `/api/bookings/:bid` | Devuelve una reserva por id | 200 / 400 / 404 |
| POST | `/api/bookings/:bid/services/:sid` | Agrega un servicio a una reserva (valida que existan ambos)| 200 / 400 / 404 |

Los ids de la URL deben ser enteros positivos; si no, la API responde 400. Los errores inesperados responden 500.

### Formato de las respuestas

Respuesta exitosa:

```json
{ "status": "success", "payload": {} }
```

Respuesta con error:

```json
{ "status": "error", "message": "Reserva no encontrada" }
```

## Ejemplos de uso

**Listar servicios, con filtros**

```bash
curl -i http://localhost:8080/api/services
curl -i "http://localhost:8080/api/services?category=consulta&available=true"
```

**Obtener, crear, actualizar y eliminar un servicio**

```bash
curl -i http://localhost:8080/api/services/1

curl -i -X POST http://localhost:8080/api/services \
  -H "Content-Type: application/json" \
  -d '{"name":"Ortodoncia","description":"Consulta de evaluación ortodóntica","duration":40,"price":30000,"category":"consulta","available":true}'

curl -i -X PUT http://localhost:8080/api/services/1 \
  -H "Content-Type: application/json" \
  -d '{"price":25000}'

curl -i -X DELETE http://localhost:8080/api/services/7
```

**Crear una reserva** (responde 201; si faltan `clientName`, `clientEmail`, `date` o `time`, responde 400)

```bash
curl -i -X POST http://localhost:8080/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"clientName":"Juan Perez","clientEmail":"juan@mail.com","date":"2026-12-20","time":"10:30"}'
```

**Agregar un servicio a la reserva** (si el servicio o la reserva no existen, responde 404)

```bash
curl -i -X POST http://localhost:8080/api/bookings/1/services/1
```

**Consultar una reserva**

```bash
curl -i http://localhost:8080/api/bookings/1
```

## Managers

**ServiceManager** (`src/data/services.json`)

| Método | Descripción |
|---|---|
| `getServices()` | Devuelve todos los servicios |
| `getServiceById(id)` | Devuelve el servicio o `null` si no existe |
| `addService(serviceData)` | Agrega un servicio y genera el id. Lanza un error si faltan campos |
| `updateService(id, updatedData)` | Actualiza un servicio sin modificar el id. Devuelve `null` si no existe |
| `deleteService(id)` | Elimina un servicio y lo devuelve. Devuelve `null` si no existe |

**BookingManager** (`src/data/bookings.json`)

| Método | Descripción |
|---|---|
| `createBooking(bookingData)` | Crea una reserva con `services` vacío. Lanza un error si faltan campos |
| `getBookingById(id)` | Devuelve la reserva o `null` si no existe |
| `addServiceToBooking(bookingId, serviceId)` | Agrega un servicio a la reserva (o suma `quantity` si ya estaba). Devuelve `null` si la reserva no existe |