const express = require('express');
const router = express.Router();

const Trip = require("../models/Trip.js");


router.get("/", async (request, response) => {
    try{
        const trips = await Trip.find({});
        let trip_list = "<ul>";
        trips.forEach(trip => {
            trip_list += `<li><a href="/vacations/${trip.name}">${trip.name}</a>
            </li>`;
        })
        trip_list+="</ul>"
        const variables={
            "trip_list": trip_list,
        }
        response.render("trip_offerings", variables);
    } catch (err){
        console.error(err);
    }
});

router.get("/:name", async (request, response) =>{
    try{
        const {name}=request.params;
        //https://mongoosejs.com/docs/api/model.html#Model.findOne()

        const wanted=await Trip.findOne({name: name});
        let highlights_list="<ul>";
        wanted.highlights.forEach(highlight => {
            highlights_list+= `<li>${highlight}</li>`
        })
        highlights_list+="</ul>";

        

        //first api call
        
        const url=`https://geocoding-api.open-meteo.com/v1/search?name=${wanted.destination}&count=1&language=en&format=json`;
        console.log("destination", wanted.destination);
        const geoResponse=await fetch(url);                  
        const data=await geoResponse.json();
        const location=data.results[0];
        console.log("geocoding data:", data);                  


        //second api call
        const second=`https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto&temperature_unit=fahrenheit`;
        const second_response=await fetch(second);
        const forecast=await second_response.json();

        console.log("Forecast:", forecast);

        let weather="";

        if (forecast.daily){
            const dates=forecast.daily.time;
            const mins=forecast.daily.temperature_2m_min;
            const maxes=forecast.daily.temperature_2m_max;

            weather += "<table><thead><tr><th>Date</th><th>Minimum Temperature</th><th>Maximum Temperature</th></tr></thead><tbody>";

            dates.forEach((date, index) => {
                weather+=`<tr><td> ${date}</td><td> ${mins[index]}</td><td> ${maxes[index]}</td></tr>`
            });

            weather+="</tbody></table>";
        }else{
            weather = "Forecast Unavailable";
        }

        



        const variables={
            "name": wanted.name,
            "short_description": wanted.short_description,
            "long_description": wanted.long_description,
            "start": wanted.start,
            "destination": wanted.destination,
            "region": wanted.region,
            "season": wanted.season,
            "spots_taken": wanted.spots_taken,
            "capacity": wanted.capacity,
            "days": wanted.duration,
            "price": wanted.price_per_person,
            "trip_list": highlights_list,
            "weather": weather,
        }
         response.render("trip_details", variables);


    } catch (err){
         console.error(err);
    }
});

module.exports = router;