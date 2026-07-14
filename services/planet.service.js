import * as planetRepository from "../repositories/planet.repository.js";

export const getAllPlanets = () => {
    return planetRepository.getAllPlanets();
};

export const getPlanetByName = (planetName) => {
    return planetRepository.getPlanetByName(planetName);
};