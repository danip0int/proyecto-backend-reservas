import BookingManager from '../managers/BookingManager.js';
import ServiceManager from '../managers/ServiceManager.js';


const bookingManager = new BookingManager('../data/bookings.json');
const serviceManager = new ServiceManager('../data/services.json');

export const createBooking = async (req, res) => {
    try{
    const {clientName, clientEmail, date, time} = req.body ?? {};
    if(!clientName || !clientEmail || !date || !time){
        return res.status(400).json({status: 'error', message: 'Reserva incompleta: se requieren clientName, clientEmail, date y time'});
    }
     const booking = await bookingManager.createBooking(req.body ?? {});
        res.status(201).json({status: 'success', payload: booking});
    } catch(error){
        console.error(error);
         res.status(500).json({status: 'error', message: 'Error al crear la reserva'});
    }
};

export const getBookingById = async (req, res) => {
    try {
        const { bid } = req.params;
        if(!Number.isInteger(Number(bid)) || Number(bid) <= 0){
      return res.status(400).json({status: 'error', message: 'Id inválido'});
    }
        const booking = await bookingManager.getBookingById(bid);

        if (!booking) {
            return res.status(404).json({ status: 'error', message: 'Reserva no encontrada' });
        }

        res.status(200).json({ status: 'success', payload: booking });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', message: 'Error al buscar la reserva' });
    }
};

export const addServiceToBooking = async (req, res) => {
    try {
        const {bid,sid} = req.params;
        if(!Number.isInteger(Number(bid)) || Number(bid) <= 0){
      return res.status(400).json({status: 'error', message: 'Id de reserva inválido'});
    }
    if(!Number.isInteger(Number(sid)) || Number(sid) <= 0){
      return res.status(400).json({status: 'error', message: 'Id de servicio inválido'});
    }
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
};