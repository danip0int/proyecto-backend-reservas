import fs from 'fs/promises';
import path from 'node:path';

export default class bookingManager{
    constructor(filePath) {
        this.filePath = path.resolve(import.meta.dirname, filePath); 
      }

    async readBookings(){
        try{
          const data = await fs.readFile(this.filePath, 'utf-8');
          const booking = JSON.parse(data);
          if(!Array.isArray(booking)){
            throw new Error('El archivo de reservas debe contener un arreglo');
          }
          return booking;
        }catch(error){
          if(error.code === 'ENOENT'){
            return [];
          }
          throw error;
        }
      }

      async writeBookings(bookings){
        await fs.writeFile(this.filePath, JSON.stringify(bookings, null, 2), 'utf-8');
      }

     async createBooking(bookingData){
        const { clientName, clientEmail, date, time, status} = bookingData;
        if (clientName === undefined || clientEmail === undefined || date === undefined || time === undefined){
            throw new Error('Reserva incompleta: se requieren clientName, clientEmail, date y time');
        }
        await this.readBookings();
        const bookings = await this.readBookings();
        const newId = Math.max(0, ...bookings.map(booking => booking.id)) + 1;
        const newBooking = {id: newId, clientName, clientEmail, date, time, status: status ?? 'pending', services: []};
        bookings.push(newBooking);
        await this.writeBookings(bookings);
        return newBooking;
     }

      async getBookingById(id) {
    const bookings = await this.readBookings();
    const booking = bookings.find((b) => b.id === Number(id));

    if (!booking) {
      return null;
    }
    return booking;
  }

  async addServiceToBooking(bookingId,serviceId){
    const bookings = await this.readBookings();
    const booking = bookings.find((b) => b.id === Number(bookingId));
    if(!booking){
      return null;
    }
    const numericServiceId = Number(serviceId);
    const item = booking.services.find((bs)=> bs.service === numericServiceId);
    if(item){
      item.quantity += 1;
    } else{
      booking.services.push({ service: numericServiceId, quantity: 1 });
    }
    await this.writeBookings(bookings);
    return booking;
  }

}



