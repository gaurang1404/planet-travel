const bookings = [];

export const createBooking = (booking) => {
    bookings.push(booking);
    return booking;
};

export const getAllBookings = () => {
    return bookings;
};