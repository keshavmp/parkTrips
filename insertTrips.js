"use strict";

const path = require("path");


require("dotenv").config({
   path: path.resolve(__dirname, ".env"),
});

const mongoose = require("mongoose");

const Trip = require("./models/Trip.js");
const Application=require("./models/Application.js");


(async () => {
   try {
    await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
    await Trip.deleteMany({});
    await Application.deleteMany({});

    await Trip.create({
        name: "DMV Battlefields",
        start: "Washington, DC",
        destination: "Baltimore",
        short_description: "5 battlefields in the DMV area",
        long_description: "From Manassas to Monocacy, discover the sacrifices made for America",
        region: "DMV",
        season: "Spring",
        duration: 3,
        price_per_person: 150,
        capacity: 20,
        highlights: ["Manassas", "Harpers Ferry", "Antietam", "Monocacy", "Fort McHenry"]
    });

    await Trip.create({
        name: "Alaska Mountains and Glaciers",
        start: "Seattle",
        destination: "Anchorage",
        short_description: "Whales, Mountains, and Glaciers",
        long_description: "America's most breathtaking spectacle awaits. Spots limited!",
        region: "Alaska",
        season: "Summer",
        duration: 5,
        price_per_person: 500,
        capacity: 15,
        highlights: ["Katmai", "Kenai Fjords", "Denali", "Lake Clark"]
    });

    await Trip.create({
        name: "Sierra Nevada hiking",
        start: "Fresno",
        destination: "Fresno",
        short_description: "Big Trees and Bigger Rocks",
        long_description: "The Sierra Nevada provides natures' greatest gifts. Enjoy the greatest hikes in the world",
        region: "Eastern California",
        season: "Fall",
        duration: 7,
        price_per_person: 280,
        capacity: 20,
        highlights: ["Yosemite", "Sequoia", "Kings Canyon", "Devils Postpile"]
    });

    await Trip.create({
        name: "Florida Keys",
        start: "Miami",
        destination: "Key West",
        short_description: "Corals and Crocs",
        long_description: "3 National Parks. Great above, Greater Below",
        region: "Southern Florida",
        season: "Winter",
        duration: 7,
        price_per_person: 120,
        capacity: 15,
        highlights: ["Big Cypress", "Everglades", "Key Biscayne", "Biscayne", "Key Largo", "Key West", "Dry Tortugas"]
    });

    await Trip.create({
        name: "Wyoming",
        start: "Bozeman",
        destination: "Jackson Hole",
        short_description: "Geysers and Wildlife",
        long_description: "Enjoy the beauty of Wyoming",
        region: "Northwest Wyoming",
        season: "Summer",
        duration: 6,
        price_per_person: 230,
        capacity: 15,
        highlights: ["Yellowstone", "Grand Teton"]
    });

    await Trip.create({
        name: "South Dakota",
        start: "Rapid City",
        destination: "Rapid City",
        short_description: "Black hills",
        long_description: "Badlands, Bison, and Caves!",
        region: "Black Hills",
        season: "Spring",
        duration: 4,
        price_per_person: 175,
        capacity: 10,
        highlights: ["Badlands", "Wind Cave", "Jewel Cave", "Minuteman Missile", "Custer SP", "Mount Rushmore"]
    });

    /* Retrieving all trips */
      const trips = await Trip.find({});
      console.log("Trips\n", trips);
    
    } catch (err){
        console.error(err);
    } finally {
        mongoose.disconnect();
    }
})();





