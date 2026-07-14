import * as planetService from "../services/planet.service.js";

export const getAllPlanets = (req, res) => {
    const planets = planetService.getAllPlanets();
    res.status(200).json(planets);
};

export const getPlanetByName = (req, res) => {
    const { planetName } = req.params;
    const planet = planetService.getPlanetByName(planetName);
    if (!planet) {
        return res.status(404).json({
            message: "Planet not found."
        });
    }
    res.status(200).json(planet);
};