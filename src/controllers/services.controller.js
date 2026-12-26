import ServiceManager from "../managers/ServiceManager.js";

const manager = new ServiceManager('../data/services.json');

export const getServices = async (req, res) => {
try {
    const { category, available } = req.query;
    let services = await manager.getServices();
    if (category) {
      services = services.filter((service) => service.category === category);
    }
    if (available) {
      const isAvailable = available === "true";
      services = services.filter(
        (service) => service.available === isAvailable,
      );
    }
    res.status(200).json({ status: "success", payload: services });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: "Error al obtener los servicios",
    });
  }
};

export const getServiceById = async (req,res) =>{
    try {
    const { sid } = req.params;
    if(!Number.isInteger(Number(sid)) || Number(sid) <= 0){
      return res.status(400).json({status: 'error', message: 'Id inválido'});
    }
    const service = await manager.getServiceById(sid);
    if (!service) {
      return res
        .status(404)
        .json({ status: "error", message: "Servicio no encontrado" });
    }
    res.status(200).json({ status: "success", payload: service });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ status: "error", message: "Error al obtener el servicio" });
  }
};

export const createService = async (req, res) => {
    try {
      const {name, description, duration, price, category, available} = req.body ?? {};
      if (name === undefined || description === undefined || duration === undefined || price === undefined || category === undefined || available === undefined){
        return res.status(400).json({status: 'error', message: 'Servicio incompleto: se requieren name, description, duration, price, category y available'});
      }
    const createdService = await manager.addService(req.body);
    res.status(201).json({ status: "success", payload: createdService });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ status: "error", message: "Error al crear el servicio" });
  }
};

export const updateService = async (req, res) => {
try{
    const {sid} = req.params;
    if(!Number.isInteger(Number(sid)) || Number(sid) <= 0){
      return res.status(400).json({status: 'error', message: 'Id inválido'});
    }
    const updatedData = req.body;
    const updatedService = await manager.updateService(sid, updatedData);
    if(!updatedService){
        return res.status(404).json({status:'error', message: 'Servicio no encontrado'});
    } else {
        res.status(200).json({status: 'success', payload: updatedService});
    }
}catch(error){
    console.error(error);
    res.status(500).json({status: 'error', message: 'Error al actualizar el servicio'})}
};

export const deleteService = async (req, res) => {
    try{
        const {sid} = req.params;
        if(!Number.isInteger(Number(sid)) || Number(sid) <= 0){
      return res.status(400).json({status: 'error', message: 'Id inválido'});
    }
        const deletedService = await manager.deleteService(sid);
        if(!deletedService){
            return res.status(404).json({status:'error', message: 'Servicio no encontrado'});
        } else{
            res.status(200).json({status: 'success', payload: deletedService});
        }

    } catch(error){
        console.error(error);
        res.status(500).json({status: 'error', message: 'Error al eliminar el servicio'});
    }
};