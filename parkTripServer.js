"use strict";

const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");

/*
require("dotenv").config({
   path: path.resolve(__dirname, ".env"),
});
*/


const mongoose = require("mongoose");
const portNumber = 4000;

const Trip = require("./models/Trip.js");
const Application=require("./models/Application.js");

const vacations = require("./routes/vacations.js");
const applications=require("./routes/applications.js")

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));

app.use(express.static(path.resolve(__dirname, "serverStaticFiles")));

app.set("view engine", "ejs");

app.set("views", path.resolve(__dirname, "templates"));



app.get("/", (request, response) => {
    response.render("home");
});

app.use("/vacations", vacations);
app.use("/applications", applications);



app.post("/check_application", async(request, response) =>{
   let {email} = request.body;
   email=email.toLowerCase().trim();

   try{
       const wanted=await Application.findOne({email: email});
       if (wanted==null){
         response.send("No Application");
       }else{
         const variables={
            "first_name": wanted.first_name,
            "last_name": wanted.last_name,
            "email": wanted.email,
            "state": wanted.state,
            "reason": wanted.reason, 
            "trip": wanted.trip,
            "party_size": wanted.party_size,
         }
         response.render("application_confirmation", variables);
       } 
   } catch(err){
      console.error(err);
   }
});

(async () => {
   try {
      await mongoose.connect(process.env.MONGO_CONNECTION_STRING);

      app.listen(portNumber);
      console.log(`Try: http://localhost:${portNumber}`);
   } catch (err){
        console.error(err);
        process.exit(1);
   }
})();
   