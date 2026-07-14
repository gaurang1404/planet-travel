const planets = [
    {
        name: "Mercury",
        facts: [
            "The closest planet to the Sun. Perfect for anyone who's ever looked at the Sun and thought, 'I should get closer.'",
            "A year on Mercury lasts only 88 Earth days.",
            "Temperatures swing from scorching hot to freezing cold.",
            "Pack sunscreen for the day and a winter jacket for the night."
        ]
    },
    {
        name: "Venus",
        facts: [
            "The hottest planet in the Solar System. ",
            "It rotates backwards compared to most planets.",
            "A day on Venus is longer than its year.",
            "We are not responsible if you come back well done."
        ]
    },
    {
        name: "Earth",
        facts: [
            "The only known planet to support life.",
            "About 71% of its surface is covered by water.",
            "Home to over 8 billion humans... somehow.",
            "Customer reviews are mixed, but it's still our most popular destination."
        ]
    },
    {
        name: "Mars",
        facts: [
            "Known as the Red Planet.",
            "Home to Olympus Mons, the tallest volcano in the Solar System.",
            "A day on Mars is about 24 hours and 37 minutes.",
            "For people who think the Earth has a bit too much oxygen."
        ]
    },
    {
        name: "Jupiter",
        facts: [
            "The largest planet in the Solar System.",
            "Has the giant storm called the Great Red Spot.",
            "Has more than 90 known moons.",
            "Don't forget to get your parachute"
        ]
    },
    {
        name: "Saturn",
        facts: [
            "Famous for its beautiful rings.",
            "Has over 140 known moons.",
            "Could float in water because of its low density.",
            "Best place for a proposal isn't it?."
        ]
    },
    {
        name: "Uranus",
        facts: [
            "Rotates on its side, unlike any other planet.",
            "It appears blue because of methane in its atmosphere.",
            "It has 13 known rings.",
            "Pretty expensive for a place like this"
        ]
    },
    {
        name: "Neptune",
        facts: [
            "The farthest known planet from the Sun.",
            "Home to the fastest winds in the Solar System.",
            "A year on Neptune lasts about 165 Earth years.",
            "In my opinion, the coolest name we could give to a planet."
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

