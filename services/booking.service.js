import * as bookingRepository from "../repositories/booking.repository.js";
import * as planetRepository from "../repositories/planet.repository.js";

export const bookTicket = (booking) => {
    const {
        name,
        age,
        email,
        planet,
        travelDate
    } = booking;

    if (!name || name.trim() === "") {
        throw new Error("Come on man, we need a name to differentiate you from an alien!");
    }

    if (!Number.isInteger(age) || age === 0) {
        throw new Error("I am pretty sure you need to be born first");
    }

    if (age < 0) {
        throw new Error("I am pretty sure time cannot go backwards!");
    }

    if (age > 150) {
        throw new Error(`A human can't be ${age} years old! I am sick of these aliens messing with my app`);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        throw new Error("Even the Intergalactic Postal Service couldn't deliver to that email");
    }

    const selectedPlanet = planetRepository.getPlanetByName(planet);

    if (!selectedPlanet) {
        throw new Error("I don't know a planet with that name Mr Christopher Columbus");
    }

    if (!travelDate) {
        throw new Error("I need a date to get that ship ready for you!");
    }

    const selectedDate = new Date(travelDate);

    if (isNaN(selectedDate.getTime())) {
        throw new Error("Have we discovered a new unit of time? The format looks incorrect");
    }

    const today = new Date();

    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        throw new Error("Let's not live in the past. I cannot take you back in time :(");
    }

    const ticket = {
        name,
        age,
        email,
        planet,
        travelDate
    };

    return bookingRepository.createBooking(ticket);
};