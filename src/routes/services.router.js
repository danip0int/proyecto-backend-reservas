import ServiceManager from '../managers/ServiceManager.js';
import express from 'express';

const router = express.Router();
const manager = new ServiceManager('./src/data/services.json');

router.get('/', async(req,res) => {
    try {
        const {category, available} = req.query;
        let services = await manager.getServices();
        if(category) {
            services = services.filter(service => service.category === category);
        }
        if(available){
            const isAvailable = available === 'true';
            services = services.filter(service => service.available === isAvailable);
        }
        res.status(200).json({status: 'success', payload: services});

    } catch(error){
        console.error(error);
        res.status(500).json({
            status:'error',
            message: 'Error al obtener los servicios'
        })
    }
})

export default router;