import ServiceManager from "../managers/ServiceManager.js";
import express from "express";

const router = express.Router();
const manager = new ServiceManager("./src/data/services.json");

router.get("/", async (req, res) => {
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
});

router.get("/:sid", async (req, res) => {
  try {
    const { sid } = req.params;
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
});

router.post("/", async (req, res) => {
  try {
    const createdService = await manager.addService(req.body);
    res.status(201).json({ status: "success", payload: createdService });
  } catch (error) {
    console.error(error);
    if (error.message.startsWith("Servicio incompleto")) {
      return res.status(400).json({ status: "error", message: error.message });
    } else {
      res
        .status(500).json({ status: "error", message: "Error al crear el servicio" });
    }
  }
});

router.put('/:sid', async (req,res) =>{
try{
    const {sid} = req.params;
    const updatedData = req.body;
    const updatedService = await manager.updateService(sid, updatedData);
    if(!updatedService){
        return res.status(404).json({status:'error', message: 'Servicio no encontrado'});
    } else {
        res.status(200).json({status: 'success', payload: updatedService});
    }
}catch(error){
    console.error(error);
    res.status(500).json({status: 'error', message: 'Error al actualizar el servicio'})};
});

router.delete('/:sid', async(req, res) =>{
    try{
        const {sid} = req.params;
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
} )

export default router;
