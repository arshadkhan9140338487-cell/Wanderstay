const mongoose = require("mongoose");
const initData= require("./data.js");
const Listing = require("../models/listing.js");

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

main()
.then(()=>{
    console.log("connected to DB.");
})
.catch((err)=>{
    console.log(err);
});

const initDB = async ()=>{
    await Listing.deleteMany({});
    let newInitData = initData.data.map((obj) => ({...obj, owner: "6b1eae5b8c2d05284c82961d"}))
    await Listing.insertMany(newInitData);
    console.log("Data was initialised.");
}

initDB();