import config from './config/env.config.js';
import ServiceManager from './managers/ServiceManager.js';

console.log(config);

const manager = new ServiceManager('./src/data/services.json');

console.log('--- getServices ---');
console.log(await manager.getServices());

console.log('--- getServiceById ---');
console.log(await manager.getServiceById(1));
console.log(await manager.getServiceById(999));

console.log('--- addService incompleto ---');
try {
  await manager.addService({ name: 'Solo nombre' });
} catch (error) {
  console.log('Error:', error.message);
}

console.log('--- addService ---');
const nuevo = await manager.addService({
  name: 'Blanqueamiento dental',
  description: 'Tratamiento estético para aclarar el color de los dientes',
  duration: 60,
  price: 80000,
  category: 'estética',
  available: true,
});
console.log(nuevo);

console.log('--- updateService (intento cambiar el id) ---');
console.log(await manager.updateService(nuevo.id, { price: 90000, id: 999 }));
console.log(await manager.updateService(999, { price: 1 })); 

console.log('--- deleteService ---');
console.log(await manager.deleteService(nuevo.id));
console.log(await manager.deleteService(999)); 
