import fs from 'fs/promises';

export default class bookingManager{
    constructor(path){this.path = path;}

    async readBookings(){
        try{
          const data = await fs.readFile(this.path, 'utf-8');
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
        await fs.writeFile(this.path, JSON.stringify(bookings, null, 2), 'utf-8');
      }

     async createBooking(bookingData){
        const { clientName, clientEmail, date, time, status} = bookingData;
        if (clientName === undefined || clientEmail === undefined || date === undefined || time === undefined){
            throw new Error('Reserva incompleta: se requieren clientName, clientEmail, date y time');
        }
        await this.readBookings();
        const bookings = await this.readServices();
        const newId = Math.max(0, ...bookings.map(booking => booking.id)) + 1;
        const newBooking = {id: newId, clientName, clientEmail, date, time, status: status ?? 'pending', services: []};
        bookings.push(newBooking);
        await this.writeBookings(bookings);
        return newBooking;
     }
}



