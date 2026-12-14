import express from 'express';
import BookingManager from '../managers/BookingManager.js';
import ServiceManager from '../managers/ServiceManager.js';
const router = express.Router();
const bookingManager = new BookingManager('./src/data/bookings.json');
const serviceManager = new ServiceManager('./src/data/services.json');

router.post('/', async (req,res) => {
    try{
    const booking = await bookingManager.createBooking(req.body ?? {});
        res.status(201).json({status: 'success', payload: booking});
    } catch(error){
        console.error(error);
        if(error.message.includes('incompleta')){
            res.status(400).json({status:'error', message: error.message});
        } else{
            res.status(500).json({status: 'error', message: 'Error al crear la reserva'});
        }
    }
});
router.get('/:bid', async (req, res) => {
    try {
        const { bid } = req.params;
        const booking = await bookingManager.getBookingById(bid);

        if (!booking) {
            return res.status(404).json({ status: 'error', message: 'Reserva no encontrada' });
        }

        res.status(200).json({ status: 'success', payload: booking });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al buscar la reserva' });
    }
});

router.post('/:bid/services/:sid', async (req, res) =>{
    try {
        const {bid,sid} = req.params;
        const service = await serviceManager.getServiceById(sid);
        if(!service){
         return res.status(404).json({ status: 'error', message: 'Servicio no encontrado' });
        }
        const booking = await bookingManager.addServiceToBooking(bid, sid);
        if(!booking){
            return res.status(404).json({ status: 'error', message: 'Reserva no encontrada' });   
        }
         return res.status(200).json({status:'success', payload: booking});
        
    } catch(error){
        console.error(error);
        res.status(500).json({status: 'error', message: 'Error al agregar servicio'});

    }
});


export default router;