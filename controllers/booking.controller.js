import * as bookingService from "../services/booking.service.js";

export const bookTicket = (req, res) => {
    try {
        const booking = bookingService.bookTicket(req.body);
        const message = `Your ticket has been booked successfully, ${booking.name}! Your age (${booking.age}) might change dramatically by the time you return thanks to time dilation. That's a future-you problem. See you on ${booking.travelDate}. Liftoff in 3...2...1!`
        res.status(201).json({
            message,
            booking
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};