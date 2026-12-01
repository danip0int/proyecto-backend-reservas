import fs from 'fs/promises';

export default class ServiceManager {
  constructor(path) {
    this.path = path; 
  }

  async getServices() {
    const data = await fs.readFile(this.path, 'utf-8');
    const services = JSON.parse(data); 
    return services;
  }

  async getServiceById(id) {
    const services = await this.getServices();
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

    const services = await this.getServices();

    let newId = 1;
    if (services.length > 0) {
      newId = services[services.length - 1].id + 1;
    }

    const newService = { id: newId, name, description, duration, price, category, available };

    services.push(newService);
    await fs.writeFile(this.path, JSON.stringify(services, null, 2));

    return newService;
  }

  async updateService(id, updatedData) {
    const services = await this.getServices();
    const index = services.findIndex((s) => s.id === Number(id));

    if (index === -1) {
      return null;
    }

    services[index] = { ...services[index], ...updatedData, id: services[index].id };

    await fs.writeFile(this.path, JSON.stringify(services, null, 2));

    return services[index];
  }

  async deleteService(id) {
    const services = await this.getServices();
    const index = services.findIndex((s) => s.id === Number(id));

    if (index === -1) {
      return null;
    }

    const deleted = services.splice(index, 1)[0];
    await fs.writeFile(this.path, JSON.stringify(services, null, 2));

    return deleted;
  }
}