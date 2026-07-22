import express from "express";
import dotenv from "dotenv";
dotenv.config();

import planetRouter from "./routes/planet.routes.js";
import bookingRouter from "./routes/booking.routes.js";

const PORT = process.env.PORT;
const HOST = process.env.ENV === "development" ? process.env.DEV_HOST : process.env.PROD_HOST;

const app = express();

app.use(express.json());

app.use("/api/planets", planetRouter);
app.use("/api/bookings", bookingRouter);

app.get("/", (req, res) => {
    res.json({
        message: "Taking off soon, time to book your tickets!"
    });
});

app.listen(PORT, HOST, () => {
    console.log(`Server is running at http://${HOST}:${PORT}`);
});

// sudo docker run --rm -it \
// -v /opt/planet-travel:/app \
// -w /app \
// -p 3000:3000 \
// -e PORT=3000 \
// -e DEV_HOST=127.0.0.1
// -e PROD_HOST=0.0.0.0
// -e ENV=development \
// node:22-alpine \
// sh -c "npm install && npm start"
