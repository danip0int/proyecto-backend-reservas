# Backend Turnos y Reservas

Pre-entrega de Backend I. Proyecto en Node.js (ESM) con una clase `ServiceManager`
para administrar los servicios de un sistema de turnos de un consultorio odontológico.

## Instalación

```bash
git clone https://github.com/danip0int/proyecto-backend-reservas.git
cd proyecto-backend-reservas
npm install
cp .env.example .env
```

Después completar los valores del archivo `.env`.

## Ejecución

```bash
npm start      # ejecuta el proyecto
npm run dev    # ejecuta y reinicia al guardar cambios
```

## Variables de entorno

| Variable | Descripción             | Ejemplo     |
| -------- | ----------------------- | ----------- |
| PORT     | Puerto de la aplicación | 8080        |
| NODE_ENV | Entorno de ejecución    | development |

Si falta alguna, la aplicación no arranca y muestra un mensaje de error.

## Recurso `services`

Cada servicio tiene esta forma:

```js
{
  id: 1,
  name: 'Consulta odontológica',
  description: 'Revisión general y diagnóstico del estado bucal',
  duration: 30,
  price: 25000,
  category: 'consulta',
  available: true
}
```

- `id`: se genera automáticamente.
- `duration`: duración en minutos.
- `available`: indica si el servicio está disponible.

## Ejemplos de uso

```js
import ServiceManager from "./src/managers/ServiceManager.js";

const manager = new ServiceManager("./src/data/services.json");

await manager.getServices(); // devuelve todos los servicios
await manager.getServiceById(1); // devuelve el servicio o null si no existe

await manager.addService({
  // agrega un servicio, devuelve el creado
  name: "Ortodoncia",
  description: "Consulta de evaluación ortodóntica",
  duration: 40,
  price: 30000,
  category: "ortodoncia",
  available: true,
}); // si faltan campos, lanza un error

await manager.updateService(1, { price: 28000 }); // devuelve el actualizado o null (el id no se modifica)
await manager.deleteService(1); // devuelve el eliminado o null si no existe
```
