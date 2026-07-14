# Planet Travel

A Express.js backend where users can book free tickets to planets, stars (don't ask me how) and maybe black holes too, if you fancy that.

> **Disclaimer:** If you're here to judge my Node.js skills, you have successfully picked the wrong project. This project is used for a more critical project which will be uploaded soon.

## Project Structure

```text
planet-travel/
│
├── controllers/
├── repositories/
├── routes/
├── services/
└── server.js
```

---

## API Endpoints

### Get all planets

```http
GET /api/planets
```

Returns information about all available planets.

---

### Get a planet by name

```http
GET /api/planets/:planetName
```

Example:

```http
GET /api/planets/mercury
```

Returns information about the requested planet.

Example Response

```json
{
  "name": "Mercury",
  "facts": [
    "The closest planet to the Sun. Perfect for anyone who's ever looked at the Sun and thought, 'I should get closer.'",
    "A year on Mercury lasts only 88 Earth days.",
    "Temperatures swing from scorching hot to freezing cold.",
    "Pack sunscreen for the day and a winter jacket for the night."
  ]
}
```

---

### Book a Ticket

```http
POST /api/bookings
```

Example Request

```json
{
  "name": "Tony Stark",
  "age": 45,
  "email": "tony.stark@starkindustries.com",
  "planet": "Mars",
  "travelDate": "2027-05-18"
}
```

Example Response

```json
{
  "message": "Your ticket has been booked successfully, Elon Musk! Your age (50) might change dramatically by the time you return thanks to time dilation. That's a future-you problem. See you on 2028-09-12. Liftoff in 3...2...1!",
  "booking": {
    "name": "Tony Stark",
    "age": 45,
    "email": "tony.stark@starkindustries.com",
    "planet": "Mars",
    "travelDate": "2027-05-18"
  }
}
```

---

## Validation Rules

A booking request is accepted only if:

- Name is provided
- Age is between **1** and **150**
- Email is in a valid format
- Planet is one of the supported destinations
- Travel date is valid and not in the past

Try entering incorrect values to get a taste of my lame jokes.

---

## Running the Project

Install dependencies

```bash
npm install
```

Create .env file

```
ENV=development
DEV_HOST=localhost
PROD_HOST=0.0.0.0
PORT=3000
```

Start the server

```bash
npm start
```

The server runs on **port 3000**.

## Upcoming Project

This application will soon become part of a larger project demonstrating how a Node.js application is deployed in a production-style Linux environment using multiple virtual machines.

Topics will include:

- Linux server provisioning
- PostgreSQL on a dedicated database server
- Nginx reverse proxy
- systemd services
- Firewalls
- Networking
- SSH
- Git-based deployments
- Monitoring
- Production best practices

Stay tuned.
