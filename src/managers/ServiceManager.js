import fs from 'fs/promises';
import path from 'node:path';

export default class ServiceManager {
  constructor(filePath) {
    this.filePath = path.resolve(import.meta.dirname, filePath); 
  }

  async readServices(){
    try{
      const data = await fs.readFile(this.filePath, 'utf-8');
      const services = JSON.parse(data);
      if(!Array.isArray(services)){
        throw new Error('El archivo de servicios debe contener un arreglo');
      }
      return services;
    }catch(error){
      if(error.code === 'ENOENT'){
        return [];
      }
      throw error;
    }
  }

  async writeServices(services){
    await fs.writeFile(this.filePath, JSON.stringify(services,null,2),'utf-8');
  }

  async getServices() {
    return await this.readServices();
  }

  async getServiceById(id) {
    const services = await this.readServices();
    const service = services.find((s) => s.id === Number(id));

    if (!service) {
      return null;
    }
    return service;
  }

  async addService(serviceData) {
    const { name, description, duration, price, category, available } = serviceData;

    if (
      name === undefined ||
      description === undefined ||
      duration === undefined ||
      price === undefined ||
      category === undefined ||
      available === undefined
    ) {
      throw new Error(
        'Servicio incompleto: se requieren name, description, duration, price, category y available'
      );
    }

    const services = await this.readServices();

   const newId = Math.max(0, ...services.map(service => service.id)) + 1;

    const newService = { id: newId, name, description, duration, price, category, available };

    services.push(newService);
    await this.writeServices(services);

    return newService;
  }

  async updateService(id, updatedData) {
    const services = await this.readServices();
    const index = services.findIndex((s) => s.id === Number(id));

    if (index === -1) {
      return null;
    }

    services[index] = { ...services[index], ...updatedData, id: services[index].id };

    await this.writeServices(services);

    return services[index];
  }

  async deleteService(id) {
    const services = await this.readServices();
    const index = services.findIndex((s) => s.id === Number(id));

    if (index === -1) {
      return null;
    }

    const deleted = services.splice(index, 1)[0];
   await this.writeServices(services);

    return deleted;
  }
}