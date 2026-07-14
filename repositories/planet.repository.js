const planets = [
    {
        name: "Mars",
        facts: [
            "Known as the Red Planet.",
            "Home to Olympus Mons, the tallest volcano in the Solar System.",
            "A day on Mars is about 24 hours and 37 minutes."
        ]
    },
    {
        name: "Jupiter",
        facts: [
            "The largest planet in the Solar System.",
            "Has a giant storm called the Great Red Spot.",
            "Has more than 90 known moons."
        ]
    },
    {
        name: "Saturn",
        facts: [
            "Famous for its beautiful rings.",
            "Has over 140 known moons.",
            "Could float in water because of its low density."
        ]
    }
];

export const getAllPlanets = () => {
    return planets;
};

export const getPlanetByName = (planetName) => {
    return planets.find(
        planet => planet.name.toLowerCase() === planetName.toLowerCase()
    );
};

