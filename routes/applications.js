const express = require('express');
const router = express.Router();

const Trip = require("../models/Trip.js");
const Application = require("../models/Application.js");

router.get("/", async (request, response) => {
    try{
        const trips = await Trip.find({});
        let trip_string="";
        trips.forEach(trip  => {
            trip_string += `<option value="${trip.name}"> ${trip.name}</option>`
        })

        const variables={
            "trip_list": trip_string
        };
        response.render("application_page", variables);
    } catch (err){
        console.error(err);
    }
});


router.post("/", async(request, response) => {
    let {first_name, last_name, email, state, party_size, trip, reason}=request.body;
    email=email.toLowerCase().trim();
    party_size=Number(party_size);
    try{
        const wanted=await Trip.findOne({name: trip});
        if (wanted.capacity < party_size+wanted.spots_taken){
            response.send("Too many participants");
        }else{
            const duplicate = await Application.findOne({trip: trip, email: email});
            if (duplicate){
                response.send("Application already sent");
            }else{
                await Application.create({
                    first_name: first_name,
                    last_name: last_name,
                    email: email,
                    state: state,
                    reason: reason, 
                    trip: trip,
                    party_size: party_size,

                });

               wanted.spots_taken = wanted.spots_taken+party_size;
               await wanted.save();

                const variables={
                    "first_name": first_name,
                    "last_name": last_name,
                    "email": email,
                    "state": state,
                    "reason": reason, 
                    "trip": trip,
                    "party_size": party_size,
                }
                response.render("application_confirmation", variables);
            }
        }

    }catch(err){
        console.error(err);
    }
})

module.exports = router;
