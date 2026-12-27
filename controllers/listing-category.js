const Listing = require("../models/listing");

module.exports.trending= async (req, res)=>{
  let allListings= await Listing.find({category: "Trending"});
  res.render("listings/index.ejs", { allListings });
};

module.exports.mountains= async (req, res)=>{
  let allListings= await Listing.find({category: "Mountains"});
  res.render("listings/index.ejs", { allListings });
};

module.exports.homes= async (req, res)=>{
  let allListings= await Listing.find({category: "Homes"});
  res.render("listings/index.ejs", { allListings });
};

module.exports.hotels= async (req, res)=>{
  let allListings= await Listing.find({category: "Hotels"});
  res.render("listings/index.ejs", { allListings });
};

module.exports.farm= async (req, res)=>{
  let allListings= await Listing.find({category: "Farm"});
  res.render("listings/index.ejs", { allListings });
};

module.exports.city= async (req, res)=>{
  let allListings= await Listing.find({category: "City"});
  res.render("listings/index.ejs", { allListings });
};

module.exports.beach= async (req, res)=>{
  let allListings= await Listing.find({category: "Beach"});
  res.render("listings/index.ejs", { allListings });
};

module.exports.pools= async (req, res)=>{
  let allListings= await Listing.find({category: "Pools"});
  res.render("listings/index.ejs", { allListings });
};

module.exports.camping= async (req, res)=>{
  let allListings= await Listing.find({category: "Camping"});
  res.render("listings/index.ejs", { allListings });
};

module.exports.arctic= async (req, res)=>{
  let allListings= await Listing.find({category: "Arctic"});
  res.render("listings/index.ejs", { allListings });
};