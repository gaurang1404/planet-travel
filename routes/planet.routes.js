import express from "express";
import * as planetController from "../controllers/planet.controller.js";

const router = express.Router();

router.get("/", planetController.getAllPlanets);
router.get("/:planetName", planetController.getPlanetByName);

export default router;